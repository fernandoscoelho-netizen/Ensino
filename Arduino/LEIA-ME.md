# Semáforos do Porto: Bolhão e Ribeira

Simulador 3D para aprender a programar em C/C++ para Arduino. O aluno controla os semáforos de dois cruzamentos do Porto e vê o trânsito e os peões a reagir ao código.

- **Bolhão:** Rua de Sá da Bandeira com a Rua de Fernandes Tomás, junto ao mercado. Tem a introdução "O que é um programa?", dez missões e sete desafios com sensores.
- **Ribeira:** saída do tabuleiro inferior da Ponte Luís I, com a Avenida Gustavo Eiffel e o Túnel da Ribeira. Tem cinco missões e um projeto livre.

Destinatários: 10.º ano do curso de Técnico de Eletrónica, Automação e Computadores (TEAC).

## Usar

Abre `index.html` num navegador recente com WebGL. É um único ficheiro: podes copiá-lo para uma pen ou para o Moodle e abri-lo sem internet. Não é preciso instalar nada nem criar conta. O progresso e o código ficam guardados só no navegador de cada aluno.

- **Missão:** objetivo, critérios que se marcam sozinhos e uma pista.
- **Código:** editor com mensagens de erro em português. `Ctrl+Enter` compila e executa.
- **Placa:** modo e nível de cada pino e variáveis globais ao vivo.
- **Monitor:** saída de `Serial.println()`, avisos e situações de perigo.
- **Guia C/C++:** fichas com exemplos, qualidade do 3D e som.

Se o computador for lento, escolhe a qualidade **Leve** no separador Guia C/C++.

As soluções das missões 1 a 10 do Bolhão estão em `Bolhao_Solucoes_Professor.pdf`.

## Mapa de pinos do Bolhão

| Pino | Ligação |
| --- | --- |
| 2, 3, 4 | Sá da Bandeira: vermelho, amarelo, verde |
| 5, 6, 7 | Fernandes Tomás: vermelho, amarelo, verde |
| 8, 9 | Peões: vermelho, verde |
| 10 | Botão dos peões, ligado ao GND (`INPUT_PULLUP`) |
| 11 | Besouro passivo |
| 12 | Detetor de carros em Fernandes Tomás |
| A0 | Sensor de luz |
| A1 | Potenciómetro |
| 13, A2 | Ultrassons HC-SR04: TRIG, ECHO |
| A3 | Sensor de chuva |
| A4, A5 | LCD 16×2 I2C: SDA, SCL |

## Mapa de pinos da Ribeira

| Pino | Ligação |
| --- | --- |
| 2, 3, 4 | Ponte: vermelho, amarelo, verde |
| 5, 6, 7 | Avenida e túnel: vermelho, amarelo, verde |
| 8, 9 | Peões: vermelho, verde |
| 10 | Botão dos peões, ligado ao GND (`INPUT_PULLUP`) |
| 11 | Besouro passivo |
| 12 | Detetor de autocarros na ponte |
| 13 | Servo da cancela do túnel |
| A0, A1 | Sensor de luz, potenciómetro |
| A2 | Nível do Douro |
| A3 | Sensor de presença PIR |
| A4, A5 | LCD 16×2 I2C: SDA, SCL |

O código pode ser copiado para o Arduino IDE e usado num Arduino Uno com estas ligações.

## Alterar o simulador

O código está em `codigo-fonte`. Com Node.js instalado:

```
cd codigo-fonte
npm install
npm run construir
npm test
```

- `src/vm.js`: compilador e execução do subconjunto de C/C++ para Arduino
- `src/mundo.js`: trânsito, peões, semáforos e colisões
- `src/missoes.js`, `src/desafios.js` e `src/criterios.js`: textos, código inicial e critérios das missões
- `src/ligacoes.js`: ligações da placa em cada cenário
- `src/cena.js`, `src/ribeira.js`, `src/ribeira3d.js`, `src/texturas.js`: modelação 3D dos dois cenários
- `src/modelos.js`, `src/pessoas.bin`, `src/carros.bin`: pessoas e viaturas
- `src/main.js` e `src/pagina.txt`: interface
- `juntar.mjs`: junta tudo no ficheiro único `index.html`

## Limites

É um modelo didático. As ruas são planas, as fachadas são interpretações e os tempos não são os reais. O cruzamento da Ribeira não tem semáforos na realidade: os do simulador são um projeto imaginado para a aula.

## Créditos

As pessoas e as viaturas são modelos abertos de outros autores. Vê `CREDITOS.md`.
