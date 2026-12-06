# capi-engine-agent-skill

Skill global oficial do motor **`capi-animation-engine`** (`@indice-ia/anchor`; no npm: `npm install capi-animation-engine`).

Ensina qualquer agente de código a:
1. **Instalar e configurar o `capi-animation-engine`** em projetos web React/Next/Vite (`<AnchorLivePlayer>`, `<Anchor>`, `<AnchorPlayer>`, Remotion), com os **15 personagens** (o âncora, oito animais e sete retratos — Einstein, Torvalds, Lovelace, Turing, Uncle Bob, Knuth e a Grace Hopper) e o **lipsync ao vivo com o microfone** (`<AnchorMic>`, `useMicrophoneLipsync`, `VoiceLipsync`).
2. **Chamar localmente o estúdio (`capi-animation-studio` / `animated-chaneel`) pelo terminal** com todas as opções, vozes, tons, roupas, cenários e prompts (`--body`, `--tone`, `--voice`, `--character`, `--outfit`, `--scenario`, `--short`) para gerar:
   - **O bruto em JSON criptografado (`movement.json`, ChaCha20-ARX + AEAD MAC) com o áudio `.m4a` EMBUTIDO dentro do próprio JSON criptografado** (pronto para `<AnchorLivePlayer movement={movement} />` sem precisar de HTML pré-renderizado nem de `audio.m4a` externo);
   - **Vídeos renderizados (`.mp4`, `.webm`, `.mov`)**;
   - **Vistas seladas (`anchor-view.js`)**.
3. **Refazer o pacote a partir do estúdio** (`capi-engine.sh build-engine`: compila, ofusca, sincroniza o `dist/` e os assets, e testa).
4. **Lipsync ao vivo**: o microfone mexe a boca do boneco em tempo real (`capi-animation-engine/web` → `<AnchorMic>` / `useMicrophoneLipsync`; núcleo puro `VoiceLipsync` / `mouthFromVoiceMouth` na raiz).

## Registo Global (Symlink em todas as raízes de agentes)

```bash
./scripts/link-skill-global.sh
./scripts/link-skill-global.sh --check
```

Documentação completa em [`SKILL.md`](SKILL.md), [`references/web-integration.md`](references/web-integration.md) e [`references/cli-options.md`](references/cli-options.md).
