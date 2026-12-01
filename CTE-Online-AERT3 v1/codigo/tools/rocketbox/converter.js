const puppeteer = require('/tmp/tools/node_modules/puppeteer-core'); const fs = require('fs');
(async () => { const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
 const p = await b.newPage(); p.on('console', m => { if (m.type()==='error') console.log('C:', m.text().slice(0,200)); });
 await p.goto('http://localhost:8765/conv.html');
 const [av, pref, pa, out] = process.argv.slice(2);
 const r = await p.evaluate((a, b, c) => converter(a, b, c, 6), av, pref, pa);
 fs.writeFileSync(out, Buffer.from(r.b64, 'base64')); console.log(out, fs.statSync(out).size, r.info);
 await b.close(); })();
