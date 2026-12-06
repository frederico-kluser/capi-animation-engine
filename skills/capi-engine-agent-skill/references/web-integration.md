# Integração Web Completa (`capi-animation-engine`)

## 1. Subpath Exports do Pacote

| Entrypoint | Importação | O que entrega |
| :--- | :--- | :--- |
| `.` | `capi-animation-engine` | Motor core (`resolveAnchor`, `compileTimeline`, `sampleTimeline`), `<Anchor>`, catálogos (`CHARACTERS`, `CHARACTER_IDS`, `POSES`, `EXPRESSIONS`, `FACTORY_SCENARIOS`), a regra das peças recusadas (`outfitFor`, `refusedSlots`, `wearsSlot`), criptografia/embed (`encryptMovementData`, `embedAudioInMovement`, `extractEmbeddedAudio`, `decryptMovementData`, `readEmbedData`, `resolveEmbedAudioSrc`) e o **lipsync ao vivo puro** (`VoiceLipsync`, `mouthFromVoiceMouth`, `analyzeVoiceFrame`, `VoiceMouth`). **Precisa de `remotion` instalado** (reexporta os leitores web, presos aos adaptadores Remotion). |
| `./web` | `capi-animation-engine/web` | Players web React (`<AnchorLivePlayer>`, `<AnchorPlayer>`, `<AnchorTalkPlayer>`, `<AnchorPodcastPlayer>`, `<AnchorReviewPlayer>`), relógio a 60 fps (`useLiveClock`, `usePlayerClock`), utilitários de `movement.json` encriptado e o **lipsync com o microfone** (`<AnchorMic>`, `useMicrophoneLipsync`, `openMicrophone`, `createAnalyserLipsync`, `startMicrophoneLipsync`). Um só bundle, **sem Remotion** — a entrada certa num site. |
| `./remotion` | `capi-animation-engine/remotion` | Componentes Remotion (`<AnchorRemotion>`, `<AnchorTalk>`, `<AnchorPodcast>`, `<AnchorReview>`, `useAnchorState`). |
| `./export` | `capi-animation-engine/export` | Serialização pura para string SVG (`renderAnchorSvg`) sem DOM e sem Remotion. |
| `./node` | `capi-animation-engine/node` | Utilitários Node.js para folhas de contacto SVG/HTML. |
| `./assets/*` | `capi-animation-engine/assets/fonts/Anton-Regular.ttf` | Ficheiros estáticos: a letra das miniaturas (`'CapiThumb'`, SIL OFL 1.1) e a licença. |

Os caminhos profundos (`capi-animation-engine/<módulo>`, ex.: `render/ThumbView`, `core/thumbs`, `presets/cast`) abrem módulos internos; não são API estável.

---

### O catálogo (v1.2.0, 2026-12-02)

- **15 personagens** (`CHARACTER_IDS`): os animais e o âncora — `anchor`, `capybara`, `donkey`, `dog`, `cat`, `parrot` (rosto `bird`), `monkey`, `lion` (juba; recusa o boné) — e os sete retratos — `einstein` (cabelo `wild` branco), `torvalds` (`sweptBack` cinza, óculos `wire`, t-shirt preta), `lovelace` (tranças vitorianas, vestido `victorianDress`), `turing` (`neatPart`), `unclebob` (`sideSwept` marfim, óculos `wire`), `knuth` (`baldCrown` branca) e **`hopper`** (Grace Hopper: farda azul da Marinha, boné `navyCap`, meia-armação `browline`, cabelo `shortWaves`). O cabelo e o boné só servem a humanoides (o âncora e os retratos): `outfitFor(outfit, character, avisos)` tira as peças recusadas e avisa.
- `POSES` (163, 83 com ciclo — as 27 `laptop*` digitam enquanto a pose durar, com o rato sempre à vista; `snackHold`/`snackBite` comem; as 10 poses de mesa «aula e conversa»), `EXPRESSIONS` (29), `MOUTHS` (24, com `bite`, `chew`, `chewOpen`), as 5 comidas na mão (`prop: { id: 'apple', hand: 'right', bites: 1 }`) e na mesa do podcast; 31 formas de luva e 13 objetos na mão, mãos de cinco dedos com a viragem da mão.
- A cabeça do âncora é a **Redonda** (cantos de 90: `HEAD_SHAPES.rounder`, a única forma); os animais ficam com a sua.

---

## 2. Como Funciona o `movement.json` Criptografado com Áudio Embutido

Quando geras um movimento pelo terminal (`capi-engine.sh movement "A fala." --out ./movement.json`), o ficheiro produzido tem o formato autenticado `capi-encrypted-movement`:

```json
{
  "format": "capi-encrypted-movement",
  "version": 1,
  "alg": "CAPI-CHA20-ARX1",
  "iv": "<16 bytes base64>",
  "tag": "<16 bytes MAC AEAD base64>",
  "payload": "<ciphertext ChaCha20-ARX base64 contendo timeline + poses + visemas + câmara + áudio .m4a em base64>"
}
```

- **Áudio embutido no JSON**: dentro do `payload` cifrado, `audio.dataBase64` guarda os bytes do `.m4a` (AAC 96 kbps, 48 kHz) e `audio.type` guarda `"audio/mp4"`.
- **Zero ficheiros externos**: o `<AnchorLivePlayer movement={movement} />` desencripta o envelope em memória, verifica a tag MAC de 128 bits em tempo constante e monta automaticamente `src="data:audio/mp4;base64,..."` no `<audio>` de relógio.
- **Retrocompatibilidade total**: se passares `audioUrl="/caminho/audio.m4a"` explicitamente ao `<AnchorLivePlayer>`, esse URL sobrepõe o áudio embutido. Um `movement.json` da v1.0.0 (áudio à parte, em `audio.src`) continua a ler-se no motor novo.

---

## 3. API de Criptografia e Áudio Embutido (`capi-animation-engine/web`)

```ts
import {
  embedAudioInMovement,
  encryptMovementData,
  extractEmbeddedAudio,
  decryptMovementData,
  readEmbedData,
  resolveEmbedAudioSrc,
} from 'capi-animation-engine/web';

// 1. Embutir bytes de áudio (.m4a) e encriptar num único passo:
const envelope = encryptMovementData(talkEmbedData, {
  seedHint: 'aula-01',
  audioBytes: mp4Uint8Array,
  audioMimeType: 'audio/mp4',
});

// 2. Ou embutir primeiro no objeto EmbedTalkData e encriptar depois:
const withAudio = embedAudioInMovement(talkEmbedData, mp4Uint8Array, 'audio/mp4');
const envelope2 = encryptMovementData(withAudio, 'aula-01');

// 3. Inspecionar/extrair o áudio embutido de um movement.json (encriptado ou não):
const audioInfo = extractEmbeddedAudio(envelope);
// -> { src, type: 'audio/mp4', bytes, dataBase64, dataUri: 'data:audio/mp4;base64,...', audioBytes: Uint8Array }

// 4. Validar e desencriptar com verificação AEAD:
const check = readEmbedData(envelope);
if (check.ok) {
  const audioSrc = resolveEmbedAudioSrc(check.data.audio); // data:audio/mp4;base64,...
}
```

---

## 4. Props Completas do `<AnchorLivePlayer>`

| Prop | Tipo | Omissão | Descrição |
| :--- | :--- | :--- | :--- |
| `movement` | `EmbedTalkData \| EncryptedMovementEnvelope \| null` | *(obrigatório)* | O `movement.json` (encriptado ou em memória); `null` deixa o Capi vivo em repouso (`idle`). |
| `audioUrl` | `string \| null \| undefined` | `undefined` | Opcional! Se omitido ou `null`, usa o áudio embutido dentro do `movement.json` (`audio.dataBase64`). |
| `thinking` | `boolean` | `false` | Quando `true`, entra na pose viva de pensamento a 30 fps (sem tocar fala). |
| `autoPlay` | `boolean` | `false` | Regra de ouro: `false` nunca chama `play()` sozinho; `true` inicia a reprodução quando há áudio. |
| `character` | `CharacterId` — as 15 bases: `'anchor'`, `'capybara'`, `'donkey'`, `'dog'`, `'cat'`, `'parrot'`, `'monkey'`, `'lion'`, `'einstein'`, `'torvalds'`, `'lovelace'`, `'turing'`, `'unclebob'`, `'knuth'`, `'hopper'` | o do `movement` | Troca o personagem em tempo real sobre o mesmo movimento. |
| `outfit` | `OutfitInput` | o do `movement` | Troca roupa/óculos/auscultadores/chapéu em tempo real (`{ preset: 'mundodev' }`, `{ top: 'hoodie', topColor: 'lilac' }`). |
| `background` | `EmbedBackground` | o do `movement` | `{ kind: 'transparent' }`, `{ kind: 'studio' }`, `{ kind: 'color', color: '#0f172a' }`, `{ kind: 'image', src }`. |
| `maxFps` | `number` | `60` | Limita os frames desenhados por segundo (ex.: `30` em dispositivos móveis). |
| `onPlay` / `onPause` / `onEnded` | `() => void` | — | Callbacks do ciclo de vida do áudio/animação. |
| `ref` | `Ref<AnchorPlayerHandle>` | — | Métodos imperativos: `.play()`, `.pause()`, `.toggle()`, `.seek(ms)`, `.getTimeMs()`, `.isPlaying()`. |

---

## 5. Lipsync ao vivo: o microfone → a boca

O motor **ouve**: o módulo de lipsync ao vivo abre o microfone, analisa o som a cada frame e move a boca do
boneco (o mesmo núcleo do modo ao vivo do estúdio). O núcleo puro está na entrada **raiz** e o adaptador de
browser no **`./web`**.

### 5.1 O componente pronto a usar (`<AnchorMic>`)

```tsx
import { useState } from 'react';
import { AnchorMic } from 'capi-animation-engine/web';

export function CapiMic() {
  const [on, setOn] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  return (
    <>
      <button onClick={() => setOn((v) => !v)}>{on ? 'Parar' : 'Falar'}</button>
      <AnchorMic
        character="hopper"
        outfit={{ top: 'suit', topColor: 'navy' }}
        started={on}
        sensitivity={0.6}
        gateDb={7}
        onError={setErro}
        onFrame={(frame) => { /* frame.open, frame.round, frame.wide, frame.active, frame.level */ }}
      />
      {erro ? <p role="alert">{erro}</p> : null}
    </>
  );
}
```

- Props do `<AnchorMic>`: as do `<Anchor>` (menos `mouth`/`speech`/`capture`/`timeline`/`frame`/`fps`) + `started`,
  `autoStart`, `sensitivity` (0–1, omissão 0.5), `gateDb` (dB acima do ruído, omissão 7), `fps` (omissão 30),
  `onFrame` e `onError`.
- O componente desenha um `<Anchor>` **vivo** (respiração e piscadas no relógio dele) e passa-lhe a boca do
  microfone. Em **SSR** não toca em `window`/`navigator`: sai em repouso (`data-mic="off"`).
- O microfone **nunca abre sozinho**: `started`/`autoStart` vêm de um gesto do utilizador, e o contexto tem de ser
  seguro (**https** ou **localhost**) — o erro de permissão chega por `onError` em português.

### 5.2 O hook (`useMicrophoneLipsync`)

```tsx
import { useEffect } from 'react';
import { Anchor } from 'capi-animation-engine';
import { useMicrophoneLipsync } from 'capi-animation-engine/web';

export function CapiBoca() {
  const mic = useMicrophoneLipsync({ sensitivity: 0.6 });
  // ligar num clique: <button onClick={mic.start}>Falar</button> · desligar: mic.stop()
  return <Anchor character="anchor" pose="explain" mouth={mic.frame?.mouth} />;
}
```

| Campo | O que é |
| :--- | :--- |
| `frame` | o último frame: `{ open, round, wide, active, level, floorDb, peakDb, mouth }` (ou `null` antes de ligar) |
| `running` / `error` | o microfone está aberto / a última falha ao abrir (mensagem em português) |
| `start()` / `stop()` | abrir (de um gesto) e fechar (o `stop` também corre ao desmontar o componente) |

O hook lê o analisador a ~30 fps (o `fps` é configurável) e nunca grava o som: o áudio não sai do browser.

### 5.3 Sem React (`startMicrophoneLipsync` / `createAnalyserLipsync`)

```ts
import { openMicrophone, createAnalyserLipsync } from 'capi-animation-engine/web';

const microphone = await openMicrophone();            // getUserMedia + AudioContext + AnalyserNode
const lipsync = createAnalyserLipsync(microphone.analyser); // a taxa vem do contexto
const frame = lipsync.read(performance.now());        // → { open, round, wide, mouth, … }
microphone.stop();                                    // no fim
```

Para um canvas/WebGL, `startMicrophoneLipsync()` devolve as duas peças juntas (`read(instanteMs)` e `stop()`).
O `AnalyserNode` lê-se com `getFloatTimeDomainData` (as últimas `fftSize` amostras): não é preciso `audioWorklet`
nem permissões além do microfone.

### 5.4 O núcleo puro (`VoiceLipsync` / `mouthFromVoiceMouth`)

```ts
import { VoiceLipsync, mouthFromVoiceMouth } from 'capi-animation-engine';

const lipsync = new VoiceLipsync({ sampleRate: 48000, sensitivity: 0.5, gateDb: 7 });
const frame = lipsync.push(amostrasFloat32, instanteMs); // { open, round, wide, active, level, mouth }
const boca = mouthFromVoiceMouth({ open: 0.8, round: 0, wide: 0.2 }); // Partial<MouthShape> do <Anchor>
```

- `open` abre (a borda de baixo desce), `round` estreita (O/U), `wide` alarga (E/I); no silêncio a boca é a
  `rest` do catálogo (`w 26, corner −5, top 3, bottom 3`). É uma aproximação **visual** (não fonética), a mesma
  ideia das bocas da fala.
- O `VoiceMouth` (reexportado) trata do chão de ruído e do pico sozinho (o mesmo para um microfone baixo ou alto),
  abre depressa e fecha devagar e tem histerese contra o ruído.
