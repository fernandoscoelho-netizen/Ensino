# Laboratório Arduino 3D

Simulador para ensinar C/C++ com Arduino: explora as placas em 3D, vê como se ligam os sensores e percebe o que o programa faz.

## Usar

Abre `index.html` num navegador recente. É um único ficheiro: podes copiá-lo para uma pen ou para o Moodle e abri-lo sem Internet. Não é preciso instalar nada.

- **Placas 3D:** Arduino UNO, Mega 2560, ESP32 e ESP8266. Clica num pino ou componente para veres o tipo, a tensão, a corrente e um exemplo de código. O UNO tem uma visita guiada.
- **Sensores e ligações:** LED, botão, potenciómetro, LDR, DHT11, HC-SR04 e servomotor, com medições ao vivo, Serial Monitor e código.
- **Pull-up / Pull-down:** entrada flutuante, pull-down, pull-up e INPUT_PULLUP, com esquema, voltímetro e osciloscópio.
- **Programar:** o que é um sketch, `setup()` e `loop()`, `void`, variáveis, funções essenciais, bibliotecas e Wi-Fi nos ESP.
- **Comparar:** tabela das quatro placas.

Se o computador for lento ou não suportar 3D, usa o botão **Vista 2D leve** (é ativada automaticamente quando não há WebGL).

## Notas

Os modelos 3D são estilizados, para fins didáticos: as dimensões e a disposição dos pinos seguem as placas reais, mas a posição dos componentes é aproximada. Os valores do LDR são um modelo aproximado.

O código-fonte está em `codigo-fonte/` (`node build.js` volta a gerar o `index.html`).
