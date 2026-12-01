# Modelos 3D da personagem

| Ficheiro | Origem | Licença |
|---|---|---|
| `aluno-rapaz.glb` | Quaternius, *Ultimate Animated Character Pack*, modelo `Casual2_Male` | CC0 1.0 (domínio público) |
| `aluno-rapariga.glb` | Quaternius, *Ultimate Animated Character Pack*, modelo `Casual2_Female` | CC0 1.0 (domínio público) |

Autor: [Quaternius](https://quaternius.com). Os modelos são CC0: podem ser usados, alterados e redistribuídos sem atribuição obrigatória; o crédito fica aqui por cortesia.
Cópia obtida do repositório público `electronstudio/godot_vr_wave_shooter` (pasta `models/characters/`), que credita Quaternius.

Cada modelo traz as animações `Idle`, `Walk`, `Run`, `PickUp`, `Punch`, `RecieveHit` e `SitDown`. O jogo usa `Idle`, `Walk` e `Run`, e muda as cores dos materiais `Shirt` (camisola), `Hair` (cabelo) e `Skin` (pele) conforme a escolha do aluno. Ajustes feitos no jogo (os ficheiros `.glb` ficam como vieram): a cabeça e as mãos ficam 20% mais pequenas para proporções mais realistas, os pés passam a sapatilhas brancas, os olhos ficam escuros e as calças em ganga. Se o modelo não carregar, o jogo usa a personagem desenhada em código (`criarAluno` em `src/04-mundo.js`).
