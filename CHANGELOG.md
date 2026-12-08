# Changelog

All notable changes to **capi-animation-engine** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.7.0](https://github.com/frederico-kluser/capi-animation-engine/compare/v1.6.0...v1.7.0) (2026-12-08)


### Features

* **engine:** a Grace Hopper e a haste dos óculos pelo rosto ([#5](https://github.com/frederico-kluser/capi-animation-engine/issues/5)) ([1e873ce](https://github.com/frederico-kluser/capi-animation-engine/commit/1e873ce0fabf2e7fd8a2a8133acf79a1e277b481))
* **engine:** nove personagens, mãos de cinco dedos e assets (v1.1.0) ([#2](https://github.com/frederico-kluser/capi-animation-engine/issues/2)) ([3ab03f4](https://github.com/frederico-kluser/capi-animation-engine/commit/3ab03f4be92adbb9eb1f916b7ffdf437913bafad))
* **engine:** o corpo 3D a partir de ficheiros de animação ([#11](https://github.com/frederico-kluser/capi-animation-engine/issues/11)) ([a9ff8c7](https://github.com/frederico-kluser/capi-animation-engine/commit/a9ff8c76db7d2b1880679f16e838d2aa47fb1c03))
* **engine:** o lipsync ao vivo e o catalogo do estudio no dist ([#7](https://github.com/frederico-kluser/capi-animation-engine/issues/7)) ([db1ad2b](https://github.com/frederico-kluser/capi-animation-engine/commit/db1ad2b6cd9529a580802c93794bb4aba4a84bda))
* **engine:** os personagens em 3D nas composições dos vídeos ([#13](https://github.com/frederico-kluser/capi-animation-engine/issues/13)) ([fca4b58](https://github.com/frederico-kluser/capi-animation-engine/commit/fca4b58962caa93187ee557479486f989cb94f26))
* **engine:** os rotulos da aula em cada lingua ([#9](https://github.com/frederico-kluser/capi-animation-engine/issues/9)) ([bccfe84](https://github.com/frederico-kluser/capi-animation-engine/commit/bccfe8432d6afcefdb3b73e5febe4f4e422c5408))
* **engine:** publica motor ofuscado com movement.json encriptado ([0fbee6b](https://github.com/frederico-kluser/capi-animation-engine/commit/0fbee6b4c405315f019a27aa5177d2f7421d1847))
* **engine:** sincroniza o estúdio com o novo Anotar no ar e as notícias ([#3](https://github.com/frederico-kluser/capi-animation-engine/issues/3)) ([e8e3269](https://github.com/frederico-kluser/capi-animation-engine/commit/e8e32692625c121175c2e8b6d967ab52e91db886))
* **engine:** sincroniza os gestos de mesa «aula e conversa» ([#4](https://github.com/frederico-kluser/capi-animation-engine/issues/4)) ([42529cd](https://github.com/frederico-kluser/capi-animation-engine/commit/42529cd6fe29cf3503c946abed83976e1b88fdf4))

## [Unreleased]

## [1.6.0] - 2026-12-08

### Features

- **Os personagens em 3D nas composições do estúdio** (2026-12-08): o corpo 3D deixou de ser só do `<Body3D>` e passou
  a desenhar os LUGARES dos vídeos gerados. O `Seat3D` (novo `render/Body3DSeat`) resolve o mesmo estado 2D do
  `<Anchor>`, passa-o a uma pose sentada (`core/body3d/from-2d`) e desenha-o na mesma caixa/`viewBox`, com o
  microfone do set a pousar no tampo — e o `furniture: false` deixa-o desenhar o corpo sem a mesa nem a cadeira (a
  fala, enquadrada pela cintura, e a review/podcast usam-no). As composições `AnchorTalk` e `AnchorReview` ganharam a
  prop `characters3d` (omissa: o desenho de sempre, byte a byte); as exportações do estúdio ligam-na e o
  `Body3DArt` ganhou `furniture`. O `from-2d` saiu do estúdio para `core/body3d` do motor.

## [1.5.0] - 2026-12-07

### Features

- **O corpo 3D a partir de um ficheiro de animação** (2026-12-07): o personagem INTEIRO em 3D, das orelhas aos
  sapatos (o tronco com o fato, os braços, as luvas, as calças e os sapatos), no estilo do 2D (o contorno a tinta, o
  tom, a meia-sombra e a sombra pela luz, o fio de luz), a fazer um movimento lido de um **ficheiro de animação de
  corpo**, de pé com o chão ou sentado à mesa. Tudo na raiz (`capi-animation-engine`):
  - **`<Body3D>`** — o componente (`motion`, `timeMs`, `stage: 'standing' | 'seated'`, `camera`, `character`, o rosto e
    o visual como no `<Anchor>`; `idPrefix` para SSR estável); sem `motion`, o corpo em repouso;
  - **ler um ficheiro** — `loadBodyMotions(bytes, nome)`, `importBodyFile`, `detectBodyFileFormat`: **BVH**, **FBX**
    7.0–7.7 (binário ou texto), **glTF/GLB** e **VRMA**, o formato pelos bytes; os ossos pelo nome (Mixamo, Unreal,
    Unity, VRM, Blender, 3ds Max — `normalizeBoneName`, `mapHumanoid`); um ficheiro sem esqueleto humano recusa-se com
    o porquê. Os leitores sozinhos: `parseBvh`, `parseFbx`, `parseGltf`;
  - **o retarget** (`retargetClip`) passa só as rotações: as proporções são as do nosso corpo (`BODY3D_RIG`);
  - **a pose de um instante** — `solveBodyPose(motion, ms, { stage, root, tableRest, footLock })` e `restBodyPose`: de
    pé, os pés presos ao chão enquanto assentes e o deslocamento `inPlace` / `turnInPlace` / `free`; **sentado à mesa**,
    a bacia presa à cadeira, os antebraços pousam no tampo quando o clip os baixa e nenhuma junta atravessa a mesa
    (`BODY3D_TABLE`, `BODY3D_CHAIR`, `BODY3D_SEAT`);
  - **a câmara e a projeção** — `makeBody3DView`, `BODY3D_CAMERAS` (ortográfica, roda à volta do personagem; a luz fica
    presa ao ecrã) e `projectBody` (o que se vê);
  - **o ombro sem junta à vista**: a manga nasce atrás do ombro do casaco e só passa à frente dele onde está mesmo à
    frente (um z-buffer vértice a vértice, com a fronteira esbatida);
  - **a cabeça de lado com as arestas redondas**: o raio sai da vista (`headRound`, `HEAD_ROUND`: 0 até 50° entre a cara
    e a vista, como em todos os ângulos do 2D; 72 px de perfil), e de costas a nuca, com as orelhas, os tufos e a juba
    de um bicho desenhados com a viragem de verdade;
  - **as sombras** projetadas ao longo da luz, a partir da pose: no chão, de contacto debaixo das solas, no tampo, no
    casaco (os braços, a cabeça) e nas calças (a bainha);
  - **uma roupa**: o fato, na cor do visual (`topColor`); a mesma tecnologia serve as próximas;
  - **exemplos** — `sampleBvh(id)` e `BODY3D_SAMPLES` (acenar, apresentar, apontar, pensar, palmas, andar: BVH gerados
    por código) e os contratos (`BodyMotion`, `BodyPose3D`, `Body3DStage`, `Body3DRootMode`, `Body3DCamera`…).
- O desenho 2D sai igual: o `<Anchor>` não muda (o fato 2D passou a desenhar-se pelo mesmo mapeamento que o 3D reusa).

## [1.4.0] - 2026-12-07

### Features

- **Aula em cada língua** (2026-12-07): os rótulos fixos do tutorial — «CONCEITO», «ANALOGIA», «PENSE»,
  «EXERCÍCIOS», «CHAMADA», «Onde não serve: » — passam a poder ir na língua da versão localizada, sem mudar o desenho
  de quem não os pede:
  - **contratos** (`.`): `TutorialLabels`, `TUTORIAL_LABELS_PT_BR` (`contracts/tutorial.ts`) e `ReviewSpec.labels`;
  - **core** (`.`): `TUTORIAL_LABELS` e `tutorialLabels(language)` (`core/tutorial/labels.ts`) com pt-BR, en, es e zh
    (uma língua sem tradução cai no inglês; sem língua, nos de sempre em pt-BR);
  - **remotion** (`./remotion`): `ReviewFrameViewProps.labels`, `VisitCallLayerProps.label` e a arte com `label` /
    `limitPrefix` (`TutorialCardArt`, `TutorialStudyLinkArt`, `VisitCallChromeArt`) — os cartões, a faixa de estudo e a
    etiqueta da chamada na língua.

## [1.3.0] - 2026-12-06

Sincronizado com o código do **capi-animation-studio** (`packages/anchor`) pelo `scripts/build-capi-engine.mjs`.
**Inclui também o catálogo da v1.2.0** (a Grace Hopper e as peças da Marinha, os cinco retratos novos, as mãos de
cinco dedos, as poses de mesa «aula e conversa», as notícias, o curso automático e as miniaturas de aula), porque a
v1.2.0 ficou no repositório e **não chegou ao npm**: quem instala recebe tudo o que o estúdio tem hoje.

### Features

- **Lipsync ao vivo (o microfone → a boca)** — o módulo pronto e testado do modo ao vivo:
  - **raiz** (`capi-animation-engine`): `VoiceLipsync` (o núcleo puro — `push(amostras, instanteMs)` → nível, chão de
    ruído, pico e a boca) e `mouthFromVoiceMouth` (os três números 0–1 → a geometria `Partial<MouthShape>` que o
    `<Anchor mouth={…}>` desenha); `analyzeVoiceFrame` e `VoiceMouth` continuam abertos a quem só quer os números;
  - **`./web`**: `openMicrophone()` (`getUserMedia` + `AudioContext` + `AnalyserNode`, sem realimentação),
    `createAnalyserLipsync(analyser)` (o `read(instanteMs)` de cada frame), `startMicrophoneLipsync()` (sem React) e
    `useMicrophoneLipsync()` (o hook: `start`/`stop`/`frame`/`running`/`error`, a ~30 fps, com limpeza ao desmontar);
  - **`<AnchorMic>`**: o componente pronto a usar — um `<Anchor>` vivo (respiração e piscadas) com a boca do
    microfone quando `started`/`autoStart`, mais `onFrame`/`onError`; em SSR desenha em repouso sem tocar em
    `window`/`navigator`. O microfone exige um gesto do utilizador e um contexto seguro (https/localhost), e o som
    não sai do browser.
- **`canAudioTrack(language)`** (`core/dub`): diz se uma língua pode entrar como faixa de áudio (as do
  `CONTENT_LANGUAGE_IDS`, incluindo as não latinas) — a dobragem do vídeo continua só para escrita latina.
- **Chinês (`zh`) nas línguas do canal**: `CONTENT_LANGUAGES.zh` (`中文（简体）`, `zh-CN` no YouTube) e `'zh'` no
  `CONTENT_LANGUAGE_IDS`; `DEFAULT_AUDIO_TRACK_LANGUAGES = ['pt-BR', 'es', 'zh']` e
  `DEFAULT_TARGET_LANGUAGES = ['pt-BR', 'es']`.
- **Faixas de áudio com encaixe no tempo** (`core/dub/timing`): a previsão por caracteres/s, a prova, o veredito do
  ritmo (±25 %), os prompts com o tempo de cada fala e a calibração por voz — o motor do processo de cada vídeo do
  estúdio.

### Changed

- **O canal passou a inglês**: `SOURCE_LANGUAGE` = `'en'` (era `pt-BR`) e o `CONTENT_LANGUAGE_IDS` começa em `en`;
  os pedidos-padrão do «Criar»/podcast/review, os capítulos de reserva do YouTube (`Opening` / `Part N`) e as
  hashtags de reserva (`#CapiStudy #Programming #AI`) estão em inglês; o rótulo do formato `critique` passou a
  «Review» e a miniatura da aula diz «Lesson N». Quem dependia dos textos/defaults em português deve fixar a língua
  nos pedidos.
- `dist/`: **451 módulos `.js` ofuscados e 450 `.d.ts`** (eram 448 e 447).
- A haste dos óculos segue a altura dos olhos do rosto (`templePoints(..., eyeLift)`) — o âncora não muda (0).

### Fixed

- As impressões digitais dos motores da review e os testes do canal foram alinhados com o código atual do estúdio.

## [1.2.0] - 2026-12-02

Sincronizado com o código do capi-animation-studio (`packages/anchor`) pelo `scripts/build-capi-engine.mjs`.

### Features

- **A Grace Hopper**: um retrato novo (`hopper`) e as peças da farda — o cabelo curto ondulado `shortWaves`, o
  boné 3D `navyCap` (a coroa alta, a pala voltada para cima em U, o cordão e as folhas douradas, o escudo e a
  águia) e a meia-armação `browline`; a farda de serviço azul da Marinha vem no `look` dela (gravata preta,
  botão dourado, fitas e placa). 15 personagens no total.
- **A haste dos óculos segue a altura dos olhos**: `templePoints` passa a aceitar o deslocamento vertical do
  rosto (`eyeLift`) e a dobra da haste deixa de cair na diagonal nos retratos e nas famílias de animais; o
  âncora não muda (0).
- **A Capi redesenhada**: pelagem (`coat`), topete esculpido e tufos na silhueta, bochechas fofas, olho «anime» com
  segundo brilho, blush em três traços e sombreado suave com luz de recorte; bigodes 3D nos outros animais.
- **5 personagens novos** (retratos humanoides): `torvalds`, `lovelace`, `turing`, `unclebob`, `knuth` — 14 no total.
- **10 gestos de mesa «aula e conversa»** (163 poses no total, 83 com ciclo próprio): `typeTable`, `pressKey`,
  `pointScreenTable`, `askOpen`, `betThump`, `connectDots`, `putInside`, `moveOverTable`, `riseTable` e `xBlock` —
  os cotovelos pousados no tampo, a mão do lado do microfone aquém dele; `moveOver` e `raiseLevel` passam a fazer-se
  à mesa como `moveOverTable` e `riseTable`. Os cartões, as intenções e as regras do podcast que os prompts leem
  vêm com eles; o prompt do modo fala não muda.
- **36 rascunhos de gestos de mesa** em `presets/drafts/table-drafts.ts` (`TABLE_DRAFTS`): poses e ciclos já
  desenhados, ainda fora do catálogo (não são `PoseId`); desenham-se passando a pose como objeto.
- **30 poses novas** (153 no total, 74 com ciclo próprio): `pointDown pointBack fingerGuns comeHere blahBlah moneyRub
  snapFingers grabIdea boom countFive tada whoa bow groove drumRoll rollOn checkWatch wipeBrow lookAhead chopDown
  soSoHand rubHandsUp frameShot pinchPrecise lowerLevel moveOver tableCountOne tableCountTwo tableCountFour tableCountFive`.
- **«Anotar no ar» (`writeAir`) redesenhada**: o indicador escreve uma assinatura curta e um sublinhado ao lado do
  rosto, com a outra mão parada; uma frase de 1500 ms em vez de três vaivéns de 300 ms. O ciclo aceita um **percurso
  por poses-chave** (`keyframes`) além da outra ponta (`swing`) e da partitura (`taps`).
- **Notícias**: os cartões do short de uma notícia (`core/news`), a capa com «Encaixar»/«Preencher» e o contrato do
  artigo.
- **Curso automático**: a autoridade durável do curso, o DAG curso/aula e a admissão por memória/API (`core/course-auto`).
- **Miniaturas de aula**: as peças de texto do terminal (`core/thumbs/lesson`, `terminal`) e os portões que saem antes
  do render (`core/tutorial/gate-exits`).
- **5 formas de luva novas** (31 no total): `spread`, `beckon`, `beak`, `rub`, `snap`.
- Apontar para um alvo (o ângulo do braço calculado a partir de um ponto ou zona) e contar pelos dedos o número dito.
- Visual: óculos `wire`; cabelos `sweptBack`, `victorianBraids`, `neatPart`, `sideSwept`, `baldCrown`; cores de cabelo
  `ash`, `deepBrown`, `ivory`; roupa `victorianDress`; cor `mauve`.
- «Visita» (um convidado histórico numa videochamada que vira a cabeça para quem fala), clonagem de voz, verificação
  de deriva da voz, léxico de pronúncia pt-BR e o contrato de cena por frame para o renderizador nativo.

### Changed

- `dist/`: 447 módulos `.js` ofuscados e 446 `.d.ts` (eram 353 e 352 na v1.1.0). Os formatos `anchor-embed` v1 e o
  envelope v1 não mudaram: um `movement.json` da v1.0.0 continua a abrir.
- A pose `namaste` saiu do catálogo a pedido do dono (153 poses, 74 com ciclo): quem a pedisse por nome passa a
  receber o erro de pose desconhecida.

## [1.1.0] - 2026-11-14

### Features
- **assets:** letra Anton (OFL) das miniaturas em ./assets/* ([4bae4d4](https://github.com/frederico-kluser/capi-animation-engine/commit/4bae4d4))
- **engine:** seis personagens novos, mãos de cinco dedos e 11 poses ([ebfe70a](https://github.com/frederico-kluser/capi-animation-engine/commit/ebfe70a))
- **engine:** digitar, comer, 29 expressões e 17 roupas (03-11) ([7807203](https://github.com/frederico-kluser/capi-animation-engine/commit/7807203))
- **embed:** movement.json cifrado com o áudio m4a embutido no envelope ([34a9f27](https://github.com/frederico-kluser/capi-animation-engine/commit/34a9f27))

### Documentation
- **skill:** os 9 personagens, as personas e o motor no npm ([f6eda19](https://github.com/frederico-kluser/capi-animation-engine/commit/f6eda19))
- **readme:** o elenco de 9, o catálogo de 14-11 e os requisitos reais ([7bba9e3](https://github.com/frederico-kluser/capi-animation-engine/commit/7bba9e3))
- **governanca:** regista a política merge, nunca rebase ([27e9b61](https://github.com/frederico-kluser/capi-animation-engine/commit/27e9b61))

### Tests
- **engine:** o catálogo de 2026-11-14, as entradas e os assets ([e1cdbbf](https://github.com/frederico-kluser/capi-animation-engine/commit/e1cdbbf))

### Chores
- **git:** ignora artefactos do pnpm (projeto usa npm) ([b47f070](https://github.com/frederico-kluser/capi-animation-engine/commit/b47f070))

## [1.0.0] - 2026-08-22

### Added

- Motor vetorial React/SVG a 60 fps para o personagem Capi (`capybara`) e Âncora (`anchor`), com suporte aos modos `talk`, `podcast` e `review`.
- Componente `<AnchorLivePlayer>` (`capi-animation-engine/web`) sincronizado ao relógio de áudio com suporte a estado `thinking` e overrides em tempo real de `character`, `outfit` e `background`.
- Encriptação e autenticação AEAD ChaCha20-ARX (`capi-encrypted-movement` / `chacha20-arx-v1`) para ficheiros `movement.json` via `encryptMovementData`, `decryptMovementData`, `isEncryptedMovement` e `readEmbedData`.
- Distribuição pública blindada em `dist/` (269 módulos `.js` ofuscados + 268 declarações `.d.ts`, zero `.map` ou código-fonte `.ts`/`.tsx`) verificada por `scripts/verify-dist.mjs` e suíte `tests/engine.test.mjs`.

[Unreleased]: https://github.com/frederico-kluser/capi-animation-engine/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/frederico-kluser/capi-animation-engine/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/frederico-kluser/capi-animation-engine/releases/tag/v1.0.0
