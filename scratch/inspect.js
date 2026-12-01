const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

console.log('--- ALL BUTTONS IN INDEX.HTML ---');
const btnRegex = /<a[^>]+class=["'][^"']*btn[^"']*["'][^>]*>[\s\S]*?<\/a>/gi;
let match;
let count = 0;
while ((match = btnRegex.exec(html)) !== null) {
  count++;
  console.log(`[Button ${count}]`);
  console.log(match[0].trim());
  console.log('---------------------------');
}

console.log('--- HERO SECTION SNIPPET ---');
const heroMatch = html.match(/<section[^>]+hero[^>]*>[\s\S]*?<\/section>/i);
if (heroMatch) {
  console.log(heroMatch[0].substring(0, 1000));
}

console.log('--- GARANTIA SECTION SNIPPET ---');
const garantiaMatch = html.match(/<section[^>]+garantia[^>]*>[\s\S]*?<\/section>/i);
if (garantiaMatch) {
  console.log(garantiaMatch[0]);
}
