import {compile,Placa,ErroC} from '../src/vm.js';
const run=(src,ms=2000,io={})=>{let o='';let w=[];const p=compile(src);const b=new Placa(p,{read:()=>null,analog:()=>500,serial:s=>o+=s,warn:m=>w.push(m),...io});for(let t=0;t<ms*1000;t+=16667)b.run(t);return{o,w,b,p}};
let falhas=0;const T=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))falhas++;return console.log(JSON.stringify(a)===JSON.stringify(b)?'ok  ':'FALHA',n,JSON.stringify(a)===JSON.stringify(b)?'':JSON.stringify(a)+' != '+JSON.stringify(b));};
const body=(x,g='')=>run(`${g}\nvoid setup(){Serial.begin(9600);\n${x}\n}\nvoid loop(){}`).o;
T('arit',body('Serial.println(7/2); Serial.println(7/2.0); Serial.println(-7%3); int a=32767; a++; Serial.println(a); Serial.print(1000*60); '),'3\n3.50\n-1\n-32768\n-5536');
T('for',body('for(int i=0;i<3;i++){ if(i==1) continue; Serial.print(i);} int k=0; while(true){ if(++k>4) break;} Serial.print(k); do k--; while(k>2); Serial.print(k);'),'0252');
T('array',body('for(int i=0;i<3;i++) Serial.print(v[i]*2); v[1]+=5; v[2]++; Serial.print(v[1]); Serial.print(v[2]); Serial.print(m[1][2]); Serial.print(sizeof(v)/sizeof(v[0]));','int v[]={1,2,3}; const int m[2][3]={{1,2,3},{4,5,6}};'),'2467463');
T('func',body('Serial.print(soma(2,3)); Serial.print(fat(5)); p(v,2);','int v[2]={8,9}; int soma(int a,int b){return a+b;} long fat(int n){ if(n<2) return 1; return n*fat(n-1);} void p(int x[], int n){ for(int i=0;i<n;i++) Serial.print(x[i]); }'),'512089');
T('switch',body('for(int i=0;i<4;i++){ switch(i){ case A: Serial.print("a"); break; case B: Serial.print("b"); case 2: Serial.print("c"); break; default: Serial.print("d"); } }','enum E {A,B}; E e = A;'),'abccd');
T('logic',body('Serial.print((f() || g()) && !false); Serial.print(1>2 ? 5 : 6); Serial.print(3 & 1 | 4); bool q = 5; Serial.print(q);','bool f(){Serial.print("f");return false;} bool g(){Serial.print("g");return true;}'),'fg1651');
T('string',body('String s="Olá "; s += 5; Serial.print(s + "!" + 2.5); Serial.print(s.length()); Serial.print(255,HEX); char c=\'A\'; Serial.print(c); Serial.print(\'b\');'.replace(',HEX',',16')),'Olá 5!2.505FFAb');
T('static',body('c();c();c();','void c(){ static int n=10; n++; Serial.print(n);}'),'111213');
T('define',body('Serial.print(X*Y); Serial.print(Z);','#define X 4\n#define Y 5 // abc\n#define Z "ok"'),'20ok');
T('scope',body('int i=9; for(int i=0;i<2;i++){ int j=i; Serial.print(j);} Serial.print(i); { int i=3; Serial.print(i);} unsigned long t=40000; Serial.print(t*2); Serial.print(map(512,0,1023,0,100)); Serial.print(constrain(300,0,255));'),'01938000050255');
T('forstep',body('int a=0; for(int i=0,j=5; i<j; i++,j--) a+=j; Serial.print(a); for(int i=0;i<2;i=i+soma(0,1)) Serial.print(i);','int soma(int a,int b){return a+b;}'),'1201');
T('for sem cond',body('int n=0; for(;;){ n++; if(n==3) break; } Serial.print(n);'),'3');
const r=run('void setup(){pinMode(13,OUTPUT);Serial.begin(9600);} void loop(){digitalWrite(13,HIGH);delay(500);digitalWrite(13,LOW);delay(500);Serial.println(millis());}',3500);console.log(r.o.replace(/\n/g,' '));
const E=(n,src)=>{try{const q=compile(src);console.log('--',n,'| avisos:',q.warnings.map(w=>w.line+': '+w.m).join(' / ')||'nenhum')}catch(e){if(!(e instanceof ErroC))throw e;console.log('ERRO',n,'| L'+e.line,e.message)}};
const L='\nvoid loop() {\n}\n';
E('sem ;','void setup() {\n  pinMode(2, OUTPUT)\n  digitalWrite(2, HIGH);\n}'+L);
E('maiusc','void setup() {\n  digitalwrite(2, HIGH);\n}'+L);
E('nao decl','void setup() {\n  verde = 3;\n}'+L);
E('typo','int verde=2;\nvoid setup() {\n  digitalWrite(Verde, 1);\n}'+L);
E('sem }','void setup() {\n  if (1) {\n  delay(1);\n}'+L);
E('= em if','int a;\nvoid setup() {\n  if (a = 1) {}\n  if (a == 1);\n  a == 2;\n  int t = millis();\n  int g = 60000;\n}'+L);
E('sem loop','void setup() {\n}\nvoid Loop(){}');
E('args','void setup() {\n  digitalWrite(2);\n}'+L);
E('acento','int botão = 2;\nvoid setup() {\n}'+L);
E('else','void setup() {\n  if (1);\n  { }\n  else { }\n}'+L);
E('for ,','void setup() {\n  for (int i=0, i<3, i++) { }\n}'+L);
E('const','const int A=1;\nvoid setup() {\n  A = 2;\n}'+L);
E('fora','void setup() {\n}\n digitalWrite(2,HIGH);'+L);
E('par','void setup() {\n  if (digitalRead(2) == 1 {\n }\n}'+L);
for(const s of ['int v[3]; void setup(){ for(int i=0;i<=3;i++) v[i]=i; } void loop(){}','void f(){f();} void setup(){f();} void loop(){}','int z; void setup(){ z=5/z; } void loop(){}']){const r=run(s,100);console.log(r.b.err)}
let t0=Date.now();const b=run('long n; void setup(){} void loop(){ n++; if(n%3==0) n+=2; }',3000).b;console.log('passos',b.steps,Date.now()-t0,'ms');

if(falhas){console.error(falhas+' testes falharam');process.exit(1);}
