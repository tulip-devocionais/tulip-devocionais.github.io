/* Service worker do Tulip Devocionais: guarda o app no aparelho para funcionar sem internet.
   Ao publicar uma nova versão do conteúdo ou do app, aumente VERSAO. */
const VERSAO = "tulip-v34";
const FONTES = "tulip-fontes";
const ARQUIVOS = [
  "./",
  "index.html",
  "instalar.html",
  "dados/devocionais.js",
  "dados/grifos-revisao-4.js",
  "dados/grifos-revisao-5.js",
  "dados/apresentacao.js",
  "dados/planos.js",
  "dados/planos-biblia.js",
  "dados/versiculos.js",
  "dados/conta-config.js",
  "conta.js",
  "manifest.webmanifest",
  "icones/icone-192.png",
  "icones/icone-512.png",
  "icones/logo-1024.png",
  "icones/icone-180.png",
  "icones/favicon-32.png"
];

self.addEventListener("install", e => {
  // cache: "reload" busca direto no servidor: o GitHub Pages deixa o navegador reaproveitar
  // arquivos por 10 min, e sem isso a versão nova poderia guardar o index.html antigo.
  e.waitUntil(caches.open(VERSAO)
    .then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(nomes.filter(n => n !== VERSAO && n !== FONTES).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Fontes do Google e biblioteca do Firebase (endereço com versão fixa): guardadas na primeira visita
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com" ||
      (url.hostname === "www.gstatic.com" && url.pathname.startsWith("/firebasejs/"))) {
    e.respondWith(
      caches.open(FONTES).then(async c => {
        const salvo = await c.match(req);
        if (salvo) return salvo;
        const resp = await fetch(req);
        if (resp.ok || resp.type === "opaque") c.put(req, resp.clone());
        return resp;
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Arquivos do app: responde com a cópia guardada e atualiza em segundo plano
  e.respondWith(
    caches.open(VERSAO).then(async c => {
      // Abrir o app (raiz ou index.html) usa a cópia do index.html; outras páginas, como instalar.html, a própria
      const raiz = req.mode === "navigate" && /\/(index\.html)?$/.test(url.pathname);
      const chave = raiz ? "index.html" : req;
      const salvo = await c.match(chave, { ignoreSearch: true });
      // "no-cache": confere com o servidor (barato, por ETag) em vez de usar a cópia de até 10 min do navegador
      const busca = req.mode === "navigate" ? fetch(req.url, { cache: "no-cache" }) : fetch(req, { cache: "no-cache" });
      const rede = busca.then(resp => {
        if (resp.ok) c.put(chave, resp.clone());
        return resp;
      }).catch(() => salvo);
      return salvo || rede;
    })
  );
});
