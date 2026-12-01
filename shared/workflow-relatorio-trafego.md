# Relatório de tráfego → vídeos vencedores → padrão de roteiro

**Origem:** PH, 01/12/2026: "vou começar a te entregar alguns relatórios do setor de tráfego para que você entenda os vídeos que foram para anúncio, para podermos modelar cada vez mais os conteúdos vencedores". Primeiro cliente: [Veneza Estofados](../clients/veneza-estofados/referencias/2026-12-01-relatorio-trafego-novembro.md).

**Regra de fundo:** o foco é o tráfego pago. **Engajamento no feed não prevê conversa no anúncio.** Na Veneza, o vídeo que mais vendeu nem foi postado no feed, e os outros dois tiveram 26 e 27 curtidas. A escolha de vídeo pra anúncio é pelo resultado do anúncio.

## Passo a passo (quando PH mandar o relatório do Lone OS)

1. **Ler o relatório inteiro:** conversas, verba, custo por conversa, variação contra o mês anterior, pico do mês e público.
2. **Abrir a conta no Gerenciador pelo MCP da Meta** (`ads_get_ad_accounts`; a conta costuma ter o nome do cliente, às vezes com "LM -" na frente). Conta com `is_ads_mcp_enabled: false` ainda não abre (liberação gradual da Meta): avisar PH.
3. **Anúncios do mês** (`ads_get_ad_entities`, `level: ad`, período do relatório): nome, conjunto, campanha, `creative_id`, gasto, conversas (`actions:onsite_conversion.messaging_conversation_started_7d`), CTR e retenção (`video_p25…p100`, `video_avg_time_watched_actions`).
4. **Agrupar por vídeo, não por anúncio.** O mesmo vídeo roda em várias campanhas, e o "onde saiu mais barato" do relatório pode ser um conjunto de anúncios, não um vídeo.
5. **Criativo de cada vídeo** (`ads_get_creatives` com `body`, `video_id`, `source_instagram_media_id`, `effective_instagram_media_id`): o texto do anúncio e se o vídeo veio de um post do feed.
6. **Orgânico:** `ads_get_ig_media` lista os Reels com curtidas e comentários. Views não vêm por aí: pedir os Insights se precisar.
7. **Baixar e transcrever:**
   - `ads_get_ad_preview` (formato `INSTAGRAM_REELS`) devolve o `preview_url`;
   - `node scripts/meta/baixar-video-anuncio.mjs "<preview_url>" <pasta>/<nome>.mp4` (pasta no scratchpad, que o vídeo é pesado);
   - `uv run --offline --no-project --with faster-whisper python -I scripts/meta/transcrever.py <pasta>`. O Whisper erra nome próprio ("Ararúama", "Venice"): corrigir à mão.
8. **Conferir o anúncio no ar contra o PADROES do cliente:** telefone, claim proibido, português de Portugal, preço sem validade. O texto do tráfego não passa pelo nosso validador.
9. **Documentar:**
   - `clients/<slug>/referencias/YYYY-MM-DD-relatorio-trafego-<mes>.md`: números, tabela por vídeo, pago × orgânico, transcrições, problemas;
   - `clients/<slug>/estrategia/padrao-roteiro-anuncio-whatsapp.md`: o que os vencedores têm em comum, o molde, banco de ângulos e o teste do mês seguinte. Atualizar a cada relatório, sem criar outro arquivo.
10. **Perguntas** novas no OPEN-QUESTIONS do cliente e na PAUTA, e entrada no PROGRESSO.

## Pra pedir ao tráfego todo mês
- Conversas e custo **por vídeo**.
- Quais conversas viraram venda (sem isso, conversa barata pode ser curioso).
- Antes de subir vídeo antigo com texto novo: passar o texto pela Lone.
