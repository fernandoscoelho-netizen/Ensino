// Ligações entre a placa e o mundo: o que cada pino lê em cada cenário.
// amb = { luz 0..1, pot 0..1023, chuva 0..1, nivel 0..1 }
export const PINOS = {
  bolhao: [[2, 'SB vermelho', 'R'], [3, 'SB amarelo', 'Y'], [4, 'SB verde', 'G'], [5, 'FT vermelho', 'R'], [6, 'FT amarelo', 'Y'], [7, 'FT verde', 'G'], [8, 'Peões vermelho', 'R'], [9, 'Peões verde', 'G'], [10, 'Botão dos peões (ao GND)', ''], [11, 'Besouro', ''], [12, 'Detetor de carros em FT (espira)', ''], [13, 'Ultrassons HC-SR04: TRIG', ''], [14, 'Sensor de luz (LDR)', ''], [15, 'Potenciómetro', ''], [16, 'Ultrassons HC-SR04: ECHO', ''], [17, 'Sensor de chuva', ''], [18, 'LCD 16×2 I2C: SDA', ''], [19, 'LCD 16×2 I2C: SCL', '']],
  ribeira: [[2, 'Ponte vermelho', 'R'], [3, 'Ponte amarelo', 'Y'], [4, 'Ponte verde', 'G'], [5, 'Avenida vermelho', 'R'], [6, 'Avenida amarelo', 'Y'], [7, 'Avenida verde', 'G'], [8, 'Peões vermelho', 'R'], [9, 'Peões verde', 'G'], [10, 'Botão dos peões (ao GND)', ''], [11, 'Besouro', ''], [12, 'Detetor de autocarros na ponte', ''], [13, 'Servo da cancela do túnel', ''], [14, 'Sensor de luz (LDR)', ''], [15, 'Potenciómetro', ''], [16, 'Sensor de nível do rio', ''], [17, 'Sensor de presença PIR', ''], [18, 'LCD 16×2 I2C: SDA', ''], [19, 'LCD 16×2 I2C: SCL', '']],
};
export const analogico = {
  luz: amb => 30 + 870 * amb.luz,
  chuva: amb => 1000 - 700 * amb.chuva,   // seco ~1000, chuva forte ~300
  nivel: amb => 100 + 800 * amb.nivel,    // sobe com a água
};
export function criarIO(w, amb, extra = {}) {
  const rib = w.G.id === 'ribeira';
  return {
    read: p => (p === 10 ? w.botao : p === 12 ? w.detetor : rib && p === 17 ? w.pir : !rib && p === 16 ? false : null),
    analog: p => (p === 14 ? analogico.luz(amb) : p === 15 ? amb.pot : !rib && p === 17 ? analogico.chuva(amb) : rib && p === 16 ? analogico.nivel(amb) : null),
    pulse: (p, nivel, b) => {
      if (rib || p !== 16) return null;
      if (!nivel) return { espera: 0, dur: Infinity, aviso: 'O eco do HC-SR04 é um impulso HIGH: usa pulseIn(ECHO, HIGH).' };
      const q = b.pulsos[13]; if (b.mode[13] !== 1 || !q || b.t - q.fim > 1500 || q.fim - q.ini < 9) return { espera: 0, dur: Infinity, aviso: 'O HC-SR04 só mede depois de um impulso de 10 µs no TRIG (pino 13): digitalWrite(TRIG, HIGH); delayMicroseconds(10); digitalWrite(TRIG, LOW);' };
      const d = w.distUltra(); return { espera: Math.max(0, 450 - (b.t - q.fim)), dur: d === null ? 38000 : d * 58.3 }; // sem nada até 4 m, o eco dura cerca de 38 ms
    },
    ...extra,
  };
}
