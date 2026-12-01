/* =====================================================================
   COMPONENTES — cada função devolve o HTML de uma seção a partir do
   config.js. Funciona no navegador e no script de build (Node).
   ===================================================================== */
(function (root) {
  "use strict";

  /* ------------------------------ utilidades ------------------------- */
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  }
  function vazio(v) {
    return v == null || (typeof v === "string" && v.trim() === "") || (Array.isArray(v) && !v.length);
  }
  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }
  function preco(v) {
    var s = Number(v).toFixed(2).split(".");
    return { reais: s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."), centavos: s[1], texto: "R$ " + s[0] + "," + s[1] };
  }
  /* Destaques: [[rosa]]..[[/rosa]], [[vinho]]..[[/vinho]], [[ouro]]..[[/ouro]] */
  function hl(t) {
    return esc(t).replace(/\[\[(rosa|vinho|ouro)\]\]([\s\S]*?)\[\[\/\1\]\]/g, '<span class="hl hl-$1">$2</span>');
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* --------------------------- contexto de render -------------------- */
  function criarContexto(S, modoForcado) {
    var modo = modoForcado || S.modo || "publicado";
    var ctx = { S: S, modo: modo, rascunho: false, pendencias: [] };
    ctx.pend = function () { return ""; }; // Não renderiza faixas amarelas
    ctx.calc = {};
    return ctx;
  }

  function preencher(ctx, texto) {
    if (!texto) return "";
    return esc(texto).replace(/\{\{\s*([\w.]+)\s*\}\}/g, function (_, chave) {
      var v = ctx.calc[chave] !== undefined ? ctx.calc[chave] : get(ctx.S, chave);
      return vazio(v) ? "" : esc(v);
    });
  }

  /* ------------------------------- ícones ---------------------------- */
  var P = {
    flor: '<circle cx="12" cy="12" r="2.6"/><path d="M12 9.4C10.2 6.7 10.6 3.6 12 3c1.4.6 1.8 3.7 0 6.4ZM14.6 12c2.7-1.8 5.8-1.4 6.4 0-.6 1.4-3.7 1.8-6.4 0ZM12 14.6c1.8 2.7 1.4 5.8 0 6.4-1.4-.6-1.8-3.7 0-6.4ZM9.4 12C6.7 13.8 3.6 13.4 3 12c.6-1.4 3.7-1.8 6.4 0Z"/>',
    novelo: '<circle cx="11" cy="11" r="7.5"/><path d="M5.2 7.8c3.4.2 7.4 2.6 9.6 7.6M4 11.6c3 .4 6.2 2.6 7.4 6.6M8 4.2c3.4 1.4 6.4 5.2 6.8 10.2M14.6 4.6c.4 2.4.2 5-.6 7.2"/><path d="M17 16.4c1.6 1.4 2.8 2.6 4 4.6"/>',
    casa: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.6V20h13V9.6"/><path d="M12 17.2c-1.8-1.2-2.8-2.3-2.8-3.5a1.4 1.4 0 0 1 2.8-.5 1.4 1.4 0 0 1 2.8.5c0 1.2-1 2.3-2.8 3.5Z"/>',
    moedas: '<ellipse cx="9" cy="7" rx="5.5" ry="2.5"/><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5S14.5 12.4 14.5 11V7"/><path d="M3.5 11v4c0 1.4 2.5 2.5 5.5 2.5 1 0 2-.1 2.8-.4"/><circle cx="16.5" cy="15.5" r="4.5"/><path d="M16.5 13.6v3.8M15 15.5h3"/>',
    livro: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z"/><path d="M12 6.5v13"/>',
    agulha: '<path d="m4 20 7.2-7.2"/><path d="M11.2 12.8 18.6 3.4a1.4 1.4 0 0 1 2 2l-9.4 7.4"/><path d="M9.4 14.6c-2.6-.4-4.8.8-5.4 3.4"/><path d="M12.6 9.6c1.4 3.6 4.4 5.8 7.4 5.4"/>',
    bastidor: '<circle cx="12" cy="13" r="7.5"/><circle cx="12" cy="13" r="5"/><path d="M10.4 5.4V3.5h3.2v1.9"/><path d="M12 11.2c-.9-1.3-.7-2.6 0-3 .7.4.9 1.7 0 3ZM12 11.2c1.4-.6 2.6 0 2.8.8-.6.6-1.9.6-2.8-.8ZM12 11.2c-1.4-.6-2.6 0-2.8.8.6.6 1.9.6 2.8-.8Z"/><path d="M12 11.2v4"/>',
    tesoura: '<circle cx="6" cy="6.5" r="2.8"/><circle cx="6" cy="17.5" r="2.8"/><path d="M8.3 8.2 20 18M8.3 15.8 20 6"/>',
    camera: '<path d="M3.5 8.5A1.5 1.5 0 0 1 5 7h2.5L9 5h6l1.5 2H19a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5Z"/><circle cx="12" cy="13" r="3.6"/>',
    calculadora: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8v3H8z"/><path d="M8.5 14h.01M12 14h.01M15.5 14h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01"/>',
    lapis: '<path d="m4 20 1.2-4.4L15.6 5.2a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.4 18.8Z"/><path d="m13.6 7.2 3.2 3.2"/>',
    sacola: '<path d="M5 8h14l-1.2 12.5H6.2Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
    escudo: '<path d="M12 3.5 19 6v5.5c0 4.4-3 7.8-7 9-4-1.2-7-4.6-7-9V6Z"/><path d="m9 12 2 2 4-4"/>',
    cartao: '<rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="M3 9.5h18M7 15h3"/>',
    play: '<circle cx="12" cy="12" r="8.5"/><path d="m10.2 8.8 5 3.2-5 3.2Z"/>',
    email: '<rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="m4 7 8 6 8-6"/>',
    check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
    menos: '<path d="M7 12h10"/>',
    seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    esq: '<path d="m15 5-7 7 7 7"/>',
    dir: '<path d="m9 5 7 7-7 7"/>',
    fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
    mais: '<path d="M12 5v14M5 12h14"/>',
    alerta: '<path d="M12 4 2.8 19.5h18.4Z"/><path d="M12 10v4M12 17h.01"/>',
    pdf: '<path d="M6 3h8.5L19 7.5V21H6Z"/><path d="M14 3v5h5"/><path d="M9 14h6M9 17h4"/>',
    usuario: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>',
    aspas: '<path d="M9.5 7C6.5 8 5 10.5 5 14v3h5v-5H7.6c.2-1.8 1-3 2.6-3.6ZM18.5 7c-3 1-4.5 3.5-4.5 7v3h5v-5h-2.4c.2-1.8 1-3 2.6-3.6Z"/>',
    imagem: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5-5 4 4 2.5-2.5L20 19"/>',
    video: '<rect x="3" y="5.5" width="13" height="13" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  };
  function ICON(nome, cls) {
    return '<svg class="ico ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (P[nome] || P.flor) + "</svg>";
  }

  /* ----------------------- sprite de flores bordadas ----------------- */
  var SPRITE =
    '<svg class="sprite" width="0" height="0" aria-hidden="true" focusable="false"><defs>' +
    '<pattern id="pn-loops" width="5.5" height="5.5" patternUnits="userSpaceOnUse"><circle cx="2.75" cy="2.75" r="1.7" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width=".9"/></pattern>' +
    '<pattern id="pn-loops-d" width="5.5" height="5.5" patternUnits="userSpaceOnUse"><circle cx="2.75" cy="2.75" r="1.7" fill="none" stroke="#35282D" stroke-opacity=".16" stroke-width=".9"/></pattern>' +
    '<g id="pn-p5"><ellipse cx="60" cy="32" rx="17" ry="25"/><ellipse cx="60" cy="32" rx="17" ry="25" transform="rotate(72 60 60)"/><ellipse cx="60" cy="32" rx="17" ry="25" transform="rotate(144 60 60)"/><ellipse cx="60" cy="32" rx="17" ry="25" transform="rotate(216 60 60)"/><ellipse cx="60" cy="32" rx="17" ry="25" transform="rotate(288 60 60)"/></g>' +
    '<path id="pn-leaf" d="M8 60C32 22 88 22 112 60 88 98 32 98 8 60Z"/>' +
    '<path id="pn-spiral" d="M54 60a6 6 0 1 1 12 0a12 12 0 1 1-24 0a18 18 0 1 1 36 0a24 24 0 1 1-48 0a30 30 0 1 1 60 0a35 35 0 1 1-70 0"/>' +
    "</defs>" +
    '<symbol id="pn-flor" viewBox="0 0 120 120"><use href="#pn-p5" style="fill:var(--p,#D98A9D)"/><use href="#pn-p5" fill="url(#pn-loops)"/><use href="#pn-p5" fill="none" stroke="#35282D" stroke-opacity=".18" stroke-width="1.3" stroke-dasharray="2 2.6"/><circle cx="60" cy="60" r="14" style="fill:var(--m,#CBA46C)"/><circle cx="60" cy="60" r="14" fill="url(#pn-loops-d)"/></symbol>' +
    '<symbol id="pn-rosa" viewBox="0 0 120 120"><circle cx="60" cy="60" r="44" style="fill:var(--p,#D98A9D)"/><circle cx="60" cy="60" r="44" fill="url(#pn-loops)"/><use href="#pn-spiral" fill="none" style="stroke:var(--m,#743D51)" stroke-opacity=".5" stroke-width="3.4" stroke-linecap="round"/><use href="#pn-spiral" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray=".1 4.5" stroke-linecap="round" transform="translate(2 2)"/></symbol>' +
    '<symbol id="pn-folha" viewBox="0 0 120 120"><use href="#pn-leaf" style="fill:var(--f,#A3B496)"/><use href="#pn-leaf" fill="url(#pn-loops)"/><path d="M14 60H104" fill="none" stroke="#35282D" stroke-opacity=".22" stroke-width="2" stroke-dasharray="4 3.5" stroke-linecap="round"/></symbol>' +
    '<symbol id="pn-brilho" viewBox="0 0 24 24"><path d="M12 1.5c.8 5.6 4.9 9.7 10.5 10.5-5.6.8-9.7 4.9-10.5 10.5C11.2 16.9 7.1 12.8 1.5 12 7.1 11.2 11.2 7.1 12 1.5Z" style="fill:var(--b,#CBA46C)"/></symbol>' +
    '<symbol id="pn-buque" viewBox="0 0 300 300">' +
    '<g fill="none" stroke="#8FA382" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="7 5"><path d="M150 296C142 226 120 176 72 128"/><path d="M150 296C170 214 198 172 238 116"/><path d="M150 296C150 224 152 168 158 96"/></g>' +
    '<use href="#pn-folha" x="62" y="168" width="78" height="78" transform="rotate(-38 101 207)" style="--f:#A3B496"/>' +
    '<use href="#pn-folha" x="170" y="160" width="78" height="78" transform="rotate(-140 209 199)" style="--f:#8FA382"/>' +
    '<use href="#pn-folha" x="112" y="196" width="64" height="64" transform="rotate(-96 144 228)" style="--f:#B8C6AC"/>' +
    '<use href="#pn-folha" x="196" y="96" width="60" height="60" transform="rotate(-60 226 126)" style="--f:#A3B496"/>' +
    '<use href="#pn-rosa" x="22" y="58" width="104" height="104" style="--p:#D98A9D;--m:#743D51"/>' +
    '<use href="#pn-flor" x="112" y="22" width="96" height="96" style="--p:#F3C9D3;--m:#CBA46C"/>' +
    '<use href="#pn-rosa" x="196" y="52" width="82" height="82" style="--p:#743D51;--m:#3E1F2B"/>' +
    '<use href="#pn-flor" x="8" y="150" width="52" height="52" style="--p:#E9DCF0;--m:#CBA46C"/>' +
    '<use href="#pn-flor" x="236" y="150" width="46" height="46" style="--p:#FBE9EE;--m:#D98A9D"/>' +
    '<circle cx="104" cy="30" r="7" fill="#CBA46C"/><circle cx="92" cy="18" r="5" fill="#E2C79A"/><circle cx="276" cy="44" r="6" fill="#D98A9D"/>' +
    "</symbol>" +
    "</svg>";

  function deco(id, cls, style) {
    return '<svg class="deco ' + (cls || "") + '"' + (style ? ' style="' + style + '"' : "") + ' aria-hidden="true" focusable="false"><use href="#' + id + '"/></svg>';
  }
  function fio(cls) {
    return '<svg class="fio ' + (cls || "") + '" viewBox="0 0 600 80" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 50C80 10 140 70 220 40S360 0 420 34s120 40 180 6" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="7 6" stroke-linecap="round"/></svg>';
  }

  /* -------------------------------- imagens -------------------------- */
  function img(f, o) {
    o = o || {};
    if (!f) return "";
    if (typeof f === "string") f = { src: f };
    var attrs = 'src="' + esc(f.src) + '" alt="' + esc(f.alt || "") + '"';
    if (f.sm) attrs += ' srcset="' + esc(f.sm) + " 720w, " + esc(f.src) + ' 1440w" sizes="' + esc(o.sizes || "(max-width: 768px) 100vw, 50vw") + '"';
    attrs += o.eager ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"';
    attrs += ' decoding="async" onerror="this.onerror=null;this.removeAttribute(\'srcset\');this.closest(\'.ph\')&&this.closest(\'.ph\').classList.add(\'ph-erro\')"';
    return "<img " + attrs + (o.cls ? ' class="' + o.cls + '"' : "") + ">";
  }
  function ph(f, o) {
    o = o || {};
    if (!f) return "";
    var zoom = o.zoom ? ' data-zoom="' + esc(f.src) + '" data-caption="' + esc(o.caption || f.alt || "") + '" tabindex="0" role="button" aria-label="Ampliar imagem"' : "";
    return '<figure class="ph ' + (o.cls || "") + '"' + zoom + ">" + img(f, o) + (o.extra || "") + "</figure>";
  }

  /* -------------------------------- botões --------------------------- */
  function btn(texto, o) {
    o = o || {};
    var seta = o.comSeta ? ICON("seta", "btn-seta") : "";
    return '<a class="btn ' + (o.cls || "btn-verde") + '" href="' + esc(o.href || "#planos") + '"' + (o.attrs || "") + ">" +
      deco("pn-flor", "btn-flor", o.florStyle || "--p:#E8F5E9;--m:#FFE8A3") + "<span>" + esc(texto) + "</span>" + seta + "</a>";
  }
  function titulo(t, o) {
    o = o || {};
    return (o.eyebrow ? '<p class="eyebrow">' + esc(o.eyebrow) + "</p>" : "") + "<h2 class=\"titulo " + (o.cls || "") + '">' + hl(t) + "</h2>" + (o.sub ? '<p class="subtitulo">' + esc(o.sub) + "</p>" : "");
  }

  /* ============================== SEÇÕES ============================== */

  /* 0. BARRA NO TOPO COM AVISO PULSANTE */
  function barraAviso(ctx) {
    return '<aside class="barra-aviso" role="banner">' +
      '<div class="container barra-aviso-in">' +
      '<p class="barra-aviso-texto"><span class="barra-aviso-pulso">⏰ SOMENTE HOJE! NÃO PERCA!</span></p>' +
      '</div></aside>';
  }

  /* 1. HERO — duas colunas no desktop (conteúdo à esquerda, imagem grande à direita) e coluna única no celular */
  function hero(ctx) {
    var h = ctx.S.hero;
    return '<section class="hero" id="inicio" aria-labelledby="hero-titulo">' +
      '<div class="hero-textura" aria-hidden="true"></div>' +
      deco("pn-buque", "hero-buque hb-1") + deco("pn-buque", "hero-buque hb-2") +
      deco("pn-brilho", "brilho br-1") + deco("pn-brilho", "brilho br-2") + deco("pn-brilho", "brilho br-3") +
      '<div class="container hero-grid">' +
      '<div class="hero-conteudo">' +
      '<h1 class="hero-titulo rv" id="hero-titulo">' + hl(h.titulo) + "</h1>" +
      '<p class="hero-sub rv">' + esc(h.subtitulo) + "</p>" +
      '<div class="hero-cta rv">' + btn(h.botao, { cls: "btn-verde btn-xl", attrs: ' data-cta="hero"', florStyle: "--p:#E8F5E9;--m:#FFE8A3" }) + '<p class="microcopy">' + esc(h.microcopy) + "</p></div>" +
      "</div>" +
      '<div class="hero-visual rv">' +
      '<div class="hv-moldura" aria-hidden="true"></div>' +
      ph(h.imagem, { cls: "hv-main", eager: true, sizes: "(max-width: 900px) 92vw, 52vw" }) +
      "</div>" +
      "</div></section>";
  }

  /* 2. FAIXA DE BENEFÍCIOS */
  function beneficios(ctx) {
    var itens = ctx.S.beneficios.map(function (b, i) {
      return '<li class="rv" style="--d:' + i * 80 + 'ms"><span class="ben-ico">' + ICON(b.icone) + "</span><span>" + esc(b.texto) + "</span></li>";
    }).join("");
    return '<section class="faixa" aria-label="Benefícios"><div class="faixa-trama" aria-hidden="true"></div><ul class="container faixa-lista">' + itens + "</ul></section>";
  }

  /* 3. GALERIA — com setas para trocar de imagem ao clicar + fotos limpas + botão */
  function galeria(ctx) {
    var g = ctx.S.galeria;
    var cards = g.itens.map(function (it) {
      return '<div class="galeria-card">' +
        ph(it.imagem, { cls: "g-foto", zoom: true, caption: it.titulo, semTag: true, sizes: "(max-width: 768px) 80vw, 320px" }) +
        "</div>";
    }).join("");

    return '<section class="secao galeria" id="galeria" aria-labelledby="gal-t">' +
      '<div class="container">' +
      '<div class="cab rv">' + titulo(g.titulo, { sub: g.subtitulo }).replace("<h2", '<h2 id="gal-t"') + "</div>" +
      '<div class="galeria-track-wrap" aria-label="Galeria de peças bordadas">' +
      '<button class="gal-seta gal-seta-esq" data-gal-prev type="button" aria-label="Ver imagem anterior">' + ICON("esq") + '</button>' +
      '<div class="galeria-track" data-gal-track>' + cards + "</div>" +
      '<button class="gal-seta gal-seta-dir" data-gal-next type="button" aria-label="Ver próxima imagem">' + ICON("dir") + '</button>' +
      "</div>" +
      "</div></section>";
  }

  /* 4. ATELIÊ EM CASA */
  function atelie(ctx) {
    var a = ctx.S.atelie;
    return '<section class="secao atelie fundo-rosa" id="atelie" aria-labelledby="at-t">' +
      deco("pn-buque", "at-buque") +
      '<div class="container atelie-grid">' +
      '<div class="at-visual rv">' + ph(a.imagem, { cls: "at-foto", sizes: "(max-width: 900px) 92vw, 50vw" }) + '<div class="at-moldura" aria-hidden="true"></div>' + deco("pn-flor", "at-flor", "--p:#743D51;--m:#CBA46C") + "</div>" +
      '<div class="at-texto">' +
      '<div class="rv">' + titulo(a.titulo, { eyebrow: a.eyebrow || "Seu Ateliê em Casa 🌸" }).replace("<h2", '<h2 id="at-t"') + "</div>" +
      a.paragrafos.map(function (p) { return '<p class="rv">' + esc(p) + "</p>"; }).join("") +
      "</div></div></section>";
  }

  /* 4.1 NOVO CARROSSEL: ATELIÊ EM DETALHES */
  function mosaicoAtelie(ctx) {
    var m = ctx.S.mosaicoAtelie;
    if (!m || !m.itens || !m.itens.length) return "";

    var cards = m.itens.map(function (it, i) {
      return '<div class="mosaico-card" data-idx="' + i + '">' +
        '<div class="mosaico-quadro">' +
        ph(it.imagem, { cls: "mosaico-foto", zoom: true, caption: it.imagem.alt, sizes: "(max-width: 600px) 220px, (max-width: 900px) 250px, 280px" }) +
        '<div class="mosaico-moldura" aria-hidden="true">' +
        '<div class="mosaico-borda-ouro"></div>' +
        '<div class="mosaico-borda-rosa"></div>' +
        deco("pn-flor", "mosaico-flor mf-topo", "--p:#D98A9D;--m:#CBA46C") +
        deco("pn-flor", "mosaico-flor mf-base", "--p:#743D51;--m:#CBA46C") +
        '<div class="mosaico-brilho"></div>' +
        '</div>' +
        '</div>' +
        '</div>';
    }).join("");

    return '<section class="secao mosaico-secao fundo-creme" id="momentos-atelie" aria-labelledby="mos-t">' +
      '<style>' +
      '#momentos-atelie .mosaico-track-wrap{position:relative;width:100%;overflow:hidden;padding:20px 0 32px;cursor:grab;user-select:none;-webkit-user-select:none}' +
      '#momentos-atelie .mosaico-track{display:flex;gap:20px;width:max-content;animation:mosaico-deslizar 26s linear infinite;will-change:transform}' +
      '@keyframes mosaico-deslizar{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(-50%,0,0)}}' +
      '#momentos-atelie .mosaico-card{flex:0 0 220px;width:220px;transition:transform .4s cubic-bezier(0.16,1,0.3,1)}' +
      '@media(min-width:600px){#momentos-atelie .mosaico-card{flex:0 0 250px;width:250px}#momentos-atelie .mosaico-track{gap:24px;animation-duration:28s}}' +
      '@media(min-width:900px){#momentos-atelie .mosaico-card{flex:0 0 280px;width:280px}#momentos-atelie .mosaico-track{gap:28px;animation-duration:30s}}' +
      '#momentos-atelie .mosaico-card:nth-child(even) .mosaico-quadro{animation:mosaico-flutuar 4.8s ease-in-out infinite alternate}' +
      '#momentos-atelie .mosaico-card:nth-child(odd) .mosaico-quadro{animation:mosaico-flutuar 4.8s ease-in-out infinite alternate -2.4s}' +
      '@keyframes mosaico-flutuar{0%{transform:translateY(0)}100%{transform:translateY(-6px)}}' +
      '#momentos-atelie .mosaico-card:hover{transform:translateY(-8px) scale(1.025);z-index:5}' +
      '#momentos-atelie .mosaico-card:hover .mosaico-foto img{transform:scale(1.03)}' +
      '</style>' +
      '<div class="container">' +
      '<div class="cab rv">' + titulo(m.titulo, { eyebrow: m.eyebrow, sub: m.subtitulo }).replace("<h2", '<h2 id="mos-t"') + '</div>' +
      '</div>' +
      '<div class="mosaico-track-wrap" aria-label="Carrossel de fotos do ateliê">' +
      '<div class="mosaico-track" data-mosaico-track>' +
      cards + cards +
      '</div>' +
      '</div>' +
      '</section>';
  }

  /* 5. COMO FUNCIONA A TÉCNICA (sem o bloco de espaço para vídeo) */
  function etapas(ctx) {
    var e = ctx.S.etapas;
    var cards = e.itens.map(function (it, i) {
      return '<li class="etapa rv" style="--d:' + i * 100 + 'ms">' +
        '<div class="etapa-num"><span>' + pad2(i + 1) + "</span></div>" +
        '<div class="etapa-card">' + ph(it.imagem, { cls: "etapa-foto", sizes: "(max-width: 768px) 80vw, 25vw" }) +
        '<div class="etapa-corpo"><p class="etapa-rot">Etapa ' + (i + 1) + "</p><h3>" + esc(it.titulo) + "</h3><p>" + esc(it.texto) + "</p></div></div></li>";
    }).join("");

    var video = "";
    if (e.video && e.video.url) {
      if (e.video.tipo === "youtube") {
        var id = (e.video.url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{6,})/) || [])[1] || e.video.url;
        video = '<div class="video rv"><button class="video-capa" data-youtube="' + esc(id) + '" aria-label="Assistir vídeo demonstrativo">' +
          '<img src="' + esc(e.video.capa || "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg") + '" alt="Vídeo demonstrativo do Punch Needle" loading="lazy">' +
          '<span class="video-play">' + ICON("play") + "</span></button></div>";
      } else {
        video = '<div class="video rv"><video controls preload="none" playsinline' + (e.video.capa ? ' poster="' + esc(e.video.capa) + '"' : "") + '><source src="' + esc(e.video.url) + '" type="video/mp4"></video></div>';
      }
    }

    return '<section class="secao etapas" id="como-funciona" aria-labelledby="et-t"><div class="container">' +
      '<div class="cab rv">' + titulo(e.titulo, { eyebrow: "Como funciona a técnica" }).replace("<h2", '<h2 id="et-t"') + "</div>" +
      '<div class="etapas-wrap">' + fio("etapas-fio") + '<ol class="etapas-lista">' + cards + "</ol></div>" + video +
      "</div></section>";
  }

  /* 6. ANTES E DEPOIS — limpo, sem eyebrow, sem frase final, sem botão e sem aviso amarelo */
  function antesDepois(ctx) {
    var a = ctx.S.antesDepois;
    var itens = a.itens.map(function (it, i) {
      return (i ? '<li class="ad-seta" aria-hidden="true">' + ICON("seta") + "</li>" : "") +
        '<li class="ad-item rv" style="--d:' + i * 120 + 'ms">' +
        ph(it.imagem, { cls: "ad-foto", zoom: true, caption: it.rotulo + " — " + it.legenda, sizes: "(max-width: 768px) 90vw, 30vw" }) +
        '<p class="ad-rot"><span>' + esc(it.rotulo) + "</span>" + esc(it.legenda) + "</p></li>";
    }).join("");

    return '<section class="secao antes-depois fundo-lavanda" id="transformacao" aria-labelledby="ad-t"><div class="container">' +
      '<div class="cab rv">' + titulo(a.titulo).replace("<h2", '<h2 id="ad-t"') + "</div>" +
      '<ol class="ad-lista">' + itens + "</ol>" +
      "</div></section>";
  }

  /* 6.1 MENSAGENS REAIS DE ALUNAS NO WHATSAPP — carrossel horizontal com deslizamento ao passar o dedo */
  function mensagensAlunas(ctx) {
    var m = ctx.S.mensagensAlunas;
    if (!m || !m.itens || !m.itens.length) return "";

    var cards = m.itens.map(function (it, i) {
      return '<li class="whats-item rv" style="--d:' + i * 90 + 'ms">' +
        '<div class="whats-card">' +
        ph(it.imagem, { cls: "whats-foto", zoom: true, caption: it.imagem.alt || "Mensagem de aluna no WhatsApp", sizes: "(max-width: 600px) 290px, (max-width: 991px) 290px, 270px" }) +
        '<div class="whats-moldura" aria-hidden="true"></div>' +
        '</div></li>';
    }).join("");

    return '<section class="secao mensagens-alunas fundo-creme" id="depoimentos-alunas" aria-labelledby="msg-t">' +
      '<div class="container">' +
      '<div class="cab rv">' + titulo(m.titulo, { sub: m.subtitulo }).replace("<h2", '<h2 id="msg-t"') + "</div>" +
      '<div class="whats-carrossel-wrap" data-whats-carrossel>' +
      '<button class="whats-seta whats-seta-esq" data-whats-prev type="button" aria-label="Ver mensagem anterior">' + ICON("esq") + '</button>' +
      '<ul class="whats-track" data-whats-track>' + cards + "</ul>" +
      '<button class="whats-seta whats-seta-dir" data-whats-next type="button" aria-label="Ver próxima mensagem">' + ICON("dir") + '</button>' +
      '<div class="whats-dots" data-whats-dots aria-label="Navegar entre as mensagens"></div>' +
      "</div>" +
      "</div></section>";
  }

  /* 7. MÓDULOS — apenas os 4 módulos principais, sem os 2 cards extras e sem o botão */
  function modulos(ctx) {
    var m = ctx.S.modulos;
    var lista = m.itens.slice(0, 4); // Mantém exatamente 4 cards (remove os 2 últimos)
    var cards = lista.map(function (x, i) {
      return '<li class="mod rv" style="--d:' + (i % 2) * 90 + 'ms">' +
        '<div class="mod-topo"><span class="mod-ico">' + ICON(x.icone) + '</span><span class="mod-num">Módulo ' + pad2(i + 1) + "</span></div>" +
        "<h3>" + esc(x.titulo) + "</h3>" +
        '<ul class="mod-aulas">' + x.aulas.map(function (a) { return "<li>" + ICON("check") + "<span>" + esc(a) + "</span></li>"; }).join("") + "</ul>" +
        "</li>";
    }).join("");

    return '<section class="secao modulos" id="conteudo" aria-labelledby="mo-t"><div class="container">' +
      '<div class="cab rv">' + titulo(m.titulo, { eyebrow: m.eyebrow || "O que você vai aprender", sub: m.subtitulo }).replace("<h2", '<h2 id="mo-t"') + "</div>" +
      '<ol class="mod-grade mod-grade-4">' + cards + "</ol>" +
      "</div></section>";
  }

  /* 8. BÔNUS — 4 capas com novos livros em destaque e fundo transparente */
  function bonus(ctx) {
    var b = ctx.S.bonus;
    var cards = b.itens.map(function (x, i) {
      var tag = x.planos.length > 1 ? "Incluso nos dois planos" : "Incluso no Plano Completo";
      var imgHtml = "";
      if (x.imagem) {
        imgHtml = '<div class="bonus-livro-wrap">' +
          '<div class="bonus-livro-box">' +
          '<img src="' + esc(x.imagem.src) + '"' +
          (x.imagem.sm ? ' srcset="' + esc(x.imagem.sm) + ' 250w, ' + esc(x.imagem.src) + ' 500w" sizes="(max-width: 640px) 190px, (max-width: 1024px) 220px, 250px"' : '') +
          ' alt="' + esc(x.imagem.alt || x.titulo) + '" class="bonus-livro-img" loading="lazy" decoding="async">' +
          '<span class="bonus-livro-sombra" aria-hidden="true"></span>' +
          '</div></div>';
      }
      return '<li class="bonus-item rv" style="--d:' + i * 90 + 'ms">' +
        imgHtml +
        '<div class="bonus-txt"><span class="bonus-tag">' + esc(tag) + "</span><h3>" + esc(x.titulo) + "</h3><p>" + esc(x.descricao) + "</p></div></li>";
    }).join("");

    return '<section class="secao bonus fundo-creme" id="bonus" aria-labelledby="bo-t">' + deco("pn-buque", "bo-buque") +
      '<div class="container">' +
      '<div class="cab rv">' + titulo(b.titulo, { eyebrow: "Materiais bônus", sub: b.subtitulo }).replace("<h2", '<h2 id="bo-t"') + "</div>" +
      '<ul class="bonus-grade">' + cards + "</ul></div></section>";
  }

  /* 9. PLANOS — 2 cards claros e elegantes, SEM tabela comparativa e sem faixas amarelas */
  function planos(ctx) {
    var pl = ctx.S.planos;
    var lista = pl.itens;
    var pag = [ctx.S.pagamento.parcelamento, ctx.S.pagamento.metodos].filter(function (x) { return !vazio(x); });

    var cards = lista.map(function (p) {
      var v = preco(p.preco);
      var href = vazio(p.checkoutUrl) ? "#planos" : p.checkoutUrl;
      return '<li class="plano rv' + (p.destaque ? " plano-destaque" : "") + '">' +
        (p.destaque && p.faixa ? '<p class="plano-faixa">' + deco("pn-brilho", "pf-brilho") + "<span>" + esc(p.faixa) + "</span>" + deco("pn-brilho", "pf-brilho") + "</p>" : "") +
        '<div class="plano-in">' +
        '<p class="plano-rot">' + esc(p.rotulo) + "</p>" +
        '<h3 class="plano-nome">' + esc(p.nome) + "</h3>" +
        (!vazio(p.descricao) ? '<p class="plano-desc">' + esc(p.descricao) + "</p>" : "") +
        '<ul class="plano-lista">' + p.inclui.map(function (x) { return "<li>" + ICON("check") + "<span>" + esc(x) + "</span></li>"; }).join("") + "</ul>" +
        '<p class="plano-preco" aria-label="Preço: ' + esc(v.texto) + '"><span class="pp-moeda">R$</span><span class="pp-reais">' + v.reais + '</span><span class="pp-cent">,' + v.centavos + "</span></p>" +
        (pag.length ? '<p class="plano-pag">' + esc(pag.join(" · ")) + "</p>" : "") +
        btn(p.botao, { cls: "btn-verde btn-xl btn-bloco", href: href,
          attrs: ' data-checkout="' + esc(p.id) + '" data-valor="' + esc(p.preco) + '" data-nome="' + esc(p.nome) + '"' + (vazio(p.checkoutUrl) ? "" : ' rel="noopener" target="_blank"'),
          florStyle: "--p:#E8F5E9;--m:#FFE8A3" }) +
        '<div class="plano-seguranca"><img src="assets/img/seguranca-oferta.webp" alt="Compra 100% Segura - SSL - Formas de Pagamento" class="plano-seg-img" loading="lazy" decoding="async"></div>' +
        "</div></li>";
    }).join("");

    return '<section class="secao planos fundo-marsala" id="planos" aria-labelledby="pl-t">' + deco("pn-buque", "pl-buque pl-b1") + deco("pn-buque", "pl-buque pl-b2") +
      '<div class="container">' +
      '<div class="cab rv">' + titulo(pl.titulo, { eyebrow: "Escolha seu plano", sub: pl.subtitulo }).replace("<h2", '<h2 id="pl-t"') + "</div>" +
      '<ul class="planos-grade">' + cards + "</ul>" +
      "</div></section>";
  }

  /* 10. SEGURANÇA E GARANTIA (com selo oficial transparente 7 dias) */
  function seguranca(ctx) {
    var s = ctx.S.seguranca;
    var legal = preencher(ctx, s.textoLegal);
    var extra = !vazio(ctx.S.garantia.garantiaAdicional) ? '<p class="seg-extra">' + esc(ctx.S.garantia.garantiaAdicional) + "</p>" : "";

    return '<section class="secao seguranca fundo-branco" id="garantia" aria-labelledby="se-t"><div class="container seg-grid">' +
      '<div class="seg-selo rv">' +
      '<div class="selo-garantia-wrap">' +
      '<img src="assets/img/selo-garantia.png" srcset="assets/img/selo-garantia-sm.png 280w, assets/img/selo-garantia.png 500w" sizes="(max-width: 600px) 190px, 240px" alt="Selo de Garantia de 7 Dias" class="selo-garantia-img" loading="lazy" decoding="async">' +
      '</div>' +
      deco("pn-buque", "selo-buque") + "</div>" +
      '<div class="seg-texto"><div class="rv">' + titulo(s.titulo, { eyebrow: "Garantia e segurança" }).replace("<h2", '<h2 id="se-t"') + "</div>" +
      (legal ? '<p class="seg-legal rv">' + legal + "</p>" : "") + extra + "</div>" +
      "</div></section>";
  }

  /* 11. FAQ */
  function faq(ctx) {
    var f = ctx.S.faq;
    var vis = ctx.S.planos.itens;
    var desc = function (p) { return p.rotulo + " (" + preco(p.preco).texto + ") inclui: " + p.inclui.join(", ").toLowerCase() + "."; };
    ctx.calc.diferencaPlanos = vis.length > 1 ? vis.map(desc).join(" ") : "";
    ctx.calc.entregaFormato = ctx.S.entregaFormato || "O treinamento traz aulas práticas demonstrativas mostrando o passo a passo com visão próxima das mãos, além de moldes e materiais em PDF para download.";

    var itens = f.itens.map(function (q, i) {
      var r = preencher(ctx, q.r);
      return '<details class="faq-item rv"' + (i === 0 ? " open" : "") + '><summary><span>' + esc(q.p) + '</span><span class="faq-sinal">' + ICON("mais") + "</span></summary>" +
        '<div class="faq-resp"><p>' + r + "</p></div></details>";
    }).join("");

    var contato = !vazio(ctx.S.suporte.email) ? '<p class="faq-contato">Ainda com dúvidas? Escreva para <a href="mailto:' + esc(ctx.S.suporte.email) + '">' + esc(ctx.S.suporte.email) + "</a></p>" : "";

    return '<section class="secao faq fundo-branco" id="faq" aria-labelledby="fa-t"><div class="container estreito">' +
      '<div class="cab rv">' + titulo(f.titulo, { eyebrow: "Tire suas dúvidas" }).replace("<h2", '<h2 id="fa-t"') + "</div>" +
      '<div class="faq-lista">' + itens + "</div>" + contato + "</div></section>";
  }

  /* 12. CHAMADA FINAL */
  function ctaFinal(ctx) {
    var c = ctx.S.ctaFinal;
    return '<section class="cta-final" id="comecar" aria-labelledby="cf-t">' +
      '<div class="cf-trama" aria-hidden="true"></div>' + deco("pn-buque", "cf-buque cf-b1") + deco("pn-buque", "cf-buque cf-b2") +
      deco("pn-brilho", "brilho cf-br1") + deco("pn-brilho", "brilho cf-br2") +
      '<div class="container cf-grid">' +
      '<div class="cf-visual rv"><div class="cf-anel">' + ph(c.imagem, { cls: "cf-foto", sizes: "(max-width: 768px) 70vw, 420px" }) + "</div></div>" +
      '<div class="cf-texto"><h2 class="titulo rv" id="cf-t">' + hl(c.titulo) + '</h2><p class="rv">' + esc(c.subtitulo) + "</p></div>" +
      "</div></section>";
  }

  /* 13. CTA FIXO MOBILE (removido a pedido do usuário) */
  function stickyCta(ctx) {
    return "";
  }

  /* ============================ PÁGINA COMPLETA ================================ */
  function renderPagina(S, modoForcado) {
    var ctx = criarContexto(S, modoForcado);

    // Seções ativas conforme solicitado pelo usuário:
    var secoes = [
      barraAviso,   // 0. Topo da página com aviso "⏰ SOMENTE HOJE! NÃO PERCA!"
      hero,         // 1. Dobra de impacto (sem header, sem selos secundários)
      beneficios,   // 2. Faixa de benefícios vinho
      galeria,      // 3. Galeria animada deslizando para o lado
      atelie,       // 4. Seu ateliê em casa
      mosaicoAtelie,// 4.1 Carrossel horizontal contínuo com as 8 fotos em molduras elegantes
      etapas,       // 5. Como funciona a técnica (sem caixa de vídeo vazia)
      antesDepois,  // 6. Antes e depois direto nas imagens (sem frases/botão)
      mensagensAlunas, // 6.1 Prints de mensagens reais do WhatsApp das alunas
      modulos,      // 7. 4 módulos principais (sem os 2 cards extras e sem botão)
      bonus,        // 8. 4 capas de bônus 3D
      planos,       // 9. Os 2 planos comparados (sem tabela comparativo)
      seguranca,    // 10. Garantia 7 dias
      faq,          // 11. FAQ acordeão
      ctaFinal      // 12. Chamada final vinho/ouro
    ];

    var corpo = secoes.map(function (fn) { return fn(ctx); }).join("");
    var html = SPRITE + '<main id="conteudo-principal">' + corpo + "</main>";

    return { html: html, pendencias: [], modo: ctx.modo };
  }

  root.BR = { renderPagina: renderPagina, icon: ICON, esc: esc, preco: preco };
})(typeof window !== "undefined" ? window : globalThis);
