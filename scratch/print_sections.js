const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const startPlanos = html.indexOf('id="planos"');
const endPlanos = html.indexOf('</section>', startPlanos);
console.log('--- PLANOS SECTION HTML ---');
console.log(html.substring(startPlanos, endPlanos));

const startGar = html.indexOf('id="garantia"');
const endGar = html.indexOf('</section>', startGar);
console.log('\n--- GARANTIA SECTION HTML ---');
console.log(html.substring(startGar, endGar));
