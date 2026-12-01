const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

console.log('--- HERO ---');
const heroStart = html.indexOf('class="hero-titulo');
console.log(html.substring(heroStart, heroStart + 500));

console.log('\n--- ALL 3 BUTTONS ---');
const btnRegex = /<a[^>]+class=["'][^"']*btn[^"']*["'][^>]*>[\s\S]*?<\/a>/gi;
let m;
let count = 0;
while ((m = btnRegex.exec(html)) !== null) {
  count++;
  console.log(`[Button ${count}]`);
  console.log(m[0]);
}

console.log('\n--- GARANTIA ---');
const garStart = html.indexOf('id="garantia"');
console.log(html.substring(garStart, garStart + 800));
