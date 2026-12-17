# Sistema híbrido — lote de dezembro/2026 · Contele Solar · topo, meio e base de funil

**Pedido de PH (17/12):** falar do sistema híbrido (painel + bateria, mantém a casa acesa quando a rede cai), em SPIN ou informativo, com a diferença comercial, ainda em dezembro. Base: [mercado + benchmark da Ollem](../../referencias/2026-12-17-benchmark-hibrido-e-mercado-solar.md).

**Status:** v1.4 · PH (17/12, 2º pedido): "intercalar, passa um post pra segunda 21 e um vídeo pra quarta 23". O híbrido entra antes das estações: semana 21–25 = híbrido (+ Natal), semana 28–30 = estações. v1.3 · PH (17/12): "tá focando muito em quem já comprou ou já usa energia solar, vamos pegar o topo de funil também". O feed de dezembro passou a ser topo de funil, e as peças de quem já tem solar viraram base (anúncio + janeiro). Validador-copy rodou na v1.1 e de novo nas peças novas (registro no fim).

## Onde entra

| Funil | Peça | Público | Data | Formato |
|---|---|---|---|---|
| **Topo** | T1 · "Ficou sem luz no temporal de novembro?" | Qualquer morador da região, com ou sem solar | **feed seg 21/12** + anúncio | Estático (layout R) |
| **Topo** | T2 · Vídeo "Vou cortar a energia da rua" | Qualquer morador | **feed qua 23/12** + anúncio | Reels falado (Vinicius) · plano B em motion |
| **Topo** | T3 · "Energia solar com bateria" | Quem nunca pensou em solar, ou acha que só serve pra conta | anúncio a partir de 28/12 | Estático (layout T) |
| **Meio** | M1 · "Placa solar comum ou sistema híbrido?" | Quem já está pedindo orçamento | anúncio a partir de 28/12 · **feed seg 04/01** | Estático (layout T) |
| **Base** | B1 · "Tem energia solar e ficou no escuro?" | Quem já tem placa (a base de +700 e o público de outras empresas) | anúncio pra lista de clientes e quem engajou · feed no plano de janeiro | Estático (layout R) |
| **Base** | B2 · "Instalou solar depois de 2023? Em 2027 sobe a taxa de uso da rede" | Quem instalou depois de 2023 | anúncio pra base · feed no plano de janeiro | Estático (layout R) |

No feed de dezembro entram só as duas de topo, porque o perfil é visto por gente que ainda não tem solar. B1 e B2 ficam escritas, mas **não vão pro designer agora**: dependem da resposta sobre retrofit (B1) e da data de janeiro (B2).

**Calendário (v1.4, intercalado):** seg 21/12 T1 (híbrido, estático) · qua 23/12 T2 (híbrido, vídeo) · sex 25/12 Natal (igual) · seg 28/12 estação EcoFlow e BLUETTI (a arte 09, que já está pronta e não tem data impressa) · qua 30/12 vídeo da estação (antes era qua sem post). A retrospectiva de obras de 28/12 sai do feed: já dependia de fotos que não chegaram e estava marcada como "talvez, em janeiro" na direção. Pode virar stories em 31/12 se as fotos vierem. Primeiro o híbrido abre a conversa sobre a queda de luz para quem vai instalar, depois a estação responde a quem não vai fazer obra. Pela regra de coerência ([PADROES §5.1](../../PADROES.md)), as duas são respostas pro mesmo medo em momentos diferentes. **O híbrido** é decidido no projeto e fica embutido no sistema. **A estação** chega pronta, não depende de obra e vai junto pra fora de casa. Nenhuma peça abaixo trata uma como remendo da outra.

## Travas (valem pra todas as peças)

- ⛔ Nada de "casa inteira", "nunca mais fica sem luz" ou "a casa continua funcionando" sem o qualificador. O que fica ligado é **o que foi escolhido no projeto**, porque depende do tamanho da bateria.
- ⛔ Sem preço, sem prazo de instalação, sem economia prometida, sem payback. O valor de ~R$ 30 mil contra ~R$ 15 mil citado na reunião de 30/11 é interno.
- ⛔ Sem "só a Contele" ou "diferente das outras da região": a Ollem instala híbrido.
- ⛔ Sem foto de inversor ou bateria gerada por IA. O equipamento tem de ser o real da Contele (PADROES §8, placa que não batia). 🔒 **Pedir à Contele as fotos e vídeos das 2 instalações híbridas da semana de 07/12.**
- ⛔ Não prometer que dá pra colocar bateria em sistema já instalado (o "retrofit"), até a Contele confirmar. O CTA pra quem já tem placa é "conte como é o seu sistema", não "peça o orçamento do seu".
- ⛔ "Sistema comum" é o oposto de "híbrido", nunca "ligado à rede": o híbrido também é ligado à rede.
- 🔴 "A bateria assume sozinha" e a cena da demonstração dependem do Vinicius confirmar a comutação automática e o jeito seguro de simular a queda.
- ⛔ A Enel aparece só como "rede da Enel" ou "concessionária", sem crítica. A Contele depende dela pra homologar.

---

## T1 · seg 21/12 · Estático (layout R) · Topo de funil · SPIN

**Objetivo:** pegar quem passou pelo apagão de novembro e nunca pensou em solar, e mostrar que existe um sistema que gera a energia da casa e guarda uma parte pra queda de luz.
**Etiqueta do topo:** Sistema híbrido

**Arte:**
> **Ficou sem luz no temporal de novembro?**
> Com energia solar híbrida, as placas geram a energia da casa de dia e a bateria guarda uma parte pra quando a rede cai.
> → Chame no WhatsApp

**Imagem:** 🔒 foto real de uma casa com sistema híbrido da Contele. **Plano B por IA:** rua de casas térreas da região à noite, toda apagada. Numa das casas, com placas no telhado (vistas da rua, de longe, nunca em close), só a janela da sala tem uma luz acesa, e o resto da casa está escuro. A casa inteira acesa prometeria "casa inteira ligada". Sem vizinho de lanterna, que já está na arte da estação (28/12). A cena é **por fora** da casa, e a da estação é **por dentro** (sala com abajur): uma semana uma da outra, sem parecer a mesma imagem. Como as fotos do híbrido não chegam até sex 18/12, a T1 sai com o plano B (prompt abaixo).

**Prompt da imagem (PH gera · 4:3, pro quadro do layout R):**
> Photorealistic photo, horizontal 4:3. A quiet residential street in a small coastal town in Rio de Janeiro state, Brazil, at night during a neighborhood power outage. Single-story and two-story simple Brazilian houses with low walls and gates, all completely dark: no streetlights, black windows, only the silhouettes of a power pole, sagging wires and a few trees against a deep blue night sky with faint clouds. In the middle of the frame, seen from the street at a distance of about 20 meters, one single-story house with dark blue solar panels on its tiled roof (panels small in the frame, seen from below, not in close-up). In that house, only one front window is lit with a warm yellow light from inside, like a living room lamp; every other window and the rest of the house remain dark. Wet asphalt reflecting a little of that warm window light. No people. Realistic, natural, smartphone night photo look, slight grain, everything readable. Empty dark sky in the upper part of the frame.

**Negativo:** logos, brand names, text, watermark, fully lit house, multiple lit windows, Christmas lights, streetlights on, neon, sci-fi glow, close-up of solar panels, inverter, battery, people, flashlight, orange-teal cinematic grading, American suburban houses, snow.

**Legenda:**
> No temporal de 7 de novembro, quase 8 mil casas e comércios ficaram sem energia só em Araruama, segundo a Enel. Foi noite de geladeira desligada e calor sem ventilador.
>
> Com energia solar e bateria, de dia as placas geram a energia da casa e abatem a conta de luz. Uma parte fica guardada na bateria, e quando a rede cai, ela segura o que foi escolhido no projeto, como:
> • as luzes
> • a geladeira
> • o roteador da internet
> • o ventilador do quarto
>
> É o sistema híbrido. A Contele faz a visita técnica, o projeto, a homologação na Enel e a instalação em Araruama, Cabo Frio, Búzios e região.
>
> Chame no WhatsApp (22) 98806-0342 e peça uma simulação do híbrido pra sua casa.
>
> #ConteleSolar #SistemaHíbrido #EnergiaSolar #Araruama #RegiãoDosLagos

**Fonte do número:** Portal Viu, 09/11/2026 (7.985 unidades consumidoras em Araruama, dado da Enel até as 22h de 08/11). Os itens da lista são exemplos de carga leve; a lista do Vinicius entra no lugar quando chegar.

---

## T3 · anúncio a partir de 28/12 (pode antecipar pra 23/12 se a arte sair antes) · Estático (layout T) · Topo de funil · Informativo

**Objetivo:** apresentar o híbrido pra quem acha que energia solar só serve pra conta. É a peça de "o mercado mudou", contada pra quem não tem solar.
**Etiqueta do topo:** Sistema híbrido

**Arte:**
> **Placa solar com bateria: abate a conta de dia e guarda uma reserva pra quando a luz cai**
> As placas geram a energia da casa, e a bateria guarda uma parte pro que você escolher manter ligado na queda de energia.
> → Peça sua simulação no WhatsApp

**Imagem:** foto real de telhado com placas da Contele, de dia, com céu limpo. Quando as fotos do híbrido chegarem, a bateria na parede entra no lugar.

**Legenda:**
> O sistema solar comum, o mais instalado, serve pra abater a conta de luz. Quando a rede cai, ele desliga junto, por segurança.
>
> O sistema híbrido acrescenta uma bateria. As placas continuam gerando a energia da casa durante o dia, e parte dela fica guardada. Na queda de luz, a bateria segura o que for escolhido no projeto, como as luzes e a geladeira.
>
> Visita técnica, projeto, homologação na Enel e instalação ficam com a equipe própria da Contele, em Araruama, Cabo Frio, Búzios e região.
>
> Chame no WhatsApp (22) 98806-0342 e peça uma simulação pra sua casa.
>
> #ConteleSolar #SistemaHíbrido #EnergiaSolar #Araruama #RegiãoDosLagos

---

## T2 · qua 23/12 · Reels falado · Topo de funil · SPIN

**Quem fala:** Vinicius (na reunião de 30/11, ele queria fazer "uma mídia bem em cima disso"). **Onde:** numa das casas com sistema híbrido instalado. **Duração:** ~40s · 6 cenas · Formato: Reels + Meta Ads · CTA: WhatsApp.

| # | Movimento | CENA | FALA |
|---|---|---|---|
| 1 | Gancho | Vinicius dentro da casa, com a mão no quadro de luz | Essa casa aqui na região tem energia solar. Agora eu vou cortar a energia que vem da rua. |
| 2 | Demonstração | Ele desliga, e a luz da sala e o roteador continuam acesos | Olha só: a luz e a internet continuam ligadas! |
| 3 | Problema e implicação | Vinicius na cozinha, a mão na porta da geladeira | Quando a luz cai, a comida da geladeira começa a estragar e a casa fica sem internet. |
| 4 | Por quê | Vinicius ao lado de uma janela | E até quem tem placa solar fica no escuro, porque o sistema comum desliga junto com a rede, por segurança. |
| 5 | Solução | Vinicius ao lado da bateria e do inversor híbrido | Essa casa tem sistema híbrido. Durante o dia, o sol gera a energia da casa e carrega a bateria. Quando a rede cai, a bateria segura o que foi escolhido no projeto. |
| 6 | CTA | Vinicius olhando pra câmera | Aqui na Região dos Lagos, o projeto, a homologação e a instalação ficam com a nossa equipe. Chama a Contele no WhatsApp e pede uma simulação do sistema híbrido pra sua casa! |

*Na edição:* texto na tela na cena 1: "Vou cortar a energia da rua". No fecho: WhatsApp (22) 98806-0342. O dado do apagão de 07/11 fica só na peça 1, pra não repetir.

**Como gravar (vai pro PDF do cliente):** celular na vertical, uma fala por vez. A cena 2 precisa de corte seco: a mão no quadro e a sala continuando acesa. 🔴 **Só gravar a cena 1 e a 2 depois que o Vinicius confirmar como simular a queda com segurança** (qual chave desligar). Gravar também 10s sem fala da bateria e do inversor híbrido, de perto, com a luz de status acesa. Prazo pro bruto: **seg 21/12 até 12h** (a regra do PADROES §6 é a sexta anterior, 18/12, que é amanhã: não dá). Se não chegar, o designer monta o plano B, que já vai pedido agora com entrega ter 22/12. **Na prática, o mais provável é o motion:** a gravação depende de 3 coisas que ainda não temos (casa com híbrido disponível, confirmação da comutação e da chave segura, Vinicius livre na semana do Natal). Se o vídeo real chegar depois, ele vira anúncio e post de janeiro.

**Plano B (motion, sem gravação):** foto real de uma instalação da Contele + texto animado no sistema v2, um bloco por vez:
1. Placa no telhado não garante luz quando a rua apaga
2. O sistema comum desliga junto com a rede
3. O híbrido tem bateria: o sol carrega durante o dia
4. Quando a rede cai, ela segura o que foi escolhido no projeto
5. Contele · projeto, homologação e instalação na Região dos Lagos → Chame no WhatsApp

**Legenda:**
> Cortamos a energia da rua, e a luz e a internet dessa casa continuaram ligadas.
>
> O sistema solar comum desliga junto com a rede. O híbrido tem bateria: o sol carrega durante o dia, e na queda de energia ela mantém ligado o que você escolheu no projeto, sem precisar ligar nada na mão.
>
> Na Contele, a visita técnica, o projeto, a homologação na Enel e a instalação ficam com a nossa equipe, aqui da Região dos Lagos.
>
> Chame no WhatsApp (22) 98806-0342 e pergunte o que a bateria seguraria na sua casa.
>
> #ConteleSolar #SistemaHíbrido #EnergiaSolar #Araruama #RegiãoDosLagos

⚠️ A primeira linha só vale se o vídeo gravado mostrar isso (no plano B em motion, ela vira "Placa no telhado não garante luz quando a rua apaga."). "Sem precisar ligar nada na mão" pressupõe que o inversor híbrido da Contele comuta sozinho (o normal no mercado). Confirmar com o Vinicius. Se não comutar, a frase sai.

---

## M1 · anúncio a partir de 28/12, feed seg 04/01 · Estático (layout T) · Meio de funil · Informativo

**Objetivo:** a diferença técnica e comercial lado a lado, pra quem está decidindo o orçamento.
**Etiqueta do topo:** Comum × híbrido

**Arte:**
> **Placa solar comum ou sistema híbrido: o que muda quando a luz cai?**
>
> | Solar comum | Solar híbrido (com bateria) |
> |---|---|
> | Gera de dia e abate na conta | Gera de dia e abate na conta |
> | Desliga quando a rede cai | Guarda energia na bateria |
> | | Segura o que você escolheu quando a rede cai |
>
> → Peça seu orçamento no WhatsApp

Na arte, a coluna do híbrido fica em destaque (fundo branco, texto índigo, linha laranja). A coluna do comum fica no azul do fundo, sem cara de "errado": nada de X vermelho nem de risco.

**Imagem:** 🔒 foto da instalação híbrida real (a mesma sessão da peça 1, outro ângulo). Plano B: foto real de telhado com placas do banco da Contele.

**Legenda:**
> As duas opções geram energia de dia e abatem a sua conta de luz. A diferença aparece na hora em que a rede cai.
>
> O sistema comum desliga junto com a rede, e a casa fica sem luz até a energia voltar. O híbrido guarda parte da energia do sol numa bateria, que segura as luzes e a geladeira, por exemplo, até a rede voltar.
>
> No orçamento, o que muda é o equipamento: entram a bateria e o inversor híbrido. A visita técnica, o projeto, a homologação na Enel e a instalação continuam com a mesma equipe da Contele.
>
> Vai instalar energia solar em Araruama ou na Região dos Lagos? Peça no WhatsApp (22) 98806-0342 o orçamento das duas opções e compare lado a lado.
>
> #ConteleSolar #SistemaHíbrido #EnergiaSolar #Araruama #RegiãoDosLagos

---

## B1 · anúncio pra base · feed em janeiro · Estático (layout R) · Base de funil

**Objetivo:** fisgar quem já tem placa e ficou no escuro (a base de +700 da Contele e o público das outras empresas). 🔒 Só vai pro designer depois da resposta sobre retrofit.
**Etiqueta do topo:** Sistema híbrido

**Arte:**
> **Tem energia solar e ficou no escuro na última queda de luz?**
> Não é defeito: o sistema solar comum desliga quando a luz cai. O híbrido guarda energia na bateria e segura o que você escolher no projeto.
> → Chame no WhatsApp

**Imagem:** 🔒 foto real da instalação híbrida da Contele (inversor e bateria na parede da casa). **Plano B por IA:** rua de casas térreas da região à noite, toda apagada, e uma única casa com as janelas acesas e placas no telhado (vistas da rua, de longe, nunca em close). Sem vizinho de lanterna, que já está na arte da estação (28/12). Se a T1 de 21/12 já tiver usado essa rua, B1 precisa de outra cena (ou da foto real).

**Legenda:**
> No temporal de 7 de novembro, quase 8 mil casas e comércios ficaram sem energia só em Araruama, segundo a Enel. Quem tinha placa solar no telhado também ficou no escuro.
>
> Não é defeito. O sistema solar comum desliga quando a luz cai, por segurança: ele não pode mandar energia pra rede da Enel enquanto a equipe da concessionária trabalha nela.
>
> O sistema híbrido tem bateria. De dia, o sol gera a energia da casa e carrega a bateria. Quando a rede cai, ela assume o que foi escolhido no projeto, como:
> • as luzes da casa
> • a geladeira
> • o roteador da internet
> • o notebook de quem trabalha em casa
>
> A Contele faz o projeto, a homologação na Enel e a instalação do sistema híbrido em Araruama, Cabo Frio, Búzios e região.
>
> Chame no WhatsApp (22) 98806-0342, com ou sem placa no telhado, que a equipe mostra o que serve pra sua casa.
>
> #ConteleSolar #SistemaHíbrido #EnergiaSolar #Araruama #RegiãoDosLagos

**Fonte do número:** Portal Viu, 09/11/2026: 7.985 unidades consumidoras em Araruama, dado da Enel até as 22h de 08/11. "Casas e comércios" é a tradução de "unidades consumidoras". Os itens da lista são exemplos de carga leve. Se o Vinicius mandar a lista do que o projeto dele costuma cobrir, ela entra no lugar.

---

## B2 · anúncio pra base · feed no plano de janeiro · Estático (layout R) · Base de funil · Mudança de mercado

**Objetivo:** dar a notícia antes da concorrência e explicar por que usar a própria energia em casa passa a contar mais. Fala com quem instalou depois de 2023, sem assustar quem instalou antes.
**Etiqueta do topo:** O que muda em 2027

**Arte:**
> **Instalou energia solar depois de 2023? Em 2027, sobe a taxa de uso da rede**
> O Fio B cobrado sobre a energia que vai e volta da rede passa de 60% pra 75% a partir de janeiro de 2027.
> ↓ Entenda na legenda

**Imagem:** foto real de telhado com placas, do banco da Contele, com o céu limpo. Sem conta de luz em close e sem logo da Enel ou da ANEEL.

**Legenda:**
> Se você pediu a ligação do seu sistema solar depois de 7 de janeiro de 2023, paga uma parte da tarifa pelo uso da rede da Enel, o chamado Fio B. Ela é cobrada sobre a energia que o sistema manda pra rede durante o dia e que você usa de volta depois. A Lei 14.300 prevê que o percentual do Fio B cobrado suba ano a ano:
> • 2026: 60%
> • 2027: 75%
> • 2028: 90%
>
> Quem pediu a ligação antes dessa data fica fora dessa cobrança até 2045.
>
> A energia solar continua abatendo a sua conta, e a cobrança vale só pra energia que vai e volta da rede. A que você usa na hora em que é gerada, ou guarda numa bateria pra usar à noite, não entra nela. Quanto isso pesa depende de como a sua casa consome de dia e de noite.
>
> Tem energia solar em Araruama ou na Região dos Lagos e quer saber o que muda no seu caso? Chame no WhatsApp (22) 98806-0342.
>
> #ConteleSolar #EnergiaSolar #Lei14300 #Araruama #RegiãoDosLagos

⛔ **Sem urgência de prazo:** o percentual é por ano e vale pra todo mundo que entrou depois de 07/01/2023, então instalar em dezembro não garante os 60%. Nada de "instale antes de janeiro".
⛔ **Fica fora** o encargo novo da ANEEL pra 2027 (ECR): o percentual ainda estava em votação em 16/12.
"Instalou depois de 2023" na arte é a forma simples de "pediu a ligação depois de 07/01/2023", que a legenda traz exata.

---

## Pedido ao designer (copiar)

> Oi! Vou te mandar 3 artes e 1 motion da **Contele**, a 1 e o motion com prazo apertado no sistema azul v2 (Plus Jakarta Sans 800, sem caixa alta, logo branco em cima à esquerda, etiqueta em cima à direita, CTA com círculo laranja e seta embaixo à esquerda, WhatsApp pequeno embaixo à direita).
>
> **1 · seg 21/12 · layout R** (manchete no topo com o fim sublinhado por pincel laranja, foto em quadro que sangra pra direita)
> Etiqueta: Sistema híbrido
> Manchete: Ficou sem luz no temporal de novembro?
> Apoio: Com energia solar híbrida, as placas geram a energia da casa de dia e a bateria guarda uma parte pra quando a rede cai.
> CTA: Chame no WhatsApp
> Foto: a imagem por IA que eu te mando ainda hoje: rua de casas térreas à noite, toda apagada. Numa casa com placas no telhado, vistas de longe, só a janela da sala tem uma luz acesa e o resto da casa fica escuro (nada de casa toda iluminada).
>
> **2 · anúncio, a partir de 28/12 · layout T** (foto em faixa embaixo do logo, manchete em marca-texto)
> Etiqueta: Sistema híbrido
> Manchete: Placa solar com bateria: abate a conta de dia e guarda uma reserva pra quando a luz cai (barra laranja em "pra quando a luz cai")
> Apoio: As placas geram a energia da casa, e a bateria guarda uma parte pro que você escolher manter ligado na queda de energia.
> CTA: Peça sua simulação no WhatsApp
> Foto: telhado com placas da Contele, de dia, céu limpo.
>
> **3 · anúncio a partir de 28/12 e feed seg 04/01 · layout T**
> Etiqueta: Comum × híbrido
> Manchete: Placa solar comum ou sistema híbrido: o que muda quando a luz cai?
> Duas colunas:
> Solar comum: Gera de dia e abate na conta / Desliga quando a rede cai
> Solar híbrido (com bateria), em destaque com fundo branco: Gera de dia e abate na conta / Guarda energia na bateria / Segura o que você escolheu quando a rede cai
> CTA: Peça seu orçamento no WhatsApp
> A coluna do comum não pode parecer "errada": nada de X vermelho nem de risco. Foto: outra foto real de telhado, diferente da arte 2.
>
> **4 · qua 23/12 · motion (plano B do Reels)**: pode começar já, porque o vídeo do Vinicius dificilmente chega até segunda (21/12) ao meio-dia. Se chegar, o motion fica pra anúncio. Foto real de uma instalação da Contele + texto animado no azul v2, um bloco por vez:
> Placa no telhado não garante luz quando a rua apaga / O sistema comum desliga junto com a rede / O híbrido tem bateria: o sol carrega durante o dia / Quando a rede cai, ela segura o que foi escolhido no projeto / Contele · projeto, homologação e instalação na Região dos Lagos → Chame no WhatsApp
>
> **Não usar:** inversor ou bateria gerados por IA (o equipamento tem de ser o real), painel em close, logo da Enel ou da ANEEL, emoji.
> Preciso da 1 até sexta (18/12) no fim do dia, porque ela vai pro feed na segunda (21/12). O motion até terça (22/12) à tarde, e a 2 e a 3 até quinta (24/12) ao meio-dia, que esses anúncios começam na segunda (28/12). Confere a acentuação antes de mandar, por favor!

## Perguntas pra Contele (copiar no WhatsApp)

> Pessoal, pra eu fazer os posts do sistema híbrido de fim de ano:
> • As 2 instalações com bateria da semana do dia 7 aconteceram? Se sim, vocês têm foto ou vídeo do inversor e da bateria instalados?
> • O Vinicius consegue gravar um vídeo curto numa dessas casas até segunda (21/12) ao meio-dia? O roteiro vai junto. Se não der, a gente faz em animação e o vídeo gravado fica pra janeiro.
> • Quando a luz cai, o sistema de vocês passa pra bateria sozinho, sem ninguém ligar nada? E pra gravar o vídeo, qual chave dá pra desligar com segurança pra mostrar a casa sem a energia da rua?
> • No projeto de vocês, o que a bateria costuma segurar na queda de luz (luz, geladeira, internet, mais alguma coisa)?
> • Quem já tem energia solar com vocês consegue colocar bateria no sistema que já tem, ou precisa trocar o inversor?
> • Tem alguma casa com o híbrido que a gente possa citar (só a cidade, sem nome)?

---

## Validador-copy (17/12) e o que mudou na v1.1

**Bloqueantes corrigidos:**
- **Peça 4:** a arte dizia "quem tem solar" no geral. Agora diz "instalou depois de 2023", e a legenda traz a data exata (07/01/2023), quem fica fora (até 2045), de que é o percentual e "quanto pesa depende do seu consumo". Saiu "o projeto passou a olhar duas coisas", que afirmava uma prática da Contele sem confirmação. Saiu também o "Em janeiro" relativo.
- **Peça 1:** o CTA "peça o orçamento do seu" sugeria retrofit. Virou "com ou sem placa no telhado, a equipe mostra o que serve pra sua casa".
- **Peça 3 e todas:** "ligado à rede" × "híbrido" virou "comum" × "híbrido (com bateria)".
- **Peça 2:** comutação automática e a cena de corte de energia ficam presas à confirmação do Vinicius.

**Recomendados aplicados:**
- O vídeo abre pela demonstração e não repete a manchete nem o dado de 07/11 da peça 1.
- Exclamações do vídeo foram pra 2.
- "Unidades" virou "casas e comércios, segundo a Enel", e saiu "bairro mais de um dia" (a fonte é de confiança média).
- Lista sem portão e freezer.
- Área da peça 1 dentro do PADROES §8.
- Bruto até qui 24/12 com o motion já pedido.
- Âncora local nas peças 3 e 4.
- Peça 4 em layout R, alternando com a 3 em T.
- Menos hashtags.

## Validador-copy, rodada v1.2 → v1.3 (topo de funil)

- **Bloqueantes corrigidos:**
  - A imagem de plano B da T1 mostrava a casa toda acesa no apagão, o que prometeria a casa inteira. Agora é uma luz na sala e o resto escuro.
  - As artes 2 e 3 do designer chegavam no mesmo dia do anúncio. Agora o prazo é qui 24/12, 12h.
- **Recomendados aplicados:**
  - Saiu a trinca "geladeira, internet, ventilador" repetida entre a T1 e a T2. A T2 ganhou uma cena própria.
  - A manchete da T3 não diz mais "segura o essencial", frase da estação de 21/12 que pela §5.1 deve ficar separada do híbrido. Virou "guarda uma reserva".
  - A legenda da T3 agora é sobre o "sistema comum". A comparação "com e sem bateria" ficou só na M1.
  - A cena 6 da T2 ganhou verbo, e as cenas são 6, não 7.
  - O CTA da T2 ficou diferente do da T1.
  - Quem desliga é "o sistema comum", não "a placa".
