# Atlas · sex 18/12/2026 · "O carro quebrou na estrada. E agora?" (motion)

**Pedido:** PH, 16/12: a peça de 18/12 sai em vídeo, feito aqui. A arte única (`../2026-12-planejamento/artes/04.jpg`) fica de reserva.
**Arquivo:** `2026-12-18-atlas-carro-quebrou-na-estrada.mp4`, 1080×1920, 30 fps, 19 s, sem som (a trilha entra no Instagram). Capa: `capa-reels.jpg`.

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
