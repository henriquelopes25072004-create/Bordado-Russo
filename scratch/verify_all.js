const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('css/styles.css', 'utf8');

console.log('=== VERIFYING USER REQUIREMENTS ===');

// 1. Headline
const expectedHeadlinePart = 'Domine o Bordado Russo, Transforme Fios e Tecidos em Peças de';
const hasHeadline = html.includes(expectedHeadlinePart) && html.includes('Alto Valor') && html.includes('Lucre') && html.includes('Sem Sair de Casa!');
console.log('1. Headline matched:', hasHeadline);

// 2. Phrase removal
const hasPhrase47 = html.includes('Para ir além: mais projetos, acabamento e materiais de apoio');
console.log('2. Phrase 47,90 is REMOVED:', !hasPhrase47);

const hasPhrase27 = html.includes('Para conhecer a técnica e fazer suas primeiras flores.');
console.log('3. Phrase 27,90 is REMOVED:', !hasPhrase27);

// 3. Plan 10,00
const hasPrice10 = html.includes('Preço: R$ 10,00') && html.includes('>10</span><span class="pp-cent">,00</span>');
console.log('4. Plan 10,00 price present:', hasPrice10);

const hasPrice27 = html.includes('27,90');
console.log('5. Old price 27,90 is GONE:', !hasPrice27);

// 4. Button for complete plan
const hasButtonCompleta = html.includes('Quero o plano Completa');
console.log('6. Button text "Quero o plano Completa" present:', hasButtonCompleta);

// 5. Order of elements in plans: lista BEFORE preco
const essencialIdxLista = html.indexOf('<ul class="plano-lista">');
const essencialIdxPreco = html.indexOf('class="plano-preco"', essencialIdxLista);
console.log('7. In Essencial, lista appears BEFORE preco:', essencialIdxPreco > essencialIdxLista);

const completoIdxLista = html.indexOf('<ul class="plano-lista">', essencialIdxPreco);
const completoIdxPreco = html.indexOf('class="plano-preco"', completoIdxLista);
console.log('8. In Completo, lista appears BEFORE preco:', completoIdxPreco > completoIdxLista);

// 6. CSS checks
const priceCentered = css.includes('.plano-preco { display: flex; align-items: flex-start; justify-content: center;');
console.log('9. Price centered in CSS:', priceCentered);

const segTituloCentered = css.includes('.seg-texto .titulo {\n  text-align: center;');
console.log('10. Garantia title centered in CSS:', segTituloCentered);

const btnNoWrap = css.includes('.plano .btn { white-space: nowrap;');
console.log('11. Plan button nowrap in CSS:', btnNoWrap);

console.log('=== END VERIFICATION ===');
