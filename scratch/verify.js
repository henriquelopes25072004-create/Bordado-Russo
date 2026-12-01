const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('css/styles.css', 'utf8');

console.log('=== VERIFICATION OF ALL REQUIREMENTS ===');

// 1. Headline and Subheadline
const expectedHeadline = 'Transforme Fios e Tecidos em Peças <span class="hl hl-rosa">Decorativas</span> e Faça <span class="hl hl-vinho">Renda Extra</span> com Essa Arte em Casa!';
const hasHeadline = html.includes(expectedHeadline) || html.includes('Transforme Fios e Tecidos em Peças') && html.includes('Faça') && html.includes('Renda Extra') && html.includes('com Essa Arte em Casa!');
console.log('1. Headline matched:', hasHeadline);

const expectedSub = 'Descubra como dominar essa arte do zero e criar peças com acabamento de luxo usando poucas ferramentas.';
const hasSub = html.includes(expectedSub);
console.log('1. Subheadline matched:', hasSub);

// 2. Buttons: 3 buttons, all green (btn-verde), no arrow (btn-seta)
const btnMatches = html.match(/<a[^>]+class=["'][^"']*btn[^"']*["'][^>]*>[\s\S]*?<\/a>/gi) || [];
console.log('2. Total buttons found:', btnMatches.length);
btnMatches.forEach((b, i) => {
  const isVerde = b.includes('btn-verde');
  const hasSeta = b.includes('btn-seta');
  console.log(`   Button ${i+1}: isVerde=${isVerde}, hasSeta=${hasSeta}`);
});

// 3. Plan items alignment
const hasPlanoLeftInCss = css.includes('.plano { position: relative; display: flex; flex-direction: column; border-radius: 30px; background: #fff; border: 1px solid rgba(116, 61, 81, .14); box-shadow: var(--sombra); text-align: left; }');
console.log('3. .plano text-align: left in CSS:', hasPlanoLeftInCss);

const hasPlanoInLeft = css.includes('.plano-in { display: flex; flex-direction: column; align-items: stretch; flex: 1; padding: 32px 28px 28px; text-align: left; }');
console.log('3. .plano-in align-items: stretch and text-align: left:', hasPlanoInLeft);

const hasPlanoListaLeft = css.includes('.plano-lista li { display: flex; align-items: flex-start; justify-content: flex-start;');
console.log('3. .plano-lista li left-aligned:', hasPlanoListaLeft);

// 4. Garantia text alignment
const hasSegTextoInCss = css.includes('.seg-texto {') && css.includes('text-align: justify;');
console.log('4. .seg-texto and justified text in CSS:', hasSegTextoInCss);

console.log('=== END VERIFICATION ===');
