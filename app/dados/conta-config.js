/* Contas de leitor (opcionais): guardam leituras, grifos e anotações na nuvem, para usar em vários aparelhos.
   Enquanto "ativo" for false ou algum campo estiver vazio, o app funciona como antes, só no aparelho.
   Ao preencher ou mudar algo aqui, aumente também VERSAO em sw.js. */
window.TULIP_CONTA = {
  ativo: true,        // true mostra "Criar conta para não perder seu progresso" (depois de aprovado o aviso de privacidade)
  // Configuração do projeto "tulip-devocionais" no Firebase (Configurações do projeto > Seus apps).
  // Esses valores identificam o projeto e são públicos por natureza; a proteção dos dados está nas regras do banco.
  firebase: {
    apiKey: "AIzaSyDlz-lkQK9PmwuX3KtDuJz5RVSH-4bSYjw",
    authDomain: "tulip-devocionais.firebaseapp.com",
    projectId: "tulip-devocionais",
    storageBucket: "tulip-devocionais.firebasestorage.app",
    messagingSenderId: "396073414903",
    appId: "1:396073414903:web:f66315e958c4985d5b23f2"
  },
  responsavel: "Bruno Constantino Alves Bastos",   // quem responde pelos dados (aviso de privacidade)
  contato: "bruno.constantino.bastos@gmail.com"     // e-mail para pedidos sobre os dados
};
