/* =====================================================================
   INTERAÇÕES — renderização, animações, galeria, lightbox, CTA fixo,
   checkout com UTMs, Meta Pixel com consentimento.
   ===================================================================== */
(function () {
  "use strict";
  var S = window.SITE, BR = window.BR, doc = document.documentElement;
  var reduz = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

  try {
    /* ------------------------------ render --------------------------- */
    var qs = new URLSearchParams(location.search);
    var modoURL = qs.has("publicado") ? "publicado" : qs.has("rascunho") ? "rascunho" : null;
    var pagina = document.body.getAttribute("data-pagina") || "index";
    var pre = doc.getAttribute("data-prerendered") === "true";
    if (!pre || modoURL) {
      var out = BR.renderPagina(S, modoURL);
      $("#app").innerHTML = out.html;
      if (out.pendencias.length && out.modo === "rascunho" && window.console) {
        console.info("[Bordado Russo] " + out.pendencias.length + " pendências antes de publicar:", out.pendencias);
      }
      if (pagina === "index") {
        document.title = S.seo.titulo;
        var md = $('meta[name="description"]'); if (md) md.setAttribute("content", S.seo.descricao);
      }
    }
    iniciar();
  } catch (erro) {
    doc.classList.remove("js");
    if (window.console) console.error(erro);
  }

  function iniciar() {
    revelar(); galeriaSetas(); whatsCarrossel(); mosaicoCarrossel(); carrosseis(); lightbox(); stickyCta(); checkout(); tilt(); videos(); rascunho(); pixel();
    $$("[data-ano]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ------------------- carrossel de mensagens whatsapp ---------------- */
  function whatsCarrossel() {
    var c = $("[data-whats-carrossel]");
    if (!c) return;
    var track = $("[data-whats-track]", c);
    var dots = $("[data-whats-dots]", c);
    var prev = $("[data-whats-prev]", c);
    var next = $("[data-whats-next]", c);
    var itens = $$(".whats-item", track);
    if (!track || !itens.length) return;

    if (dots) {
      dots.innerHTML = "";
      itens.forEach(function (_, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "whats-dot" + (i === 0 ? " ativo" : "");
        b.setAttribute("aria-label", "Ir para a mensagem " + (i + 1));
        b.addEventListener("click", function () { ir(i); });
        dots.appendChild(b);
      });
    }

    var botoes = dots ? $$(".whats-dot", dots) : [];

    function ativo() {
      var centro = track.scrollLeft + track.clientWidth / 2;
      var melhor = 0, dist = Infinity;
      itens.forEach(function (it, i) {
        var d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - centro);
        if (d < dist) { dist = d; melhor = i; }
      });
      return melhor;
    }

    function marcar() {
      var a = ativo();
      botoes.forEach(function (b, i) {
        b.classList.toggle("ativo", i === a);
        b.setAttribute("aria-current", i === a ? "true" : "false");
      });
    }

    function ir(i) {
      i = Math.max(0, Math.min(itens.length - 1, i));
      var it = itens[i];
      track.scrollTo({
        left: it.offsetLeft - (track.clientWidth - it.offsetWidth) / 2,
        behavior: "smooth"
      });
    }

    if (prev) {
      prev.addEventListener("click", function () {
        var a = ativo();
        ir(a <= 0 ? itens.length - 1 : a - 1);
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        var a = ativo();
        ir(a >= itens.length - 1 ? 0 : a + 1);
      });
    }

    var t;
    track.addEventListener("scroll", function () {
      clearTimeout(t);
      t = setTimeout(marcar, 50);
    }, { passive: true });

    marcar();
  }

  /* ------------------- carrossel contínuo do ateliê (mosaico) ---------- */
  function mosaicoCarrossel() {
    var wrap = $(".mosaico-track-wrap");
    var track = $("[data-mosaico-track]");
    if (!wrap || !track) return;

    var cards = $$(".mosaico-card", track);
    if (!cards.length) return;

    // Desativa a animação CSS pura para o JavaScript assumir com precisão e sem bloqueio de acessibilidade
    track.style.animation = "none";
    track.style.willChange = "transform";

    var pos = 0;
    var speed = 0.85; // velocidade elegante e contínua (~50px/segundo a 60fps)
    var pausado = false;
    var arrastando = false;
    var startX = 0;
    var currentX = 0;
    var animId = null;

    var metade = 0;
    function recalcular() {
      var n = Math.floor(cards.length / 2);
      if (n > 0 && cards[n] && cards[0]) {
        metade = cards[n].offsetLeft - cards[0].offsetLeft;
      }
      if (!metade || metade < 100) {
        metade = track.scrollWidth / 2;
      }
    }
    recalcular();
    window.addEventListener("resize", recalcular);
    window.addEventListener("load", recalcular);

    var ultimoTempo = null;
    function frame(agora) {
      if (!ultimoTempo) ultimoTempo = agora;
      var delta = agora - ultimoTempo;
      ultimoTempo = agora;

      var fator = Math.min(delta / 16.67, 3);

      if (!pausado && !arrastando) {
        if (metade <= 0) recalcular();
        if (metade > 0) {
          pos += speed * fator;
          if (pos >= metade) {
            pos -= metade;
          }
          track.style.transform = "translate3d(-" + pos.toFixed(2) + "px, 0, 0)";
        }
      }
      animId = requestAnimationFrame(frame);
    }
    animId = requestAnimationFrame(frame);

    // Pausar no hover suavemente (apenas desktop com mouse)
    track.addEventListener("mouseenter", function () { pausado = true; });
    track.addEventListener("mouseleave", function () { if (!arrastando) pausado = false; });

    // Suporte para arrasto com o dedo no celular (touch) e mouse no desktop
    function onStart(clientX) {
      arrastando = true;
      startX = clientX;
      currentX = clientX;
    }

    function onMove(clientX) {
      if (!arrastando) return;
      var diff = currentX - clientX;
      currentX = clientX;
      pos += diff;
      if (metade > 0) {
        while (pos < 0) pos += metade;
        while (pos >= metade) pos -= metade;
      }
      track.style.transform = "translate3d(-" + pos.toFixed(2) + "px, 0, 0)";
    }

    function onEnd() {
      if (!arrastando) return;
      arrastando = false;
      setTimeout(function () { pausado = false; }, 350);
    }

    wrap.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length === 1) onStart(e.touches[0].clientX);
    }, { passive: true });

    wrap.addEventListener("touchmove", function (e) {
      if (e.touches && e.touches.length === 1) onMove(e.touches[0].clientX);
    }, { passive: true });

    wrap.addEventListener("touchend", onEnd, { passive: true });
    wrap.addEventListener("touchcancel", onEnd, { passive: true });

    wrap.addEventListener("mousedown", function (e) {
      if (e.button === 0) {
        onStart(e.clientX);
        wrap.style.cursor = "grabbing";
        e.preventDefault();
      }
    });

    window.addEventListener("mousemove", function (e) {
      if (arrastando) onMove(e.clientX);
    });

    window.addEventListener("mouseup", function () {
      if (arrastando) {
        onEnd();
        wrap.style.cursor = "";
      }
    });
  }



  /* ------------------- setas de navegação da galeria ----------------- */
  function galeriaSetas() {
    var track = $("[data-gal-track]");
    var prev = $("[data-gal-prev]");
    var next = $("[data-gal-next]");
    if (!track || !prev || !next) return;

    function step() {
      var c = track.querySelector(".galeria-card");
      return c ? (c.offsetWidth + 20) : 320;
    }

    prev.addEventListener("click", function () {
      track.scrollBy({ left: -step(), behavior: "smooth" });
    });

    next.addEventListener("click", function () {
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 15) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: step(), behavior: "smooth" });
      }
    });
  }

  /* ------------------------- animações ao rolar ---------------------- */
  function revelar() {
    var els = $$(".rv");
    if (reduz || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
    requestAnimationFrame(function () { $$(".hero .rv").forEach(function (e) { e.classList.add("in"); }); });
  }

  /* ---------------------- carrossel (toque no celular) --------------- */
  function carrosseis() {
    $$("[data-carrossel]").forEach(function (c) {
      var track = $("[data-track]", c), dots = $("[data-dots]", c), itens = $$(":scope > li", track);
      if (!track || !itens.length) return;
      itens.forEach(function (_, i) {
        var b = document.createElement("button");
        b.type = "button"; b.setAttribute("aria-label", "Ir para a foto " + (i + 1));
        b.addEventListener("click", function () { ir(i); });
        dots.appendChild(b);
      });
      var botoes = $$("button", dots);
      function ativo() {
        var centro = track.scrollLeft + track.clientWidth / 2, melhor = 0, dist = Infinity;
        itens.forEach(function (it, i) {
          var d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - centro);
          if (d < dist) { dist = d; melhor = i; }
        });
        return melhor;
      }
      function marcar() { var a = ativo(); botoes.forEach(function (b, i) { b.setAttribute("aria-current", i === a ? "true" : "false"); }); }
      function ir(i) {
        i = Math.max(0, Math.min(itens.length - 1, i));
        var it = itens[i];
        track.scrollTo({ left: it.offsetLeft - (track.clientWidth - it.offsetWidth) / 2, behavior: reduz ? "auto" : "smooth" });
      }
      var t; track.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(marcar, 60); }, { passive: true });
      $("[data-prev]", c).addEventListener("click", function () { ir(ativo() - 1); });
      $("[data-next]", c).addEventListener("click", function () { ir(ativo() + 1); });
      marcar();
    });
  }

  /* ------------------------------ lightbox --------------------------- */
  function lightbox() {
    var alvos = $$("[data-zoom]");
    if (!alvos.length) return;
    var lb = document.createElement("div");
    lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Imagem ampliada");
    lb.innerHTML = '<button class="lb-btn lb-fechar" aria-label="Fechar">' + BR.icon("fechar") + "</button>" +
      '<button class="lb-btn lb-prev" aria-label="Imagem anterior">' + BR.icon("esq") + "</button>" +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lb-btn lb-next" aria-label="Próxima imagem">' + BR.icon("dir") + "</button>";
    document.body.appendChild(lb);
    var im = $("img", lb), cap = $("figcaption", lb), grupo = [], idx = 0, origem = null;
    function mostrar(i) {
      idx = (i + grupo.length) % grupo.length;
      var el = grupo[idx];
      im.src = el.getAttribute("data-zoom"); im.alt = el.getAttribute("data-caption") || "";
      cap.textContent = el.getAttribute("data-caption") || "";
      var multi = grupo.length > 1;
      $(".lb-prev", lb).hidden = !multi; $(".lb-next", lb).hidden = !multi;
    }
    function abrir(el) {
      origem = el;
      var sec = el.closest("section") || document.body;
      grupo = $$("[data-zoom]", sec);
      mostrar(grupo.indexOf(el));
      lb.classList.add("on"); document.body.style.overflow = "hidden";
      $(".lb-fechar", lb).focus();
    }
    function fechar() { lb.classList.remove("on"); document.body.style.overflow = ""; if (origem) origem.focus(); }
    alvos.forEach(function (el) {
      el.addEventListener("click", function () { abrir(el); });
      el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(el); } });
    });
    $(".lb-fechar", lb).addEventListener("click", fechar);
    $(".lb-prev", lb).addEventListener("click", function () { mostrar(idx - 1); });
    $(".lb-next", lb).addEventListener("click", function () { mostrar(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) fechar(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("on")) return;
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowLeft") mostrar(idx - 1);
      if (e.key === "ArrowRight") mostrar(idx + 1);
      if (e.key === "Tab") { // mantém o foco dentro do lightbox
        var f = $$("button:not([hidden])", lb), pri = f[0], ult = f[f.length - 1];
        if (e.shiftKey && document.activeElement === pri) { e.preventDefault(); ult.focus(); }
        else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
      }
    });
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50 && grupo.length > 1) mostrar(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* -------------------------- CTA fixo no celular -------------------- */
  function stickyCta() {
    var bar = $("[data-sticky]"), hero = $(".hero"), planos = $("#planos"), final = $(".cta-final");
    if (!bar || !hero || !("IntersectionObserver" in window)) return;
    var passouHero = false, vendoOferta = false;
    function atualizar() {
      var on = passouHero && !vendoOferta;
      bar.classList.toggle("on", on); bar.setAttribute("aria-hidden", on ? "false" : "true");
      var a = $("a", bar); if (a) a.tabIndex = on ? 0 : -1;
    }
    new IntersectionObserver(function (en) { passouHero = !en[0].isIntersecting && en[0].boundingClientRect.top < 0; atualizar(); }).observe(hero);
    var vis = new Map();
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { vis.set(e.target, e.isIntersecting); });
      vendoOferta = Array.from(vis.values()).some(Boolean); atualizar();
    }, { threshold: 0.05 });
    [planos, final].forEach(function (el) { if (el) io.observe(el); });
  }

  /* ------------------- checkout: UTMs + evento do Pixel -------------- */
  function checkout() {
    var repassar = [];
    qs.forEach(function (v, k) { if (/^(utm_|src$|sck$|xcod$|fbclid$|gclid$)/i.test(k)) repassar.push([k, v]); });
    $$("[data-checkout]").forEach(function (a) {
      var href = a.getAttribute("href") || "";
      if (a.getAttribute("aria-disabled") === "true" || href.charAt(0) === "#") {
        a.addEventListener("click", function (e) { e.preventDefault(); aviso("Checkout deste plano ainda não configurado (planos[].checkoutUrl no config.js)."); });
        return;
      }
      if (repassar.length) {
        try {
          var u = new URL(href, location.href);
          repassar.forEach(function (p) { if (!u.searchParams.has(p[0])) u.searchParams.set(p[0], p[1]); });
          a.href = u.toString();
        } catch (e) { /* link inválido: mantém o original */ }
      }
      a.addEventListener("click", function () {
        rastrear("InitiateCheckout", { content_name: a.getAttribute("data-nome"), content_ids: [a.getAttribute("data-checkout")], value: Number(a.getAttribute("data-valor")) || 0, currency: "BRL" });
      });
    });
  }
  function aviso(msg) {
    var t = document.createElement("div");
    t.setAttribute("role", "status");
    t.style.cssText = "position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:95;max-width:min(92vw,460px);padding:12px 18px;border-radius:14px;background:#35282D;color:#fff;font-size:.85rem;box-shadow:0 14px 40px -10px rgba(0,0,0,.5)";
    t.textContent = msg; document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3600);
  }

  /* ----------------------- profundidade nos bônus -------------------- */
  function tilt() {
    if (reduz || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    $$("[data-tilt]").forEach(function (el) {
      var livro = $(".livro-3d", el);
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        livro.style.setProperty("--ry", (14 + x * 18).toFixed(1) + "deg");
        livro.style.setProperty("--rx", (-y * 12).toFixed(1) + "deg");
      });
      el.addEventListener("pointerleave", function () { livro.style.removeProperty("--ry"); livro.style.removeProperty("--rx"); });
    });
  }

  /* --------------------- vídeo do YouTube sob demanda ---------------- */
  function videos() {
    $$("[data-youtube]").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = document.createElement("iframe");
        f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(b.getAttribute("data-youtube")) + "?autoplay=1&rel=0";
        f.title = "Vídeo demonstrativo do Punch Needle"; f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true;
        b.replaceWith(f);
      });
    });
  }

  /* ---------------------------- painel rascunho ---------------------- */
  function rascunho() {
    var bt = $("[data-rascunho-toggle]"); if (!bt) return;
    var painel = $(".rascunho-painel");
    bt.addEventListener("click", function () {
      var abrir = painel.hidden; painel.hidden = !abrir; bt.setAttribute("aria-expanded", abrir ? "true" : "false");
    });
  }

  /* ------------------ Meta Pixel (somente com consentimento) --------- */
  var pixelPronto = !!(window.fbq);
  function rastrear(evento, dados) { if (window.fbq) window.fbq("track", evento, dados || {}); }
  function carregarPixel() {
    if (pixelPronto) return;
    /* eslint-disable */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */
    window.fbq("init", S.metaPixel.id);
    window.fbq("track", "PageView");
    pixelPronto = true;
    if (pagina === "index") rastrear("ViewContent", { content_name: S.produto.nome, content_type: "product" });
  }
  function pixel() {
    if (window.fbq) {
      pixelPronto = true;
      if (pagina === "index") rastrear("ViewContent", { content_name: S.produto.nome, content_type: "product" });
      return;
    }
    var cfg = S.metaPixel || {};
    if (!cfg.id) return;
    var CHAVE = "br-consentimento";
    var escolha = null; try { escolha = localStorage.getItem(CHAVE); } catch (e) {}
    // link para rever a escolha
    var nav = $(".rp-links");
    if (nav) {
      var l = document.createElement("a"); l.href = "#"; l.textContent = "Preferências de cookies";
      l.addEventListener("click", function (e) { e.preventDefault(); try { localStorage.removeItem(CHAVE); } catch (er) {} location.reload(); });
      nav.appendChild(l);
    }
    if (!cfg.exigirConsentimento || escolha === "aceito") { carregarPixel(); return; }
    if (escolha === "recusado") return;
    var box = document.createElement("div");
    box.className = "consent"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Consentimento de cookies");
    box.innerHTML = "<p>Usamos cookies e tecnologias de medição (como o Meta Pixel) para entender o desempenho dos nossos anúncios. Você decide se aceita.</p>" +
      '<div class="consent-acoes"><button class="consent-recusar" type="button">Recusar</button><button class="consent-aceitar" type="button">Aceitar</button></div>';
    document.body.appendChild(box);
    function decidir(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} box.remove(); if (v === "aceito") carregarPixel(); }
    $(".consent-aceitar", box).addEventListener("click", function () { decidir("aceito"); });
    $(".consent-recusar", box).addEventListener("click", function () { decidir("recusado"); });
  }
})();
