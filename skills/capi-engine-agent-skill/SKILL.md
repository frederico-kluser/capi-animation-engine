---
name: capi-engine-agent-skill
version: "1.3.0"
description: >-
  Skill ÚNICA e GLOBAL do motor capi-animation-engine (no npm: npm install capi-animation-engine):
  instala e configura o motor vetorial React/SVG a 60 fps em qualquer projeto web (<AnchorLivePlayer>,
  <Anchor>, <AnchorPlayer>, Remotion), com os 15 personagens (o âncora, oito animais e sete retratos —
  Einstein, Torvalds, Lovelace, Turing, Uncle Bob, Knuth e a Grace Hopper) e o LIPSYNC AO VIVO com o
  microfone (<AnchorMic>, useMicrophoneLipsync, VoiceLipsync), e chama LOCALMENTE o estúdio
  (capi-animation-studio / animated-chaneel) pelo terminal com TODAS as opções, vozes, tons, roupas,
  cenários e prompts para gerar
  tanto o BRUTO EM JSON CRIPTOGRAFADO (movement.json AEAD ChaCha20-ARX com o ÁUDIO .m4a EMBUTIDO dentro
  do próprio JSON criptografado, sem precisar de HTML pré-renderizado nem de ficheiro de áudio
  externo) quanto vídeos renderizados (.mp4/.webm/.mov) ou vistas seladas; refaz e valida o pacote a
  partir do estúdio (build-engine). Use SEMPRE que o pedido mencionar instalar/configurar o motor do
  Capi num site/app web, AnchorLivePlayer, capi-animation-engine, movement.json criptografado com áudio
  embutido, atualizar o motor a partir do estúdio, ou criar vídeos/falas/podcasts do Capi, do âncora
  ou de qualquer personagem do elenco via terminal.
---

# capi-engine-agent-skill — Instalar o motor Capi em projetos web e gerar animações/vídeos pelo terminal

Esta é a **única skill** necessária para:
1. **Instalar e configurar o motor `capi-animation-engine`** em qualquer projeto web (React, Next.js, Vite, Electron, Remotion).
2. **Gerar animações e vídeos do Capi, do Âncora e de todo o elenco pelo terminal** chamando localmente o estúdio (`~/Projects/capi-animation-studio` ou `~/Projects/animated-chaneel`; `CAPI_REPO=<pasta>` força outra) com **todas as opções, vozes, tons, cenários e prompts** — podendo sair como:
   - **O bruto em JSON criptografado (`movement.json`) com o ÁUDIO EMBUTIDO dentro do JSON** (`capi-encrypted-movement`, ChaCha20-ARX + MAC AEAD de 128 bits): **não é um HTML pré-renderizado nem precisa de `audio.m4a` separado** — é um único JSON criptografado que o `<AnchorLivePlayer movement={movement} />` do `capi-animation-engine` desenha em SVG a 60 fps sincronizado ao áudio que já vem embutido e cifrado lá dentro;
   - **O vídeo renderizado (`.mp4`, `.webm`, `.mov`)**;
   - **A vista selada (`anchor-view.js`)** quando for pedido um bundle isolado.

## 1. Contrato do CLI da Skill (funciona de qualquer pasta)

```bash
S=~/.agents/skills/capi-engine-agent-skill/scripts/capi-engine.sh
```

| Comando | O que faz | Gasta API? |
| :--- | :--- | :--- |
| `$S where` | Verifica o motor (`capi-animation-engine`), o estúdio local (`animated-chaneel`), Node 20+, dependências, `ffmpeg`, Chrome e `OPENROUTER_API_KEY`. | Não |
| `$S install [pasta-projeto]` | Instala `capi-animation-engine` num projeto web (via pacote local ou npm), confere `react`/`react-dom` e imprime o componente `<AnchorLivePlayer>` pronto a colar. | Não |
| `$S movement "A fala." --out ./movement.json [opções]` | **Padrão para o motor web**: gera a fala (voz + alinhamento acústico + coreografia LLM) e exporta o **`movement.json` encriptado (ChaCha20-ARX) com o áudio `.m4a` EMBUTIDO no JSON**. | Sim (salvo `--no-llm --fake-tts` ou `--from`) |
| `$S movement --script roteiro.json --out ./movement.json [opções]` | Gera um episódio de **podcast** e exporta o `movement.json` encriptado com o áudio misturado embutido no JSON. | Sim |
| `$S movement --from out/talk/<execução> --out ./movement.json [opções]` | Re-exporta uma execução já existente para `movement.json` encriptado com áudio embutido (permite trocar `--character`, `--outfit`, `--scenario`, `--short` a custo zero). | **Não** |
| `$S video "A fala." --out ./video.mp4 [opções]` | Gera e renderiza o **vídeo bruto (`.mp4` / `.webm` / `.mov`)** pelo estúdio local (também aceita `--script <roteiro.json>`, `--video <review.mp4>` ou `--from <execução>`). | Sim (no `--from`, só renderiza) |
| `$S view "A fala." --out ./pasta-vista [opções]` | Gera a vista selada (`anchor-view.js`) e valida com `$S check <pasta-vista>`. | Sim |
| `$S build-engine` | Compila `packages/anchor` no estúdio, ofusca os **451** módulos JS (AST scramble + Terser), sincroniza o `dist/` e os assets (`assets/fonts`) para o repositório do motor (`../capi-animation-engine`, ou `CAPI_ENGINE_REPO`) e roda `lint` + `test`. O build é determinístico: sem mudanças em `packages/anchor`, o `dist/` fica byte a byte igual (os `.d.ts` legíveis também são sincronizados). | Não |
| `$S list` | Lista todas as execuções prontas em `out/talk`, `out/podcast` e `out/review`. | Não |
| `$S voices` · `tones` · `outfits` · `scenarios` · `characters` · `profiles` · `models` | Lista todas as opções disponíveis no estúdio. | Não |
| `$S help` | Mostra a ajuda completa com todas as flags de geração, voz, corpo, câmara e exportação. | Não |

Para abrir o **estúdio** (o playground com todas as APIs: Fala, Podcast, Review, Criar, Vozes, Cenários) nesta máquina: `npm --prefix <pasta do estúdio> start` — termina quem já estiver na porta 5180, arranca, confere cada API e abre o browser (`-- --port <n>`, `-- --no-open`).

Em todos os comandos de geração:
- `--dry-run`: calcula o plano, duração estimada e custo sem gastar API nem escrever ficheiros.
- `--no-llm --fake-tts`: ensaia o pipeline inteiro 100% offline e a custo zero (voz sintética + coreografia de reserva).
- `--json`: emite uma linha JSON final no `stdout` (`{"type":"result",...}`) com o caminho exato gerado, bytes, duração e metadados.
- **Cada geração entra no git do estúdio**: a execução em `out/talk|podcast|review|create/<nome>` é commitada sozinha no ramo atual do estúdio (`chore(fala): execução …`, decisão do dono de 2026-11-10 — os elementos, nunca os vídeos), mesmo um ensaio `--fake-tts`. Para ensaios descartáveis, prefixa **`RUNS_NO_GIT=1`** (`RUNS_NO_GIT=1 $S movement "…" --no-llm --fake-tts --out …`) e apaga depois a pasta `out/talk/<nome>` que ficou.

---

## 2. Instalar e Configurar o Motor num Projeto Web (`capi-animation-engine`)

### Passo 1 — Instalar o pacote no projeto web

```bash
# Do registo npm (o pacote público):
npm install capi-animation-engine react react-dom
# + remotion SÓ se usares a entrada raiz (<Anchor>, resolveAnchor, catálogos) ou ./remotion;
#   ./web (o leitor), ./export (SVG) e ./node não precisam dele.

# Ou do repositório local do motor, pelo script da skill (ex.: para testar um build antes de publicar):
~/.agents/skills/capi-engine-agent-skill/scripts/capi-engine.sh install .
```

### Passo 2 — Renderizar o JSON criptografado com áudio embutido (`<AnchorLivePlayer>`)

O `movement.json` gerado por `$S movement` já traz **a coreografia (poses, expressões, olhar, câmara, legendas, visemas) E o áudio `.m4a` (AAC) embutidos e cifrados dentro do mesmo `payload` ChaCha20-ARX**. Não é preciso passar `audioUrl` externo (embora `audioUrl` continue aceite se quiser sobrepor o som):

```tsx
import { useEffect, useState } from 'react';
import { AnchorLivePlayer, type EncryptedMovementEnvelope } from 'capi-animation-engine/web';

export function CapiStage({
  movementUrl = '/capi/movement.json',
  thinking = false,
}: {
  movementUrl?: string;
  thinking?: boolean;
}) {
  const [movement, setMovement] = useState<EncryptedMovementEnvelope | null>(null);

  useEffect(() => {
    fetch(movementUrl)
      .then((res) => res.json())
      .then((data: EncryptedMovementEnvelope) => setMovement(data));
  }, [movementUrl]);

  return (
    <div style={{ width: '100%', maxWidth: 960, aspectRatio: '16 / 9' }}>
      <AnchorLivePlayer
        movement={movement}
        thinking={thinking}
        character="capybara"
        outfit={{ preset: 'mundodev' }}
        background={{ kind: 'transparent' }}
      />
    </div>
  );
}
```

- **Sem `audioUrl` necessário**: `<AnchorLivePlayer movement={movement} />` desencripta o `movement.json` em memória, extrai o áudio embutido (`audio.dataBase64` → `data:audio/mp4;base64,...`) e usa-o como relógio a 60 fps.
- **Regra de ouro do áudio**: por omissão (`autoPlay={false}`), o player nunca toca sozinho ao montar — começa no clique do utilizador (ou com `autoPlay={true}` explícito após interação).
- **Modificadores em tempo real**: `character` (os 9: `'anchor' | 'capybara' | 'donkey' | 'dog' | 'cat' | 'parrot' | 'monkey' | 'lion' | 'einstein'`), `outfit` (`{ preset: 'mundodev' }` ou `{ top, topColor, glasses, headphones, hat, hair, hairColor }`) e `background` (`{ kind: 'transparent' | 'studio' | 'color' | 'image' }`) aplicam-se na hora sobre o mesmo `movement.json` sem regenerar nada. Uma peça que o personagem não veste (o boné no leão, o cabelo num animal) fica de fora com aviso.
- **Modo vivo sem fala (`thinking` / `idle`)**: quando `thinking={true}` ou `movement={null}`, o Capi respira, pisca os olhos e move-se organicamente a 30 fps sem `<audio>`.

Mais detalhes de API (`encryptMovementData`, `embedAudioInMovement`, `extractEmbeddedAudio`, `<Anchor>`, `<AnchorPlayer>`, Remotion): lê [`references/web-integration.md`](references/web-integration.md).

### Passo 3 — Lipsync ao vivo: o microfone mexe a boca (`<AnchorMic>`)

Além de ler um `movement.json`, o motor sabe **ouvir**. O módulo de lipsync ao vivo (novo na v1.3.0) abre o
microfone, analisa o som a cada frame e move a boca do boneco — é o mesmo núcleo do modo ao vivo do estúdio
(`core/capture/voice`), pronto a usar num site:

```tsx
// O componente: um <Anchor> vivo (respiração e piscadas) com a boca do microfone.
// `started` vem de um clique (os browsers exigem um gesto) e o contexto tem de ser seguro (https/localhost).
import { AnchorMic } from 'capi-animation-engine/web';

const [microfone, setMicrofone] = useState(false);
const [aviso, setAviso] = useState<string | null>(null);

<button onClick={() => (microfone ? setMicrofone(false) : setMicrofone(true))}>{microfone ? 'Parar' : 'Falar'}</button>
<AnchorMic character="hopper" outfit={{ top: 'suit', topColor: 'navy' }} started={microfone} onError={setAviso} />;
{aviso ? <p>{aviso}</p> : null}
```

```tsx
// …ou o hook, para controlar a boca na tua própria cena (o `mouth` é um Partial<MouthShape>):
import { useMicrophoneLipsync } from 'capi-animation-engine/web';
import { Anchor } from 'capi-animation-engine';

const mic = useMicrophoneLipsync({ sensitivity: 0.6 });
<Anchor character="anchor" pose="explain" mouth={mic.frame?.mouth} />;
// mic.start() num onClick; mic.stop() no fim; mic.running, mic.error, mic.frame?.{open,round,wide,active,level}
```

```ts
// …ou sem React (canvas, WebGL): só os números, no teu relógio.
import { openMicrophone, createAnalyserLipsync } from 'capi-animation-engine/web';

const microphone = await openMicrophone(); // getUserMedia + AudioContext + AnalyserNode (sem realimentação)
const lipsync = createAnalyserLipsync(microphone.analyser);
// a cada frame: const frame = lipsync.read(performance.now());
// frame: { open, round, wide, active, level, floorDb, peakDb, mouth }
microphone.stop(); // no fim: fecha as faixas e o contexto
```

O núcleo puro também está na entrada raiz: **`VoiceLipsync`** (`push(amostras, instanteMs)` → o frame com a boca) e
**`mouthFromVoiceMouth`** (os três números 0–1 → a geometria `Partial<MouthShape>` do `<Anchor mouth={…}>`).
O adaptador `/web` traz `openMicrophone`, `createAnalyserLipsync`, `startMicrophoneLipsync` (sem React),
`useMicrophoneLipsync` (o hook, ~30 fps) e o `<AnchorMic>`; o microfone exige gesto do utilizador e contexto
seguro, o `<AnchorMic>` **não abre sozinho** e em SSR desenha em repouso (sem tocar em `window`/`navigator`).
Detalhe completo em [`references/web-integration.md` §5](references/web-integration.md).

---

## 3. Gerar `movement.json` (com áudio embutido) ou Vídeo `.mp4` pelo Terminal

### A. Gerar o bruto para o motor web (`movement.json` criptografado + áudio embutido)

```bash
S=~/.agents/skills/capi-engine-agent-skill/scripts/capi-engine.sh

# 1. Verificar ambiente
$S where

# 2. Gerar movement.json encriptado (ChaCha20-ARX) com o áudio .m4a EMBUTIDO dentro do JSON
$S movement "Fala, pessoal! Hoje vamos aprender como o motor vetorial do Capi funciona a 60 fps." \
  --character capybara \
  --outfit mundodev \
  --tone animado \
  --bg transparent \
  --out ./public/capi/aula-01.movement.json \
  --json

# 3. Ensaiar sem custo (sem LLM e com voz sintética) antes de gastar API — e sem commit no estúdio
RUNS_NO_GIT=1 $S movement "Texto de teste rápido." \
  --character lion --no-llm --fake-tts \
  --out ./public/capi/teste.movement.json --json

# 4. Re-exportar de uma execução já existente em out/talk/<nome> (custo zero!)
$S movement --from out/talk/<execução> --character einstein --short --out ./public/capi/short.movement.json --json
```

O `--character` do `movement` (e do `view`) aceita a **base** — as 15: `anchor`, `capybara`, `donkey`, `dog`, `cat`, `parrot`, `monkey`, `lion` (animais e o âncora) e os retratos `einstein`, `torvalds`, `lovelace`, `turing`, `unclebob`, `knuth`, `hopper` (a Grace Hopper). As **personas do elenco** (`indice`, `capi`, `burro`, `cachorro`, `gato`, `papagaio`, `macaco`, `leao`, `albert-einstein`, `linus-torvalds`, `ada-lovelace`, `alan-turing`, `uncle-bob`, `donald-knuth`, `grace-hopper` — a base com a voz, os estilos e o visual delas) entram pelo `talk` do estúdio (`$S video "…" --character grace-hopper`); para levar uma persona ao site, gera-se a fala assim e reexporta-se a execução com `$S movement --from out/talk/<execução> --out …`.

### B. Gerar o vídeo renderizado (`.mp4` / `.webm` / `.mov`)

```bash
# Do texto direto para vídeo MP4 renderizado:
$S video "Olá! Este vídeo foi gerado e renderizado pelo terminal." \
  --character capybara --outfit mundodev --tone animado --scenario studio-night \
  --out ./out-video.mp4

# De uma execução já pronta em out/talk/<nome> para MP4 (sem pagar voz/LLM de novo):
$S video --from out/talk/<execução> --format mp4 --out ./out-video.mp4
```

### C. Todas as Opções e Prompts Disponíveis

| Categoria | Flags principais | Como listar valores |
| :--- | :--- | :--- |
| **Entrada** | `"<fala>"` · `--text-file <txt>` · `--audio <voz.m4a>` (+ `--transcript "..."`) · `--script <podcast.json>` · `--from <execução>` | `$S list` |
| **Personagem** | `--character anchor\|capybara\|donkey\|dog\|cat\|parrot\|monkey\|lion\|einstein\|torvalds\|lovelace\|turing\|unclebob\|knuth\|hopper` (as 15 bases) · no `video`/`talk` também as personas `indice\|capi\|burro\|cachorro\|gato\|papagaio\|macaco\|leao\|albert-einstein\|linus-torvalds\|ada-lovelace\|alan-turing\|uncle-bob\|donald-knuth\|grace-hopper` | `$S characters` |
| **Voz e Tom** | `--voice <id>` · `--tone animado\|amigavel\|serio\|calmo\|urgente…` · `--emotion on\|off` · `--vary-voice` · `--tts-model <id>` | `$S voices` · `$S tones` · `$S models` |
| **Prompts de Corpo/Câmara** | `--body "<instruções para o planeador de gestos>"` · `--plan <plan.json>` · `--samples <n>` · `--seed <n>` · `--no-camera` | `$S help` |
| **Quem escolhe gestos, cara e câmara** | `--director jev` (a omissão desde 2026-11-03: o Jev decide frase a frase, ≈ 0,4 s por frase) · `--director llm` (os prompts do modelo) | `$S help` |
| **Visual (Outfit)** | `--outfit mundodev\|casual\|streamer\|sporty\|tech\|scientist\|biker\|none` · `--top <roupa>` (18, inclui `victorianDress`) · `--top-color <cor>` (16, inclui `mauve`) · `--glasses <id>` (7, inclui `wire` e `browline`) · `--headphones <id>` · `--hat <id>` (4, inclui `navyCap`) · `--hair <id>` (14, com `wild`, `shortWaves` e os penteados vitorianos) · `--hair-color <cor>` (10, inclui `ash`, `deepBrown` e `ivory`); o cabelo e o boné só servem a humanoides (o âncora e os sete retratos) e o leão recusa o boné | `$S outfits` |
| **Fundo e Cenário** | `--bg transparent\|studio\|chroma\|<imagem\|vídeo>` · `--bg-color #hex` · `--scenario <id\|none>` | `$S scenarios` |
| **Formato e Legendas** | `--profile video\|short` (`--short` = 9:16 vertical) · `--aspect 16:9\|9:16\|1:1\|4:5` · `--captions auto\|lines\|karaoke\|off` · `--fps <n>` | `$S profiles` |
| **Controlo e Custo** | `--dry-run` · `--no-llm` · `--fake-tts` · `--json` · `--force` | — |

Guia completo de todas as flags e prompts: [`references/cli-options.md`](references/cli-options.md).

---

## 4. O que há de novo no motor

### v1.5.0 — 2026-12-07: o corpo 3D a partir de um ficheiro de animação

- **`<Body3D>`** (na raiz): o personagem INTEIRO em 3D, das orelhas aos sapatos, no estilo do 2D, a fazer um
  ficheiro de animação de corpo — `loadBodyMotions(bytes, nome)` lê **BVH**, **FBX** 7.x (binário ou texto),
  **glTF/GLB** e **VRMA** (o formato pelos bytes, os ossos pelo nome: Mixamo, Unreal, Unity, VRM, Blender) e o
  retarget passa só as rotações. `stage: 'standing'` (o chão, os pés presos) ou `'seated'` (à mesa: os antebraços
  pousam no tampo, nada atravessa a mesa); `camera: { yaw, pitch, zoom }` roda à volta do personagem (de lado, a cabeça
  com as arestas redondas: `headRound`); `character` do elenco. As sombras calculam-se da pose e da luz; uma roupa
  por agora (o fato).
- Puro e determinístico: `solveBodyPose(motion, ms, { stage })` → `projectBody(pose, makeBody3DView(câmara, luz))`;
  exemplos sem ficheiro em `sampleBvh(id)` (acenar, apresentar, apontar, pensar, palmas, andar).
- O `<Anchor>` 2D não muda.

### v1.3.0 — 2026-12-06: o lipsync ao vivo e o canal em inglês

- **Lipsync ao vivo (o microfone → a boca)** — o módulo pronto e testado: `VoiceLipsync` e `mouthFromVoiceMouth`
  na raiz (o núcleo puro) e, no `./web`, `openMicrophone`, `createAnalyserLipsync`, `startMicrophoneLipsync` (sem
  React), `useMicrophoneLipsync` (o hook) e o **`<AnchorMic>`** (o componente: um `<Anchor>` vivo com a boca do
  microfone; `started`/`autoStart`, `onFrame`, `onError`). Exige gesto do utilizador e contexto seguro; em SSR
  desenha em repouso. (Ver o Passo 3, acima.)
- **O canal passou a inglês** — `SOURCE_LANGUAGE = 'en'`, `DEFAULT_TARGET_LANGUAGES = ['pt-BR', 'es']` e os
  pedidos/packaging de reserva em inglês; o chinês entrou nas línguas (`CONTENT_LANGUAGE_IDS` com `'zh'` e
  `CONTENT_LANGUAGES.zh`); o rótulo do formato `critique` é «Review» e a miniatura da aula diz «Lesson N».
- **`canAudioTrack(language)`** (`core/dub`): as línguas que podem entrar como faixa de áudio (todas, incluindo as
  não latinas); a dobragem do vídeo continua só para escrita latina.
- **Faixas de áudio com encaixe no tempo** (`core/dub/timing`): previsão por caracteres/s, prova, veredito do ritmo
  (±25 %), prompts com o tempo e calibração por voz — o motor do processo de cada vídeo do estúdio.
- `dist/`: **451 módulos `.js` e 450 `.d.ts`** (eram 448 e 447).

> **No npm, esta versão traz também tudo o que ficou na v1.2.0** (a Grace Hopper e as peças da Marinha, os cinco
> retratos novos, as 163 poses, as mãos e as poses de mesa, as notícias, o curso automático e as miniaturas de
> aula): a v1.2.0 ficou no repositório e não chegou ao registo, por isso quem instala 1.3.0 recebe o catálogo todo.

### v1.2.0 — 2026-12-02: a Grace Hopper e o catálogo todo

- **A Grace Hopper** (o retrato `hopper`) e as peças da farda: o cabelo curto ondulado `shortWaves`, o boné 3D
  `navyCap` (a coroa alta, a pala voltada para cima em U, o cordão e as folhas douradas, o escudo e a águia) e a
  meia-armação `browline`; a farda azul da Marinha vem no `look` dela (gravata preta, botão dourado, fitas e placa).
- **Cinco retratos novos** — `torvalds`, `lovelace`, `turing`, `unclebob`, `knuth` (15 personagens no total, com o
  Einstein) — e a **haste dos óculos segue a altura dos olhos** (`templePoints(..., eyeLift)`; o âncora não muda).
- **163 poses (83 com ciclo)**, 31 formas de luva, 13 objetos na mão, 29 expressões e 24 bocas; as **10 poses de
  mesa «aula e conversa»** (`typeTable`, `pressKey`, `pointScreenTable`, `askOpen`, `betThump`, `connectDots`,
  `putInside`, `moveOverTable`, `riseTable`, `xBlock`), a Capi redesenhada (pelagem esculpida, olho anime), as
  notícias, o curso automático, as miniaturas de aula e a visita (um convidado histórico na TV).

### v1.1.0 — o estúdio de 2026-11-14 (o primeiro no npm)

- **No npm**: `npm install capi-animation-engine` (antes só do repositório).
- **9 personagens** — `anchor`, `capybara`, `donkey` (refeito) e os novos `dog`, `cat`, `parrot` (rosto de ave, com bico), `monkey`, `lion` (juba; recusa o boné) e `einstein` (o retrato: rosto `portrait`, olhos com pupila, cabelo `wild` branco). O mesmo corpo e as mesmas poses; muda o desenho.
- **Peças recusadas**: a regra `refusedSlots` / `wearsSlot` / `outfitFor` (o cabelo só em humanoides; o leão sem boné) vale no desenho e nos avisos.
- **Mãos de cinco dedos** refeitas com a viragem da mão, braços e corpo refeitos e **11 poses novas** (`explainOneHand`, `explainWide`, `presentBoth`, `steeple`, `sizeWide`, `pointToSelf`, `brushOff`, `fingerWag`, `tapTemple`, `pointAside`, `raiseLevel` — 124 no total, 54 com ciclo).
- **O rato sempre à vista** com o portátil; na review a TV fora da frente dos personagens e o foco na imagem; pedidos (CTA) a meio do vídeo; legendas `.srt` do YouTube (`captionsToYouTubeSrt`).
- **Assets**: a letra Anton das miniaturas (SIL OFL 1.1) em `capi-animation-engine/assets/fonts/` para o `ThumbView`.
- **Atenção à entrada raiz**: `capi-animation-engine` (`<Anchor>`, `resolveAnchor`) precisa de `remotion` instalado; num site usa `./web` (o leitor) e, para SVG sem Remotion, `renderAnchorSvg` de `./export`.

### 2026-11-03

- **Digitar no portátil**: as 27 poses `laptop*` digitam com as duas mãos por trás da tampa, ao ritmo de uma pessoa, enquanto a pose durar; o portátil entra e sai pelo colo.
- **Comer e mastigar**: 5 comidas (`sandwich`, `apple`, `cupcake`, `coxinha`, `popcorn`) com dentadas, as bocas `bite`/`chew`/`chewOpen` e a ação `eat` no podcast (a comida do lugar no roteiro: `food: { "kind": "apple", "slot": "outer", "bites": 0 }`, como a bebida); no modo fala as poses `snackHold`/`snackBite`.
- **29 expressões** (16 novas, de `proud` a `sleepy`), **17 roupas**, **15 cores** e os visuais `scientist` e `biker`.
- **O burro** com as orelhas presas à cabeça; a **cabeça Redonda** (cantos de 90) passa a ser a do âncora.
- **A câmara com os dois** no podcast (interrupções, riso partilhado, olhares) e o **diretor Jev** a escolher gestos, cara e câmara (`--director jev|llm`).

Tudo isto já vem no `dist/` deste repositório (`$S build-engine` refaz-o a partir do estúdio) e no `movement.json` que o estúdio gera — o `<AnchorLivePlayer>` desenha-o sem mudar nada no site. O formato do `movement.json` não mudou desde a v1.0.0 (os antigos leem-se igual).

### Atualizar o motor a partir do estúdio (e publicar)

1. Comparar o que mudou: a memória CoALA do estúdio (`python .agents/capi-coala-agent-skill/scripts/coala.py recall "<o que mudou no motor>"`) e `git -C <estúdio> log --since=<data do último build> -- packages/anchor`.
2. `$S build-engine` → o `dist/` e os assets novos no repositório do motor, com `lint` + `test` (atualizar as contagens e o catálogo em `tests/engine.test.mjs`).
3. Seguir o `CLAUDE.md` do motor: ramo `feat/<slug>` → commits convencionais → `oss-version.py next` + `oss-changelog.py --write` → PR → squash → tag `vX.Y.Z` → `gh release create` → `npm publish` (exige `npm login` válido).

## 5. Manter o Symlink Global em Todas as Raízes

Esta skill vive **no repositório do motor** (`skills/capi-engine-agent-skill`), com symlink em `~/Agent-Skills/capi-engine-agent-skill` e nas raízes globais de agentes (`~/.agents/skills`, `~/.claude/skills`, … — as mesmas da `tavily-agent-skill`). O caminho do repositório muda com a máquina: no Acer/Windows é `%USERPROFILE%\Projects\capi-animation-engine`, no Acer/Linux e nos agentes de código é `~/Projects/capi-animation-engine`, e no Mac mini é `/Volumes/Ext2TB/Projects/capi-animation-engine` (o clone do estúdio é o `animated-chaneel` ao lado).

```bash
~/Projects/capi-animation-engine/skills/capi-engine-agent-skill/scripts/link-skill-global.sh
~/Projects/capi-animation-engine/skills/capi-engine-agent-skill/scripts/link-skill-global.sh --check
```
