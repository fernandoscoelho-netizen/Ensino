# Cruzamento do Bolhão

Simulador 3D para aprender a programar em C/C++ para Arduino. O aluno controla os semáforos do cruzamento da Rua de Sá da Bandeira com a Rua de Fernandes Tomás, no Porto, junto ao Mercado do Bolhão.

Destinatários: 10.º ano do curso de Técnico de Eletrónica, Automação e Computadores (TEAC).

## Usar

Abre `index.html` num navegador recente com WebGL. É um único ficheiro: podes copiá-lo para uma pen ou para o Moodle e abri-lo sem internet. Não é preciso instalar nada nem criar conta. O progresso e o código ficam guardados só no navegador de cada aluno.

- **Missão:** objetivo, critérios que se marcam sozinhos e uma pista.
- **Código:** editor com mensagens de erro em português. `Ctrl+Enter` compila e executa.
- **Placa:** modo e nível de cada pino e variáveis globais ao vivo.
- **Monitor:** saída de `Serial.println()`, avisos e situações de perigo.
- **Guia C/C++:** fichas com exemplos, qualidade do 3D e som.

Se o computador for lento, escolhe a qualidade **Leve** no separador Guia C/C++.

As soluções das dez missões estão em `Bolhao_Solucoes_Professor.pdf`.

## Mapa de pinos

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
- `src/missoes.js`: textos, código inicial e critérios das missões
- `src/cena.js`, `src/carros.js`, `src/texturas.js`: modelação 3D
- `src/main.js` e `src/pagina.txt`: interface
- `juntar.mjs`: junta tudo no ficheiro único `index.html`

## Limites

É um modelo didático. As ruas são planas, as fachadas são interpretações a partir de imagens e os tempos não são os do semáforo real.

## Créditos

- Geometria das ruas e dos edifícios: © colaboradores do OpenStreetMap, licença ODbL, simplificada.
- [three.js](https://threejs.org/) r187 e [CodeMirror](https://codemirror.net/) 6, licença MIT.
- Tipo de letra Overpass, licença SIL Open Font 1.1.
