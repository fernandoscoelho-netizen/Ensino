import {Mundo} from '../src/mundo.js';
const G=[0,0,1],R=[1,0,0];const w=new Mundo();w.trafego=.8;w.autoPeoes=false;
for(const [nome,T,sb,ft] of [['normal',60,G,R],['verdes',120,G,G],['recupera',120,G,R]]){if(nome!=='recupera')w.novaMedicao();const a0=w.m.acidentes,p0=w.m.passaram;let prim=null,sob=0;for(let i=0;i<T*30;i++){w.sinais(sb,ft,[1,0]);w.passo(1/30);if(prim===null&&w.m.acidentes>a0)prim=(i/30).toFixed(1);
 for(const a of w.carros)for(const b of w.carros)if(a.id<b.id&&(a.v>.3||b.v>.3))for(const p of a.pts)for(const q of b.pts)if(Math.hypot(p[0]-q[0],p[1]-q[1])<1.2)sob++;}
 console.log(nome,'acidentes',w.m.acidentes-a0,'primeiro aos',prim,'passaram',w.m.passaram-p0,'fantasmas',w.m.colisoes,'sobreposições',sob,'presos',w.carros.filter(c=>c.esp>60&&c.r.g=='SB').length,w.eventos.map(e=>e.tipo).slice(0,5).join())}
