/* =====================================================================
   BUILD DA VERSÃO PUBLICADA
   Uso:  node build.mjs            → gera /dist em modo "publicado"
         node build.mjs --rascunho → gera /dist em modo "rascunho"
   O HTML sai pré-renderizado (melhor para SEO e velocidade) e todas as
   seções sem informação real/comprovada ficam de fora.
   ===================================================================== */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const raiz = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(raiz, "dist");
const modo = process.argv.includes("--rascunho") ? "rascunho" : "publicado";

const ctx = { console, URLSearchParams };
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of ["config.js", "js/components.js"]) {
  vm.runInContext(fs.readFileSync(path.join(raiz, f), "utf8"), ctx, { filename: f });
}
const S = ctx.SITE;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

function copiar(origem, destino, filtro = () => true) {
  const st = fs.statSync(origem);
  if (st.isDirectory()) {
    fs.mkdirSync(destino, { recursive: true });
    for (const item of fs.readdirSync(origem)) {
      const o = path.join(origem, item);
      if (filtro(o)) copiar(o, path.join(destino, item), filtro);
    }
  } else fs.copyFileSync(origem, destino);
}

function gerar(arquivo, render) {
  let html = fs.readFileSync(path.join(raiz, arquivo), "utf8");
  const out = render(S, modo);
  if (html.includes("<!--APP-->")) {
    html = html.replace("<!--APP-->", () => out.html);
  } else {
    html = html.replace(/<div id="app">[\s\S]*?<\/div>(?=\s*<noscript>|\s*<script|\s*<!--)/, () => `<div id="app">${out.html}</div>`);
  }
  html = html.replace('<html lang="pt-BR"', '<html lang="pt-BR" data-prerendered="true"');
  if (arquivo === "index.html") {
    const t = esc(S.seo.titulo), d = esc(S.seo.descricao);
    html = html
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
      .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`);
    if (S.seo.urlCanonica) {
      const base = S.seo.urlCanonica.replace(/\/?$/, "/");
      const img = new URL(S.seo.imagemCompartilhamento, base).toString();
      html = html
        .replace("<!--SEO-EXTRA-->", `<link rel="canonical" href="${esc(base)}">\n  <meta property="og:url" content="${esc(base)}">`)
        .replace(/(<meta property="og:image" content=")[^"]*/, `$1${esc(img)}`);
    }
  }
  fs.writeFileSync(path.join(dist, arquivo), html, "utf8");
  return out.pendencias;
}

const pend = gerar("index.html", ctx.BR.renderPagina);
for (const p of ["css", "js", "config.js"]) copiar(path.join(raiz, p), path.join(dist, p));
copiar(path.join(raiz, "assets"), path.join(dist, "assets"), (o) => !o.includes(path.join("assets", "img", "raw")));

const unicas = [...new Map(pend.map((p) => [p.secao + p.msg, p])).values()];
console.log(`\n✔ Página gerada em /dist (modo ${modo}).`);
if (unicas.length) {
  console.log(`\n⚠ ${unicas.length} pendências — estes itens ficaram OCULTOS na versão publicada:\n`);
  for (const p of unicas) console.log(`  • [${p.secao}] ${p.msg}`);
  console.log("\nPreencha-os em config.js e rode o build novamente.\n");
}
