# Progresso — Mestre da Obra Araruama

## 2026-12-17 (4) — Natal: foto gerada e arte final

- PH: "tem que ter a imagem, tu consegue gerar". A foto saiu por IA no Figma (arquivo "Mestre da Obra - Natal 2026 (foto)", créditos de IA do Figma).
- Foram 2 tentativas:
  - v1 (gpt-image): saiu com cara de ilustração e com morro tipo Pão de Açúcar ao fundo. Foi descartada.
  - v2 (gemini): família de 3 gerações na varanda, com ceia, pisca-pisca e árvore.
  - As duas estão em `identidade/natal/`.
- Rodapé de PH: "Feliz Natal, da equipe da Mestre da Obra para sua família!", em 2 linhas. O hexágono saiu da foto, porque cortava o adolescente.
- [artes/11.jpg](apresentacoes/2026-12-planejamento/artes/11.jpg), com cópia na Downloads: `(Mestre da obra) 2026-12-25 natal.jpg`.
- Pontos de atenção:
  - a garrafa de refrigerante tem um rótulo de marca inventada parecido com guaraná;
  - a parede tem fiação aparente;
  - o selo e o rodapé repetem "Feliz Natal".

## 2026-12-17 (3) — Natal (sex 25/12): família no lugar das betoneiras (PH)

- PH pediu a peça mais emocionante, com uma família reunida no lugar das betoneiras e o selo "Feliz Natal" no lugar de "25 de dezembro".
- Headline nova: "A OBRA MAIS BONITA / É A CASA CHEIA." O rodapé virou "Da equipe Mestre da Obra pra sua família.", porque o "Feliz Natal" foi pro selo.
- A frase antiga ("hoje a obra para e a casa enche") foi pra legenda, que também foi reescrita: o ano de obras dos clientes e, no fim, toda obra tem o motivo de reunir a família.
- Foto: Unsplash e Pexels deram 403, e o Wikimedia só tem foto antiga e europeia. Por isso PH gera por IA, com o prompt no lote (família brasileira de 3 gerações na varanda, ceia de verão, sem neve e sem roupa de frio).
- `artes.mjs` lê `identidade/natal/familia.jpg`. Sem esse arquivo, a arte sai com um quadro de espera. Com a foto, entra "Imagem ilustrativa" no canto, como no sapinho.

## 2026-12-17 (2) — Marteletes: copy de PH nos slides

- Capa: "DÊ FÉRIAS AO SEU BRAÇO, TROQUE A MARRETA PELO MARTELETE" (era "Nas férias, troque…"). Em `artes.mjs` a capa foi pra 4 linhas, com a fonte em 110.
- Slide 2: "…é um trabalho que demora e exige força bruta."
- Slide 3: volta o "você só segura e direciona", por decisão de PH, contra o recomendado do validador.
- Slide 4: "AQUI TEMOS · DO LEVE AO PESADO, PRA PAREDE E PRO CHÃO", no lugar do "em geral".
- Mais um ajuste de PH no mesmo dia:
  - slide 2: "TODA REFORMA COMEÇA COM QUEBRADEIRA.", com a força bruta e o ombro juntos no texto;
  - slide 4: "PRA PAREDE OU PRO CHÃO".
- As artes foram regeradas e a cópia da Downloads atualizada.

## 2026-12-17 — Carrossel dos marteletes (seg 21/12) gerado completo

- 5 slides em `apresentacoes/2026-12-planejamento/artes/09-carrossel/` (01–05 + tira), gerador `carrossel-09.mjs`. A capa é a arte 09 já aprovada. Cópia na Downloads: `(Mestre da obra) 2026-12-21 carrossel marteletes/`.
- Roteiro dos slides:
  - a reforma das férias começa pela quebradeira, golpe atrás de golpe na marreta;
  - na marreta o golpe é seu, no martelete é da máquina;
  - em geral, martelete leve pra parede e pesado pro chão, pelo guia da Bosch;
  - CTA no WhatsApp sobre a fachada.
- A legenda é a aprovada no lote, sem mudança.
- Sem foto real de martelete: os slides usam os recortes do catálogo. O Wikimedia não tinha foto livre boa de alguém quebrando piso.
- **validador-copy:**
  - 1 bloqueante: o par kg × serviço do slide 4 não tem fonte. A Bosch diz só leve/parede e pesado/chão. O slide foi suavizado pra "em geral" e "os mais leves/pesados", e a Ingrid confere na aprovação.
  - 4 recomendados, todos aplicados:
    - o slide 3 não repete mais o mecanismo do sapinho;
    - saiu o "só segura" (§3);
    - "pancada" não se repete;
    - o slide 5 parou de prender kg a serviço.
- Datas de 21/12: Dia do Atleta e início do verão. Ficaram fora, porque as férias já fazem o papel do gancho sazonal.

## 2026-12-14 — Carrossel da extratora (seg 14/12) gerado completo

- 5 slides em `apresentacoes/2026-12-planejamento/artes/06-carrossel/` (01–05.jpg + tira.jpg), com gerador próprio `carrossel-06.mjs`. Capa = arte 06 já aprovada no planejamento.
- Roteiro dos slides: dor (xixi, suco e mancha com a família em casa nas festas) → o que é a extratora (foto real do bocal no tecido) → o que ela limpa (sofá, poltrona, tapete, com aviso de conferir se o tecido aceita água) → aluga, limpa e devolve + CTA no WhatsApp (22) 99768-8956 sobre a fachada.
- Foto do slide 3: Wikimedia Commons, Petr Jileček (Odicaf), CC BY-SA 4.0. O crédito está na arte e em `identidade/fotos-livres/CREDITOS.md`.
- validador-copy: 0 críticos e 5 ajustes, todos aplicados. O "limpar em casa" saiu do slide 2, o slide 4 deixou o molde "ONDE USAR 01/02/03" do sapinho e a comparação com lavanderia (não confirmada) caiu.

## 2026-12-14 — Roteiros de dezembro: betoneira, lavadora e obra no recesso + PDF com os 4

PH pediu os roteiros do mês. Só o do andaime existia. Foram escritos os três que faltavam ([roteiros](conteudo/roteiros/2026-12-roteiros-betoneira-lavadora-recesso.md), v1.1) a partir das capas e legendas aprovadas no lote:
- **betoneira:** 09/12 passou sem vídeo, então o roteiro fica de reserva, sem data;
- **lavadora:** qua 16/12;
- **cortadora e placa vibratória:** qua 23/12.

O validador-copy não achou erro crítico. Ajustes aplicados: a cena 2 era igual nos quatro vídeos, o CTA da betoneira era o mesmo do andaime, algumas falas eram longas demais pra ~6 s e a reserva de máquina tinha promessa operacional. PDF com os 4 do mês: [apresentacoes/2026-12-14-roteiros-dezembro.pdf](apresentacoes/2026-12-14-roteiros-dezembro.pdf) (6 páginas). Datas: 16/12 (Reservista) e 23/12 (Vizinho) foram descartadas.

## 2026-12-08 — Andaime vira motion flyer de teste (narração em off)

Sem gravação da Ingrid, o [roteiro do andaime](conteudo/roteiros/2026-12-02-andaime-fachada-pronta-pras-festas.md) virou motion flyer no criador de vídeos: mesma fala, palavra por palavra, em off; só fotos reais da loja (estoque de andaimes, fachada, recorte do catálogo). 28s, mudo, narração e trilha entram por cima. Arquivo e guia de narração em `criador de videos/clients/mestre-da-obra-araruama/PROGRESSO.md`. Dos 38 vídeos de 16/11 no Drive, só 4 baixaram (limite de 10 MB do conector) e nenhum tem andaime. Falta decidir se o motion conta como o vídeo da quarta (§9).

## 2026-11-30 (3) — Peça do dia trocada: gerador

[Gerador](conteudo/posts/2026-11-30-gerador-obra-sem-luz.md) no lugar da bomba (PH), que fica de reserva.

## 2026-11-30 (2) — Capa do andaime corrigida, roteiro em PDF e sexta adiantada

PH: a capa estava rosa (parede da foto de estoque 2); trocada pela foto 1 e o planejamento regerado. [Roteiro em PDF](apresentacoes/2026-12-02-roteiro-andaime.pdf) e [sexta 04/12](conteudo/posts/2026-12-04-locacao-fim-de-semana.md).

## 2026-11-30 — Post de segunda: bomba submersível

PH pediu as peças de 30/11. Sem Black e sem preço liberado, então nada de ressaca. [Arte clara](conteudo/posts/2026-11-30-bomba-submersivel-esvazie-a-cisterna.md) v1.1, validada: "ESVAZIE A CISTERNA / SEM FICAR NO BALDE: / ALUGUE A BOMBA SUBMERSÍVEL" (com variante "caixa d'água" se a bomba for só pra água limpa). É descoberta pela dor (§9), com uma máquina do catálogo que nunca saiu e não está no lote de dezembro. 🔴 A loja confirma a disponibilidade e se a bomba serve pra cisterna. O "Aruaruama" dos fixados segue sem correção.

## 2026-11-27 — Roteiro do andaime (qua 02/12), primeira peça de dezembro

PH pediu uma peça pro Mestre da Obra baseada no planejamento. Escolhi a primeira do plano: vídeo do andaime de 02/12, que ainda não tinha roteiro. [Roteiro](conteudo/roteiros/2026-12-02-andaime-fachada-pronta-pras-festas.md) v1.0: 5 cenas, gancho em afirmação (Ingrid, 06/11), sem preço, sem escada × andaime, com box "Como gravar". Legenda e capa seguem as aprovadas no lote. Validador-copy pendente. Datas pesquisadas: **Dia do Pedreiro é 13/12 (domingo), não 02/12** (fonte única, sem lei localizada). Se a Ingrid não gravar até 01/12, a arte de sex 04/12 vira a primeira.

## 2026-11-25 (2) — PAUTA refeita e aviso no documento do cliente

PH: nada confirmado, então nenhuma arte mudou. [PAUTA](reuniao-mensal/PAUTA.md) reescrita com bloco "não esquecer de falar" (preço em dezembro) e 17 perguntas em fala direta, cada uma com aviso. No [documento do cliente](apresentacoes/2026-11-24-planejamento-dezembro.pdf), último slide, entrou só um item: "Ideia pra conversar: mostrar o preço da diária em dezembro, num carrossel de promoção de fim de ano. Ainda não está definido." PDF segue com 10 páginas. `doc.mjs` agora roda sem `sips` (Windows).

## 2026-11-25 — Cliente mandou preços de diária

Betoneira 400 L e sapinho R$ 150 a diária; andaime 1x1 R$ 0,80 e 1,5 R$ 1,50 a peça. [Referência com proposta de uso](referencias/2026-11-25-precos-diaria-cliente.md). **Travado:** conflita com o "sem preço" de 06/11 (PADROES §8) e o período do andaime não veio (OQ #32). Nenhuma arte alterada ainda.

**Direção de PH (mesmo dia):** campanha de Natal/fim de ano com preço, em carrossel, pra responder ao Triunfo, e levar pra Ingrid na reunião junto do planejamento. Entrou como itens 9 e 10 da [PAUTA](reuniao-mensal/PAUTA.md), OQ #33 e proposta na referência. Ressalvas da Lone: "cobrimos o preço" não está confirmado (betoneira do Triunfo é mensal, a da Mestre é diária) e não dá pra esconder o carrossel do concorrente, só limitar a validade.

## 2026-11-24 (7) — Planejamento v4: público equilibrado, sem casa de praia, apoios de volta

PH pediu equilíbrio com foco no que mais sai e "qualquer casa" no planejamento inteiro. Aplicado: 07 "TIRE A SUJEIRA E / O LIMO DA CASA / COM ALTA PRESSÃO", tema da semana 3 "Casa limpa pro Natal", apoios nas 4 capas de vídeo, legendas de 01 e 10 pro profissional (01 ganhou "sem precisar comprar a estrutura"). Faltam slides e roteiros. Depois, a pedido de PH, a etiqueta "Vídeo com a Ingrid" virou "Vídeo" no documento, e o aviso de "sem vídeo não tem post" ficou só no começo. Da capa saiu "feitas pra gerar pedido de orçamento no WhatsApp".

## 2026-11-24 (6) — Copy de PH aplicada no documento (v3)

[Copies de PH](referencias/2026-11-24-copies-dezembro-versao-ph.md), no formato de 12 artes da lista antiga. Encaixadas na composição v2: extratora em 14/12 (carrossel) e lavadora em 16/12 (vídeo). **Ajustes:** 05 "concorrente?" virou "concorrente," e 10 "recesso?" virou "recesso:" (PADROES §8, sem pergunta); 02, legenda com "equipamento participante" (OQ #25). O carrossel de 21/12 virou só martelete, seguindo a copy.
- **Mantido com atenção:** 01 "mais espaço e segurança" (PADROES §3).
- **Falta:** texto dos slides dos 3 carrosséis e 4 roteiros. Andaime é qua 02/12.

## 2026-11-24 (5) — Composição de dezembro fechada (v2) e 20 fotos da loja achadas no Drive

- **PH aprovou:** 3 carrosséis (07, 14, 21/12), quarta só vídeo da Ingrid (pedir no mínimo 3, **sem vídeo não tem post**), sexta arte única. O documento não diz o que vai pra anúncio: o time decide, e a extratora provavelmente vai.
- Como quarta virou só vídeo, andaime (02/12) e cortadora/placa (23/12) deixaram de ser arte. 4 temas de vídeo propostos, roteiros ainda não escritos.
- **Documento v2** (10 páginas): [PDF](apresentacoes/2026-11-24-planejamento-dezembro.pdf). Segunda clara, quarta foto real, sexta azul, o que forma 3 colunas no grid quando nenhuma quarta falha. Copy mantida e provisória (mudou só o botão "Arraste pro lado" das capas e o apoio de 21/12). [Contexto pro plugin](estrategia/2026-12-contexto-para-copy.md) atualizado.
- **Fotos:** Drive, MESTRE DA OBRA › Vídeos, 16/11, 20 fotos e cerca de 40 vídeos. 16 salvas em [identidade/loja/fotos-16-11](identidade/loja/fotos-16-11/). Não há foto de sapinho, lavadora, extratora, enceradeira, martelete nem andaime montado; os vídeos não foram abertos.
- **Fora do catálogo, vistos nas fotos:** máquina de pintura Nauber D-3X e guincho (OQ #31).
- **Deep Clean:** "ele disse" que serve pra limpar o chão, tipo passar pano, tirar poeira. PH sem certeza. É enceradeira no catálogo: usar só "limpeza de piso" até confirmar.

## 2026-11-24 (4) — Auditoria do plugin e feedback de PH: debate antes da copy

[Feedback e conferência](referencias/2026-11-24-feedback-ph-planejamento-dezembro.md). PH pede descoberta/educativo, uns 3 carrosséis, vídeos da Ingrid contados, poucos anúncios e o argumento "aluga a diária em vez de comprar ou contratar". Verba e fotos saíram do documento. Copy não mudou.

## 2026-11-24 (3) — Visual aprovado por PH, copy reprovada

PH: "ficou muito foda", mas "as nossas copys estão ruins". Ele reescreve as 12 no plugin de copy dele e manda pra avaliação. [Contexto pronto pra colar no plugin](estrategia/2026-12-contexto-para-copy.md): o que a dona quer e não quer, fatos, travas, limites da arte e as 12 peças. **Não mandar o PDF v1 ao cliente:** as copies vão mudar.

## 2026-11-24 (2) — Planejamento de dezembro: 12 artes de conversão, prévia do feed e documento do cliente (v1)

PH: foco em conversão, sem vídeo por views ou humor; adaptar o Triunfo; funil em dezembro; posts que também são criativos Meta Ads; documento pro cliente com prévia do feed e identidade definida, com foto real.
- [Estratégia](estrategia/2026-12.md) (interna) · [lote de 12 peças](conteudo/posts/2026-12-02-lote-dezembro-12-pecas.md), v1.1 validada · [PDF do cliente](apresentacoes/2026-11-24-planejamento-dezembro.pdf) (11 páginas) · [prévia do feed](apresentacoes/2026-12-planejamento/artes/feed.jpg).
- **Fotos reais achadas:** 22 equipamentos recortados e logo em vetor no [catálogo oficial da unidade](https://catalogo.mestredaobralocacoes.com.br/araruama/), salvos em [identidade/](identidade/). Pátio e betoneira vêm do vídeo de 18/11.
- **Validador:** 15 apontamentos, quase todos aplicados. Mantida "cansa a equipe antes do almoço" (cena, não dado) e o CTA repetido "Peça o orçamento" (identidade e medição).
- **Nada enviado ao cliente.** Aguarda PH.

## 2026-11-24 — Benchmark do Triunfo: resposta reapresentada a PH

PH não tinha visto o resultado de 23/11. Confirmou que o benchmark é da Mestre (OQ #24 em parte). Acrescentado à [leitura](referencias/2026-11-23-triunfo-teste-de-coleta.md): Reels × arte e capas em pergunta. Sem coleta nova. Planejamento segue não iniciado, aguardando PH.

## 2026-11-23 (2) — Benchmark do Triunfo Lagos: ferramentas testadas, planejamento em debate

PH pediu benchmark do @triunfolagos, adaptação ao nosso briefing e planejamento mensal em documento com prévia (imagem de protótipo) de cada peça. Combinado: debater, coletar, gerar. [Teste e primeira leitura](referencias/2026-11-23-triunfo-teste-de-coleta.md).
- Perfil, Reels, carrossel e fala dos vídeos: coleta funciona. Anúncios do Triunfo: fontes divergem, criativo não visto.
- Nossa conta de anúncios da Mestre está acessível e nunca rodou campanha (OQ #1 e #3 atualizadas, #23 e #24 novas).
- **Erro no ar:** "Aruaruama" em 2 fixados. Post da laje não estava no feed.
- Planejamento ainda não começou.

## 2026-11-23 — Semana de 23 a 27/11: laje repautada (seg) e homenagem da segurança do trabalho (sex)

- **Seg 23/11:** [dia da laje](conteudo/posts/2026-11-16-dia-da-laje-nao-tem-segunda-chance.md) não saiu em 16/11. Volta com foto real (frame da betoneira no vídeo de 18/11), apoio no fallback e legenda v1.2 sem "revisada" e "orientação" (OQ #21 aberta).
- **Sex 27/11:** ["Ninguém gosta de ouvir 'desce daí'. / Muita gente voltou pra casa por causa disso."](conteudo/posts/2026-11-27-dia-da-seguranca-do-trabalho-andaime.md), homenagem ao técnico e ao engenheiro de segurança do trabalho (Lei 7.410/1985), com andaime no rodapé. v1, aguarda validador.
- **Qua 25/11:** não há vídeo novo. O `mestre da obra.mp4` da Downloads é o Reels publicado em 18/11.
- **Conferido no feed (23/11):** os 3 fixados e o Reels de apresentação saíram em 18/11, então os posts normais estão liberados. Quem apresenta o vídeo é um homem com a camisa da loja, não a Ingrid.
- **Fato novo:** a fachada e a legenda de 18/11 dizem "locação **e venda** de equipamentos" (OQ #22).

## 2026-11-16 — Post de segunda 16/11: "No dia da laje, não tem segunda chance: a equipe e o material já estão pagos!"

PH pediu peça de autoridade com foco na dor, sem ser muito educativa. [Peça](conteudo/posts/2026-11-16-dia-da-laje-nao-tem-segunda-chance.md): estático 3:4, betoneira (carro-chefe), lente Hormozi (tempo e esforço: obra não para). Mecanismo **momento sem segunda chance**: no dia da laje, equipe e material já estão pagos, e máquina parada é dia perdido. A autoridade vem de conhecer esse prejuízo. Gancho em afirmação, sem preço, aviso pequeno "Cobrimos orçamento real de concorrente local. Consulte as condições.", CTA "PEÇA O ORÇAMENTO DA BETONEIRA!".

- **Validador-copy (v1.1):** a headline da v1.0 ("a betoneira não pode parar no meio") era truísmo, com autoridade fraca, e virou a cena da dor na arte. Saíram da legenda a promessa implícita ("máquina pronta pro serviço"), o parágrafo da locação de fim de semana (CTA único, não confirmado pra betoneira) e a pergunta do orçamento. Arquivo renomeado.
- **A confirmar no grupo ([OQ #21](OPEN-QUESTIONS.md)):** "revisada" e "orientação na retirada" são rotina da loja (sem isso, fallback "Aluga betoneira na Mestre da Obra Araruama. Peça o orçamento antes de marcar a laje."). Foto real da betoneira ([OQ #18](OPEN-QUESTIONS.md)).
- **Status:** v1.1 · validada. Brief no dia da publicação; a copy não tem data.

---

## 2026-12-07 (2) — Sapinho: slide 3 com foto de obra (IA)

PH achou que o recorte do sapinho se repetia demais e liberou banco de imagem ou IA. Bancos livres (Wikimedia) só tinham militares de camuflado operando o sapinho, então a foto foi gerada no Figma (gpt-image, arquivo "Lone — imagens IA (Mestre da Obra)"): pedreiro de camiseta e jeans compactando terra num quintal com muro de bloco. O fundo saiu com o Pão de Açúcar, que fica escondido sob o degradê do texto. Slide 3 virou azul com foto sangrada e "Imagem ilustrativa" no canto.

## 2026-12-07 — Carrossel do sapinho (seg 07/12) com artes finais

PH trouxe a copy melhorada pelo plugin (18 textos). Organizada em 5 slides e gerada como na Contele: `apresentacoes/2026-12-planejamento/carrossel-03.mjs` gera os slides 2 a 5 + tira, e a capa sai do `artes.mjs` com a headline nova ("Menos trabalho no braço, mais praticidade na obra"). A pergunta do texto 10 virou afirmação (PADROES §8). Slide 5 sobre a foto real da fachada. Lote .md atualizado.

## 2026-11-13 (2) — Reunião de onboarding de 06/11 registrada

PH passou a transcrição (Carlos × Ingrid, 06/11). [Resumo](reuniao-mensal/resumos/2026-11-06-resumo-reuniao.md):
- Carro-chefe: betoneira, andaime e compactador.
- Sem gancho em pergunta e sem preço.
- "Cobrimos orçamento" de concorrente local.
- Locação de fim de semana (sexta → segunda).
- A Ingrid aparece e o marido grava.

Propagado pra PAUTA, OPEN-QUESTIONS (#2, #4, #7, #8, #10 e #14 atualizadas, #18–20 novas), context e PADROES §8. **Os 3 roteiros de hoje ficaram com gancho em pergunta e precisam ser refeitos.**

## 2026-11-13 — 3 roteiros de vídeo (institucional falado) · validado v1.1

PH pediu 3 roteiros. [Arquivo](conteudo/roteiros/2026-11-13-roteiros-mestre-da-obra.md), com alguém da loja falando:
1. "Não sabe nem o nome da máquina?": apresentação com 6 equipamentos do catálogo.
2. Casa de praia pro verão: lavadora, extratora e enceradeira por um dia só.
3. Andaime × escada pra pintar fachada: regravação do tema de 29/10, agora falado e com gente da loja, como teste de formato.

**Validador:** o Vídeo 3 prometia andaime "montado do tamanho da sua parede" (sem confirmação, PADROES §1), e isso saiu. Outros 8 ajustes aplicados. Nova OQ #17 (montagem e orientação).

**Pendências:** quem grava (OQ #4) e a data do Vídeo 2.

## 2026-11-09 — Post de segunda: O serviço vem antes do nome da máquina

Pedido de PH: um post por cliente para hoje. Produzidos [texto da arte, legenda e brief](conteudo/posts/2026-11-09-o-servico-vem-antes-do-nome-da-maquina.md). Copy v1.0, revisão de PH/cliente pendente; não publicado. Pendências: Primeiro confirmar com PH que os três fixados já entraram. Se não, este post fica pronto para a primeira data posterior, sem publicar fora de ordem. Pré-onboarding: não prometer orientação certificada, revisão, treinamento, frete ou produtividade.

---

## 2026-11-05 (2) — Os 3 fixados, antes dos posts normais

PH informou que o perfil até aqui era de outra agência e que a conta só começa depois dos fixados. Peças escritas, com validador-copy aplicado (v1.1): [venda com autoridade](conteudo/posts/2026-11-05-fixado-1-venda-com-autoridade.md), [localização](conteudo/posts/2026-11-05-fixado-2-localizacao.md) e [horário](conteudo/posts/2026-11-05-fixado-3-horario.md). Só copy e brief, sem arte. Faltam foto real e logo da loja. Nada enviado ao cliente.

## 2026-11-05 — Entrada na carteira e conferência do benchmark

PH trouxe benchmark e Briefing Estratégico de outro setor e pediu senso crítico e tendências. [Conferência](referencias/2026-11-05-conferencia-benchmark-e-metricas.md) feita contra Instagram, site, catálogo e Google Maps.

- **Confere:** dados da unidade, 6 Reels recentes, mediana de curtidas, queda recente.
- **Não confere:** "maior Reel 63,5 mil" (há 199 mil); 6 números maiores que os da coleta; escora fora do catálogo; banco de ideias com temas já publicados.
- **Provável verba:** picos com 0,01% a 0,17% de curtida por view. Inferência, depende de Insights.
- **Queda real:** de 686 para 262 views por Reel, 2,6 vezes.
- **Faltava no documento:** concorrência local e Google. Mestre fica entre 6º e 11º no Maps, e a Casa do Construtor Saquarema compra anúncio.
- **Métricas:** painel de 4 níveis definido, com linha de base.

Criados: pasta do cliente, BRIEFING, context, PADROES, OPEN-QUESTIONS e PAUTA. Nenhuma peça produzida e nada enviado ao cliente.
