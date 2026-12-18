// Junta tudo num único index.html que funciona offline. Uso: node build.js
const fs = require('fs'), p = require('path'), d = __dirname, r = f => fs.readFileSync(p.join(d, f), 'utf8');
let h = r('pagina.tpl');
h = h.replace('/*CSS*/', () => r('style.css'));
h = h.replace('/*THREE*/', () => r('three.r187.min.js').replace(/<\/script/g, '<\\/script'));
h = h.replace('/*APP*/', () => ['data.js', 'data2.js', 'scene.js', 'board3d.js', 'exp.js', 'exp2.js', 'demo.js', 'app.js'].map(r).join('\n').replace(/<\/script/g, '<\\/script'));
const out = p.join(d, process.argv[2] || '../index.html');
fs.writeFileSync(out, h); console.log(out, (h.length / 1024 | 0) + ' KB');
