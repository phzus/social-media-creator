# Atlas · sex 18/12/2026 · "O carro quebrou na estrada. E agora?" (motion)

**Pedido:** PH, 16/12: a peça de 18/12 sai em vídeo, feito aqui. A arte única (`../2026-12-planejamento/artes/04.jpg`) fica de reserva.
**Arquivos:**
- `2026-12-18-atlas-carro-quebrou-na-estrada-com-trilha.mp4`: 1080×1920, 30 fps, 19 s, com trilha original (PH, 16/12). É o que vai pro ar.
- `2026-12-18-atlas-carro-quebrou-na-estrada.mp4`: o mesmo vídeo sem som, caso PH prefira pôr música da biblioteca do Instagram.
- `2026-12-18-atlas-carro-quebrou-na-estrada-com-narracao.mp4` (PH, 16/12): narração + trilha. A música abaixa sozinha quando a voz entra. Voz provisória: Luciana, do macOS (sintética). Se gravarem a voz, é só trocar os 5 áudios e rodar `narracao.sh`.
- Capa: `capa-reels.jpg`.

**Narração (uma fala por tela, igual ao texto da tela):**
1. "O carro quebrou na estrada. E agora?" (0,55 s)
2. "Seu seguro tem guincho?" (4,55 s)
3. "A assistência depende da sua apólice." (8,1 s)
4. "A Atlas confere a sua apólice com você." (11,7 s)
5. "Vai viajar? Chama a Atlas no direct." (15,55 s)

Cada fala cabe em uns 3 s, em tom de conversa, sem pressa.

**Trilha:** composta aqui por código (`trilha.py`), sem música de terceiros, então não tem risco de direitos autorais. Na parte das telas 1 a 3, a trilha fica em ré menor, tensa, com o clique do pisca-alerta no mesmo ritmo do âmbar da tela 1. Na tela 4 ("A Atlas confere a sua apólice com você") ela resolve em ré maior, com arpejo e bumbo leve, e termina com fade. O volume final é -14 LUFS.

Pra gerar de novo: `uv run --offline --no-project --with numpy python trilha.py` (sai `trilha.wav`), e depois o ffmpeg junta com o vídeo: `-filter_complex "[1:a]loudnorm=I=-15:TP=-1.5:LRA=7[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest`.

Se for usar música do Instagram em vez desta, suba a versão sem som. Conta comercial só tem acesso a música com licença comercial, e música em alta da biblioteca comum pode ser silenciada.

## Telas (texto aprovado por PH em 09/12)
1. 0–4 s · O carro quebrou / na estrada. / *E agora?* (estrada à noite, 3 pulsos âmbar de pisca-alerta)
2. 4–7 s · Seu seguro / tem *guincho?*
3. 8–11 s · A assistência / depende da / sua *apólice.* (mão no volante)
4. 11–15 s · A Atlas confere / a sua apólice / *com você.* (foto real da equipe, a do fixado de 22/10/2025)
5. 15–19 s · Vai viajar? / *Chama no direct.* + "Fale com a Atlas pelo direct" · @__atlas.corretora · "As assistências dependem da cobertura contratada."

## Legenda
> Você sabe se o seu seguro tem guincho? E sabe como solicitar a assistência?
>
> São perguntas simples que vale a pena responder antes de colocar as malas no carro.
>
> As assistências disponíveis dependem do que você contratou. E nosso trabalho também é ajudar você a entender isso.
>
> Antes de sair, fale com a Atlas pelo direct que a gente confere a sua apólice.
>
> #AtlasCorretora #DezembroSemSusto #SeguroAuto #ViagemDeCarro

## Como refazer
`MOTION_DEPS=<pasta com npm i playwright-core ffmpeg-static> node render.mjs` (usa o Chrome do sistema). `--still 60,400` gera só os quadros, pra conferir. Os textos, tempos e fotos ficam em `motion.html`.

## Fotos
Estrada e volante são de banco livre (CC0, ver `../../identidade/CREDITOS.md`). A foto da equipe é da própria Atlas.
