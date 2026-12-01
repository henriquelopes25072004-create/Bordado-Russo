const fs = require('fs');
const path = require('path');

const pixelCode = `  <!-- Meta Pixel Code -->
  <script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '1018255581167680');
  fbq('track', 'PageView');
  </script>
  <noscript><img height="1" width="1" style="display:none"
  src="https://www.facebook.com/tr?id=1018255581167680&ev=PageView&noscript=1"
  /></noscript>
  <!-- End Meta Pixel Code -->
</head>`;

// 1. Update index.html
let html = fs.readFileSync('index.html', 'utf8');
if (!html.includes('1018255581167680')) {
  html = html.replace('</head>', pixelCode);
  fs.writeFileSync('index.html', html, 'utf8');
  console.log('✔ Pixel added to index.html');
} else {
  console.log('Pixel already in index.html');
}

// 2. Update js/app.js to ensure seamless compatibility
let app = fs.readFileSync('js/app.js', 'utf8');
if (app.includes('var pixelPronto = false;')) {
  app = app.replace(
    'var pixelPronto = false;\n  function rastrear(evento, dados) { if (pixelPronto && window.fbq) window.fbq("track", evento, dados || {}); }',
    'var pixelPronto = !!(window.fbq);\n  function rastrear(evento, dados) { if (window.fbq) window.fbq("track", evento, dados || {}); }'
  );
  
  app = app.replace(
    'function pixel() {\n    var cfg = S.metaPixel || {};\n    if (!cfg.id) return;',
    'function pixel() {\n    if (window.fbq) {\n      pixelPronto = true;\n      if (pagina === "index") rastrear("ViewContent", { content_name: S.produto.nome, content_type: "product" });\n      return;\n    }\n    var cfg = S.metaPixel || {};\n    if (!cfg.id) return;'
  );
  fs.writeFileSync('js/app.js', app, 'utf8');
  console.log('✔ app.js updated to coordinate with head pixel and track InitiateCheckout');
}
