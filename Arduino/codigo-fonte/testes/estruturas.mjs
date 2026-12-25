// Testes das novas construções do compilador: struct, char[], strlen, Servo, LCD, pulseIn e avisos.
import { compile, Placa, ErroC } from '../src/vm.js';
let falhas = 0;
const run = (src, ms = 2000, io = {}) => { let o = ''; const w = []; const p = compile(src); const b = new Placa(p, { read: () => null, analog: () => 500, serial: s => (o += s), warn: m => w.push(m), error: e => w.push('ERRO ' + e.m), ...io }); for (let t = 0; t < ms * 1000; t += 16667) b.run(t); return { o, w, b, p }; };
const T = (n, a, b) => { const ok = JSON.stringify(a) === JSON.stringify(b); if (!ok) falhas++; console.log(ok ? 'ok  ' : 'FALHA', n, ok ? '' : JSON.stringify(a) + ' != ' + JSON.stringify(b)); };
const body = (x, g = '', io) => run(`${g}\nvoid setup(){Serial.begin(9600);\n${x}\n}\nvoid loop(){}`, 500, io);
const E = (n, src, esperado) => { try { const q = compile(src); const a = q.warnings.map(w => w.m).join(' / '); const ok = esperado ? a.includes(esperado) : true; if (!ok) falhas++; console.log(ok ? 'ok  ' : 'FALHA', n, '| avisos:', a || 'nenhum'); } catch (e) { if (!(e instanceof ErroC)) throw e; const ok = esperado && e.message.includes(esperado); if (!ok) falhas++; console.log(ok ? 'ok  ' : 'FALHA', n, '| L' + e.line, e.message); } };
const S = 'struct Fase { int sb; int ft; unsigned long dur; };\n';
T('struct campos', body('Fase f = {2, 0, 8000}; f.ft = 1; f.dur += 500; f.sb++; Serial.print(f.sb); Serial.print(f.ft); Serial.print(f.dur);', S).o, '318500');
T('struct array', body('for (int i = 0; i < N; i++) Serial.print(plano[i].sb * 10 + plano[i].ft); Serial.print(sizeof(plano) / sizeof(plano[0])); plano[1].dur = 7; Serial.print(plano[1].dur);', S + 'Fase plano[] = {{2,0,8000},{1,0,3000},{0,2,6000}};\nconst int N = 3;').o, '2010237');
T('struct cópia', body('Fase a = {1, 2, 3}; Fase b = a; b.sb = 9; Serial.print(a.sb); Serial.print(b.sb); Fase c; c = b; c.ft = 7; Serial.print(b.ft); Serial.print(c.ft); Serial.print(c.dur);', S).o, '19273');
T('struct função', body('Fase f = cria(5); mostra(f); Serial.print(f.sb);', S + 'Fase cria(int x) { Fase r = {x, x + 1, 100}; return r; }\nvoid mostra(Fase q) { q.sb = 0; Serial.print(q.ft); }').o, '65');
T('struct static', body('conta(); conta(); conta();', S + 'void conta() { static Fase s; s.sb++; Serial.print(s.sb); }').o, '123');
T('struct sem valores', body('Fase z[2]; z[0].sb = 4; Serial.print(z[1].sb); Serial.print(z[0].sb);', S).o, '04');
T('char[] texto', body('Serial.print(msg); Serial.print(strlen(msg)); msg[0] = \'E\'; Serial.println(msg); Serial.print(sizeof(msg));', 'char msg[] = "ESPERE";').o, 'ESPERE6ESPERE\n7');
T('String métodos', body('String s = "Porto"; Serial.print(s.length()); Serial.print(strlen(s));').o, '55');
T('struct com String', body('Rua r = {"Sa da Bandeira", 3}; Serial.print(r.nome); Serial.print(r.faixas);', 'struct Rua { String nome; int faixas; };').o, 'Sa da Bandeira3');
// LCD
{ const r = run('#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27, 16, 2);\nvoid setup(){ lcd.init(); lcd.backlight(); lcd.setCursor(0, 1); lcd.print("Faltam "); lcd.print(7); lcd.print(\'s\'); lcd.setCursor(0,0); lcd.print(2.5); }\nvoid loop(){}', 500);
  T('lcd texto', r.b.lcd.l, ['2.50            ', 'Faltam 7s       ']); T('lcd sem avisos', r.w, []); }
{ const r = run('#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27, 16, 2);\nvoid setup(){ lcd.init(); lcd.print("ola"); }\nvoid loop(){}', 300); T('lcd sem luz avisa', r.w.some(m => m.includes('backlight')), true); }
E('lcd sem include', 'LiquidCrystal_I2C lcd(0x27, 16, 2);\nvoid setup(){}\nvoid loop(){}', '#include <LiquidCrystal_I2C.h>');
E('lcd sem args', '#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd;\nvoid setup(){}\nvoid loop(){}', 'endereço');
E('lcd método errado', '#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27,16,2);\nvoid setup(){ lcd.escreve(1); }\nvoid loop(){}', 'não tem o método');
// Servo
{ const r = run('#include <Servo.h>\nServo b;\nvoid setup(){ b.attach(13); b.write(30); }\nvoid loop(){ delay(1000); b.write(b.read() + 10); }', 2500); T('servo', [r.b.servo(13), r.w.length], [50, 0]); }
{ const r = run('#include <Servo.h>\nServo b;\nvoid setup(){ b.write(30); }\nvoid loop(){}', 300); T('servo sem attach avisa', r.w.some(m => m.includes('attach')), true); }
E('servo sem include', 'Servo b;\nvoid setup(){}\nvoid loop(){}', '#include <Servo.h>');
// pulseIn com HC-SR04 imaginário no pino 16 (A2), disparo no 13
{ const io = { pulse: (p, n, b) => { if (p !== 16) return null; const q = b.pulsos[13]; if (!q || b.t - q.fim > 2000 || q.fim - q.ini < 10) return { espera: 0, dur: Infinity, aviso: 'sem disparo' }; return { espera: 450, dur: 120 * 58 }; } };
  const src = 'void setup(){ Serial.begin(9600); pinMode(13, OUTPUT); pinMode(A2, INPUT); }\nlong mede(){ digitalWrite(13, LOW); delayMicroseconds(2); digitalWrite(13, HIGH); delayMicroseconds(10); digitalWrite(13, LOW); unsigned long d = pulseIn(A2, HIGH, 30000UL); return d / 58; }\nvoid loop(){ Serial.println(mede()); delay(500); }';
  const r = run(src, 1200, io); T('pulseIn', r.o.split('\n')[0], '120'); const r2 = run(src.replace('digitalWrite(13, HIGH);', ''), 600, io); T('pulseIn sem disparo', [r2.o.split('\n')[0], r2.w.includes('sem disparo')], ['0', true]); }
// avisos de tipos
E('transbordo', 'void setup(){ unsigned long t = 60 * 1000; }\nvoid loop(){}', 'transborda');
E('sem transbordo UL', 'void setup(){ unsigned long t = 60 * 1000UL; long x = 3 * 1000; }\nvoid loop(){}', '');
E('divisão inteira', 'void setup(){ int a = 7; int b = 2; float m = a / b; }\nvoid loop(){}', 'casas decimais');
// erros claros
E('struct sem ;', 'struct P { int x; }\nvoid setup(){}\nvoid loop(){}', 'depois da chaveta }');
E('campo inexistente', S + 'void setup(){ Fase f; f.verde = 1; }\nvoid loop(){}', 'não tem nenhum campo chamado "verde"');
E('struct em conta', S + 'void setup(){ Fase a, b; if (a == b) {} }\nvoid loop(){}', 'structs');
E('struct imprimir', S + 'void setup(){ Serial.begin(9600); Fase a; Serial.print(a); }\nvoid loop(){}', 'struct inteira');
E('struct valores a mais', S + 'void setup(){ Fase a = {1,2,3,4}; }\nvoid loop(){}', 'só tem 3 campos');
E('texto não cabe', 'char m[4] = "ESPERE";\nvoid setup(){}\nvoid loop(){}', 'precisa de 7 posições');
E('typedef', 'typedef struct { int x; } P;\nvoid setup(){}\nvoid loop(){}', 'typedef');
E('struct dentro de função', 'void setup(){ struct P { int x; }; }\nvoid loop(){}', 'fora das funções');
E('include mal escrito', '#include Servo.h\nvoid setup(){}\nvoid loop(){}', '#include <Servo.h>');
console.log(falhas ? `${falhas} FALHA(S)` : 'tudo ok');
