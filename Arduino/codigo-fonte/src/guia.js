export const GUIA = [
  ['Estrutura de um sketch', 'O setup() corre uma vez, quando a placa liga. O loop() repete-se para sempre.', 'void setup() {\n  // corre uma vez\n}\n\nvoid loop() {\n  // repete sempre\n}'],
  ['Variáveis e constantes', 'Uma variável guarda um valor que pode mudar. Com const, o valor fica protegido.', 'int carros = 0;\nconst int LED = 13;\ncarros = carros + 1;   // ou carros++'],
  ['Tipos de dados', 'No Uno, um int vai só de -32768 a 32767. Para tempos usa unsigned long.', 'int idade = 15;\nfloat tensao = 3.3;\nbool ligado = true;\nunsigned long agora = millis();'],
  ['Entradas e saídas digitais', 'pinMode escolhe a direção do pino. Um pino digital só tem dois níveis: HIGH e LOW.', 'pinMode(13, OUTPUT);\ndigitalWrite(13, HIGH);\npinMode(10, INPUT_PULLUP);\nint b = digitalRead(10);   // premido: LOW'],
  ['Entradas analógicas', 'analogRead converte 0 a 5 V num número de 0 a 1023.', 'int leitura = analogRead(A1);\nint percent = map(leitura, 0, 1023, 0, 100);'],
  ['Decidir: if / else', 'Compara com == (um só = guarda um valor). Junta condições com && (e), || (ou) e ! (não).', 'if (luz < 250 && !avariado) {\n  digitalWrite(13, HIGH);\n} else {\n  digitalWrite(13, LOW);\n}'],
  ['Repetir: for e while', 'for repete um número conhecido de vezes; while repete enquanto a condição for verdadeira.', 'for (int i = 0; i < 5; i++) {\n  Serial.println(i);   // 0 1 2 3 4\n}\n\nwhile (digitalRead(10) == HIGH) {\n  delay(10);   // espera pelo botão\n}'],
  ['Arrays', 'Uma fila de valores do mesmo tipo. O primeiro índice é sempre o 0.', 'int leds[3] = {2, 3, 4};\ndigitalWrite(leds[0], HIGH);   // pino 2'],
  ['Funções', 'Dão nome a um conjunto de instruções. Recebem parâmetros e podem devolver um valor.', 'int dobro(int x) {\n  return x * 2;\n}\n\nvoid pisca(int pino, int ms) {\n  digitalWrite(pino, HIGH);\n  delay(ms);\n  digitalWrite(pino, LOW);\n  delay(ms);\n}'],
  ['Tempo sem bloquear', 'millis() diz há quantos milissegundos a placa está ligada. A diferença entre dois instantes mede o tempo.', 'unsigned long antes = 0;\nbool aceso = false;\n\nvoid loop() {\n  if (millis() - antes >= 500) {\n    antes = millis();\n    aceso = !aceso;\n    digitalWrite(13, aceso);\n  }\n}'],
  ['enum e switch', 'enum dá nomes aos estados; switch escolhe o código do estado atual. Não te esqueças do break.', 'enum Estado { ABERTO, FECHADO };\nEstado porta = FECHADO;\n\nswitch (porta) {\n  case ABERTO:\n    Serial.println("aberta");\n    break;\n  case FECHADO:\n    Serial.println("fechada");\n    break;\n}'],
  ['Monitor série', 'Mostra valores enquanto o programa corre. É a melhor forma de descobrir erros.', 'Serial.begin(9600);          // no setup()\nSerial.print("luz = ");\nSerial.println(analogRead(A0));'],
];
