// Introdução, desafios com sensores (Bolhão) e missões da Ribeira.
// Cada missão: texto, código inicial, critérios verificados pelo Avaliador enquanto o programa corre.
import { segs, dur, ciclos, amareloOk, margem, fora, seguro, ciclo2, verdesP } from './criterios.js';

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
const PINOS = `  for (int pino = 2; pino <= 9; pino++) {
    pinMode(pino, OUTPUT);
  }
`;
const peaoOk = { t: 'Todos os carros têm vermelho no verde dos peões', f: c => (c.m.m.peaoPerigo ? 'x' : verdesP(c).some(x => !x.atual)) };
const ultimoNumero = s => { const m = s.match(/-?\d+(\.\d+)?/g); return m ? Number(m[m.length - 1]) : null; };

/* ---------------- Introdução ---------------- */
export const INTRO = {
  id: 'm0', nome: 'O que é um programa?', curto: '0', conceito: 'Instruções, setup(), loop(), comentários, ; e { }', trafego: .5,
  paginas: [
    ['Um programa é uma lista de instruções', 'O Arduino é um pequeno computador. Não pensa nem adivinha: executa instruções, uma de cada vez, pela ordem em que estão escritas, de cima para baixo. Um programa é essa lista de instruções, escrita numa linguagem que tanto as pessoas como o computador conseguem ler. A linguagem do Arduino é o C/C++.'],
    ['Escrever, compilar, carregar, executar', 'Primeiro escreves o código (é só texto). Depois o compilador verifica se está tudo bem escrito e traduz o texto para a linguagem da máquina. Se houver um erro, diz-te em que linha está e não deixa continuar. Por fim, o programa é carregado para a placa e começa a correr. O Arduino IDE é apenas o programa onde se escreve: a linguagem é o C/C++. Aqui, o botão "Compilar e executar" faz os três passos.'],
    ['A estrutura de um programa Arduino', 'Todo o programa Arduino tem duas funções. O setup() corre uma só vez, quando a placa liga: serve para preparar tudo. O loop() repete-se para sempre: quando chega ao fim, volta ao princípio. Antes delas ficam as constantes e as variáveis que o programa todo usa.', 'const int LED = 8;      // antes: constantes e variáveis\n\nvoid setup() {          // corre uma vez\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {           // repete para sempre\n  digitalWrite(LED, HIGH);\n  delay(500);\n  digitalWrite(LED, LOW);\n  delay(500);\n}'],
    ['Ponto e vírgula, chavetas e comentários', 'Cada instrução termina com ponto e vírgula ( ; ). As chavetas { } juntam várias instruções num bloco, por exemplo o corpo de uma função. Tudo o que vem depois de // até ao fim da linha é um comentário: é uma nota para as pessoas e o compilador ignora-a. O C distingue maiúsculas de minúsculas: digitalWrite não é o mesmo que digitalwrite.'],
    ['Os pinos ligam o programa ao mundo', 'O Arduino Uno tem pinos digitais (0 a 13) e entradas analógicas (A0 a A5). pinMode(pino, OUTPUT) diz que o pino é uma saída; digitalWrite(pino, HIGH) liga-o e LOW desliga-o. Os pinos 0 e 1 ficam livres porque servem para falar com o computador (monitor série). No separador "Placa" vês o que está ligado a cada pino neste cruzamento.'],
    ['Erros e avisos', 'Um erro impede o programa de compilar: aparece uma faixa vermelha com a linha e uma explicação. Lê-a com calma, porque o problema costuma estar nessa linha ou na anterior. Um aviso (a amarelo) deixa o programa correr, mas diz-te que algo pode não fazer o que esperas. Na missão abaixo há um erro de propósito: encontra-o!'],
  ],
  texto: 'O programa abaixo faz piscar o boneco vermelho dos peões e escreve uma mensagem no monitor série. Tem um erro de propósito. Corrige-o, executa e vê o boneco a piscar. Depois muda a mensagem: escreve o teu nome em vez de "Bolhão".',
  dica: 'Lê a faixa vermelha: diz a linha onde o compilador se perdeu. Falta um ponto e vírgula no fim de uma instrução. A mensagem vai no Serial.println, entre aspas.',
  codigo: `// O meu primeiro programa: o boneco vermelho dos peões a piscar.
// Tudo o que vem depois de // é um comentário: o compilador ignora.

const int PEAO_VERMELHO = 8;   // o LED está ligado ao pino 8

// setup(): corre UMA vez, quando a placa liga
void setup() {
  Serial.begin(9600);                // abre o monitor série
  Serial.println("Olá, Bolhão!")     // escreve uma mensagem
  pinMode(PEAO_VERMELHO, OUTPUT);    // o pino 8 é uma saída
}

// loop(): repete PARA SEMPRE, de cima para baixo
void loop() {
  digitalWrite(PEAO_VERMELHO, HIGH);   // acende
  delay(500);                          // espera 500 ms
  digitalWrite(PEAO_VERMELHO, LOW);    // apaga
  delay(500);                          // espera e volta ao início
}
`,
  criterios: [
    { t: 'O programa compila e começa a correr', f: c => c.T > 1 && c.b.loops > 0 },
    { t: 'O boneco vermelho dos peões pisca (pino 8)', f: c => segs(c.m.pe, c.t).filter(x => x.a === 'R' && dur(x) > .3 && dur(x) < 1.5 && !x.atual).length >= 3 },
    { t: 'O monitor série mostra uma mensagem', f: c => c.ac.serie.trim().length > 0 },
    { t: 'A mensagem já não é a original', f: c => c.ac.serie.trim().length > 0 && !c.ac.serie.includes('Olá, Bolhão!') },
  ],
};

/* ---------------- Desafios com sensores (Bolhão) ---------------- */
export const DESAFIOS = [
  {
    id: 's1', nome: 'Contar carros', curto: 'S1', conceito: 'Variáveis, ++, while e monitor série', trafego: .8, ft: .8, semAuto: true,
    texto: 'Quantos carros chegam a Fernandes Tomás? A espira do detetor (pino 12) fica HIGH enquanto há um carro em cima dela. Conta cada carro uma só vez e mostra o total no monitor série. Os semáforos ficam fixos: Fernandes Tomás sempre com verde.',
    dica: 'O loop() corre milhares de vezes por segundo, por isso o mesmo carro é contado muitas vezes. Depois de contar, espera que o carro saia: while (digitalRead(DETETOR) == HIGH) { } fica a repetir enquanto o detetor estiver HIGH.',
    codigo: `const int SB[3] = {2, 3, 4};   // vermelho, amarelo, verde
const int FT[3] = {5, 6, 7};
const int DETETOR = 12;

int carros = 0;   // um int no Uno guarda de -32768 a 32767

void setup() {
  for (int i = 0; i < 3; i++) {
    pinMode(SB[i], OUTPUT);
    pinMode(FT[i], OUTPUT);
  }
  digitalWrite(SB[0], HIGH);   // Sá da Bandeira: vermelho
  digitalWrite(FT[2], HIGH);   // Fernandes Tomás: verde
  pinMode(DETETOR, INPUT);
  Serial.begin(9600);
}

void loop() {
  if (digitalRead(DETETOR) == HIGH) {
    carros++;
    Serial.print("Carros: ");
    Serial.println(carros);
    // Problema: enquanto o carro estiver em cima do detetor,
    // volta a ser contado em cada volta do loop()!

  }
}
`,
    criterios: [
      { t: 'Passaram pelo menos 6 carros pelo detetor', f: c => c.ac.chegadas >= 6 },
      { t: 'Cada carro é contado uma só vez', f: c => { const n = ultimoNumero(c.ac.serie); if (n === null) return false; if (n > c.ac.chegadas + 2) return 'x'; return c.ac.chegadas >= 6 && Math.abs(n - c.ac.chegadas) <= 1; } },
      { t: 'O total aparece no monitor série', f: c => /\d/.test(c.ac.serie) },
      { t: 'Sá da Bandeira fica sempre com vermelho', f: c => (c.m.sb.a !== 'R' && c.T > 1 ? 'x' : c.T > 30) },
    ],
  },
  {
    id: 's2', nome: 'Verde à medida', curto: 'S2', conceito: 'Tipos de dados, transbordo de um int, map()', trafego: .7,
    texto: 'O potenciómetro (A1) regula o verde de Sá da Bandeira entre 10 e 60 segundos. Mas há um erro escondido: com o potenciómetro no máximo, o semáforo fica preso. Põe o potenciómetro no mínimo e depois no máximo, vê no monitor série o que acontece à conta e corrige o tipo da variável.',
    dica: 'Um int no Uno só vai até 32767. 60 × 1000 = 60000 não cabe: dá a volta e fica negativo. Guarda os milissegundos num unsigned long e faz a conta em unsigned long: segundos * 1000UL (só mudar o tipo da variável não chega, porque a conta segundos * 1000 é feita em int).',
    codigo: ARR + 'const int POT = A1;\n' + LUZES + `
void setup() {
${PINOS}  Serial.begin(9600);
}

void loop() {
  int leitura  = analogRead(POT);               // 0 a 1023
  int segundos = map(leitura, 0, 1023, 10, 60); // 10 a 60 s
  int verdeMs  = segundos * 1000;               // em milissegundos

  Serial.print("Verde: ");
  Serial.print(segundos);
  Serial.print(" s = ");
  Serial.print(verdeMs);
  Serial.println(" ms");

  luzes(2, 0, 0);  delay(verdeMs);   // SB verde
  luzes(1, 0, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
  luzes(0, 2, 0);  delay(8000);      // FT verde
  luzes(0, 1, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
}
`,
    criterios: [
      { t: 'Com o potenciómetro no mínimo, o verde de SB dura cerca de 10 s', f: c => c.ac.verdes.some(v => v.pot < 30 && Math.abs(v.dur - 10) < 1.2) },
      { t: 'Com o potenciómetro no máximo, o verde dura cerca de 60 s', f: c => c.ac.verdes.some(v => v.pot > 990 && Math.abs(v.dur - 60) < 1.5) },
      { t: 'Os tempos aparecem no monitor série', f: c => /\d/.test(c.ac.serie) },
      seguro,
    ],
  },
  {
    id: 's3', nome: 'Ultrassons em Fernandes Tomás', curto: 'S3', conceito: 'Funções que devolvem valores, pulseIn e long', trafego: .8, ft: .35,
    texto: 'Em vez da espira no chão, vais usar um sensor de ultrassons HC-SR04 no poste de Fernandes Tomás (TRIG no pino 13, ECHO em A2). Completa a função medirDistancia(), que devolve a distância em centímetros, e usa-a: Fernandes Tomás só recebe verde quando há um carro a menos de 2 m do sensor.',
    dica: 'O sensor só mede depois de um impulso de 10 µs no TRIG: digitalWrite(TRIG, HIGH); delayMicroseconds(10); digitalWrite(TRIG, LOW);. pulseIn(ECHO, HIGH, 30000UL) devolve quantos µs o eco ficou HIGH (0 se não houver nada até 4 m). O som demora cerca de 58 µs a ir e voltar 1 cm.',
    codigo: ARR + `const int TRIG = 13;
const int ECHO = A2;
` + LUZES + `
// Devolve a distância em cm, ou 999 se não houver nada até 4 m
long medirDistancia() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  // 1. Manda um impulso de 10 microssegundos no TRIG


  // 2. Mede quanto tempo o ECHO fica HIGH (em microssegundos)
  unsigned long duracao = pulseIn(ECHO, HIGH, 30000UL);

  // 3. Converte para centímetros e devolve o resultado
  if (duracao == 0) return 999;
  return 0;   // <- troca o 0 pela conta certa
}

void setup() {
${PINOS}  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  Serial.begin(9600);
}

void loop() {
  luzes(2, 0, 0);
  delay(8000);                    // SB verde durante 8 s, no mínimo

  long d = medirDistancia();
  Serial.print("Distância: ");
  Serial.print(d);
  Serial.println(" cm");

  // Se houver um carro a menos de 200 cm, faz o ciclo de Fernandes Tomás:
  // SB amarelo 3 s, tudo vermelho 1,5 s, FT verde 6 s, FT amarelo 3 s, tudo vermelho 1,5 s

}
`,
    criterios: [
      { t: 'Há uma função tua que devolve um valor e é usada', f: c => c.x.own.some(f => f.t !== 'void' && f.devolve && c.x.calls[f.name]) },
      { t: 'O sensor é disparado com um impulso de 10 µs no TRIG', f: c => !!c.b.pulsos[13] && c.b.pulsos[13].fim - c.b.pulsos[13].ini >= 9 },
      { t: 'Fernandes Tomás recebe verde quando há um carro à espera', f: c => c.ac.ftComU >= 1 },
      { t: 'Sem carro junto ao sensor, Fernandes Tomás não recebe verde', f: c => (c.ac.ftSemU ? 'x' : c.ac.ftComU >= 1 && c.T > 60) },
      seguro,
    ],
  },
  {
    id: 's4', nome: 'Plano de fases com struct', curto: 'S4', conceito: 'struct, arrays de structs e sizeof', trafego: .8,
    texto: 'O técnico da Câmara quer mudar os tempos sem mexer no resto do programa. Guarda cada fase numa struct (as luzes e a duração) e o plano inteiro num array de structs. O loop() só tem de percorrer o array. O plano tem de incluir uma fase para os peões.',
    dica: 'Acedes a um campo com um ponto: plano[i].duracao. sizeof(plano) / sizeof(plano[0]) dá o número de fases, por isso podes acrescentar fases sem mudar o for.',
    codigo: ARR + `
struct Fase {
  int sb;                  // 0 vermelho, 1 amarelo, 2 verde
  int ft;
  int peao;                // 0 vermelho, 1 verde
  unsigned long duracao;   // em milissegundos
};

// Uma fase por linha. Completa o plano.
Fase plano[] = {
  {2, 0, 0, 8000},   // SB verde
  {1, 0, 0, 3000},   // SB amarelo
  {0, 0, 0, 1500},   // tudo vermelho
  // FT verde, FT amarelo, tudo vermelho, peões e tudo vermelho

};
const int NFASES = sizeof(plano) / sizeof(plano[0]);

void mostra(Fase f) {
  for (int i = 0; i < 3; i++) {
    digitalWrite(SB[i], i == f.sb);
    digitalWrite(FT[i], i == f.ft);
  }
  digitalWrite(PEAO_VERMELHO, f.peao == 0);
  digitalWrite(PEAO_VERDE, f.peao == 1);
}

void setup() {
${PINOS}}

void loop() {
  // Percorre o plano: mostra cada fase e espera a sua duração

}
`,
    criterios: [
      { t: 'O programa usa uma struct e um array de structs', f: c => c.x.structs >= 1 && c.x.structArr >= 1 },
      ciclo2,
      { t: 'Amarelo entre 2,5 e 5 s e pelo menos 1 s com tudo vermelho', f: c => { const g = margem(c.m); if (c.m.m.semAmarelo || g < .9) return 'x'; return amareloOk(c.m.sb, c.t) && amareloOk(c.m.ft, c.t) && g < Infinity; } },
      { t: 'O plano tem uma fase de peões com pelo menos 6 s', f: c => verdesP(c).some(x => dur(x) >= 5.8) },
      peaoOk, seguro,
    ],
  },
  {
    id: 's5', nome: 'Contagem decrescente no LCD', curto: 'S5', conceito: 'Bibliotecas, objetos, lcd.print e for a descer', trafego: .7,
    texto: 'Junto aos semáforos dos peões há um ecrã LCD de 16×2, ligado por I2C aos pinos A4 (SDA) e A5 (SCL). Durante o verde dos peões mostra os segundos que faltam (10, 9, 8…). No resto do tempo mostra ESPERE. O ecrã também aparece no 3D e no separador Placa.',
    dica: 'lcd.setCursor(coluna, linha) escolhe onde escrever (começa em 0, 0). lcd.print escreve texto ou números. Ao passar de 10 para 9, o "0" fica no ecrã: usa lcd.clear() antes de escrever, ou escreve um espaço a seguir ao número.',
    codigo: `#include <Wire.h>
#include <LiquidCrystal_I2C.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);   // endereço, colunas, linhas

` + ARR + LUZES + `
void setup() {
${PINOS}  lcd.init();        // prepara o LCD
  lcd.backlight();   // acende a luz de fundo
}

void loop() {
  // Escreve ESPERE no LCD

  luzes(2, 0, 0);  delay(8000);
  luzes(1, 0, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
  luzes(0, 2, 0);  delay(6000);
  luzes(0, 1, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);

  // Peões: 10 segundos de verde com contagem decrescente
  luzes(0, 0, 1);
  for (int s = 10; s > 0; s--) {
    // mostra s no LCD

    delay(1000);
  }
  luzes(0, 0, 0);
  delay(2000);
}
`,
    criterios: [
      { t: 'O LCD está ligado e com a luz acesa', f: c => !!c.b.lcd && c.b.lcd.luz },
      { t: 'No verde dos peões, o LCD conta para trás (4 números ou mais)', f: c => c.ac.contaMax >= 4 },
      { t: 'Fora do verde, o LCD diz para esperar', f: c => c.ac.esperaMsg > 4 },
      { t: 'Não ficam números esquecidos no ecrã fora do verde', f: c => (c.ac.restos > 1.5 ? 'x' : c.ac.esperaMsg > 4 && c.ac.contaMax >= 4) },
      peaoOk,
    ],
  },
  {
    id: 's6', nome: 'Chuva no Porto', curto: 'S6', conceito: 'float, sensor analógico, if / else e constantes', trafego: .8, semAuto: true,
    texto: 'Com chuva, o piso fica escorregadio e os carros precisam de mais distância para travar. O sensor de chuva (A3) dá cerca de 1000 com o piso seco e desce até 300 com chuva forte: considera que chove abaixo de 650. Com chuva, o amarelo dura 5 s e o tempo com tudo vermelho 2,5 s; com tempo seco, 3 s e 1,5 s. Mostra no monitor série a percentagem de chuva, com uma casa decimal.',
    dica: 'Guarda os tempos em variáveis unsigned long e escolhe-os com if / else no início de cada ciclo. Para a percentagem: (1000 - leitura) / 7.0 dá um float. Se dividires por 7 (inteiro) perdes as casas decimais. Serial.println(valor, 1) mostra uma casa decimal.',
    codigo: ARR + `const int SENSOR_CHUVA = A3;
const int LIMITE_CHUVA = 650;   // abaixo disto, está a chover
` + LUZES + `
void setup() {
${PINOS}  Serial.begin(9600);
}

void loop() {
  int leitura = analogRead(SENSOR_CHUVA);   // seco ~1000, molhado ~300

  unsigned long amarelo = 3000;
  unsigned long tudoVermelho = 1500;
  // Se estiver a chover, aumenta os dois tempos


  // Mostra a percentagem de chuva (0 a 100) com uma casa decimal


  luzes(2, 0, 0);  delay(8000);
  luzes(1, 0, 0);  delay(amarelo);
  luzes(0, 0, 0);  delay(tudoVermelho);
  luzes(0, 2, 0);  delay(6000);
  luzes(0, 1, 0);  delay(amarelo);
  luzes(0, 0, 0);  delay(tudoVermelho);
}
`,
    criterios: [
      { t: 'Com chuva, o amarelo dura cerca de 5 s', f: c => c.ac.amarelos.some(a => a.ch > .5 && a.dur > 4.5 && a.dur < 5.8) },
      { t: 'Com chuva, há 2,5 s ou mais com tudo vermelho', f: c => c.ac.vermelhos.filter(a => a.ch > .5 && a.gap >= 2.3).length >= 2 },
      { t: 'Com tempo seco, os tempos voltam aos 3 s e 1,5 s', f: c => c.ac.choveu && c.ac.amarelos.some(a => a.ch < .2 && a.t > c.ac.choveu && a.dur > 2.5 && a.dur < 3.6) && c.ac.vermelhos.some(a => a.ch < .2 && a.t > c.ac.choveu && a.gap > 1.2 && a.gap < 2) },
      { t: 'O monitor mostra a percentagem com casas decimais', f: c => /\d+\.\d/.test(c.ac.serie) },
      seguro,
    ],
  },
  {
    id: 's7', nome: 'Ordens pelo monitor série', curto: 'S7', conceito: 'Serial.read, char e switch', trafego: .6, semAuto: true,
    texto: 'O técnico quer comandar o cruzamento a partir do computador. No monitor série, envia N para ligar o modo noturno (amarelo a piscar nas duas ruas, peões apagados), D para voltar ao modo de dia e P para pedir a fase dos peões. Experimenta as três letras.',
    dica: 'Serial.available() diz quantos caracteres chegaram. Serial.read() lê um, como char. Um switch (c) com case \'N\':, case \'D\': e case \'P\': escolhe o que fazer. Não te esqueças do break no fim de cada case.',
    codigo: ARR + LUZES + `
char modo = 'D';      // 'D' = dia, 'N' = noite
bool pedido = false;  // pedido de peões

void lerOrdens() {
  if (Serial.available() > 0) {
    char c = Serial.read();
    switch (c) {
      case 'N':
        modo = 'N';
        Serial.println("Modo noturno");
        break;
      // Faltam os casos 'D' e 'P'

    }
  }
}

void piscaAmarelo() {
  luzes(1, 1, -1);  delay(500);
  luzes(-1, -1, -1);  delay(500);
}

void cicloDeDia() {
  luzes(2, 0, 0);  delay(6000);
  luzes(1, 0, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
  luzes(0, 2, 0);  delay(5000);
  luzes(0, 1, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
  if (pedido) {
    luzes(0, 0, 1);  delay(7000);
    luzes(0, 0, 0);  delay(2000);
    pedido = false;
  }
}

void setup() {
${PINOS}  Serial.begin(9600);
  Serial.println("Ordens: N (noite), D (dia), P (peões)");
}

void loop() {
  lerOrdens();
  if (modo == 'N') piscaAmarelo();
  else cicloDeDia();
}
`,
    criterios: [
      { t: 'O programa usa Serial.read() e switch', f: c => !!c.x.builtins['Serial.read'] && c.x.switches > 0 },
      { t: 'Depois de N, as duas ruas piscam em amarelo', f: c => c.ac.ordem.N && c.ac.piscaOrdem > 3 },
      { t: 'Depois de D, o ciclo de dia recomeça', f: c => c.ac.ordem.D && c.ac.diaOrdem },
      { t: 'Depois de P, os peões recebem verde', f: c => c.ac.ordem.P && verdesP(c).some(g => g.t0 > c.ac.ordem.P && g.t0 - c.ac.ordem.P < 60) },
      { t: 'Nunca há passagem simultânea nas duas ruas', f: c => (fora(c.m.m) ? 'x' : c.T > 40) },
    ],
  },
];

/* ---------------- Ribeira: cabeceira da Ponte Luís I ---------------- */
const ARR_R = `const int PONTE[3]   = {2, 3, 4};   // vermelho, amarelo, verde
const int AVENIDA[3] = {5, 6, 7};   // Av. Gustavo Eiffel e Túnel
const int PEAO_VERMELHO = 8;
const int PEAO_VERDE    = 9;
`;
const LUZES_R = `
// ponte e avenida: 0 = vermelho, 1 = amarelo, 2 = verde
// peao: 0 = vermelho, 1 = verde
void luzes(int ponte, int avenida, int peao) {
  for (int i = 0; i < 3; i++) {
    digitalWrite(PONTE[i], i == ponte);
    digitalWrite(AVENIDA[i], i == avenida);
  }
  digitalWrite(PEAO_VERMELHO, peao == 0);
  digitalWrite(PEAO_VERDE, peao == 1);
}
`;
const seguroR = { t: 'Nunca há verde na ponte e na avenida ao mesmo tempo', f: seguro.f };
const ciclo2R = { t: 'A ponte e a avenida completam verde, amarelo e vermelho', f: ciclo2.f };

export const MISSOES_RIBEIRA = [
  {
    id: 'r1', nome: 'Ponte, avenida e turistas', curto: 'R1', conceito: 'Sequência, funções e arrays (revisão)', trafego: .7,
    paginas: [
      ['Observa antes de programar', 'Não carregues ainda em "Compilar e executar". Este é o cruzamento à saída da Ponte Luís I, do lado do Porto. Encontram-se aqui os autocarros e táxis da ponte, o trânsito da Avenida Gustavo Eiffel e do Túnel da Ribeira, e muitos turistas a pé. Na realidade, não tem semáforos. No simulador estão apagados. Observa durante um minuto, nas vistas "Vista geral" e "Passadeira".'],
      ['Este cruzamento precisa de semáforos?', 'Regista no caderno quantos peões estão à espera, que viaturas têm de parar e que situações te parecem perigosas. Depois responde à pergunta e justifica com o que observaste. Discute com a turma: o que melhora com semáforos? O que piora? Quem passa a esperar mais?'],
      ['Agora és tu o projetista', 'Imagina que a cidade te pediu uma proposta para instalar semáforos aqui. Vais programá-la e testá-la nas missões da Ribeira. No fim, volta à tua resposta: o que mudou nas esperas e nos perigos? Mantinhas a mesma opinião?'],
    ],
    texto: 'Faz o ciclo completo do teu projeto: ponte, avenida e uma fase só para peões em cada ciclo, sempre com tudo a vermelho entre fases.',
    dica: 'São seis fases: ponte verde, ponte amarelo, tudo vermelho, avenida verde, avenida amarelo, tudo vermelho. A fase dos peões (8 s ou mais) entra depois do último "tudo vermelho", seguida de mais 2 s com tudo vermelho para acabarem de atravessar.',
    codigo: ARR_R + LUZES_R + `
void setup() {
${PINOS}}

void loop() {
  luzes(2, 0, 0);  delay(10000);   // ponte verde
  luzes(1, 0, 0);  delay(3000);    // ponte amarelo
  luzes(0, 0, 0);  delay(1500);    // tudo vermelho
  // Falta a avenida e a fase dos peões

}
`,
    criterios: [ciclo2R, seguroR,
      { t: 'Amarelo entre 2,5 e 5 s e pelo menos 1 s com tudo vermelho', f: c => { const g = margem(c.m); if (c.m.m.semAmarelo || g < .9) return 'x'; return amareloOk(c.m.sb, c.t) && amareloOk(c.m.ft, c.t) && g < Infinity; } },
      { t: 'Os peões têm 8 s de verde em cada ciclo', f: c => verdesP(c).filter(x => !x.atual && dur(x) >= 7.8).length >= 2 },
      peaoOk,
    ],
  },
  {
    id: 'r2', nome: 'Turistas sem botão', curto: 'R2', conceito: 'Sensor PIR, digitalRead e variáveis bool', trafego: .7, semAuto: true, peoes: .05,
    texto: 'Muitos turistas não reparam no botão. Na passadeira da ponte há um sensor de presença (PIR) ligado a A3, que fica HIGH quando deteta alguém à espera. A fase dos peões só deve acontecer se o PIR detetou alguém durante o ciclo dos carros.',
    dica: 'O PIR é uma entrada digital normal: pinMode(A3, INPUT) e digitalRead(A3). Como o programa passa a maior parte do tempo dentro de delay(), lê o sensor em pequenos passos: um for com 10 voltas de delay(1000) e um digitalRead em cada volta.',
    codigo: ARR_R + `const int PIR = A3;
bool alguem = false;
` + LUZES_R + `
// Espera "segundos" e, entretanto, vê se o PIR deteta alguém
void esperaAVer(int segundos) {
  for (int i = 0; i < segundos; i++) {
    // se o PIR estiver HIGH, guarda que há alguém

    delay(1000);
  }
}

void setup() {
${PINOS}  // configura o PIR como entrada

}

void loop() {
  luzes(2, 0, 0);  esperaAVer(10);
  luzes(1, 0, 0);  esperaAVer(3);
  luzes(0, 0, 0);  delay(1500);
  luzes(0, 2, 0);  esperaAVer(8);
  luzes(0, 1, 0);  esperaAVer(3);
  luzes(0, 0, 0);  delay(1500);

  // Fase dos peões só se alguém foi detetado; depois limpa a variável

}
`,
    criterios: [
      { t: 'O PIR está configurado como entrada', f: c => c.b.mode[17] === 0 },
      { t: 'Os peões recebem verde depois de o PIR os detetar', f: c => c.ac.peComPir >= 1 },
      { t: 'Sem ninguém detetado, não há fase de peões', f: c => (c.ac.peSemPir ? 'x' : c.ac.cicloVazio >= 1) },
      peaoOk, seguroR,
    ],
  },
  {
    id: 'r3', nome: 'Autocarro na ponte', curto: 'R3', conceito: 'millis(), enum e switch: prioridade ao autocarro', trafego: .8, semAuto: true, pPeao: 0,
    texto: 'As linhas da STCP que atravessam o tabuleiro inferior não podem ficar presas. Há um detetor (pino 12) que fica HIGH quando um autocarro se aproxima pela ponte. Se a avenida tiver verde há pelo menos 6 s, corta-lhe o verde (amarelo e tudo vermelho) para a ponte abrir mais cedo. Sem delay().',
    dica: 'No estado AVENIDA_VERDE, sai quando passarem 20 s, ou quando o detetor estiver HIGH e já tiverem passado 6 s. Usa a função muda() para mudar de estado e guardar o instante em que o estado começou.',
    codigo: ARR_R + `const int DETETOR = 12;

enum Estado { PONTE_VERDE, PONTE_AMARELO, LIMPA_1, AVENIDA_VERDE, AVENIDA_AMARELO, LIMPA_2 };
Estado estado = PONTE_VERDE;
unsigned long inicio = 0;
` + LUZES_R + `
void muda(Estado novo) {
  estado = novo;
  inicio = millis();
}

void setup() {
${PINOS}  pinMode(DETETOR, INPUT);
}

void loop() {
  bool autocarro = digitalRead(DETETOR) == HIGH;
  unsigned long tempo = millis() - inicio;

  switch (estado) {
    case PONTE_VERDE:
      luzes(2, 0, 0);
      if (tempo >= 12000) muda(PONTE_AMARELO);
      break;
    case PONTE_AMARELO:
      luzes(1, 0, 0);
      if (tempo >= 3000) muda(LIMPA_1);
      break;
    case LIMPA_1:
      luzes(0, 0, 0);
      if (tempo >= 1500) muda(AVENIDA_VERDE);
      break;
    case AVENIDA_VERDE:
      luzes(0, 2, 0);
      // 20 s, ou 6 s se chegar um autocarro
      if (tempo >= 20000) muda(AVENIDA_AMARELO);
      break;
    // Faltam AVENIDA_AMARELO e LIMPA_2

  }
}
`,
    criterios: [
      { t: 'O programa usa enum, switch e millis(), sem delay()', f: c => (c.x.builtins.delay ? 'x' : c.x.enums > 0 && c.x.switches > 0 && !!c.x.builtins.millis) },
      ciclo2R,
      { t: 'Quando chega um autocarro, o verde da avenida é encurtado', f: c => c.ac.ftCurtos >= 1 },
      { t: 'Os autocarros esperam em média menos de 8 s', f: c => c.ac.busEsperas.length >= 3 && c.ac.busEsperas.reduce((a, b) => a + b, 0) / c.ac.busEsperas.length < 8 },
      seguroR,
    ],
  },
  {
    id: 'r4', nome: 'Cheia do Douro', curto: 'R4', conceito: 'Servo, analogRead, constantes e LCD', trafego: .7,
    texto: 'Quando o Douro sobe, o Túnel da Ribeira pode inundar. O sensor de nível (A2) dá um valor maior quando a água sobe. Acima de 650, fecha a cancela do túnel (servo no pino 13: 90° aberta, 0° fechada) e escreve TUNEL FECHADO no LCD. Quando a água baixa, abre a cancela e apaga o aviso. O ciclo dos semáforos continua, e a cancela tem de reagir em menos de 3 s.',
    dica: 'A função esperaEVigia() já chama vigiaRio() de 100 em 100 ms: só tens de escrever o if / else dentro de vigiaRio(). barreira.write(FECHADA) fecha a cancela. Para testares, sobe e desce o cursor "Nível do Douro".',
    codigo: `#include <Servo.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

Servo barreira;
LiquidCrystal_I2C lcd(0x27, 16, 2);

` + ARR_R + `const int SENSOR_NIVEL = A2;
const int LIMITE_CHEIA = 650;
const int ABERTA = 90;
const int FECHADA = 0;
` + LUZES_R + `
// Vê o nível do rio e fecha ou abre a cancela
void vigiaRio() {
  int nivel = analogRead(SENSOR_NIVEL);
  // Se passar o limite: fecha a cancela e escreve TUNEL FECHADO no LCD
  // Senão: abre a cancela e limpa o LCD

}

// Espera "ms" milissegundos, mas vai vigiando o rio de 100 em 100 ms
void esperaEVigia(unsigned long ms) {
  for (unsigned long t = 0; t < ms; t += 100) {
    vigiaRio();
    delay(100);
  }
}

void setup() {
${PINOS}  barreira.attach(13);
  barreira.write(ABERTA);
  lcd.init();
  lcd.backlight();
}

void loop() {
  luzes(2, 0, 0);  esperaEVigia(8000);
  luzes(1, 0, 0);  esperaEVigia(3000);
  luzes(0, 0, 0);  esperaEVigia(1500);
  luzes(0, 2, 0);  esperaEVigia(8000);
  luzes(0, 1, 0);  esperaEVigia(3000);
  luzes(0, 0, 0);  esperaEVigia(1500);
}
`,
    criterios: [
      { t: 'O servo está ligado ao pino 13', f: c => c.b.servo(13) !== null },
      { t: 'Com a cheia, a cancela fecha em menos de 3 s', f: c => c.ac.fechouEm !== null && c.ac.fechouEm < 3.5 },
      { t: 'O LCD avisa que o túnel está fechado', f: c => c.ac.lcdCheia > 3 },
      { t: 'Quando a água baixa, a cancela volta a abrir', f: c => c.ac.abriu },
      { t: 'Nenhum carro entra no túnel com o rio em cheia', f: c => ((c.m.m.tunel || 0) > 0 ? 'x' : c.ac.abriu) },
      seguroR,
    ],
  },
  {
    id: 'r5', nome: 'Ribeira inteligente', curto: 'R5', conceito: 'Projeto final: struct, enum, switch, millis e LCD', trafego: .8, semAuto: true, peoes: .5,
    texto: 'Projeto final. Junta tudo numa máquina de estados sem delay(): a duração de cada fase vem de um array de structs, a fase dos peões só acontece quando o PIR (A3) deteta alguém ou alguém carrega no botão (pino 10), e o LCD mostra a contagem decrescente durante o verde dos peões. Três minutos sem perigos.',
    dica: 'Começa pelo diagrama de estados no papel. Uma struct Fase com as luzes e a duração evita uma dúzia de if. Para a contagem: segundos que faltam = (duração - tempo) / 1000 + 1.',
    codigo: `#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27, 16, 2);

` + ARR_R + `const int BOTAO = 10;
const int PIR = A3;

struct Fase {
  int ponte;
  int avenida;
  int peao;
  unsigned long duracao;
};

enum Estado { PONTE_VERDE, PONTE_AMARELO, LIMPA_1, AVENIDA_VERDE, AVENIDA_AMARELO, LIMPA_2, PEOES, LIMPA_3 };

// Uma linha por estado, pela ordem do enum
Fase fases[] = {
  {2, 0, 0, 12000},
  // completa as outras sete

};

Estado estado = PONTE_VERDE;
unsigned long inicio = 0;
bool pedido = false;
` + LUZES_R + `
void muda(Estado novo) {
  estado = novo;
  inicio = millis();
  lcd.clear();
}

void setup() {
${PINOS}  pinMode(BOTAO, INPUT_PULLUP);
  pinMode(PIR, INPUT);
  lcd.init();
  lcd.backlight();
}

void loop() {
  if (digitalRead(BOTAO) == LOW || digitalRead(PIR) == HIGH) pedido = true;
  Fase f = fases[estado];
  luzes(f.ponte, f.avenida, f.peao);
  unsigned long tempo = millis() - inicio;
  if (tempo < f.duracao) return;   // a fase ainda não acabou

  switch (estado) {
    case PONTE_VERDE: muda(PONTE_AMARELO); break;
    // Completa: depois de LIMPA_2 vai para PEOES se houver pedido,
    // senão volta a PONTE_VERDE. Ao entrar em PEOES, limpa o pedido.

  }
}
`,
    criterios: [
      { t: 'Usa struct, enum e switch, sem delay()', f: c => (c.x.builtins.delay ? 'x' : c.x.structs > 0 && c.x.enums > 0 && c.x.switches > 0) },
      { t: 'Os peões recebem verde depois de serem detetados', f: c => c.ac.peComPir >= 1 },
      { t: 'No verde dos peões, o LCD conta para trás', f: c => c.ac.contaMax >= 4 },
      peaoOk,
      { t: 'Três minutos sem situações de perigo', f: c => (fora(c.m.m) || c.m.m.semAmarelo ? 'x' : c.T >= 180 && ciclos(c.m.ft, c.t).length >= 2) },
    ],
  },
  {
    id: 'rlivre', nome: 'Projeto livre na Ribeira', curto: '', conceito: 'Tudo o que já sabes', trafego: .8,
    texto: 'Sem guião. Ideias: onda verde para os autocarros da ponte, modo noturno com o sensor de luz (A0), cancela do túnel com cheia e contagem no LCD, ou apitos para peões cegos no besouro (pino 11).',
    dica: 'Copia para aqui o teu melhor código e muda uma coisa de cada vez.',
    codigo: ARR_R + `const int BOTAO = 10;
const int BESOURO = 11;
` + LUZES_R + `
void setup() {
${PINOS}  pinMode(BOTAO, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  luzes(2, 0, 0);  delay(12000);
  luzes(1, 0, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
  luzes(0, 2, 0);  delay(15000);
  luzes(0, 1, 0);  delay(3000);
  luzes(0, 0, 0);  delay(1500);
  luzes(0, 0, 1);  delay(9000);
  luzes(0, 0, 0);  delay(2000);
}
`,
    criterios: [],
  },
];
