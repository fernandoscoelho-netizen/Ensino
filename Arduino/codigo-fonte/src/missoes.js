// Percurso de aprendizagem: cada missão tem código inicial e critérios verificados enquanto o programa corre.
const CAB = `// Sá da Bandeira (SB)
const int SB_VERMELHO = 2;
const int SB_AMARELO  = 3;
const int SB_VERDE    = 4;
`;
const CAB2 = CAB + `// Fernandes Tomás (FT)
const int FT_VERMELHO = 5;
const int FT_AMARELO  = 6;
const int FT_VERDE    = 7;
`;
const ARR = `const int SB[3] = {2, 3, 4};   // vermelho, amarelo, verde
const int FT[3] = {5, 6, 7};
const int PEAO_VERMELHO = 8;
const int PEAO_VERDE    = 9;
`;
const LUZES = `
// sb e ft: 0 = vermelho, 1 = amarelo, 2 = verde
// peao: 0 = vermelho, 1 = verde
void luzes(int sb, int ft, int peao) {
  for (int i = 0; i < 3; i++) {
    digitalWrite(SB[i], i == sb);
    digitalWrite(FT[i], i == ft);
  }
  digitalWrite(PEAO_VERMELHO, peao == 0);
  digitalWrite(PEAO_VERDE, peao == 1);
}
`;
const SETUP = extra => `
void setup() {
  for (int pino = 2; pino <= 9; pino++) {
    pinMode(pino, OUTPUT);
  }
${extra}}
`;

/* ---- ajudas para os critérios ---- */
const segs = (s, t) => [...s.hist, { a: s.a, t0: s.t0, t1: t, atual: true }].filter(x => x.t1 - x.t0 > .06 || x.atual);
const dur = x => x.t1 - x.t0;
function ciclos(s, t) { // sequências verde → amarelo → vermelho completas
  const g = segs(s, t), out = [];
  for (let i = 0; i + 3 < g.length; i++) if (g[i].a === 'G' && g[i + 1].a === 'Y' && g[i + 2].a === 'R') out.push({ g: dur(g[i]), y: dur(g[i + 1]), r: dur(g[i + 2]), t0: g[i].t0, t1: g[i + 2].t1 });
  return out;
}
const amareloOk = (s, t) => { const c = ciclos(s, t); return c.length && c.every(x => x.y >= 2.5 && x.y <= 5); };
function margem(m) { // menor tempo com tudo vermelho entre o fim de uma rua e o verde da outra
  let min = Infinity; const A = segs(m.sb, m.t), B = segs(m.ft, m.t);
  for (const [X, Y] of [[A, B], [B, A]]) for (const g of X) if (g.a === 'G') { const antes = Y.filter(y => /[GY]/.test(y.a) && y.t0 < g.t0).pop(); if (antes) min = Math.min(min, g.t0 - antes.t1); }
  return min;
}
const fora = m => m.conflitos + m.peaoPerigo + m.acidentes > 0;
const seguro = { t: 'Nunca há passagem simultânea nas duas ruas', f: c => (fora(c.m.m) ? 'x' : c.T > 20 && ciclos(c.m.sb, c.t).length + ciclos(c.m.ft, c.t).length >= 2) };
const ciclo2 = { t: 'As duas ruas completam verde, amarelo e vermelho', f: c => ciclos(c.m.sb, c.t).length >= 1 && ciclos(c.m.ft, c.t).length >= 1 };
const verdesP = c => segs(c.m.pe, c.t).filter(x => x.a === 'G');
const servido = (c, quem) => verdesP(c).filter(g => c.m.pressoes.some(p => (!quem || p.quem === quem) && p.t < g.t0 && g.t0 - p.t < 70)).length;

export const MISSOES = [
  {
    id: 'm1', nome: 'Acender o cruzamento', conceito: 'Variáveis, constantes, pinMode e digitalWrite', trafego: .5,
    texto: 'O semáforo está apagado e cada condutor passa quando pode. Dá verde à Rua de Sá da Bandeira e vermelho à Rua de Fernandes Tomás.',
    dica: 'O setup() corre uma só vez. Primeiro configura o pino com pinMode(pino, OUTPUT); depois liga-o com digitalWrite(pino, HIGH).',
    codigo: CAB2 + `
void setup() {
  pinMode(SB_VERDE, OUTPUT);
  digitalWrite(SB_VERDE, HIGH);

  // Falta o vermelho da Rua de Fernandes Tomás:

}

void loop() {

}
`,
    criterios: [
      { t: 'Verde aceso em Sá da Bandeira, e só o verde', f: c => c.m.sb.a === 'G' && c.t - c.m.sb.t0 > 2 },
      { t: 'Vermelho aceso em Fernandes Tomás, e só o vermelho', f: c => c.m.ft.a === 'R' && c.t - c.m.ft.t0 > 2 },
      { t: 'Os pinos usados estão configurados como saída', f: c => c.T > 2 && !c.b.warned.size && c.b.mode[4] === 1 && c.b.mode[5] === 1 },
    ],
  },
  {
    id: 'm2', nome: 'Verde, amarelo, vermelho', conceito: 'Sequência, delay e o ciclo loop()', trafego: .6,
    texto: 'Faz o ciclo completo de Sá da Bandeira: verde durante 8 s, amarelo 3 s e vermelho 6 s. Fernandes Tomás fica sempre no vermelho.',
    dica: 'delay() recebe milissegundos: 1 s são 1000 ms. Antes de acender uma cor, apaga a anterior com LOW.',
    codigo: CAB2 + `
void setup() {
  pinMode(SB_VERMELHO, OUTPUT);
  pinMode(SB_AMARELO, OUTPUT);
  pinMode(SB_VERDE, OUTPUT);
  pinMode(FT_VERMELHO, OUTPUT);
  digitalWrite(FT_VERMELHO, HIGH);
}

void loop() {
  // verde durante 8 segundos
  digitalWrite(SB_VERMELHO, LOW);
  digitalWrite(SB_VERDE, HIGH);
  delay(8000);

  // amarelo durante 3 segundos


  // vermelho durante 6 segundos

}
`,
    criterios: [
      { t: 'Verde durante pelo menos 5 s', f: c => segs(c.m.sb, c.t).some(x => x.a === 'G' && dur(x) >= 5) },
      { t: 'Depois do verde vem o amarelo, entre 2,5 e 5 s', f: c => (c.m.m.semAmarelo ? 'x' : amareloOk(c.m.sb, c.t)) },
      { t: 'Vermelho durante pelo menos 4 s e volta ao verde', f: c => ciclos(c.m.sb, c.t).some(x => x.r >= 4) },
      { t: 'Nunca há duas cores acesas ao mesmo tempo', f: c => (segs(c.m.sb, c.t).some(x => x.a === 'M') ? 'x' : ciclos(c.m.sb, c.t).length >= 1) },
    ],
  },
  {
    id: 'm3', nome: 'Duas ruas, um cruzamento', conceito: 'Algoritmo, fases e tempo de segurança', trafego: .8,
    texto: 'Agora as duas ruas alternam. Entre o vermelho de uma e o verde da outra deixa tudo a vermelho pelo menos 1 s, para o cruzamento esvaziar.',
    dica: 'Desenha primeiro as fases no papel: SB verde, SB amarelo, tudo vermelho, FT verde, FT amarelo, tudo vermelho. Cada fase termina com um delay().',
    codigo: CAB2 + `
void setup() {
  pinMode(SB_VERMELHO, OUTPUT);
  pinMode(SB_AMARELO, OUTPUT);
  pinMode(SB_VERDE, OUTPUT);
  pinMode(FT_VERMELHO, OUTPUT);
  pinMode(FT_AMARELO, OUTPUT);
  pinMode(FT_VERDE, OUTPUT);
}

void loop() {
  // Fase 1: SB verde, FT vermelho
  digitalWrite(FT_VERMELHO, HIGH);
  digitalWrite(SB_VERMELHO, LOW);
  digitalWrite(SB_VERDE, HIGH);
  delay(8000);

  // Fase 2: SB amarelo

  // Fase 3: tudo vermelho

  // Fase 4: FT verde

  // Fase 5: FT amarelo

  // Fase 6: tudo vermelho

}
`,
    criterios: [ciclo2, seguro,
      { t: 'Amarelo entre 2,5 e 5 s nas duas ruas', f: c => (c.m.m.semAmarelo ? 'x' : amareloOk(c.m.sb, c.t) && amareloOk(c.m.ft, c.t)) },
      { t: 'Pelo menos 1 s com tudo a vermelho entre as ruas', f: c => { const g = margem(c.m); return g === Infinity ? false : g < .9 ? 'x' : ciclos(c.m.sb, c.t).length >= 1 && ciclos(c.m.ft, c.t).length >= 1; } },
    ],
  },
  {
    id: 'm4', nome: 'Uma função para cada coisa', conceito: 'Funções e parâmetros', trafego: .8,
    texto: 'O programa da missão 3 repete muito código. Escreve uma função que receba o estado das duas ruas e acenda as luzes certas, e usa-a em todas as fases.',
    dica: 'Uma comparação como sb == 2 vale 1 (HIGH) quando é verdadeira e 0 (LOW) quando é falsa. Por isso podes escrevê-la dentro do digitalWrite().',
    codigo: CAB2 + `
// 0 = vermelho, 1 = amarelo, 2 = verde
void luzes(int sb, int ft) {
  digitalWrite(SB_VERMELHO, sb == 0);
  digitalWrite(SB_AMARELO,  sb == 1);
  digitalWrite(SB_VERDE,    sb == 2);

  // Faz o mesmo para Fernandes Tomás:

}

void setup() {
  pinMode(SB_VERMELHO, OUTPUT);
  pinMode(SB_AMARELO, OUTPUT);
  pinMode(SB_VERDE, OUTPUT);
  pinMode(FT_VERMELHO, OUTPUT);
  pinMode(FT_AMARELO, OUTPUT);
  pinMode(FT_VERDE, OUTPUT);
}

void loop() {
  luzes(2, 0);   // SB verde
  delay(8000);

  // Faltam as outras cinco fases

}
`,
    criterios: [
      { t: 'Há uma função tua com parâmetros, chamada 4 ou mais vezes', f: c => c.x.own.some(f => f.params > 0 && (c.x.calls[f.name] || 0) >= 4) },
      { t: 'O loop() já não usa digitalWrite diretamente', f: c => !/digitalWrite/.test((/void\s+loop\s*\([^)]*\)\s*\{([\s\S]*)/.exec(c.x.src) || ['', ''])[1].split(/\n\}/)[0]) },
      ciclo2, seguro,
    ],
  },
  {
    id: 'm5', nome: 'Arrays e ciclos for', conceito: 'Arrays, índices e repetição com for', trafego: .8,
    texto: 'Seis constantes para seis LEDs é muito. Guarda os pinos de cada rua num array e percorre-o com um for.',
    dica: 'Num array de 3 posições, os índices vão de 0 a 2. Se usares i <= 3, sais fora do array e o simulador avisa-te.',
    codigo: `const int SB[3] = {2, 3, 4};   // vermelho, amarelo, verde
const int FT[3] = {5, 6, 7};

// 0 = vermelho, 1 = amarelo, 2 = verde
void luzes(int sb, int ft) {
  // Percorre as 3 posições com um for
  // e acende só a que tem índice igual a sb (ou a ft)

}

void setup() {
  for (int pino = 2; pino <= 7; pino++) {
    pinMode(pino, OUTPUT);
  }
}

void loop() {
  luzes(2, 0);  delay(8000);   // SB verde
  luzes(1, 0);  delay(3000);   // SB amarelo
  luzes(0, 0);  delay(1500);   // tudo vermelho
  luzes(0, 2);  delay(6000);   // FT verde
  luzes(0, 1);  delay(3000);   // FT amarelo
  luzes(0, 0);  delay(1500);   // tudo vermelho
}
`,
    criterios: [
      { t: 'Os pinos estão em arrays', f: c => c.x.arrays >= 2 },
      { t: 'Há um digitalWrite dentro de um ciclo', f: c => c.x.dwInFor >= 1 },
      ciclo2, seguro,
    ],
  },
  {
    id: 'm6', nome: 'Peões com sinal sonoro', conceito: 'tone, noTone e ciclos dentro de fases', trafego: .8,
    texto: 'Junta uma fase para os peões: todos os carros no vermelho e o boneco verde durante pelo menos 7 s. O besouro no pino 11 apita nessa fase, para ajudar quem não vê.',
    dica: 'tone(11, 880, 150) toca durante 150 ms. Um for com tone() e delay(500) faz o apito intermitente e, ao mesmo tempo, conta o tempo da fase.',
    codigo: ARR + 'const int BESOURO = 11;\n' + LUZES + SETUP('') + `
void loop() {
  luzes(2, 0, 0);  delay(8000);
  luzes(1, 0, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
  luzes(0, 2, 0);  delay(6000);
  luzes(0, 1, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);

  // Fase dos peões: verde durante 7 s ou mais, com apitos


  // Antes de voltar aos carros, dá tempo para acabarem de atravessar

}
`,
    criterios: [
      { t: 'Verde dos peões durante pelo menos 7 s', f: c => verdesP(c).some(x => dur(x) >= 6.8) },
      { t: 'O besouro apita durante o verde dos peões', f: c => c.ac.bip >= 4 },
      { t: 'O besouro está calado no resto do tempo', f: c => (c.ac.ruido > .5 ? 'x' : verdesP(c).some(x => !x.atual)) },
      { t: 'Todos os carros têm vermelho na fase dos peões', f: c => (c.m.m.peaoPerigo ? 'x' : verdesP(c).some(x => !x.atual)) },
      seguro,
    ],
  },
  {
    id: 'm7', nome: 'O botão dos peões', conceito: 'digitalRead, INPUT_PULLUP, if e variáveis bool', trafego: .8, semAuto: true,
    texto: 'Parar os carros sem haver peões é desperdício. A fase dos peões só deve acontecer quando alguém carrega no botão, ligado entre o pino 10 e o GND.',
    dica: 'Com INPUT_PULLUP a lógica fica invertida: solto lê HIGH, premido lê LOW. Enquanto o programa está num delay() não lê nada, por isso mantém o botão premido. Na missão 9 resolves isso.',
    codigo: ARR + 'const int BOTAO = 10;\nconst int BESOURO = 11;\nbool pedido = false;\n' + LUZES + SETUP('  // Configura o botão com INPUT_PULLUP\n\n') + `
void loop() {
  luzes(2, 0, 0);  delay(8000);
  luzes(1, 0, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
  luzes(0, 2, 0);  delay(6000);
  luzes(0, 1, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);

  // Se o botão estiver premido, guarda o pedido


  // Se houver pedido, faz a fase dos peões e limpa o pedido

}
`,
    criterios: [
      { t: 'O botão está configurado com INPUT_PULLUP', f: c => c.b.mode[10] === 2 },
      { t: 'Sem pedido, um ciclo completo sem fase de peões', f: c => (verdesP(c).some(g => !c.m.pressoes.some(p => p.t < g.t0 && g.t0 - p.t < 90)) ? 'x' : ciclos(c.m.ft, c.t).some(k => !verdesP(c).some(g => g.t0 > k.t0 && g.t0 < k.t1))) },
      { t: 'Com o botão premido, os peões recebem verde', f: c => servido(c) >= 1 && verdesP(c).some(x => dur(x) >= 4) },
      { t: 'Todos os carros têm vermelho na fase dos peões', f: c => (c.m.m.peaoPerigo ? 'x' : verdesP(c).some(x => !x.atual)) },
      seguro,
    ],
  },
  {
    id: 'm8', nome: 'Modo noturno', conceito: 'analogRead, limiar e if / else', trafego: .5, semAuto: true,
    texto: 'De noite há pouco trânsito. Quando o sensor de luz (A0) fica abaixo de 250, os dois semáforos passam a amarelo intermitente e os dos peões apagam-se. De dia, tudo volta ao normal.',
    dica: 'analogRead() devolve de 0 a 1023. Imprime o valor no monitor e mexe no cursor da luz: assim vês porque é que 250 é um bom limite.',
    codigo: ARR + 'const int SENSOR_LUZ = A0;\nconst int LIMITE_NOITE = 250;\n' + LUZES + `
void apagaTudo() {
  luzes(-1, -1, -1);   // nenhum índice é igual a -1
}
` + SETUP('  Serial.begin(9600);\n') + `
void cicloDeDia() {
  luzes(2, 0, 0);  delay(6000);
  luzes(1, 0, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
  luzes(0, 2, 0);  delay(5000);
  luzes(0, 1, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
}

void loop() {
  int luz = analogRead(SENSOR_LUZ);
  Serial.println(luz);

  // Se for noite, pisca o amarelo; senão, faz o ciclo de dia
  cicloDeDia();
}
`,
    criterios: [
      { t: 'De dia, as duas ruas fazem o ciclo completo', f: c => c.ac.dia > 5 && ciclos(c.m.sb, c.t).length >= 1 && ciclos(c.m.ft, c.t).length >= 1 },
      { t: 'De noite, as duas ruas piscam em amarelo', f: c => c.ac.pisca > 4 },
      { t: 'De noite, os semáforos dos peões estão apagados', f: c => c.ac.peNoite > 4 },
      { t: 'Quando volta o dia, o ciclo recomeça', f: c => c.ac.volta },
      { t: 'Nunca há passagem simultânea nas duas ruas', f: c => (fora(c.m.m) ? 'x' : c.ac.pisca > 4) },
    ],
  },
  {
    id: 'm9', nome: 'Programar sem delay', conceito: 'millis, unsigned long e código que não bloqueia', trafego: .8, semAuto: true,
    texto: 'Um peão carrega e larga em 0,1 s, e o programa tem de dar por isso em qualquer momento. Troca o delay() por millis(): em cada volta do loop() lês o botão e verificas se já é hora de mudar de fase.',
    dica: 'Guarda em "inicio" o instante em que a fase começou. Se millis() - inicio for maior ou igual à duração da fase, passa à seguinte e atualiza "inicio".',
    codigo: ARR + `const int BOTAO = 10;
bool pedido = false;
int fase = 0;
unsigned long inicio = 0;

// duração de cada fase, em milissegundos
const unsigned long DURACAO[8] = {8000, 3000, 1500, 6000, 3000, 1500, 8000, 3000};
` + LUZES + `
void mostraFase() {
  if (fase == 0) luzes(2, 0, 0);
  if (fase == 1) luzes(1, 0, 0);
  if (fase == 2) luzes(0, 0, 0);
  if (fase == 3) luzes(0, 2, 0);
  if (fase == 4) luzes(0, 1, 0);
  if (fase == 5) luzes(0, 0, 0);
  if (fase == 6) luzes(0, 0, 1);   // peões
  if (fase == 7) luzes(0, 0, 0);
}
` + SETUP('  pinMode(BOTAO, INPUT_PULLUP);\n  mostraFase();\n') + `
void loop() {
  // 1. Se o botão estiver premido, guarda o pedido


  // 2. Se a duração da fase já passou, avança para a seguinte.
  //    Depois da fase 5: vai para a 6 se houver pedido, senão volta à 0.
  //    Depois da fase 7: volta à 0. Ao entrar na 6, limpa o pedido.

}
`,
    criterios: [
      { t: 'O programa usa millis() e não usa delay()', f: c => (c.x.builtins.delay ? 'x' : !!c.x.builtins.millis) },
      { t: 'Um toque rápido no botão é sempre servido (2 vezes)', f: c => servido(c, 'utilizador') >= 2 },
      { t: 'Sem pedido não há verde para os peões', f: c => { const g = verdesP(c); return g.some((x, i) => !c.m.pressoes.some(p => p.t <= x.t0 && p.t >= (i ? g[i - 1].t0 : 0))) ? 'x' : g.length >= 1; } },
      ciclo2, seguro,
    ],
  },
  {
    id: 'm10', nome: 'Bolhão inteligente', conceito: 'Máquina de estados com enum e switch', trafego: .9, ft: .2, pPeao: .12,
    texto: 'Projeto final. Sá da Bandeira fica no verde e só cede quando chega um carro a Fernandes Tomás (detetor no pino 12, HIGH com carro) ou quando há um pedido de peões. Escreve uma máquina de estados e tenta baixar o tempo médio de espera.',
    dica: 'Cada estado responde a duas perguntas: que luzes mostro e o que me faz sair daqui? Desenha o diagrama antes de escrever o switch.',
    codigo: ARR + `const int BOTAO   = 10;
const int DETETOR = 12;

enum Estado { SB_VERDE, SB_AMARELO, LIMPA_1, FT_VERDE, FT_AMARELO, LIMPA_2, PEOES, LIMPA_3 };
Estado estado = SB_VERDE;
unsigned long inicio = 0;
bool pedido = false;
` + LUZES + `
void muda(Estado novo) {
  estado = novo;
  inicio = millis();
}
` + SETUP('  pinMode(BOTAO, INPUT_PULLUP);\n  pinMode(DETETOR, INPUT);\n') + `
void loop() {
  if (digitalRead(BOTAO) == LOW) pedido = true;
  bool carro = digitalRead(DETETOR) == HIGH;
  unsigned long tempo = millis() - inicio;

  switch (estado) {
    case SB_VERDE:
      luzes(2, 0, 0);
      // Mínimo de 8 s. Depois, só sai se houver carro ou pedido.

      break;

    case SB_AMARELO:
      luzes(1, 0, 0);
      if (tempo >= 3000) muda(LIMPA_1);
      break;

    // Faltam os outros estados

  }
}
`,
    criterios: [
      { t: 'O programa usa enum e switch, sem delay()', f: c => (c.x.builtins.delay ? 'x' : c.x.enums > 0 && c.x.switches > 0) },
      { t: 'Sá da Bandeira mantém o verde quando não há pedidos (12 s ou mais)', f: c => segs(c.m.sb, c.t).some(x => x.a === 'G' && dur(x) >= 12) },
      { t: 'Fernandes Tomás recebe verde quando há carros à espera', f: c => c.ac.ftCom >= 1 },
      { t: 'Os peões recebem verde depois de um pedido', f: c => servido(c) >= 1 },
      { t: 'Três minutos sem situações de perigo', f: c => (fora(c.m.m) || c.m.m.semAmarelo ? 'x' : c.T >= 180 && ciclos(c.m.ft, c.t).length >= 1) },
    ],
  },
  {
    id: 'livre', nome: 'Projeto livre', conceito: 'Tudo o que já sabes', trafego: .8,
    texto: 'Sem guião. Experimenta, por exemplo: verde regulado pelo potenciómetro (A1), contagem decrescente no monitor, apito cada vez mais rápido no fim do verde, ou uma onda de prioridade para os autocarros.',
    dica: 'Copia para aqui o teu melhor código e muda uma coisa de cada vez.',
    codigo: ARR + `const int BOTAO = 10;
const int BESOURO = 11;
` + LUZES + SETUP('  pinMode(BOTAO, INPUT_PULLUP);\n  Serial.begin(9600);\n') + `
void loop() {
  int verde = map(analogRead(A1), 0, 1023, 5, 20);   // 5 a 20 segundos
  Serial.print("Verde de Sá da Bandeira: ");
  Serial.print(verde);
  Serial.println(" s");

  luzes(2, 0, 0);  delay(verde * 1000UL);
  luzes(1, 0, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
  luzes(0, 2, 0);  delay(6000);
  luzes(0, 1, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
}
`,
    criterios: [],
  },
];

export class Avaliador {
  constructor(mi, mundo, placa, prog) { this.mi = mi; this.m = mundo; this.b = placa; this.x = prog.facts; this.ac = { bip: 0, ruido: 0, dia: 0, pisca: 0, peNoite: 0, volta: false, ftCom: 0 }; this.st = mi.criterios.map(() => 0); this.ab = false; this.det = -99; this.fa = 'O'; this.ok = false; }
  passo(dt, luz, buzz) {
    const { m, ac } = this, t = m.t;
    if (buzz && !this.ab && m.pe.a === 'G') ac.bip++; if (buzz && m.pe.a !== 'G') ac.ruido += dt; this.ab = !!buzz;
    if (luz < .2) { if (m.sb.flash(t) && m.ft.flash(t)) { ac.pisca += dt; if (m.pe.a === 'O') ac.peNoite += dt; } } else { ac.dia += dt; if (ac.pisca > 3 && m.sb.a === 'G') ac.volta = true; }
    if (m.detetor) this.det = t; if (m.ft.a === 'G' && this.fa !== 'G' && t - this.det < 25) ac.ftCom++; this.fa = m.ft.a;
  }
  avaliar() {
    const c = { m: this.m, b: this.b, x: this.x, ac: this.ac, t: this.m.t, T: this.m.t - this.m.m.t0 };
    this.mi.criterios.forEach((k, i) => { const r = k.f(c); if (r === 'x') this.st[i] = -1; else if (r && this.st[i] !== -1) this.st[i] = 1; });
    const antes = this.ok; this.ok = this.st.length > 0 && this.st.every(v => v === 1); return this.ok && !antes;
  }
}
