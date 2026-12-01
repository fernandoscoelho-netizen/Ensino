# Modelos 3D da personagem

| Ficheiro | Origem | Licença |
|---|---|---|
| `aluno-rapaz.glb` | Microsoft Rocketbox Avatar Library, avatar `Male_Adult_06` | MIT (ver `LICENSE-Rocketbox.txt`) |
| `aluno-rapariga.glb` | Microsoft Rocketbox Avatar Library, avatar `Female_Adult_08` | MIT (ver `LICENSE-Rocketbox.txt`) |

Fonte: <https://github.com/microsoft/Microsoft-Rocketbox>. Copyright (c) 2020 Microsoft.

## Conteúdo

- Malha de alta resolução, com texturas fotográficas de corpo e cabeça (cor a 1024 px e relevo a 512 px), e cabelo e pestanas com transparência.
- Três animações da mesma biblioteca (`Assets/Animations`): `Idle` (`*_idle_neutral_01`, primeiros 6 s), `Walk` (`*_walk_neutral_01`) e `Run` (`*_run_neutral_01`). O deslocamento da raiz foi retirado para as animações ficarem no sítio; o jogo é que move o aluno.
- Comprimido com meshopt (`EXT_meshopt_compression`), por isso o jogo usa o `MeshoptDecoder` do three.js.

## Como foram gerados

Os scripts estão em `codigo/tools/rocketbox/`:

1. Converter as texturas TGA para PNG (1024 px para cor, 512 px para relevo; transparência quantizada).
2. `converter.html` + `converter.js`: carrega o FBX com o `FBXLoader` num Chrome sem cabeça, junta as animações, limpa as faixas e exporta GLB com o `GLTFExporter`.
3. `otimizar.mjs` (glTF-Transform + meshoptimizer): `dedup`, `prune`, `resample` e compressão meshopt.

No jogo, o modelo fica a 95% do tamanho original, o que dá 1,74 m ao rapaz e 1,62 m à rapariga. Se o modelo não carregar, aparece a personagem desenhada em código (`criarAluno` em `src/04-mundo.js`), e aí podem escolher-se as cores.
