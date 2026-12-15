/* Conta opcional do leitor: e-mail e senha (Firebase Authentication) e cópia na nuvem das
   leituras, grifos e anotações (Firestore, documento leitores/{id da conta}).
   Carregado por index.html só quando dados/conta-config.js está preenchido. */
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  sendEmailVerification, sendPasswordResetEmail, signOut, deleteUser,
  reauthenticateWithCredential, EmailAuthProvider
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  getFirestore, doc, onSnapshot, setDoc, updateDoc, deleteDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const T = window.TULIP, C = T.CONTA, esc = T.esc;
const $ = s => document.querySelector(s);
const app = initializeApp(C.firebase);
const auth = getAuth(app);
auth.languageCode = "pt-BR";
const db = getFirestore(app);

let usuario = null, ref = null, pararEscuta = null;
let recebeu = false, existe = false, pendente = false, enviando = false, timer = null, erroEnvio = false;
let criando = false;   // durante o cadastro, quem cria o documento (com o consentimento) é o formulário
let aba = "entrar", aviso = "", avisoOk = false, confirmandoSaida = false;

/* ---------- Botão da barra lateral ---------- */
function botao() {
  const b = $("#contaBtn"), t = $("#contaTxt");
  b.hidden = false;
  $("#contaSub").hidden = !!usuario;
  if (!usuario) { t.textContent = "Criar conta para não perder seu progresso"; return; }
  t.textContent = !recebeu ? "Conectando à sua conta…"
    : erroEnvio ? "Não sincronizado: toque para ver"
    : (pendente || enviando) ? (navigator.onLine ? "Sincronizando…" : "Sem internet: sincroniza depois")
    : `Sincronizado · ${usuario.email}`;
}

/* ---------- Envio para a nuvem ---------- */
function agendar(ms = 2500) {
  pendente = true; botao();
  clearTimeout(timer); timer = setTimeout(enviar, ms);
}
async function enviar() {
  clearTimeout(timer); timer = null;
  if (!ref || !recebeu || enviando) return;
  if (criando) { agendar(1000); return; }
  enviando = true; pendente = false; botao();
  const dados = { ...T.dadosParaNuvem(), atualizado: serverTimestamp() };
  try {
    if (existe) await updateDoc(ref, dados); else { await setDoc(ref, { ...dados, consentimento: null }); existe = true; }
    erroEnvio = false;
  } catch (e) {
    erroEnvio = true; pendente = true;
    console.warn("Tulip: falha ao sincronizar", e);
  }
  enviando = false; botao();
  if (pendente && !erroEnvio) agendar(500);
}
window.tulipConta = { mudou() { if (usuario) agendar(); }, logado: () => !!usuario };
addEventListener("online", () => { if (usuario && (pendente || erroEnvio)) { erroEnvio = false; agendar(300); } });
addEventListener("pagehide", () => { if (timer) enviar(); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && timer) enviar(); });

/* ---------- Conta ---------- */
onAuthStateChanged(auth, u => {
  if (pararEscuta) { pararEscuta(); pararEscuta = null; }
  if (u) try { localStorage.setItem(JA_ENTROU, "1"); } catch (e) {}
  usuario = u; recebeu = false; existe = false; pendente = false; erroEnvio = false;
  ref = u ? doc(db, "leitores", u.uid) : null;
  if (u) {
    pararEscuta = onSnapshot(ref, { includeMetadataChanges: false }, snap => {
      existe = snap.exists();
      const temLocal = T.juntarNuvem(existe ? snap.data() : {});
      const primeira = !recebeu; recebeu = true;
      if (temLocal || (!existe && primeira)) agendar(primeira ? 300 : 2500);
      botao(); if (aberto()) desenhar();
    }, e => {
      console.warn("Tulip: falha ao ler a conta", e);
      erroEnvio = true; botao();
    });
  }
  botao(); if (aberto()) desenhar();
});

const ERROS = {
  "auth/invalid-email": "Esse e-mail não parece válido.",
  "auth/missing-password": "Digite a senha.",
  "auth/weak-password": "A senha precisa ter pelo menos 8 caracteres.",
  "auth/email-already-in-use": "Já existe uma conta com esse e-mail. Use a aba Entrar.",
  "auth/invalid-credential": "E-mail ou senha incorretos.",
  "auth/wrong-password": "Senha incorreta.",
  "auth/user-not-found": "Não há conta com esse e-mail.",
  "auth/too-many-requests": "Muitas tentativas. Espere alguns minutos e tente de novo.",
  "auth/network-request-failed": "Sem conexão com a internet.",
  "auth/requires-recent-login": "Por segurança, digite a senha de novo."
};
const erro = e => ERROS[e && e.code] || "Não foi possível concluir agora. Tente de novo.";

function privacidade() {
  return `<details><summary>Como seus dados são tratados</summary>
    <p><b>O que fica guardado:</b> seu e-mail, os dias marcados como lidos, seus grifos e suas anotações. Tema e tamanho da letra ficam só no aparelho.</p>
    <p><b>Para quê:</b> só para você recuperar seu progresso em qualquer aparelho. Não há anúncios, e nada é vendido ou compartilhado.</p>
    <p><b>Onde:</b> no Firebase, serviço do Google usado para as contas e o armazenamento.</p>
    <p><b>Quem vê:</b> só você, pelo app. Anotações sobre a sua fé são dados sensíveis pela LGPD; por isso o cadastro pede o seu consentimento. A administração técnica do projeto tem acesso ao banco de dados apenas para manutenção e não lê nem usa esse conteúdo.</p>
    <p><b>Seus direitos:</b> você pode excluir a conta aqui mesmo, a qualquer momento, e tudo é apagado da nuvem. Para outros pedidos sobre seus dados, escreva para ${esc(C.contato)}.</p>
    <p><b>Responsável pelos dados:</b> ${esc(C.responsavel)}.</p>
  </details>`;
}

const aberto = () => $("#contaFundo").classList.contains("show");
// Quem nunca entrou neste aparelho começa em "Criar conta"; quem já entrou, em "Entrar".
const JA_ENTROU = "tulip-ja-entrou";
function abrir() {
  try { if (!usuario) aba = localStorage.getItem(JA_ENTROU) ? "entrar" : "criar"; } catch (e) {}
  aviso = ""; confirmandoSaida = false; desenhar(); $("#contaFundo").classList.add("show"); }
function fechar() { $("#contaFundo").classList.remove("show"); }

function desenhar() {
  const c = $("#contaCorpo"), msg = `<p class="msg ${avisoOk ? "ok" : ""}" role="status">${esc(aviso)}</p>`;
  if (!usuario) {
    const criar = aba === "criar";
    c.innerHTML = `
      <p>Com uma conta, seus dias lidos, grifos e anotações ficam guardados e aparecem em qualquer celular ou computador em que você entrar. A conta é opcional e gratuita.</p>
      <div class="abas" role="group" aria-label="Entrar ou criar conta">
        <button type="button" data-aba="entrar" aria-pressed="${!criar}">Entrar</button>
        <button type="button" data-aba="criar" aria-pressed="${criar}">Criar conta</button>
      </div>
      <form id="contaForm" novalidate>
        <label for="contaEmail">E-mail</label>
        <input type="email" id="contaEmail" autocomplete="email" required>
        <label for="contaSenha">Senha${criar ? " (pelo menos 8 caracteres)" : ""}</label>
        <input type="password" id="contaSenha" autocomplete="${criar ? "new-password" : "current-password"}" required>
        ${criar ? `<label class="aceite"><input type="checkbox" id="contaAceite"> <span>Li o aviso abaixo e concordo que minhas leituras, grifos e anotações sejam guardados na minha conta.</span></label>` : ""}
        <button class="acao" type="submit">${criar ? "Criar conta" : "Entrar"}</button>
        ${criar ? "" : `<button class="link" type="button" id="contaEsqueci">Esqueci a senha</button>`}
      </form>
      ${msg}
      ${privacidade()}`;
    return;
  }
  const verif = usuario.emailVerified ? "" : `<p>Enviamos um e-mail para confirmar o seu endereço. Se não chegou, veja a caixa de spam ou <button class="link" type="button" id="contaReenviar">envie de novo</button>.</p>`;
  const estado = !recebeu ? "Buscando seus dados…" : erroEnvio ? "Algumas mudanças ainda não foram para a nuvem. Elas continuam neste aparelho e serão enviadas quando houver conexão." : (pendente || enviando) ? "Sincronizando…" : "Tudo sincronizado.";
  c.innerHTML = `
    <p>Conectado como <b>${esc(usuario.email)}</b>.</p>
    <p>${estado}</p>
    ${verif}
    ${confirmandoSaida
      ? `<p>Há mudanças que ainda não chegaram à nuvem. Se sair agora, elas serão perdidas.</p>
         <button class="acao perigo sec" type="button" id="contaSairMesmo">Sair mesmo assim</button>
         <button class="acao" type="button" id="contaFicar">Continuar conectado</button>`
      : `<button class="acao sec" type="button" id="contaSair">Sair da conta</button>
         <p style="margin-top:10px;font-size:13.5px;color:var(--muted)">Ao sair, leituras, grifos e anotações saem deste aparelho e continuam guardados na sua conta.</p>`}
    ${msg}
    ${privacidade()}
    <details id="contaExcluirBloco"><summary>Excluir minha conta</summary>
      <p>Apaga a conta e tudo o que está guardado nela, inclusive neste aparelho. Não dá para desfazer.</p>
      <form id="contaExcluirForm" novalidate>
        <label for="contaSenhaExcluir">Digite sua senha para confirmar</label>
        <input type="password" id="contaSenhaExcluir" autocomplete="current-password" required>
        <button class="acao perigo sec" type="submit">Excluir conta e dados</button>
      </form>
    </details>`;
}
const dizer = (t, ok = false) => { aviso = t; avisoOk = ok; const m = $("#contaCorpo .msg"); if (m) { m.textContent = t; m.classList.toggle("ok", ok); } };

$("#contaBtn").onclick = abrir;
$("#contaFechar").onclick = fechar;
$("#contaFundo").addEventListener("click", e => { if (e.target.id === "contaFundo") fechar(); });
addEventListener("keydown", e => { if (e.key === "Escape" && aberto()) fechar(); });

$("#contaCorpo").addEventListener("click", async e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.aba) { aba = b.dataset.aba; aviso = ""; desenhar(); $("#contaEmail").focus(); return; }
  if (b.id === "contaEsqueci") {
    const email = $("#contaEmail").value.trim();
    if (!email) return dizer("Digite o seu e-mail acima e toque de novo em “Esqueci a senha”.");
    try { await sendPasswordResetEmail(auth, email); dizer("Se houver uma conta com esse e-mail, enviamos um link para criar uma senha nova.", true); }
    catch (err) { dizer(erro(err)); }
  }
  if (b.id === "contaReenviar") {
    try { await sendEmailVerification(usuario); dizer("E-mail de confirmação enviado.", true); } catch (err) { dizer(erro(err)); }
  }
  if (b.id === "contaSair") {
    if (timer) await enviar();
    if (pendente || enviando || erroEnvio) { confirmandoSaida = true; desenhar(); return; }
    await sair();
  }
  if (b.id === "contaSairMesmo") await sair();
  if (b.id === "contaFicar") { confirmandoSaida = false; desenhar(); }
});
async function sair() {
  clearTimeout(timer); timer = null;
  if (pararEscuta) { pararEscuta(); pararEscuta = null; }
  usuario = null; ref = null; aba = "entrar";
  T.limparLeitor();
  await signOut(auth);
  aviso = "Você saiu da conta."; avisoOk = true; confirmandoSaida = false;
  desenhar(); botao();
}

$("#contaCorpo").addEventListener("submit", async e => {
  e.preventDefault();
  const botaoEnvio = e.target.querySelector("button[type=submit]");
  if (e.target.id === "contaForm") {
    const email = $("#contaEmail").value.trim(), senha = $("#contaSenha").value;
    if (!email || !senha) return dizer("Preencha o e-mail e a senha.");
    if (aba === "criar") {
      if (senha.length < 8) return dizer(ERROS["auth/weak-password"]);
      if (!$("#contaAceite").checked) return dizer("Para criar a conta, marque que concorda com a forma como os dados são guardados.");
    }
    botaoEnvio.disabled = true; dizer("");
    try {
      if (aba === "criar") {
        criando = true;
        const { user } = await createUserWithEmailAndPassword(auth, email, senha);
        // O consentimento fica registrado com a data, junto com o progresso deste aparelho.
        await setDoc(doc(db, "leitores", user.uid), { ...T.dadosParaNuvem(), consentimento: { versao: 1, em: serverTimestamp() }, atualizado: serverTimestamp() });
        criando = false;
        sendEmailVerification(user).catch(() => {});
        aviso = "Conta criada. Seu progresso agora fica guardado nela."; avisoOk = true;
      } else {
        await signInWithEmailAndPassword(auth, email, senha);
        aviso = "Pronto! Seu progresso foi juntado ao deste aparelho."; avisoOk = true;
      }
      desenhar();
    } catch (err) { criando = false; botaoEnvio.disabled = false; dizer(erro(err)); }
  }
  if (e.target.id === "contaExcluirForm") {
    const senha = $("#contaSenhaExcluir").value;
    if (!senha) return dizer("Digite sua senha para confirmar.");
    botaoEnvio.disabled = true;
    try {
      await reauthenticateWithCredential(usuario, EmailAuthProvider.credential(usuario.email, senha));
      clearTimeout(timer); timer = null;
      if (pararEscuta) { pararEscuta(); pararEscuta = null; }
      await deleteDoc(ref);
      await deleteUser(usuario);
      aba = "entrar";
      T.limparLeitor();
      aviso = "Sua conta e seus dados foram excluídos."; avisoOk = true;
      desenhar();
    } catch (err) { botaoEnvio.disabled = false; dizer(erro(err)); }
  }
});

botao();
