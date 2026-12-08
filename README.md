# capi-animation-engine

<p align="center">
  <a href="https://github.com/frederico-kluser/capi-animation-engine/actions/workflows/ci.yml"><img src="https://github.com/frederico-kluser/capi-animation-engine/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/capi-animation-engine"><img src="https://img.shields.io/npm/v/capi-animation-engine" alt="npm"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License: MIT"></a>
  <a href="https://github.com/frederico-kluser/capi-animation-engine/releases"><img src="https://img.shields.io/github/v/release/frederico-kluser/capi-animation-engine" alt="GitHub release"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg" alt="Node >= 20.0.0"></a>
</p>

> Motor vetorial React/SVG a 60 fps do Capi e do elenco — 15 personagens: o âncora, oito animais e sete retratos (Einstein, Torvalds, Lovelace, Turing, Uncle Bob, Knuth e **Grace Hopper**) —, sincronizado ao relógio de áudio com instruções `movement.json` encriptadas (ChaCha20-ARX), o áudio embutido no próprio JSON e blindagem anti-engenharia-reversa. Tem ainda o **lipsync ao vivo**: o microfone mexe a boca do boneco em tempo real (`<AnchorMic>`/`useMicrophoneLipsync` no `./web`).

## Instalação

```bash
npm install capi-animation-engine react react-dom

# só para a entrada raiz (<Anchor>, resolveAnchor, catálogos) ou para ./remotion:
npm install remotion
```

**Requisitos de runtime:**
- **Node.js**: `>= 20.0.0`
- **React / React DOM**: `>= 18.2.0`
- **Remotion** `>= 4.0.0`: **dispensável** em `capi-animation-engine/web` (o leitor, um único bundle com o Remotion trocado por um stub), `./export` e `./node`; **necessário** na entrada raiz `capi-animation-engine` (que reexporta também os leitores web, presos aos adaptadores Remotion) e em `./remotion`.

## Uso

### 1. Player Web ao vivo com `movement.json` encriptado e áudio embutido (`<AnchorLivePlayer>`)

O componente `<AnchorLivePlayer>` aceita diretamente tanto um objeto `EmbedTalkData` como um envelope encriptado `EncryptedMovementEnvelope` (`movement.json`). O áudio (`.m4a` AAC) já vai **embutido e cifrado dentro do próprio `movement.json`** (`audio.dataBase64`), pelo que **não é necessário passar `audioUrl` externo** (embora `audioUrl` continue aceite como sobreposição opcional). O player sincroniza poses, visemas de lip-sync, piscadas e micro-movimento ao `currentTime` do áudio a 60 fps, com suporte a estado `thinking` (idle orgânico) e modificadores visuais em tempo real:

```tsx
import { useEffect, useState } from 'react';
import { AnchorLivePlayer, type EncryptedMovementEnvelope } from 'capi-animation-engine/web';

export function CapiStage({
  movementUrl,
  thinking = false,
}: {
  movementUrl: string;
  thinking?: boolean;
}) {
  const [movement, setMovement] = useState<EncryptedMovementEnvelope | null>(null);

  useEffect(() => {
    fetch(movementUrl)
      .then((res) => res.json())
      .then((data) => setMovement(data));
  }, [movementUrl]);

  return (
    <div style={{ width: '100%', maxWidth: 960, aspectRatio: '16 / 9' }}>
      <AnchorLivePlayer
        movement={movement}
        thinking={thinking}
        character="lion"
        outfit={{ preset: 'mundodev' }}
        background={{ kind: 'studio' }}
      />
    </div>
  );
}
```

O som nunca arranca sozinho ao montar (`autoPlay={false}` por omissão): começa no clique de quem vê, ou com `autoPlay` depois de uma interação.

### 2. Renderização SVG determinística frame-a-frame (`<Anchor>`, `renderAnchorSvg`)

Para controlar diretamente o personagem em qualquer frame ou estado resolvido (entrada raiz — requer `remotion` instalado):

```tsx
import { Anchor, resolveAnchor } from 'capi-animation-engine';

export function CapiAvatar() {
  const state = resolveAnchor({
    character: 'capybara',
    pose: 'explainOpen',
    expression: 'warm',
    outfit: { preset: 'tech', glasses: 'round' },
    frame: 45,
    fps: 60,
  });

  return <Anchor state={state} width={480} height={480} title="Capi" />;
}
```

Sem Remotion, o mesmo desenho sai em string SVG pura (servidor, Node, testes) por `./export`:

```ts
import { renderAnchorSvg } from 'capi-animation-engine/export';

const svg = renderAnchorSvg({ character: 'einstein', pose: 'tapTemple', expression: 'focused', width: 480, height: 384 });
```

### 3. Encriptação com áudio embutido e leitura autenticada do `movement.json` (`encryptMovementData` / `embedAudioInMovement` / `readEmbedData`)

O motor protege o payload de coreografia, visemas, timeline e o próprio áudio (`.m4a` em base64) num envelope autenticado AEAD (`capi-encrypted-movement`), impedindo inspeção em texto claro ou adulteração de instruções:

```ts
import {
  embedAudioInMovement,
  encryptMovementData,
  extractEmbeddedAudio,
  decryptMovementData,
  isEncryptedMovement,
  readEmbedData,
  resolveEmbedAudioSrc,
} from 'capi-animation-engine/web';

// 1. Embutir o áudio (.m4a) e encriptar num único envelope AEAD ChaCha20-ARX
const encryptedEnvelope = encryptMovementData(talkEmbedData, {
  seedHint: 'aula-01',
  audioBytes: mp4AudioUint8Array,
  audioMimeType: 'audio/mp4',
});
console.log(isEncryptedMovement(encryptedEnvelope)); // true
// JSON.stringify(encryptedEnvelope) não expõe "timeline", "tracks", "pose", o personagem nem o áudio

// 2. Validar e desencriptar automaticamente no cliente ou servidor
const check = readEmbedData(encryptedEnvelope);
if (check.ok) {
  console.log(check.data.character, check.data.durationMs);
  console.log(resolveEmbedAudioSrc(check.data.audio)); // data:audio/mp4;base64,...
}

// 3. Extrair metadados e bytes do áudio embutido, ou verificar integridade AEAD
const audioInfo = extractEmbeddedAudio(encryptedEnvelope);
const result = decryptMovementData(encryptedEnvelope);
if (!result.ok) {
  console.error(result.problems);
}
```

### 4. Modificadores em tempo real (`character`, `outfit`, `background`)

Mesmo quando o `movement.json` vem assinado e encriptado, `<AnchorLivePlayer>` permite sobrepor em tempo real o personagem (qualquer um dos 15), o visual (`outfit`) e o cenário (`background`):

```tsx
<AnchorLivePlayer
  movement={encryptedMovement}
  character="cat"
  outfit={{
    top: 'hoodie',
    topColor: 'teal',
    glasses: 'sunglasses',
    hat: 'capBackwards',
  }}
  background={{
    kind: 'color',
    color: '#0f172a',
  }}
/>
```

| Modificador | Valores |
| :--- | :--- |
| `character` | 15 personagens — `anchor`, `capybara`, `donkey`, `dog`, `cat`, `parrot`, `monkey`, `lion`, `einstein`, `torvalds`, `lovelace`, `turing`, `unclebob`, `knuth`, `hopper` (ver a tabela seguinte) |
| `outfit.top` | 18 roupas (inclui `victorianDress`): `suit`, `hoodie`, `tshirt`, `polo`, `sweater`, `shirt`, `blazer`, `bomber`, `turtleneck`, `jersey`, `vest`, `cardigan`, `denimJacket`, `leatherJacket`, `flannel`, `labCoat`, `trackJacket` |
| `outfit.topColor` | 16 cores: `navy`, `black`, `grey`, `white`, `lilac`, `burgundy`, `coral`, `mustard`, `teal`, `orange`, `red`, `pink`, `camel`, `sky`, `denim`, `mauve` |
| `outfit.preset` | 7 visuais prontos (a cabeça e a roupa): `mundodev`, `casual`, `streamer`, `sporty`, `tech`, `scientist` (a bata de laboratório), `biker` (o casaco de cabedal) |
| `outfit.hair` / `hairColor` | 14 cabelos (`none`, `tuft`, `spiky`, `curly`, `sidePart`, `bun`, `mundodev-flame`, `wild`, `sweptBack`, `victorianBraids`, `neatPart`, `sideSwept`, `baldCrown`, `shortWaves`) e 10 cores (`dark`, `brown`, `blond`, `ginger`, `silver`, `mundodev-orange`, `white`, `ash`, `deepBrown`, `ivory`) — **só em humanoides** |
| `outfit.glasses` · `hat` · `headphones` | `none`, `round`, `square`, `sunglasses`, `mundodev-glasses`, `wire`, `browline` · `none`, `cap`, `capBackwards`, `navyCap` · `none`, `over`, `headset`, `mundodev-headphones` |

### 5. Lipsync ao vivo: o microfone → a boca (`<AnchorMic>` / `useMicrophoneLipsync`)

Além de ler um `movement.json`, o motor sabe **ouvir**: o módulo de lipsync ao vivo abre o microfone,
analisa o som a cada frame e move a boca do boneco — o mesmo núcleo do modo ao vivo do estúdio
(`core/capture/voice`), agora com um adaptador de browser pronto.

```tsx
// O componente pronto a usar: um <Anchor> vivo (respiração e piscadas) com a boca do microfone.
// `started` vem de um clique do utilizador (os browsers exigem um gesto e contexto seguro: https/localhost).
import { AnchorMic } from 'capi-animation-engine/web';

const [mic, setMic] = useState(false);

<button onClick={() => setMic(true)}>Falar</button>
<AnchorMic character="hopper" outfit={{ top: 'suit', topColor: 'navy' }} started={mic} onError={(m) => setError(m)} />;
```

```tsx
// …ou o hook, para controlar a boca na tua própria cena:
import { useMicrophoneLipsync } from 'capi-animation-engine/web';
import { Anchor } from 'capi-animation-engine';

const mic = useMicrophoneLipsync({ sensitivity: 0.6 });
// mic.start() num onClick; mic.stop() no fim; mic.running, mic.error, mic.frame?.mouth
<Anchor character="anchor" pose="explain" mouth={mic.frame?.mouth} />;
```

```ts
// …ou sem React nenhum (canvas, WebGL, o que for): só os números, no teu relógio.
import { openMicrophone, createAnalyserLipsync } from 'capi-animation-engine/web';

const microphone = await openMicrophone(); // getUserMedia + AudioContext + AnalyserNode (sem realimentação)
const lipsync = createAnalyserLipsync(microphone.analyser);
// a cada frame (requestAnimationFrame):
const frame = lipsync.read(performance.now());
// frame: { open, round, wide, active, level, floorDb, peakDb, mouth }
// `mouth` é um Partial<MouthShape> pronto para o <Anchor mouth={…}>; ou desenha tu com open/round/wide.
microphone.stop(); // no fim: fecha as faixas e o contexto
```

| Peça | Onde | O que é |
| :--- | :--- | :--- |
| `VoiceLipsync` | `.` | O núcleo puro: `push(amostras, instanteMs)` → nível, chão de ruído, pico e a boca (`mouth`); `reset()` volta ao repouso |
| `mouthFromVoiceMouth` | `.` | Os três números (0–1) → a geometria da boca (`Partial<MouthShape>`): abrir desce a borda de baixo, redondo estreita (O/U), esticado alarga (E/I); no silêncio é a boca `rest` |
| `analyzeVoiceFrame` / `VoiceMouth` | `.` | A análise espectral e a suavização (reexportadas para quem só quer o `open`/`round`/`wide` originais) |
| `openMicrophone()` | `./web` | Pede o microfone e monta o `AnalyserNode` (nada ligado à saída); `stop()` fecha tudo |
| `createAnalyserLipsync(analyser)` | `./web` | Prende o núcleo a um analisador: `read(instanteMs)` lê o domínio do tempo e devolve o frame |
| `startMicrophoneLipsync()` | `./web` | As duas juntas, **sem React** (`read`/`stop`) |
| `useMicrophoneLipsync()` | `./web` | O hook: `start()`/`stop()`/`frame`/`running`/`error`; loop a ~30 fps e limpeza ao desmontar |
| `<AnchorMic>` | `./web` | O componente: `<Anchor frame={relógio vivo} mouth={boca do mic} />`; `started`, `autoStart`, `onFrame`, `onError` |

O microfone exige um **gesto do utilizador** e um contexto seguro (https ou localhost); o `<AnchorMic>` **não abre
sozinho** e, em SSR, desenha o boneco em repouso (não toca em `window`/`navigator`). O hook lê o `AnalyserNode`
com `getFloatTimeDomainData` (as últimas `fftSize` amostras), não precisa de `audioWorklet` e não grava nada: o som
não sai do browser.

### 6. O elenco: 15 personagens, o mesmo corpo

Todos partilham o corpo, as poses, as expressões, os visemas e as animações; muda o que se vê — o desenho do rosto, as cores, a forma da cabeça e os elementos presos a ela. O `movement.json` leva a **base** (o id abaixo); trocar de personagem não regenera nada.

| `character` | Nome | Rosto · olhos | Extras | Veste |
| :--- | :--- | :--- | :--- | :--- |
| `anchor` | Âncora (o predefinido) | `human` · olhos escuros que deslizam | — (cabeça Redonda, cantos de 90) | cabelo e todos os acessórios |
| `capybara` | Capivara | `capybara` (focinho) · ponto de luz | orelhas | acessórios sim, cabelo não |
| `donkey` | Burro (refeito em 2026-11-14) | `capybara` · ponto de luz | orelhas compridas, topete | acessórios sim, cabelo não |
| `dog` | Cachorro | `capybara` · ponto de luz | orelhas caídas | acessórios sim, cabelo não |
| `cat` | Gato | `capybara` (riscas, bigodes) · ponto de luz | orelhas em bico | acessórios sim, cabelo não |
| `parrot` | Papagaio (arara vermelha) | `bird` (bico que abre com a boca) · ponto de luz | penacho | acessórios sim, cabelo não |
| `monkey` | Macaco | `capybara` (máscara) · ponto de luz | orelhas de lado | acessórios sim, cabelo não |
| `lion` | Leão | `capybara` · ponto de luz | juba, orelhas | óculos e auscultadores sim; **cabelo e boné não** (a juba) |
| `einstein` | Einstein (retrato) | `portrait` (globo, íris, pálpebras, rugas, bigode) · pupila | — | tudo; sem cabelo no visual, o dele (`wild`, branco) |
| `torvalds` | Linus Torvalds (retrato) | `portrait` · pupila | — | tudo; `sweptBack` cinza, óculos `wire`, t-shirt preta |
| `lovelace` | Ada Lovelace (retrato) | `portrait` · pupila | — | tudo; tranças vitorianas, vestido vitoriano `mauve` |
| `turing` | Alan Turing (retrato) | `portrait` · pupila | — | tudo; cabelo `neatPart` castanho |
| `unclebob` | Uncle Bob (retrato) | `portrait` · pupila | — | tudo; `sideSwept` marfim, óculos `wire`, camisa de ganga |
| `knuth` | Donald Knuth (retrato) | `portrait` · pupila | — | tudo; coroa `baldCrown` branca, óculos `wire`, camisa `burgundy` |
| `hopper` | Grace Hopper (retrato) | `portrait` (olhos fundos, pálpebras, rugas, maçãs) · pupila | — | tudo; a farda azul da Marinha, o boné `navyCap`, a meia-armação `browline` e o cabelo `shortWaves` vêm no `look` dela |

A regra das **peças recusadas** é uma só e vale no desenho e nos avisos: pedida, uma peça que o personagem não veste fica de fora com aviso e o resto do visual mantém-se.

```ts
import { outfitFor, refusedSlots, wearsSlot, CHARACTER_IDS } from 'capi-animation-engine';

const avisos: string[] = [];
outfitFor({ hat: 'cap', glasses: 'round' }, 'lion', avisos); // { hat: 'none', glasses: 'round' }
// avisos[0]: 'o boné não serve a "lion" — "cap" ignorado: a juba não deixa usar boné (o resto do visual fica)'
wearsSlot('lion', 'glasses'); // true
refusedSlots('capybara');     // { hair: 'o cabelo só serve a personagens humanoides' }
```

No estúdio, cada base dá **personas** do elenco (nome, estilos, voz): Índice, Capi, Burro, Cachorro, Gato, Papagaio, Macaco, Leão, e os retratos Einstein, Torvalds, Lovelace, Turing, Uncle Bob, Knuth e Grace Hopper; ao gerar, o `movement.json` sai sempre com a base delas.

### 7. O corpo 3D: o personagem inteiro a fazer um ficheiro de animação (`<Body3D>`)

A cabeça já era 3D; o **corpo 3D** é o personagem INTEIRO em 3D, das orelhas aos sapatos (o fato, as mangas, as luvas,
as calças e os sapatos), no estilo do 2D e com saída vetorial. **Não se anima à mão**: lê-se um ficheiro de animação de
corpo (**BVH**, **FBX** 7.x binário ou texto, **glTF/GLB**, **VRMA** — o Mixamo, uma captura de movimento) e o
personagem faz o movimento, **de pé** (com o chão e a sombra) ou **sentado à mesa** (os antebraços pousam no tampo
quando o clip os baixa; nada atravessa a mesa). O retarget passa só as rotações: as proporções são sempre as nossas.

```tsx
import { Body3D, loadBodyMotions } from 'capi-animation-engine';

const bytes = new Uint8Array(await file.arrayBuffer());        // um .bvh, .fbx, .glb/.gltf ou .vrma
const { motions, warnings } = loadBodyMotions(bytes, file.name); // o formato sai dos bytes

<Body3D motion={motions[0]} timeMs={1200} stage="seated" character="capybara" camera={{ yaw: 20 }} />
```

- **A pose de um instante** é função pura do tempo: `solveBodyPose(motion, ms, { stage })` dá o esqueleto e
  `projectBody(pose, view)` o que se vê (a vista: `makeBody3DView(câmara, luz)`) — o mesmo `timeMs` dá sempre o mesmo
  desenho (Remotion, SSR).
- **A câmara** roda à volta do personagem (`yaw` até ±180: de lado, de costas) e inclina (`pitch`); a luz fica presa
  ao ecrã, como no 2D. De lado, a cabeça ganha **arestas redondas** (`headRound`): de perfil nunca é um quadrado. **As sombras** calculam-se da pose e da luz: no chão, debaixo das solas, no tampo, no casaco e
  nas calças.
- **Uma roupa por agora**: o fato, na cor do visual. **O elenco** veste-o com a sua cabeça e as suas mãos.
- **Exemplos sem ficheiro**: `sampleBvh('acenar' | 'apresentar' | 'apontar' | 'pensar' | 'palmas' | 'andar')`.

**O corpo 3D nos vídeos gerados** (2026-12-08): o estúdio passa a desenhar os LUGARES das composições com o corpo 3D
em vez do `<Anchor>` 2D. O `Seat3D` (exportado em `render/Body3DSeat`) resolve o mesmo estado 2D, passa-o a uma pose
sentada (`bodyPoseFrom2D`) e desenha-o na mesma caixa/`viewBox`, com o microfone do set; `furniture: false` desenha o
corpo sem a mesa nem a cadeira (a fala, enquadrada pela cintura). As composições `AnchorTalk` e `AnchorReview` têm a
prop `characters3d` — omissa, o desenho de sempre, byte a byte; a biblioteca ao vivo, o Studio e as folhas continuam em
2D.

### 8. O que o motor desenha (o catálogo da v1.2.0, 2026-12-02)

- **163 poses** (83 com ciclo próprio), 31 formas de luva e 13 objetos na mão, nos quinze personagens (v1.2.0: mais 30 poses — `pointDown`, `checkWatch`, `drumRoll`, `tada`, `groove`, `wipeBrow`… — e as mãos `spread`, `beckon`, `beak`, `rub`, `snap`). **11 poses novas**: `explainOneHand`, `explainWide`, `presentBoth`, `steeple` (mãos em tenda), `sizeWide`, `pointToSelf`, `brushOff`, `fingerWag`, `tapTemple`, `pointAside`, `raiseLevel` — `brushOff`, `fingerWag` e `tapTemple` com ciclo.
- **A Grace Hopper** (2026-12-02) — o retrato `hopper` e as peças da farda: o cabelo curto ondulado `shortWaves`, o boné 3D `navyCap` (a coroa alta, a pala voltada para cima em U, o cordão e as folhas douradas, o escudo e a águia) e a meia-armação `browline`; a farda de serviço azul da Marinha vem no `look` dela (gravata preta, botão dourado, fitas e placa). A haste dos óculos passa a seguir a altura dos olhos do rosto (`eyeLift`), o que acerta o ângulo em todos os rostos cujos olhos não estão à altura do âncora.
- **Gestos de mesa «aula e conversa»** (2026-11-28) — 10 poses com os cotovelos pousados no tampo e a mão do lado do microfone aquém dele: `typeTable` (digitar no tampo, sem portátil), `pressKey` (carregar numa tecla: «aperto o Enter»), `pointScreenTable` (o dedo e os olhos no ecrã atrás da mesa: «a tela mostrou»), `askOpen` (a palma da dúvida: «e se…?»), `betThump` (o punho no tampo: «aposto»), `connectDots` (os indicadores a tocar-se: «é como…»), `putInside` (pôr dentro: «guardar no arquivo»), `moveOverTable` (levar para o outro lado), `riseTable` («subiu») e `xBlock` (os braços em X: «bloqueado») — todas com ciclo menos `xBlock`. `moveOver` e `raiseLevel` passam a fazer-se à mesa como `moveOverTable` e `riseTable`.
- **Mãos de cinco dedos** refeitas, com a viragem da mão, braços e corpo refeitos.
- **Digitar no portátil** — as 27 poses `laptop*` (três modelos: o portátil, o «alien» e o ThinkPad): as duas mãos digitam por trás da tampa ao ritmo de uma pessoa (cada tecla ≈ 116 ms carregada, ≈ 150–176 ms entre teclas dentro da palavra, ≈ 5,8 teclas/s), o clique e ler o ecrã com os olhos nele; o ciclo dura **enquanto a pose durar** e o portátil entra e sai pelo colo. Com o portátil na mesa, **o rato está sempre à vista**.
- **Comer e mastigar** — 5 comidas (`sandwich`, `apple`, `cupcake`, `coxinha`, `popcorn`) na mesa do podcast e na mão (`prop: { id, hand, bites }`), as bocas `bite`, `chew` e `chewOpen`, a ação `eat` no podcast e `snackHold`/`snackBite` no modo fala.
- **29 expressões** (16 de 2026-11-03: `proud`, `delighted`, `relieved`, `amazed`, `smug`, `mischievous`, `determined`, `focused`, `confused`, `nervous`, `embarrassed`, `sympathetic`, `annoyed`, `disgusted`, `bored`, `sleepy`) e 24 bocas (12 expressivas + 12 visemas).
- **A câmara com os dois** (podcast): o plano a dois na interrupção, no riso partilhado e na pergunta que passa a vez; quem ouve olha para quem fala.
- **Review**: a TV fora da frente dos personagens e o foco na imagem (`placeReviewFocus`, `reviewFocusCrop`).
- **Aula localizada** (2026-12-07): os rótulos fixos do tutorial em cada língua (`TutorialLabels`,
  `TUTORIAL_LABELS_PT_BR`, `TUTORIAL_LABELS`, `tutorialLabels` — pt-BR/en/es/zh; sem eles, o desenho é o de sempre) e o
  caminho para os levar ao frame (`ReviewSpec.labels`, `ReviewFrameViewProps.labels`, `VisitCallLayer.label`); a arte
  aceita `label` e `limitPrefix` (`TutorialCardArt`) e o `label` da faixa de estudo e da etiqueta da chamada.
- **Legendas para o YouTube**: `captionsToYouTubeSrt` / `youtubeSrt` (`.srt` no formato que o YouTube lê).

```tsx
import { Anchor } from 'capi-animation-engine';

// o leão a abanar o dedo («nada disso»), com cara de maroto
<Anchor character="lion" pose="fingerWag" expression="mischievous" />
```

### 9. Quem escolhe os gestos, a cara e a câmara: o diretor Jev (no estúdio)

Desde 2026-11-03, quando o estúdio gera uma fala ou um podcast (`$S movement`, `$S video`), quem escolhe **frase a frase** a pose, a expressão, a reação de quem ouve e a intenção de câmara é o **diretor Jev** (`typesafe/jev-1.13`, decisões tipadas pelo OpenRouter): ≈ 0,4 s por frase em vez de 30–40 s, com 95,8 % de acerto no modo fala e 90,2 % no podcast contra rótulos escritos à mão. O modelo de linguagem continua a escrever as falas e a estrutura; `--director llm` volta aos prompts numa geração. O `movement.json` leva o resultado — o motor desenha-o igual, venha de quem vier.

### 10. Assets: a letra das miniaturas (`capi-animation-engine/assets/*`)

O desenho de miniaturas do estúdio (`ThumbView`, módulo interno em `capi-animation-engine/render/ThumbView`) usa a **Anton** com o nome CSS `'CapiThumb'` (pilha de reserva: Anton, Impact, Arial Black…). O pacote traz o ficheiro e a licença em `assets/fonts/`:

```ts
// no browser (Vite): o URL do ficheiro do pacote
import antonUrl from 'capi-animation-engine/assets/fonts/Anton-Regular.ttf?url';

document.fonts.add(await new FontFace('CapiThumb', `url(${antonUrl})`).load());
```

```ts
// em Node (render sem rede): embutir como @font-face
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const ttf = createRequire(import.meta.url).resolve('capi-animation-engine/assets/fonts/Anton-Regular.ttf');
const fontFace = `@font-face{font-family:'CapiThumb';src:url(data:font/ttf;base64,${readFileSync(ttf).toString('base64')}) format('truetype')}`;
```

A Anton é distribuída sob a **SIL Open Font License 1.1** ([`assets/fonts/OFL-Anton.txt`](assets/fonts/OFL-Anton.txt)); o resto do pacote é MIT.

## Documentação e Arquitetura

A documentação principal e referência de integração encontram-se neste repositório ([github.com/frederico-kluser/capi-animation-engine#readme](https://github.com/frederico-kluser/capi-animation-engine#readme)).

### Subpath Exports

| Entrypoint | Importação | Responsabilidade |
| :--- | :--- | :--- |
| `.` | `capi-animation-engine` | Motor core (`resolveAnchor`, `compileTimeline`, `sampleTimeline`), componente `<Anchor>`, catálogos (`CHARACTERS`, `CHARACTER_IDS`, `POSES`, `EXPRESSIONS`, `FACTORY_SCENARIOS`), a regra das peças recusadas (`outfitFor`, `refusedSlots`, `wearsSlot`), legendas, review, utilitários de embed o **lipsync ao vivo puro** (`VoiceLipsync`, `mouthFromVoiceMouth`) e o **corpo 3D** (`<Body3D>`, `loadBodyMotions`, `solveBodyPose`, `projectBody`). Requer `remotion`. |
| `./web` | `capi-animation-engine/web` | Players web React (`<AnchorLivePlayer>`, `<AnchorPlayer>`, `<AnchorTalkPlayer>`, `<AnchorPodcastPlayer>`, `<AnchorReviewPlayer>`), relógio de áudio a 60 fps (`useLiveClock`), criptografia AEAD (`encryptMovementData`, `decryptMovementData`, `readEmbedData`) e o **lipsync com o microfone** (`<AnchorMic>`, `useMicrophoneLipsync`, `openMicrophone`, `createAnalyserLipsync`, `startMicrophoneLipsync`). Bundle único, sem Remotion. |
| `./remotion` | `capi-animation-engine/remotion` | Adaptadores determinísticos para composições Remotion (`<AnchorRemotion>`, `<AnchorTalk>`, `<AnchorPodcast>`, `<AnchorReview>`, `useAnchorState`). |
| `./export` | `capi-animation-engine/export` | Serialização direta para string SVG pura (`renderAnchorSvg`) sem DOM e sem Remotion. |
| `./node` | `capi-animation-engine/node` | Utilitários Node.js para geração de folhas de contacto SVG/HTML e inspeção de poses em disco. |
| `./assets/*` | `capi-animation-engine/assets/fonts/Anton-Regular.ttf` | Ficheiros estáticos (hoje: a letra das miniaturas e a sua licença OFL). |

Os caminhos profundos `capi-animation-engine/<módulo>` (o `./*` do `exports`, com tipos) abrem os módulos internos — por exemplo `core/thumbs`, `core/youtube`, `core/cta`, `presets/cast` — para usos avançados; a API estável é a das entradas acima, e os módulos internos podem mudar em versões MINOR.

### Envelope `capi-encrypted-movement` (AEAD ChaCha20-ARX)

Os ficheiros `movement.json` produzidos para consumo no player web usam o formato autenticado `capi-encrypted-movement` (`v1`, algoritmo `CAPI-CHA20-ARX1`):
- **Confidencialidade de instruções**: a árvore completa de `timeline`, `tracks`, `cues`, `pose`, `speech` (visemas), o personagem, o áudio e os metadados de mídia é cifrada com stream cipher ARX de 20 rondas derivado de chave interna ofuscada + nonce aleatório de 96 bits (`iv`).
- **Integridade AEAD**: cada envelope carrega uma tag de autenticação de 128 bits (`tag`) calculada em tempo constante sobre o cabeçalho canónico, `iv` e `payload`. Qualquer modificação de 1 caractere em `payload`, `iv` ou `tag` faz `decryptMovementData` e `readEmbedData` devolverem `{ ok: false }` sem lançar exceções não tratadas.
- **Compatível para trás**: o formato não mudou desde a `v1.0.0` (`anchor-embed` v1 dentro do envelope v1); um `movement.json` da `v1.0.0` (com o áudio à parte, em `audio.src`) lê-se igual, e um novo pode trazer qualquer um dos 15 personagens e o áudio embutido.

### Motor de Renderização Blindado & Pipeline de Ofuscação

- **Determinismo a 60 fps**: cinemática inversa de braços (`solveElbow`), mistura de expressões faciais (`mixExpression`, `mixMouth`), respiração e micro-movimentos (`sampleAutoIdle`, `sampleMicroMotion`) são funções puras do tempo/frame; o próprio build é determinístico (recompilar o mesmo estúdio dá os mesmos bytes).
- **Distribuição blindada (`dist/`)**: o pacote público distribui exclusivamente os 451 módulos `.js` ofuscados (com cofres de strings XOR/base64, control-flow mangling e remoção total de comentários) acompanhados dos 450 ficheiros de definição de tipos `.d.ts`, sem ficheiros `.ts`/`.tsx` crus nem sourcemaps (`.map`), validados continuamente por `scripts/verify-dist.mjs` e por `tests/engine.test.mjs`.

### Skill Global para Agentes de IA (`skills/capi-engine-agent-skill`)

Este repositório inclui a skill global [`capi-engine-agent-skill`](skills/capi-engine-agent-skill/SKILL.md), registada por symlink nas raízes globais de skills (`~/.agents/skills`, `~/.claude/skills`, etc.), que ensina qualquer agente a instalar o motor em projetos web e a invocar localmente o estúdio para gerar tanto o `movement.json` criptografado com áudio embutido (`capi-engine.sh movement`) quanto vídeos renderizados (`capi-engine.sh video`), e a refazer este pacote a partir do estúdio (`capi-engine.sh build-engine`).

## Contribuição

Contribuições seguem o fluxo GitHub Flow com Commits Convencionais e validação obrigatória de integridade da build (`npm run lint && npm test`). Consulte:
- [Guia de Contribuição (`CONTRIBUTING.md`)](CONTRIBUTING.md)
- [Código de Conduta (`CODE_OF_CONDUCT.md`)](CODE_OF_CONDUCT.md)

## Versão e estado

- **Versão atual**: `v1.3.0` ([Releases](https://github.com/frederico-kluser/capi-animation-engine/releases) · [npm](https://www.npmjs.com/package/capi-animation-engine))
- **Estado**: `stable`
- **Política de versões suportadas e reporte de vulnerabilidades**: consulte [`SECURITY.md`](SECURITY.md) e [`CHANGELOG.md`](CHANGELOG.md).

## Licença

<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License: MIT"></a>

Distribuído sob a licença MIT. Consulte [`LICENSE`](LICENSE) para o texto legal completo. A letra Anton em `assets/fonts/` segue a SIL Open Font License 1.1.
