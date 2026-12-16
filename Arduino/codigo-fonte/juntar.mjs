// Junta a página, o código e as letras num único ficheiro: ../index.html
import { readFileSync, writeFileSync } from 'node:fs';
const letras = readFileSync('fontes/fontes.css', 'utf8').replace(/url\(([^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${readFileSync('fontes/' + f).toString('base64')})`);
const codigo = readFileSync('app.js', 'utf8').replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const troca = (t, a, b) => { if (!t.includes(a)) throw new Error('Não encontrei ' + a); return t.replace(a, () => b); };
let p = readFileSync('src/pagina.txt', 'utf8');
p = troca(p, '<link rel="stylesheet" href="fontes/fontes.css">', `<style>${letras}</style>`);
p = troca(p, '<script src="app.js"></script>', `<script>${codigo}</script>`);
writeFileSync('../index.html', p);
