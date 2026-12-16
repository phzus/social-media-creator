# Progresso — Atlas Corretora de Seguros

Log datado do trabalho feito pra Atlas. Topo = mais recente. Entrada por bloco de trabalho.

---

## 2026-12-16 — Sex 18/12 em vídeo: motion "O carro quebrou na estrada. E agora?"

PH pediu o vídeo feito aqui. É um motion de 19 s, 1080×1920, sem som, com as 5 telas aprovadas em 09/12, no visual da arte 04 (Bodoni + Didot itálico azul-claro) e com estrada, volante e a foto real da equipe. Fecha com "Fale com a Atlas pelo direct" e a ressalva da cobertura. Arquivos e legenda em [apresentacoes/2026-12-18-motion/](apresentacoes/2026-12-18-motion/LEIA.md), com cópia na Downloads de PH. A arte 04 fica de reserva.

**Correção (PH, 16/12):** entre 11 e 15 s a estrada aparecia por cima do funcionário sentado (a foto da equipe tem máscara em degradê e deixava a estrada de baixo vazar). A estrada agora some quando entra o volante e só volta depois que a equipe saiu de cena. Vídeo renderizado de novo e a cópia da Downloads foi trocada.

**Trilha (PH, 16/12):** entrou uma trilha original composta por código (`trilha.py`, sem licença de terceiros). Nas telas 1 a 3 ela fica em ré menor e tensa, com o clique do pisca-alerta. Na tela 4 resolve em maior, quando a Atlas entra. O vídeo com som é o `…-com-trilha.mp4`, também copiado pra Downloads. A versão sem som ficou como alternativa, caso PH prefira música do Instagram.

**Narração (PH, 16/12):** cada tela ganhou a fala do próprio texto da tela, e a música abaixa quando a voz entra (`…-com-narracao.mp4`, também na Downloads, montado por `narracao.sh`). A voz é provisória: Luciana, voz sintética do Mac, que pode soar robótica, o que vai contra o perfil humano que a Atlas pediu. Melhor: alguém da Atlas ou PH grava as 5 frases no celular e o áudio entra no lugar.

## 2026-12-14 — Planejamento de dezembro aprovado + limpeza de documentos

PH aprovou o [planejamento de 14/12](apresentacoes/2026-12-14-planejamento-dezembro.pdf). A pedido dele, foram apagados os documentos antigos da pasta `apresentacoes/`: o calendário trimestral (27/08) e os roteiros "cobre ou não cobre" (15/09) e "BYD oficina parceira" (17/09), em HTML e PDF. Ficaram o planejamento e os roteiros de 16/12 e 23/12. Os arquivos apagados seguem no histórico do git.

## 2026-12-14 — Vídeo do "10" vai pra quarta 16, carro quebrou pra sexta 18 + planejamento novo

PH trocou a ordem pra manter vídeo na quarta. O 16/12 é o "Ele é um 10, mas…" em vídeo gravado pela Atlas, com [roteiro](conteudo/roteiros/2026-12-16-ele-e-um-10-mas.md) e PDF (`apresentacoes/2026-12-16-roteiro-ele-e-um-10.pdf`). O material vem até ter 15, 17h, e a arte da nota fica de plano B, com o CTA encurtado pra "Cote pelo link da bio" (o ícone de vídeo quebrava o botão). O 18/12 é o "carro quebrou" em arte única, com o CTA "Fale com a Atlas pelo direct" (sexta = chamar). O planejamento foi gerado de novo (`apresentacoes/2026-12-14-planejamento-dezembro.pdf`, 8 peças: 3 artes, 3 carrosséis e 2 vídeos), e os PDFs/HTMLs de 09/12 e 10/12 foram apagados a pedido de PH.

## 2026-12-14 — Slide 6 aprovado + 16 vira arte única e 18 vira vídeo

- **Carrossel de hoje fechado.** PH aprovou o slide 6 novo: "D de deixar com a Atlas o trabalho de procurar o seguro do seu carro", com a Atlas analisando o caso. O CTA virou "Mande uma mensagem e tire suas dúvidas", e o fecho da legenda foi junto. Arte `artes/1412/06.jpg` regerada, e `pecas.mjs` atualizado.
- **Troca de formato (PH).** O 16/12 ("O carro quebrou na estrada") sai de motion e vira arte única, com a foto da estrada à noite pra não repetir a do carrossel. O 18/12 ("Ele é um 10, mas…") vira vídeo gravado pela Atlas ([roteiro](conteudo/roteiros/2026-12-16-ele-e-um-10-mas.md), material até qui 17, 12h), e a arte da nota fica de plano B. Os vídeos do mês passam a ser 18 e 23.
- O PDF do planejamento v2 não foi regerado. Se o Carlos precisar reenviar, gerar de novo pelo `doc.mjs`.

## 2026-12-14 — Carrossel de hoje, "Dezembro com D" (6 slides prontos)

PH pediu o post de hoje seguindo o planejamento. A copy do 14/12 é a do plugin, aprovada pela Bharbara em 10/12, e só a capa existia. Os 6 slides foram gerados no sistema "papel" ([peça](conteudo/posts/2026-12-14-dezembro-com-d.md), arte em `apresentacoes/2026-12-planejamento/artes/1412/`, gerador `carrossel-1412.mjs`). A foto do porta-malas é nova (Wikimedia, CC BY 2.0, com crédito em `identidade/CREDITOS.md`). A foto desce abaixo do texto nos slides de dentro, pra não cobrir a frase. Data do dia: Combate à Pobreza, descartado.

## 2026-12-10 — Planejamento de dezembro v2 (readaptado pós-reunião)

PH: *"acho que você não adaptou o planejamento da Atlas"*. Antes tinha ficado só uma tabela de proposta. Agora as três peças estão no [PDF v2](apresentacoes/2026-12-10-planejamento-dezembro-v2.pdf), pro Carlos reenviar à Bharbara:
- **18/12, trend "Ele é um 10, mas…":** arte tipográfica com o 10 riscado e o 2 em itálico. As fotos livres de carro batido eram de cena de polícia, pesadas pra humor.
- **21/12, "Conheça a nossa equipe":** a capa é um mosaico provisório, com a foto do retrato e três espaços pras fotos que chegam até 16/12 (`identidade/fotos/equipe-fotos.jpg`).
- **23/12, vídeo gravado do atendimento:** o [roteiro de gravação](apresentacoes/2026-12-23-roteiro-atendimento.pdf) saiu no gerador padrão, com página de "como gravar".
- **Texto do documento:** capa (3 artes, 3 carrosséis, 1 animação e 1 vídeo), semana "Equipe e Natal" e "O que precisamos" (regra da cesta, fotos até 16/12 e material até 18/12).
- Saíram "Carro revisado" e o "registro de água", que vão pro banco de janeiro.
- O gerador ganhou o campo `nota` (artes.mjs) e os rótulos `ft`/`vlabel` (doc.mjs).

## 2026-12-10 — Reunião com a Bharbara + peças pedidas por ela

Reunião mensal (Carlos e Bharbara, 17 min). [Resumo](reuniao-mensal/resumos/2026-12-10-resumo-reuniao.md). O plano de dezembro foi aprovado, e a cesta de Natal foi confirmada, mas sem regra. Ela pediu um perfil mais humano e orgânico, e a Atlas volta a gravar (as meninas e a Mayara, com câmera nova).
- **11/12:** a arte e a legenda saem com a cesta no lugar de "condição especial". O texto ficou condicional ("conforme as condições da campanha"), porque a regra não foi dita. Arte `apresentacoes/2026-12-planejamento/artes/01.jpg` regerada.
- **Peças novas (proposta, PH decide o encaixe):**
  - sex 18: [Ele é um 10, mas…](conteudo/posts/2026-12-16-ele-e-um-10-mas.md);
  - seg 21: [Conheça a nossa equipe](conteudo/posts/2026-12-21-conheca-a-nossa-equipe.md), dependendo das fotos até 16/12;
  - qua 23: [roteiro de gravação do atendimento do início ao fim](conteudo/roteiros/2026-12-23-do-primeiro-oi-a-apolice.md), dependendo do material até 18/12.
- Cada peça tem um plano B no [plano do mês](estrategia/2026-12.md).
- O validador-copy pegou a cesta prometida sem condição no 11 e no 18, e a correção já foi feita: no 18 a cesta saiu. Também mexi no fecho do carrossel e nas frases 1 e 2 do roteiro, e incluí a ressalva da apólice na legenda do 23.
- Context, PADROES, OQ (#2, #23, #25 e #26), PAUTA e memória atualizados.

## 2026-12-09 — Rodada 8: 28/12 vira "O nosso 2026 com você"

PH quer a retrospectiva sobre o que a Atlas fez pelos clientes, mais emocional ("fizemos você ver a família que mora longe sem preocupação", "deixamos a casa segura enquanto você se divertia com seus filhos"). Reescrita mantendo o tom e tirando duas promessas que a corretora não pode fazer:
- "impedimos você de ficar na estrada": quem presta assistência é a seguradora, conforme a apólice;
- "protegemos sua casa de roubos": o seguro não impede roubo.

Slides: estrada pra ver a família · casa no seguro no feriado · dúvida respondida no direct · seguro conferido antes da viagem · renovação online · obrigado. A foto da equipe fica na capa. O itálico da headline passou pra Didot, porque a Bodoni itálica deslocava o acento do "ê".

## 2026-12-09 — Rodada 7: retrospectiva com a foto da equipe

PH pediu na capa do carrossel de 28/12 a foto do fixado ("Retrato corporativo na Atlas Seguros", na Downloads). É o rapaz de camisa da Atlas do vídeo fixado de 22/10/2025, que segue sem nome registrado (OQ #21). Saiu sem nome na peça. É a primeira foto real da Atlas no feed novo, guardada em `identidade/fotos/retrato-equipe.jpg`.

## 2026-12-09 — Rodada 6: 16/12 com "Entenda mais na legenda"

PH: o "carro no meio da estrada" (16/12) pode levar "entenda mais na legenda". O CTA da arte e a última tela da animação foram trocados. A legenda segue explicando a assistência e fecha com "fale com a Atlas pelo direct". A venda direta na arte fica em 11, 18 e 23.

## 2026-12-09 — Rodada 5: fotos de carro variadas

PH: as fotos de carro estavam "muito iguais" e pareciam a mesma peça, porque 16, 18 e 28 eram todas de dentro do carro. Trocadas por ângulos diferentes: 16 = estrada no mato vista de cima, 18 = motor de capô aberto, 28 = rodovia engarrafada do alto. O 14 segue com o conversível. Regra pra próximos lotes: no mesmo feed, foto de carro com ângulo e enquadramento diferentes (de dentro, de fora, do alto, detalhe).

## 2026-12-09 — Rodada 4: foto do Natal vira banquete

PH achou a foto do Natal (laranja seca e pinha) "muito feia" e pediu um banquete bonito. Trocada por uma ceia vista de cima, com a mesa farta sobre toalha vermelha (CC0, via Openverse). O Commons não tinha ceia boa.

## 2026-12-09 — Rodada 3: 21/12 vira peça de curiosidade

PH achou a peça do registro "bem ruim" e pediu curiosidade + "leia a legenda". Nova versão: "Antes de viajar, tem uma coisa que muita gente *esquece de fechar.*" / "E não é a porta." Foto de porta como pista falsa, e a legenda revela o registro de água e a lista. Artes, feed e PDF regerados.

## 2026-12-09 — Rodada 2 de PH no planejamento

Três ajustes de PH. "Leia a legenda" liberado na casa vazia (21/12), com a lista de cuidados na legenda. Mais venda direta: o 23/12 volta como animação do seguro residencial antes da viagem, e o feed vai a 8 peças (vendas: 11, 16, 18, 23). CTAs novos: "Chame a Atlas no direct", "Fale com a Atlas pelo direct" e "Clique no link da bio". PADROES, context, briefing do plugin, copy e PDF atualizados.

## 2026-12-09 — Documento de dezembro com prévia do feed (portão 3)

PH: *"bora fazer o planejamento deles"*. Feito o [PDF](apresentacoes/2026-12-09-planejamento-dezembro.pdf) (8 páginas, A4 deitado): capa, como o mês funciona, prévia do feed (7 peças novas + 2 já no ar em cinza), peças 2 por página e o que precisamos. A identidade "papel e marinho" saiu desenhada: segunda papel frio (#ECEFF1) com Bodoni, sexta marinho (#06263F) com azul-claro (#4FA3FF), quarta foto de estrada, fim da headline em itálico azul, selo e rodapé fixos, sem âmbar (é da Mestre). Fotos de banco CC0/CC BY do Wikimedia Commons ([créditos](identidade/CREDITOS.md)). O logo é o JPG de 225 px da Downloads, por isso o vetor entrou no "o que precisamos". Gerador em `apresentacoes/2026-12-planejamento/` (pecas.mjs + artes.mjs + doc.mjs).

## 2026-12-09 — Decisões de PH na copy de dezembro

A Atlas não grava vídeo: o 16/12 vira motion com o texto na tela e o 23/12 sai do feed. O 25/12 usa a headline B. Sem ManyChat, fica proibido CTA "comenta [algo]" (PADROES §CTA e context atualizados); no 28/12, "comenta qual foi a sua" virou "manda pra quem estava no carro com você". Feed de dezembro: 7 peças.

## 2026-12-09 — Copy de dezembro recebida do plugin + conferência (portão 2)

PH rodou o plugin com o briefing e mandou as 8 peças. Salvas sem alteração em [conteudo/posts/2026-12-copy-dezembro-plugin.md](conteudo/posts/2026-12-copy-dezembro-plugin.md), com a conferência no topo. Nenhuma trava quebrada. Três ajustes sugeridos pra PH decidir: no roteiro de 16/12, a ressalva vem depois do "pode contar com guincho"; a headline A de 25/12 repete a de 11/12; o "comenta CASA" de 23/12 depende de alguém mandar a lista no direct. A sex 11 sai com "condição especial" até a cesta ser confirmada.

## 2026-12-09 — Direção de dezembro aprovada + briefing pro plugin de copy (portão 2)

PH aprovou a direção (*"gostei bastante desse planejamento"*) e pediu o briefing pras headlines saírem no plugin. Feito em [estrategia/2026-12-contexto-para-copy.md](estrategia/2026-12-contexto-para-copy.md), no formato do template da Fase 4: 8 peças (11, 14, 16, 18, 21, 23 opcional, 25, 28), travas do corretor (cobertura "conforme a apólice", sem número/seguradora/oferta não confirmada), CTA em rodízio, ângulos já usados e de concorrente sem nome. Na sex 11 a cesta entra como versão [SE CONFIRMADO]. Próximo: PH roda o plugin, eu confiro fatos e travas sem reescrever o estilo dele; sex 11 precisa de copy até 10/12.

## 2026-12-09 — 360 de dezembro: leitura, benchmark, raio-x e direção (portão 1)

PH: *"um 360 completo do mês de dezembro"*, com leitura dos feedbacks e do calendário de 2025, benchmark (Porto, Allianz, Loovi, Yelum, Zurich), feed equilibrado como o da Mestre e estética nova. Entregue até o portão 1, sem copy:
- [leitura consolidada](referencias/2026-12-09-leitura-feedbacks-e-calendario.md);
- [raio-x do perfil](referencias/2026-12-09-raio-x-instagram.md): grade quase toda azul, 0 a 2 curtidas, vídeo fixado de 2025 com um rapaz não registrado, bio "oficial do @grupoautomotive", o "até 50%" ainda no ar;
- [benchmark](referencias/2026-12-09-benchmark-instagram-seguradoras.md): o "Así sonó nuestro 2026" da Zurich foi achado; o "Diciembre con D de…" não;
- [direção](estrategia/2026-12.md): 8 peças de 11 a 30/12, com estrada (auto) na semana de 14, casa vazia + Natal na de 21 e "Assim soou o seu 2026" em 28. Carrosséis em 14 e 28. Identidade "papel e marinho".

Espera o OK de PH pra seguir pra copy.

## 2026-12-07 — Carrossel de 2 slides "mãos escondem → mãos revelam" (pedido de PH)

Referência da Garin Etiquetas ([1](referencias/2026-12-07-ref-garin-maos-escondem-slide1.png), [2](referencias/2026-12-07-ref-garin-maos-revelam-slide2.png)). Slide 1 com a pergunta de PH ("Quer mais tranquilidade em todos os lados da sua vida?") e as mãos escondendo o escudo; slide 2 "Pra isso existe a Atlas Corretora" + orientação • coberturas • suporte • acompanhamento + direct. Data sugerida sex 11/12. [Peça](conteudo/posts/2026-12-11-mais-tranquilidade-em-todos-os-lados.md).

## 2026-11-30 — Black Week refeita com as condições vigentes (pedido de PH)

PH mandou o print da arte que a Atlas publicou ("SEGURO TAMBÉM TEM BLACK FRIDAY!", grade 2×2) e pediu a copy só com o que segue valendo. O Auto venceu em 29/11 e saiu. O Residencial (até 50%, até dom 06/12) virou o bloco principal, e Viagem 60% e Empresarial até 15% ficaram. 🔴 **A arte no ar traz Empresarial "até 50% OFF", mas a Tokio Marine mandou até 15%**: é desconto anunciado acima do real, então a publicada precisa ser corrigida ou arquivada. [Peça](conteudo/posts/2026-11-30-black-week-condicoes-vigentes.md).

## 2026-11-27 — Estático do Seguro Residencial até 06/12 (pedido de PH)

PH pediu uma peça só dos seguros com prazo até 06/12 e que eu inventasse um bom motivo. Só o **Residencial** tem 06/12 confirmado na mensagem da Tokio Marine (Viagem, Empresarial e os demais vieram sem data, então ficaram de fora). Motivo: a Black Friday é hoje e a compra está chegando em casa ("Tudo que você comprou na Black vai ficar em casa. A casa tem seguro?"). Fundo claro e data gigante, pra não repetir a peça preta de 25/11. Sem afirmação de cobertura. [Peça](conteudo/posts/2026-11-27-residencial-black-week-ate-06-12.md) v1.0, validador-copy ainda não rodou. Datas de 27 e 28/11 pesquisadas (Black Friday entra, Dia do Soldado Desconhecido descartado).

## 2026-11-24 — Orientação de PH registrada, sem peça criada

PH definiu um carrossel por carro-chefe no planejamento futuro. Nada a produzir agora: o cliente entra no processo padrão mais pra frente.

## 2026-11-23 (4) — Feedback em áudio: arte preta e clean, "tudo nosso está azul"

[Transcrição](referencias/2026-11-23-audio-feedback-arte-preta.md) (🟡 autoria por inferência). Black Week e sexta 27 viraram preto; dobradura em fundo claro; regra no PADROES §7; lista inteira da Tokio na legenda, como a cliente pediu.

## 2026-11-23 (3) — Black Week da Tokio Marine (23/11 a 06/12)

[Condições](referencias/2026-11-23-black-week-tokio-marine.md) repassadas por PH. [Anúncio](conteudo/posts/2026-11-25-black-week-tokio-marine.md) pra qua 25/11 + stories, e a [sexta 27](conteudo/posts/2026-11-27-loja-fechada-em-dezembro-perde-o-natal.md) ganhou versão com o Empresarial até 15% OFF. A dobradura foi pra seg 30/11.

## 2026-11-23 (2) — "Qual proteção você deseja ter?" (dobradura com os 4 seguros)

Pedido do PH com referência de dobradura da ComuniArte. [Peça](conteudo/posts/2026-11-30-qual-protecao-voce-deseja-ter.md) pra seg 30/11 (era qua 25): Auto, Residencial, Planejamento Familiar e Empresarial, uma por aba, fecho "Pra qualquer uma delas, o lugar é na Atlas!". Decisão em aberto: etiqueta "Planejamento familiar" ou "Vida".

## 2026-11-23 — Semana 23–27/11: Empresarial · v1.1 validada

- **Seg 23:** [estoque novo, seguro antigo](conteudo/posts/2026-11-23-estoque-novo-seguro-antigo.md). Dor dita direto, CTA "comenta ESTOQUE". Arte sem afirmação de cobertura.
- **Sex 27:** [curto-circuito pode fechar a loja em dezembro](conteudo/posts/2026-11-27-loja-fechada-em-dezembro-perde-o-natal.md). Anúncio de cotação, versão A sem gate e B com lucro cessante, pós-corretor.
- **Arte do PH (16/11):** "Sabia que seu seguro de vida pode ser usado em vida?" (Downloads, "Seguro de Vida em Vida.png"). Registrada no OQ. Não sei se foi ao ar.

## 2026-11-17 — Dia da Consciência Negra (sex 20/11): post de homenagem

- [Post de homenagem](conteudo/posts/2026-11-20-consciencia-negra-homenagem.md), v1.1 validado (validador-copy do lote + fact-check na web). Faz parte do lote de 18 contas pedido por PH. Fecha a OQ #16 (pauta do 20/11) quando PH aprovar.

## 2026-11-16 (2) — Seg 16/11 refeita: "Se a sua renda parar, quem ajuda seus pais com as contas do mês?"

PH reprovou o Pix agendado: *"Não gostei do ângulo do post da Atlas, sem sentido. Pega o calendário de lá e mostra a dor do lead em relação ao serviço."* O tema do trimestral continua ("Não é só pra quem tem filho"), mas a dor agora é dita sem metáfora: a ajuda aos pais que depende da renda de quem não tem filho (o "remédio" da v2 caiu no validador, porque punha os pais como doentes). O CTA passou a ser "comenta PLANEJAR". [Peça v2](conteudo/posts/2026-11-16-quem-ajuda-seus-pais-se-a-renda-parar.md). O arquivo foi renomeado, e a v1 fica no git.

É a 2ª segunda de planejamento familiar reprovada (19/10 cirurgia, 16/11 Pix). Nas duas, a dor estava atrás de uma cena que o leitor precisava decifrar.

---

## 2026-11-16 — Estático de seg 16/11: "Tem um Pix pra sua mãe agendado todo mês?"

Abre a semana de planejamento familiar do [trimestral](estrategia/2026-09-a-11-trimestral.md) (tema reservado: quem sustenta mãe, irmão ou sócio). [Peça](conteudo/posts/2026-11-16-quem-ajuda-seus-pais-se-a-renda-parar.md), v1, com a lente da Equação de Valor (Hormozi): resultado desejado concreto (a ajuda pra mãe não para) e CTA de esforço baixo.

- **Cena:** linha de extrato recriada em tipografia, "Pix agendado · Mãe · todo dia 5". Mecanismo novo no lote.
- **Headline:** "Tem um Pix pra sua mãe agendado todo mês? / Se a sua renda deixar de entrar, ele deixa de sair." §8 respeitado: renda, não evento.
- **CTA:** comenta FAMÍLIA (peça de topo, depois de dois direct seguidos).

**Validador-copy (v1.1):** a versão sem sócio virou o texto principal, e a livre indicação de beneficiário saiu da legenda. As duas ficam como versão pós-confirmação no arquivo. "Serve pra isso" virou "é uma das formas de organizar isso, dentro do que a apólice contratada prevê".

**Trava:** 🔴 o corretor confirma a livre indicação de beneficiário e o caso do sócio ([OQ](OPEN-QUESTIONS.md)). Só então entra a versão com sócio.

---

## 2026-11-10 — Estático de sex 13/11: sexta-feira 13, "Amuleto no retrovisor não chama guincho."

PH pediu as peças de sexta brincando com a sexta-feira 13 (*"a atlas dá pra fazer falando que não pode deixar a sorte pro azar"*). A pauta do [trimestral](estrategia/2026-09-a-11-trimestral.md) pra 13/11 (guincho, carro reserva e vidro: o que vem junto) foi mantida, e a data entrou como contexto.

[Estático 4:5](conteudo/posts/2026-11-13-sexta-13-amuleto-no-retrovisor-nao-chama-guincho.md):
- **Cena:** trevo de quatro folhas pendurado no retrovisor, estrada vazia ao fundo. Mecanismo novo na conta: superstição × fato.
- **Headline:** "AMULETO NO RETROVISOR NÃO CHAMA GUINCHO. / CONFERE SE O GUINCHO VEM NO SEU SEGURO. NÃO DEIXA PRA SORTE!"
- **Apoio:** guincho, carro reserva e vidro podem vir no seguro ou ser contratados à parte.
- **CTA:** "CHAMA A ATLAS NO DIRECT", numa frase diferente da de 09/11.
- Versão B sem a piada, pra PH escolher.

**Validador-copy (v1.1):**
- A linha 2 da headline não dizia o quê. Agora nomeia o guincho e fecha com o "não deixa pra sorte" do PH.
- A arte caiu de ~55 pra ~45 palavras.
- Na legenda, saíram o "às dez da noite" e o "bata na madeira", que não é superstição da sexta 13.
- Duas frases do CTA da legenda entraram no gate.

**Trava:** 🔴 o corretor confirma até qua 11/11 12h ([OQ](OPEN-QUESTIONS.md)):
- se "vem junto ou à parte" vale pra carteira;
- se a Atlas confere apólice feita em outra corretora;
- se a cotação já sai com a assistência.

Sem o OK, sobem os fallbacks já escritos na peça.

---

## 2026-11-03 — Carrossel de seg 09/11 (pedido do cliente): "Dois seguros podem ter o mesmo preço e entregar coisas bem diferentes"

A Atlas pediu (via PH) um conteúdo "claro e profissional" sobre contratar seguro no banco × com corretor. O argumento dela: além do preço, avaliar orientação, coberturas, suporte e acompanhamento. Pedido salvo em [referencias/2026-11-03-pedido-banco-x-corretor.md](referencias/2026-11-03-pedido-banco-x-corretor.md), e os 4 diferenciais foram pro [context.md](context.md).

[Estático 4:5](conteudo/posts/2026-11-09-banco-ou-corretor-alem-do-preco.md):
- **Cena:** foto de uma etiqueta de preço em branco, sem número. Mecanismo novo no lote (26/10 dois blocos, 30/10 pôster, 04/11 roleta, 06/11 porta-chaves).
- **Kicker + headline:** "SEGURO NO BANCO OU COM CORRETOR?" / "Dois seguros podem ter o mesmo preço / e entregar coisas bem diferentes."
- **Arte:** "Além do preço, compare:" + os 4 diferenciais do cliente.
- **CTA:** "TEM SEGURO NO BANCO? MANDA NO DIRECT QUE A GENTE CONFERE O QUE ELE COBRE."
- **Não ataca quem contratou no banco:** reconhece que é prático e fecha em "não precisa trocar nada hoje, só vale saber o que ele cobre". Nenhum banco citado.
- **Não repete o foco de 27/07** (app vende uma apólice só / no dia ruim o corretor atende).

**Slot:** seg 09/11, saindo do rodízio de Auto só na segunda. A pauta "O outro carro não tinha seguro. E agora?" vai pro banco de temas ([trimestral](estrategia/2026-09-a-11-trimestral.md) atualizado). PH confirma a data.

**Validador-copy (v1.1):** 1 bloqueante e 4 importantes, todos aplicados.
- 🔴 A legenda definia sinistro como "pedido de indenização". Sinistro é o evento.
- "Proteger" virou "entregar" na headline, porque a lista fala também de serviço, e não só de apólice.
- A arte caiu de ~90 pra ~60 palavras.
- A abertura da legenda ecoava a de 27/07 e foi trocada.
- "Atende melhor" virou "faz mais sentido" (PADROES §2).

**Corretor bate o olho** (sem gate bloqueante): revisão na renovação, ajuda no acionamento, conferir seguro feito no banco sem prometer troca.

**Virou carrossel (PH, mesmo dia: *"pode ser um carrossel, não tem problema"*).** Agora são 6 slides:
- capa;
- um slide por diferencial, com a etiqueta numerada 01–04 como fio;
- fecho: "Já tem seguro no banco? Vale conferir esses quatro pontos no seu.", com CTA "MANDA O SEU SEGURO NO DIRECT QUE A GENTE OLHA JUNTO".

**Validador (v2.1):** 2 bloqueantes, aplicados.
- A frase "no banco, o seguro costuma vir junto com conta/cartão" saiu, porque lia como venda casada.
- Os apoios estavam longos demais pro 4:5.

Também saíram:
- a lista de 3 em três slides;
- o "não precisa trocar nada hoje";
- a legenda que resumia os slides.

---

## 2026-10-30 — Post de sex 06/11 refeito: porta-chaves "Sempre tem espaço pra mais uma conquista"

PH achou que a [lista riscada de Black Friday](conteudo/posts/2026-11-06-black-friday-a-lista-que-a-loja-nao-riscou.md) "não faz muito sentido" e mandou uma referência do Pinterest: um post da Unifisa (consórcio) com um porta-chaves de casa, carro e moto. A ideia dele: *"sempre tem espaço para uma nova conquista e a Atlas te ajuda a proteger tudo"*.

[Peça nova](conteudo/posts/2026-11-06-sempre-tem-espaco-pra-mais-uma-conquista.md), estático 4:5.
- **Cena:** foto de um porta-chaves com placa azul-marinho da Atlas. Casa e carro estão com chave e o gancho da moto está vazio.
- **Headline:** "Sempre tem espaço pra mais uma conquista. / E a Atlas protege cada uma delas."
- **CTA:** direct ("a gente cota pra você").
- **Referência salva:** [referencias/2026-10-30-ref-pinterest-porta-chaves-conquistas.png](referencias/2026-10-30-ref-pinterest-porta-chaves-conquistas.png).

**Validador-copy (v1.1):** a legenda falava da moto como já conquistada, mas na arte o gancho dela está vazio, e isso foi corrigido. Também saíram a repetição entre o apoio e a legenda e o CTA no mesmo molde do Halloween.

**Travas:**
- 🔴 Seguro de moto não estava registrado (OQ #12). Se o corretor não confirmar até 04/11, sai a versão loja, já escrita.
- A semana Empresarial (02–06/11) perde a sexta. Está escrita uma variante com 4 ganchos (incluindo a loja) caso PH queira costurar a semana.
- A lista de Black Friday virou reserva.

---

## 2026-10-29 (3) — Post de sex 06/11: "Faltam três semanas. Confere se a sua loja já riscou tudo"

Pedido do PH no lote do dia 6. [Estático 4:5](conteudo/posts/2026-11-06-black-friday-a-lista-que-a-loja-nao-riscou.md) que fecha a semana Empresarial (02-06/11) na pauta do trimestral: 4 checagens antes da Black Friday (27/11).
- **Mecanismo novo na conta:** lista de preparação do lojista com 4 itens riscados (estoque, vitrine, equipe, promoção) e o seguro em aberto. Não repete os dois blocos de 26/10 nem a roleta de 04/11.
- **CTA:** chama no direct (a roleta de 04/11 pede comenta LOJA).
- **Legenda:** valor declarado do estoque, roubo de mercadoria, danos elétricos, lucro cessante. Responsabilidade civil fica fora (é da semana de 23/11).
- Sem condição comercial: o "novembro multirramos 10%" do calendário 2025 não foi validado. Bloco opcional na faixa de CTA se a Atlas confirmar.
- **Gate do corretor** aberto (rateio, danos elétricos, lucro cessante à parte, condição de BF) até qua 04/11 12h. Sem resposta até lá, sobe a legenda fallback (três checagens, sem "proporcional", sem danos elétricos), escrita por extenso na peça.
- **v1.1 validada, com ressalva do corretor (validador-copy, mesmo dia):** faixa de CTA virou "CHAMA NO DIRECT: A GENTE CONFERE A APÓLICE DA SUA LOJA OU COTA UMA NOVA" (abre pra quem não tem seguro); "vale conferir", "costuma ficar de fora dessa lista" e "antes da Black Friday" no lugar de frases que generalizavam ou repetiam a arte; bloco opcional de condição comercial saiu do brief do designer e foi pra nota interna.

## 2026-10-29 (2) — Motion de ranking pra qua 11/11: "4 dos 6 carros mais roubados da Grande SP nem são mais fabricados"

PH trouxe de novo o carrossel da Loovi (vendidos × roubados) pra virar motion flyer, e vai montar **com IA usando a skill do Remotion**. O roteiro de 02/09 nunca foi produzido porque o ranking de roubo não tinha fonte. O [roteiro novo](conteudo/roteiros/2026-11-11-motion-flyer-mais-vendidos-x-mais-roubados.md) vem com os dados refeitos:
- **Vendas:** Fenabrave jan–set/2026, top 6: Strada, Polo, Argo, T-Cross, Tera, Onix.
- **Roubo e furto:** Ituran com dados da SSP-SP, Grande SP, jan–abr/2026, top 6: HB20, Ka, Onix, Gol, Uno, Corsa.
- **Por idade do carro:** 4 faixas.

Não existe ranking nacional de roubo com fonte pública, por isso a tela diz "Grande SP".

**O achado:** 4 dos 6 mais roubados saíram de linha (Ka, Gol, Uno, Corsa), e só o Onix está nas duas listas. Entra na semana de **Auto** em 11/11; a pauta "Seu filho tirou a habilitação" vai pro banco. ~27s.

**Direção pro Remotion (item 6 do roteiro):**
- o carro entra dirigindo e puxa uma barra **proporcional ao número**, o que transforma a escada decorativa da Loovi em gráfico de verdade;
- paleta do `theme.ts` e lista 2 com o fundo invertido (sem vermelho);
- Montserrat, como no motion de 26/08;
- silhuetas em SVG por categoria, nunca foto gerada;
- área segura do IG e still por cena antes de animar;
- render por PNG + ffmpeg-static;
- prompt pronto pra colar.

**Validador:** 2 bloqueantes, aplicados (v1.1):
- "por isso o ano entra no preço" ligava contagem de roubo a cálculo de seguro;
- a cena de idade mostrava só os extremos e, no mudo, lia como "6× mais risco". Agora tem 4 faixas e rodapé de que é total de casos.

Também aplicados 3 importantes: Brasil × Grande SP na legenda, "continuam no topo" sem série histórica, frota atribuída à fonte.

🔴 **Corretor** confirma "o ano pesa na cotação / cada seguradora pesa de um jeito" até sex 06/11. 🟡 Conferir os 6 números no boletim da Fenabrave (vieram do Webmotors) e atualizar pra jan–out se sair antes do render.

---

## 2026-10-29 — Motion de roleta pra qua 04/11: "Dono de loja, gira aí: qual imprevisto cai pra você em novembro?"

PH perguntou se dava pra fazer um motion no molde da [roleta da BodySkin](../../../Criador%20de%20vídeos/motion-flyer/src/reel/bodyskin/roleta/content.ts) cruzando o calendário 2025 do cliente com o trimestral. Dá: o componente aceita trocar fatias, vencedora e textos. [Roteiro](conteudo/roteiros/2026-11-04-motion-flyer-roleta-do-lojista.md) de ~15s pro slot de vídeo da semana **Empresarial** (o calendário do cliente põe Empresarial/Patrimonial em novembro e pede humor, que a conta não tem).

**A virada:** na BodySkin a roleta sorteia desconto; na Atlas ela sorteia **imprevisto** (8 fatias: vendaval, curto, vitrine, alagamento, arrombamento, cano estourado, incêndio, cliente escorregou) e para em ARROMBAMENTO, que é a pauta prevista do dia. O acaso é o argumento do seguro. CTA: comenta LOJA. A roleta de condição (versão BodySkin literal, multirramos) ficou como opção B, só com condição real da Atlas e de preferência nos stories da semana da Black.

**Validador:** 2 bloqueantes (combinações de cobertura na legenda sem corretor; "novembro é estoque cheio" como premissa universal) e 4 importantes (legenda reciclava o carrossel de 02/10, fórmula binária no fecho, frase solta, "apólice" sem tradução), aplicados (v1.1).

🟡 **Gate leve do corretor:** as 8 fatias têm cobertura contratável (cano estourado e vitrine não estavam no carrossel de 02/10). PH escolhe e o corretor responde até sex 30/10 de manhã; render à tarde, porque seg 02/11 é Finados.

---

## 2026-10-27 (2) — Halloween 2 refeito: "Vai de carro pra festa de Halloween? Se beber, a fantasia da noite é de passageiro!"

PH reprovou a vaga vazia: *"tem que mudar o ângulo, ta praticamente copiado kkkkkkkk"*. Ela repetia o molde "Não tem filme de terror mais assustador que…", o kicker, o CTA e o pôster da peça já publicada, e só trocava a cena. O arquivo foi apagado e fica no histórico do git.

A [nova](conteudo/posts/2026-10-30-halloween-festa-fantasia-de-passageiro.md) entra pelo Halloween como ocasião, a festa de sábado 31/10. Usa uma das "5 situações em que o seguro auto não paga", a pauta original do slot: dirigir depois de beber.
- **Kicker:** SEGURO AUTO | SÁBADO, 31/10.
- **Apoio:** "Dependendo da apólice, se você dirigir depois de beber, o seguro pode não cobrir o seu carro."
- **CTA:** conferir a apólice no direct. Cotação não responde o alerta.

**Validador:** 2 bloqueantes (gate de cobertura, piada sem "de carro" na linha 1) e 6 importantes, aplicados (v1.1).

**Trava:** o corretor confirma o claim de embriaguez × danos ao próprio carro. Sem resposta até qua 28/10 de manhã, sobe a **versão B**, sem claim de cobertura. A vaga vazia continua livre pra uma peça futura, fora do molde de filme de terror.

---

## 2026-10-27 — Halloween 2 pra sexta 30/10: "...voltar pro estacionamento e encontrar a vaga vazia!"

A [peça de Halloween de 20/10](conteudo/posts/2026-10-30-halloween-filme-de-terror-mais-assustador.md) **já foi publicada antes** (PH: *"a gente acabou usando essa peça antes"*). A nova (vaga vazia, reprovada no mesmo dia, ver acima) repete o molde que o PH escreveu, pra virar dupla, e troca o susto: em vez de seguro vencido, carro levado sem seguro. Apoio: *"SEM SEGURO, O PREJUÍZO DO CARRO LEVADO FICA TODO COM VOCÊ."* CTA de cotação no direct. Alternativas no arquivo: oficina sem seguro e chuva forte.

**Validador-copy:** sem bloqueante de copy. A legenda tinha o BO dos dois lados do contraste (a diferença real é a indenização), e o fecho e as hashtags eram iguais aos da anterior. Os dois foram corrigidos. 🟡 Gate leve do corretor no passo a passo de roubo e furto da legenda.

---

## 2026-10-22 — Post de segunda 26/10: "Instalou alguma coisa no carro depois que fez o seguro?"

[Estático 4:5](conteudo/posts/2026-10-26-o-carro-na-garagem-e-o-carro-na-apolice.md) que abre a semana de **Auto** do [trimestral §6](estrategia/2026-09-a-11-trimestral.md). Arte: pergunta + dois blocos, *"NO SEU CARRO: Kit gás e central multimídia novos."* × *"NA APÓLICE: Pode estar só o carro de quando você contratou."*, apoio com condicional (em geral precisa ser avisado, sem aviso pode ficar de fora da indenização). CTA na faixa: *"Salva pra conferir na sua apólice."*

**Pauta ajustada:** "A apólice é anual. E a sua vida, mudou?" já tinha saído em 25/09 (carrossel das 5 perguntas, slide 6), e os exemplos de mudança de vida estão bloqueados na semana (condutor, CEP e app por 30/10; uso no trabalho por 28/10). Ficou a função (o que avisar antes de renovar) com recorte novo na conta: **equipamento instalado depois**. Mecanismo: comparação lado a lado. A semana fecha um arco: conferir a apólice (26) → condição pra servidor (28) → não deixar vencer (30).

**Validado (1 bloqueante, 4 importantes, aplicados; v1.1).** O bloqueante: a v1 mandava deixar a checagem pra renovação, e as fontes falam em avisar a seguradora quando o item é instalado. O bloco 2 deixou de ser absoluto, a abertura da legenda (premissa universal, ângulo de 25/09) foi trocada, som e roda dependem do corretor, e apoio e CTA vão em camadas separadas. "Blindagem do carro" por ser o dia seguinte ao 2º turno.

🔴 **Gate do corretor** (3 perguntas na peça, até sex 23/10 12h), com fallback do apoio escrito. Fontes: CC art. 769 e falas de Mapfre/HDI na Revista Apólice (12/2021). Prazo: brief ao designer hoje, envio ao cliente sex 23/10 até 15h.

---

## 2026-10-22 (5) — Dia do Servidor: gravação simplificada pra "andando enquanto fala"

PH: *"tá muito mirabolante. A gente tinha a de ir andando enquanto fala e mais nada."* [v3](conteudo/roteiros/2026-10-28-dia-do-servidor-condicao-especial.md): uma instrução só pra todas as cenas (andando, quem grava de costas, olhar na lente, 3-4 tomadas, respiro). A [PADROES §11](PADROES.md) foi corrigida: o default é andar falando, e ação por cena só se PH pedir.

---

## 2026-10-22 (4) — Dia do Servidor: "como gravar" refeito no padrão Lone

PH mandou o PDF do roteiro modificado pela equipe (8 cenas, *"Servidor público, temos um presente pra você"*, CTA direct/link na bio) e reprovou a parte de gravação: *"tá ridículo… muda somente isso."* [v2](conteudo/roteiros/2026-10-28-dia-do-servidor-condicao-especial.md) com as falas do PDF intactas e gravação reescrita: ação concreta por cena, dois cenários (carro e mesa), respiro com a ação em andamento, B-roll listado. Saíram a direção estilo TV e a instrução de edição. Regra registrada na [PADROES §11](PADROES.md). Sinalizado sem mexer: o PDF diz "Atlas Seguradora" (é corretora) e "melhores condições" (superlativo, §2).

---

## 2026-10-22 (3) — Dia do Servidor vira oferta genérica gravada (PH)

PH: as perguntas sobre a condição não precisam de resposta, *"se a gente não sabe, coloca uma coisa genérica."* [Roteiro](conteudo/roteiros/2026-10-28-dia-do-servidor-condicao-especial.md) de ~30-35s: *"Você é servidor público e tem carro?"* → seguro vencendo ou carro sem seguro → condição especial no seguro auto, cotada nas seguradoras parceiras → por tempo limitado, comenta SERVIDOR. "Condição especial" no lugar de "desconto", porque não se sabe o tipo do benefício. Rodapé: mediante comprovação, sujeita à análise, condições variam por apólice. **Validado** (0 bloqueantes, 3 importantes aplicados). O Reel educativo de (2) foi pro banco, e o motion usa esta copy se ninguém gravar. Única ressalva: a Atlas precisa ter *alguma* condição pra servidor.

---

## 2026-10-22 (2) — Reel gravado de qua 28/10: "Servidor público, o seu carro também trabalha?"

[Roteiro](conteudo/roteiros/2026-10-28-dia-do-servidor-carro-no-servico.md) pedido por PH ("roteiro com o assunto do calendário, o de servidor"). É o **plano sem condição** pro mesmo slot do motion abaixo: educativo, semana de Auto, com o uso do carro no serviço (professor em duas escolas, assistente social, oficial de justiça) × o que foi marcado no perfil do seguro. ~45-50s, takes por bloco ([PADROES §11](PADROES.md)). CTA: comenta SERVIDOR → direct. Fallback de salvar já escrito.

**Validação de copy (subagent): 2 bloqueantes, 6 importantes, 8 menores, aplicados.** A v1 não explicava a relação com o motion e tinha marcador de gate solto na fala. Estourava 60s (cortada de ~170 pra ~125 palavras). "Agente de saúde" saiu (visita costuma ser a pé, e o vínculo varia). Também saiu a frase que dizia que o público errou, e o parentesco com o motorista de app (21/08) ficou assumido no cabeçalho.

🔴 **Gate do corretor** (3 perguntas, até sex 23/10 12h): o questionário separa "ir ao trabalho" de "usar no trabalho"? Se não separar, o vídeo cai. **PH escolhe** motion de oferta ou este Reel quando a Atlas responder sobre a condição. ⚠️ A segunda 26/10 não pode usar "mudou o uso do carro" como exemplo.

---

## 2026-10-22 — Motion flyer de qua 28/10: Dia do Servidor Público com condição no seguro auto

[Roteiro](conteudo/roteiros/2026-10-28-motion-flyer-dia-do-servidor.md) pedido a partir do [calendário 2025 do cliente](referencias/2026-10-13-calendario-editorial-2025-do-cliente.md) ("condição especial mediante comprovação"). Ocupa o slot de vídeo de qua 28/10 na semana de **Auto**. A pauta *"Bati o carro. O que eu faço na primeira hora?"*, que estava ali como flexível e sem roteiro, vai pro banco. Gancho recomendado: *"Se o seu crachá é de servidor público, ele vale desconto no seguro do carro."* ~18s, 4 cenas + card azul, corte de Stories de 10s. CTA: comenta SERVIDOR.

🔴 **A condição não existe ainda.** O calendário de 2025 não traz número, então a arte e a legenda têm lacunas entre colchetes (condição, data limite, público, documento). São 7 perguntas pra Atlas no item 7 do roteiro e na [OQ nova de 22/10](OPEN-QUESTIONS.md). O ideal é ter resposta até sex 23/10, e o limite é seg 26/10 12h. Sem resposta, a data não entra no feed (regra da OQ #3 do calendário).

---

## 2026-10-20 (4) — Post de sexta 23/10: "O seguro do carro, muita gente resolve antes de sair da loja. E a renda que paga as parcelas do carro?"

[Estático 4:5](conteudo/posts/2026-10-23-seguro-do-carro-e-a-renda.md) pro slot que ficou vazio quando a peça prevista ("daqui a um ano custa o mesmo") subiu na segunda 19/10. Fecha a semana de **Planejamento familiar** do [trimestral §6](estrategia/2026-09-a-11-trimestral.md) com função de venda. Apoio: *"Planejamento familiar é pensar em quem conta com a renda que paga o carro, a casa e todo o resto."* CTA na arte: *"Comenta SIMULAR e a gente te chama no direct."*

**Mecanismo novo na conta: contraste do que você já protege.** A pessoa segura o carro e deixa sem nada a renda que paga a parcela dele. Forma cena + pergunta-giro (19/10 pergunta + giro, 16/10 fato + giro). Nenhuma peça da conta tinha comparado o planejamento familiar com um seguro que a pessoa já faz. **Restrições atendidas:** sem saúde (a semana já tem duas peças que passam por ela), sem afirmar cobertura, CTA em comentário (16/10 e 19/10 em direct, 30/10 em cotação). A arte não pode ter carro nem chave, porque a semana seguinte é de Auto.

**Validação de copy (subagent): 1 bloqueante, 4 importantes, 5 menores, aplicados.** O bloqueante era premissa universal sem fonte ("você faz", "quase todo mundo", e seguro auto não é obrigatório), que virou "muita gente". O apoio "cuidar da parte que paga o resto" insinuava contas pagas e foi trocado pela fórmula da [PADROES §8](PADROES.md). A legenda reciclava a lista de contas de 24/08 e 14/09 e foi reescrita. O "dele" sem antecedente na linha dominante virou "do carro".

🟡 **Sem gate técnico, mas com trava operacional:** quem responde os comentários SIMULAR e chama no direct ([OQ #4](OPEN-QUESTIONS.md)), e se a simulação roda sem dado de saúde. O corretor tem até qua 21/10 12h, depois do brief. **PH decide antes do brief:** nomear o responsável ou mandar a faixa de CTA como camada separada. Fallback escrito: *"Salva pra conversar sobre isso em casa."* Prazo: brief ao designer qua 21/10 de manhã, envio ao cliente qui 22/10 até 15h. ⚠️ O vídeo de qua 21/10 (invalidez e doenças graves) segue sem roteiro.

---

## 2026-10-20 (3) — Halloween: copy final do PH

PH fechou a arte com a própria redação: *"HALLOWEEN | SEGURO AUTO / NÃO TEM FILME DE TERROR MAIS ASSUSTADOR QUE... / PRECISAR DO SEGURO E DESCOBRIR QUE ELE VENCEU! / NÃO DEIXE SEU CARRO SEM PROTEÇÃO. / FALE COM A ATLAS E SOLICITE SUA COTAÇÃO DE SEGURO AUTO!"* A legenda foi ajustada pro CTA de cotação no direct. Copy fechada; falta a confirmação leve do corretor sobre tolerância depois do vencimento.

---

## 2026-10-20 (2) — Halloween refeito no molde do PH

PH não gostou do "NÃO FAZ ISSO!" e pediu o molde *"não tem filme de terror mais assustador que…"*. [v2](conteudo/posts/2026-10-30-halloween-filme-de-terror-mais-assustador.md) com 4 opções. A recomendada é *"…que olhar pra garagem vazia e lembrar que o seguro venceu"*, que traz o conceito do cliente (falta do seguro), uma cena que se entende sem ler e nenhuma afirmação de cobertura. O CTA é "comenta RENOVA". A pauta das 5 situações sai do slot. O validador roda depois da escolha.

---

## 2026-10-20 — Sexta 30/10 (Halloween): "Em filme de terror, a plateia grita: NÃO FAZ ISSO!"

PH pediu uma de terror pro Halloween, "com ideias como a" do fantasma da Contele, olhando o [calendário 2025 do cliente](referencias/2026-10-13-calendario-editorial-2025-do-cliente.md). [Estático 4:5](conteudo/posts/2026-10-30-halloween-filme-de-terror-mais-assustador.md) que mantém a pauta da semana Auto ("5 situações em que o seguro auto não paga") com moldura de pôster de terror: a plateia gritando com o personagem, e as 5 cenas numeradas. CTA: comentário com o número. O conceito do cliente ("não deixe a falta do seguro te assombrar") fecha a legenda. **Descartado:** a inversão "o que dá medo em corretor é 'achei que cobria'", porque é o mesmo mecanismo do fantasma da Contele, que sai no mesmo dia 30/10; e nada de fantasma no visual pelo mesmo motivo.

**Validação de copy (subagent): 2 bloqueantes, 5 importantes, 7 menores, aplicados.** A arte não dizia a consequência nem tinha condicional, e a cena "emprestar o carro" estava errada (empréstimo eventual costuma ser coberto, o risco é o uso habitual).

🔴 **Gate do corretor** (as 5 cenas, até qua 28/10 12h). ⚠️ A segunda 26/10 não pode listar aplicativo, CEP nem condutor.

---

## 2026-10-19 (3) — Peça de segunda 19/10 excluída; a de sexta sobe hoje

PH: *"Essa peça da Atlas do dia 19 tá muito ruim, exclui ela, hoje eu vou postar a do dia 23."* A peça da cirurgia (v2, inclusive) foi apagada do repo (fica no histórico do git). A [peça "daqui a um ano custa o mesmo"](conteudo/posts/2026-10-19-daqui-a-um-ano-custa-o-mesmo.md) foi renomeada pra 19/10 e sobe hoje. Como o corretor não respondeu, ela sai no fallback: a frase do problema de saúde já existente saiu da legenda. A arte não mudou. **A sexta 23/10 ficou sem peça**, e o trimestral está marcado "em aberto".

---

## 2026-10-19 (2) — Segunda 19/10 refeita: "Você marcou a cirurgia e organizou os dois meses de repouso. E o dinheiro desses dois meses?"

PH não gostou da v1 (atestado e boletos): *"Nada de leia a legenda, porque a gente já usou bastante semana passada."* [v2](conteudo/posts/2026-10-19-daqui-a-um-ano-custa-o-mesmo.md) *(a peça da cirurgia foi excluída em 19/10; o link aponta pra que subiu no lugar)*: a arte se explica sozinha (cena + giro, apoio com autônomo e CLT, kicker SEGUROS · PLANEJAMENTO FAMILIAR) e leva o CTA de salvar na própria faixa. O validador-copy achou 2 bloqueantes e 4 importantes, todos aplicados. A ponte da legenda virou "perguntar **se** a apólice prevê alguma coisa" (sem pressupor cobertura, porque o corretor não respondeu). Regra registrada no [voice-quality-checklist §3.4](../../shared/voice-quality-checklist.md).

---

## 2026-10-19 — Post de sexta 23/10: "Fazer o seu planejamento familiar daqui a um ano custa o mesmo que hoje?"

[Estático 4:5](conteudo/posts/2026-10-19-daqui-a-um-ano-custa-o-mesmo.md). Fecha a semana de **Planejamento familiar** do [trimestral §6](estrategia/2026-09-a-11-trimestral.md) (19-23/10), mesmo serviço da segunda, por causa da linha temática semanal ([PADROES §10](PADROES.md)). Linha 2 da arte: *"A seguradora vai perguntar a sua idade. Daqui a um ano, a resposta é outra."*

**Repetição de 24/08 resolvida:** o tema mapeado ("Quem conta com a sua renda todo mês?") era quase a headline de 24/08 e o ângulo de 14/09. Ficaram o serviço, a função de venda e a simulação no direct. O ângulo passou a ser **a hora da contratação**: a idade entra no cálculo e só sobe, então esperar costuma custar. É a primeira peça da conta sobre *quando* contratar pelo lado do valor (28/08 falou de quando faz sentido). Forma **pergunta + giro**, porque 16/10 e 19/10 foram "fato + giro". CTA direct (19/10 salva).

**Validação de copy (subagent) aplicada:** a v1 tinha linha 2 ambígua ("responde as mesmas perguntas, só que mais tarde" lia como "não muda nada") e saúde na arte, o que daria a terceira peça de saúde da semana, em outubro. A saúde saiu da arte e ficou só na legenda, em condicional ("se você já tiver"). "A simulação mostra quanto fica" virou "dá uma ideia" (a análise de saúde muda o valor final). "A cada aniversário" saiu porque o reajuste pode ser por faixa etária.

🔴 **Gate:** são 4 perguntas ao corretor, com resposta até qua 21/10 12h ([OPEN-QUESTIONS](OPEN-QUESTIONS.md)): idade e esperar encarecem? Existe produto sem questionário de saúde? A frase de saúde está certa? A simulação no direct roda sem dado de saúde? Fallback escrito na peça. Prazo: brief ao designer qua 21/10, envio ao cliente qui 22/10 até 15h.

⚠️ **Achados:** o vídeo de qua 21/10 (invalidez e doenças graves) **segue sem roteiro**, e quando sair não pode contradizer esta legenda. A pergunta ao corretor sobre a peça de 19/10 (prazo sex 16/10) **não tem resposta registrada**, e a peça vai ao ar hoje. Segunda sexta seguida em direct (16/10 e 23/10), então a de 30/10 deveria fechar em comentário ou salvamento.

---

## 2026-10-14 — Post de segunda 19/10: "O atestado diz 60 dias de repouso. Ninguém mandou atestado pros boletos."

[Estático 4:5](conteudo/posts/2026-10-19-daqui-a-um-ano-custa-o-mesmo.md) *(a peça da cirurgia foi excluída em 19/10; o link aponta pra que subiu no lugar)*. Abre a semana de **Planejamento familiar** do [trimestral §6](estrategia/2026-09-a-11-trimestral.md) (19-23/10). O trimestral previa: estático, "As contas da casa não pausam junto com você", afastamento por saúde, Outubro Rosa pela renda.

**Mecanismo trocado:** "as contas continuam chegando" já estava em 24/08 e 14/09, e "o aluguel não fechou junto" é o título do vídeo de 30/09 que nunca saiu. A peça usa a **tesoura**: a pessoa está em casa se recuperando, a renda pode cair e o gasto sobe no mesmo mês (remédio, exame, transporte, ajuda em casa). CTA "salva esse post" (05/10 salva · 09/10 comenta · 16/10 direct).

**Outubro Rosa fica fora do texto e da hashtag.** Citar a campanha numa peça que termina em produto puxa o diagnóstico pra leitura ([PADROES §8](PADROES.md)) e soa oportunista. Se quiserem marcar a data: stories institucional, sem produto. ⚠️ O HTML do trimestral que o cliente viu diz "Outubro Rosa entra pela renda" nessa semana, então vale avisar.

**Validação de copy (subagent) aplicada:** a ponte pro produto virou pergunta ao corretor e passou a ser tratada como gate (antes estava como "não trava"). "Tratamento" foi trocado por "lesão", o brief proíbe qualquer imitação de documento clínico (CID, CRM, receituário), e o "60 dias" passa a dominar a arte pra não repetir a hierarquia de 16/10.

🔴 **Gate:** a arte pode ir ao designer já. A legenda espera o corretor dizer se a Atlas vende cobertura de afastamento temporário (diária por incapacidade). **Sim** → sobe a versão com afirmação. **Não** → a ponte sai. A mesma resposta destrava o vídeo de 21/10, que ainda não tem roteiro. Prazo: brief ao designer qui 15/10, envio ao cliente sex 16/10 até 15h.

---

## 2026-10-13 (3) — Sexta 16/10 vira estático; carrossel vira exceção na Atlas

PH: *"Atlas tá muito carrossel, meu designer não vai aguentar."* Carrossel em toda sexta desde 11/09 (11/09, 18/09, 25/09, 02/10, 09/10) e mais três no plano (16/10, 30/10, 13/11).

- **16/10** reescrita como [estático 4:5](conteudo/posts/2026-10-16-o-que-acontece-depois-que-voce-avisa-o-sinistro.md): *"Avisar o sinistro leva uma ligação. / O resto depende de quem está do seu lado."* Apoio: pergunte ao corretor quem acompanha o sinistro depois do aviso. As 4 perguntas foram pra legenda. **Não depende mais do gate do corretor.**
- **Trimestral:** 30/10 e 13/11 passam a estático; sexta é estático por padrão.
- **PADROES §4:** carrossel virou exceção, com aval do PH.

---

## 2026-10-13 (2) — Calendário editorial 2025 do cliente recebido

PH: *"É de 2025 mas dá pra ter uma noção do que ela quer."* Salvo em [calendário 2025 do cliente](referencias/2026-10-13-calendario-editorial-2025-do-cliente.md), com leitura da Lone.

**Bate com o trimestral:** sinistro passo a passo (a campanha de julho/2025 do cliente é o mesmo assunto do carrossel de 16/10 e do vídeo de 28/10), papel do corretor, rodízio de ramos, empresarial em novembro.

**O que falta no trimestral e o cliente quer:** campanha com benefício concreto todo mês · aniversário da Atlas em outubro (sorteio de kit churrasco) · Dia do Servidor Público (28/10) · Halloween com o conceito dele ("Não deixe a falta do seguro te assombrar"), que encaixa na sexta 30/10 sem trocar tema · cesta natalina em dezembro · memes e frases · ramos saúde, viagem e portáteis.

**Contradição:** o calendário sugere conteúdo local (Araruama/Rio); o briefing diz Brasil inteiro sem âncora regional.

Nada do trimestral foi alterado: as mudanças dependem de resposta (7 itens no [OPEN-QUESTIONS](OPEN-QUESTIONS.md), 2 na [PAUTA](reuniao-mensal/PAUTA.md)).

---

## 2026-10-13 — Post de sexta 16/10: "Avisar o sinistro leva uma ligação. Até a seguradora responder, tem um caminho inteiro que você não vê. É nele que a gente trabalha."

[Carrossel de 6 slides](conteudo/posts/2026-10-16-o-que-acontece-depois-que-voce-avisa-o-sinistro.md), tema e formato do [trimestral §6](estrategia/2026-09-a-11-trimestral.md) (semana "A casa — o corretor"). Mecanismo: comparação entre o que o cliente vê (uma ligação) e as quatro etapas do outro lado (aviso, documentos, análise, resposta), com uma linha do tempo que atravessa os slides, pra não repetir o card das sextas de 02/10 e 09/10. CTA: "Chama no direct e cota com quem acompanha o aviso do sinistro até a resposta." A validação de copy foi aplicada: o fecho "os seguros se parecem" saiu (contradizia a venda por comparação) e as promessas absolutas de serviço viraram formulação de esforço. **Plano B pronto na peça:** "4 perguntas pra fazer ao seu corretor antes de contratar", que não depende do gate e é o mais provável de subir.

**Descartado:** passo a passo da primeira hora (é o vídeo de 28/10) e qualquer prazo de seguradora (número sem o corretor).
🔴 **Trava:** o corretor precisa confirmar o que a Atlas faz em cada etapa até qua 14/10 (9 itens no [OPEN-QUESTIONS](OPEN-QUESTIONS.md), entre eles o fluxo fora do horário, por causa do art. 771 do Código Civil). Etapa sem confirmação tira o slide; sem resposta, sobe o plano B. ⚠️ A peça de feed do Dia do Corretor (12/10), citada no PROGRESSO de 07/10, **não existe no repositório**, e o Reel de 14/10 segue travado. Por isso esta peça foi escrita pra se sustentar sozinha.

---

## 2026-10-07 (2) — Dia das Crianças (segunda 12/10): "Pipa, papagaio, pandorga, raia" (saudação, vai pros stories)

PH pediu artes de Dia das Crianças pra toda a carteira — data de mera saudação ([OQ #17](OPEN-QUESTIONS.md)), pedida mesmo assim como no 07/09. [Peça](conteudo/posts/2026-10-12-dia-das-criancas-mesma-brincadeira-nomes-diferentes.md) — cartaz tipográfico azul-marinho + branco. Mecanismo **(c) memória do adulto, versão nacional:** o mesmo brinquedo com vários nomes pelo país, que só uma conta que atende o Brasil inteiro pode dizer. CTA: comentar / responder o sticker (sem conversão).

**Decisões:** (1) **Descartei "o primeiro sinistro da sua vida foi uma bola na janela do vizinho"** — a melhor memória pra corretora, mas seria o quarto episódio em três semanas de "prejuízo a terceiro" (21/09, RC de 02/10, 05/10). (2) Nenhum nome do brinquedo atribuído a estado. (3) Criança não é alavanca de proteção ([PADROES §8](PADROES.md)); sem produto; sem cobertura; sem número; sem validação do corretor (não há conteúdo técnico).

**Como convive com o Dia do Corretor (12/10):** **feed de manhã = Dia do Corretor** (a data da casa, peça da semana "A casa — o corretor"); **esta peça = stories de manhã, 9:16 com sticker de pergunta.** Se PH quiser as duas no feed: Dia do Corretor 8h30, esta ao meio-dia, e a do Dia do Corretor **não pede comentário** (09/10 já pede). Inverte o 07/09 porque lá a outra peça era de produto; aqui são duas peças de data, e a da profissão manda.

**Prazo:** brief ao designer hoje/08/10, envio ao cliente qui 08/10 até 15h (limite sex 09/10). **Não afirmado:** atendimento em feriado.

---

## 2026-10-07 — Post de sexta 09/10: "Apartamento, casa ou casa de praia?" (carrossel, fecha a semana de Residencial)

Escrito a pedido de PH, que notou que a sexta 09/10 estava sem peça. [Peça](conteudo/posts/2026-10-09-apartamento-casa-ou-casa-de-praia.md) — carrossel de 5 slides, venda, tema do [trimestral §6](estrategia/2026-09-a-11-trimestral.md) ("cotação por tipo de imóvel").

**Eixo trocado em relação à sexta de 11/09:** lá eram os fatores que pesam no preço; aqui é **a dúvida que abre a cotação em cada imóvel** (apê: o que é do prédio e o que é seu · casa: onde ela termina · casa de praia: quanto tempo fica vazia). Não afirma cobertura, na linha da peça de 05/10.

**Validação de copy (subagent): aprovado com ajustes, mas não sobe antes do corretor.** Três bloqueantes aplicados: a capa afirmava como regra de cotação o que era só dúvida do leitor (reescrita) · o selo de gate "resolvido" contradizia as pendências (virou **"pendente"**, com **versão fallback** que sobe sem o apoio dos slides se o corretor não responder até 08/10) · o fecho prometia "as perguntas da cotação" que não existiam (**rascunho das três listas** escrito na peça pro corretor ajustar). Quatro mudanças a mais: "quintal" e "fica de fora" saíram, cada slide ganhou um verbo diferente, o molde de fecho de 02/10 saiu, e o **CTA virou "comenta APÊ, CASA ou PRAIA"** porque seriam cinco sextas seguidas fechando em direct (com 172 seguidores, comentário compra o alcance que falta).

**Trava e prazo:** o corretor precisa validar 5 itens ([OPEN-QUESTIONS](OPEN-QUESTIONS.md)); o brief vai ao designer em **08/10**. ⚠️ **O vídeo de quarta 07/10** (inquilino × proprietário) **também não tem roteiro** no repositório, como o de 30/09.

---

## 2026-10-02 — Post de segunda 05/10: "Quem mora embaixo descobre o vazamento primeiro e resolve por último"

Abre a **semana de Residencial** do [trimestral §6](estrategia/2026-09-a-11-trimestral.md) (05-09/10), serviço novo na vez do rodízio depois da semana empresarial ([PADROES §10](PADROES.md)). [Peça escrita](conteudo/posts/2026-10-05-vazamento-do-apartamento-de-cima.md): estático, cartaz tipográfico — quarta (07/10) carrega o vídeo da semana.

**O giro que evitou o terceiro episódio do mesmo mecanismo:** o tema mapeado ("vazamento do vizinho, quem paga?") caía exatamente em cima de 21/09 (*"Bateu em outro carro. E o prejuízo do outro?"*, Auto) e do slide de responsabilidade civil do carrossel de 02/10 — três peças em quinze dias sobre "o prejuízo que você causa a um terceiro". Inverti a direção do prejuízo: aqui o leitor é quem **recebe** o dano e não controla a causa, e o inimigo da peça passa a ser **o tempo** (a água para em dois dias, a discussão sobre o cano não). Headline também mudou de forma — uma frase longa única, porque as duas segundas anteriores usaram o mesmo molde de duas sentenças curtas.

✅ **Gate técnico resolvido por subtração, não por condicional** ([PADROES §2](PADROES.md)): a peça **não afirma, não nega e não insinua** cobertura de dano de água vindo de terceiro. Nada no [BRIEFING](BRIEFING.md) ou nas referências confirma como as seguradoras da carteira tratam esse risco, então a camada de cobertura **saiu da peça** em vez de virar condicional fraca. O que ficou é a pergunta a levar ao corretor ("o que a minha apólice faz quando o estrago vem de fora?"). Ficaram fora de propósito: responsabilidade civil, divisão condômino × condomínio, menção a lei de condomínio e a laudo/perícia. Se o corretor confirmar como o risco costuma ser tratado, o fechamento do card troca a pergunta pela resposta e a peça fica mais forte.

**CTA "salva esse post"** — rodízio: 21/09 salva, 25/09 direct, 28/09 comenta, 02/10 direct; salvamento não aparecia desde 21/09. Zero número na peça, nome do corretor não usado ([OQ #1](OPEN-QUESTIONS.md) segue aberta).

⚠️ **Parei de anunciar as peças da semana na legenda, de propósito.** 21/09 e 28/09 fecharam prometendo o que vinha na quarta e na sexta — e a promessa de 28/09 não foi cumprida (o vídeo de 30/09 nunca foi escrito). Enquanto o slot de quarta depender de gravação sem agenda ([OQ #2](OPEN-QUESTIONS.md)), prometer data em legenda é criar dívida pública. Bônus: cortou o terceiro bloco de fechamento idêntico seguido.

🔴 **Buraco de 30/09 conferido no repositório e confirmado:** não existe arquivo do vídeo ("A loja fechou 15 dias. O aluguel não fechou junto"). `conteudo/roteiros/` para em 2026-09-15 e as únicas menções à peça são as que registram a falta. Fora do escopo desta entrega — **decisão do PH:** peça de reposição ou slot encerrado.

---

## 2026-09-29 — Post de sexta 02/10: "O que cabe dentro de um seguro empresarial (e o que só entra se você pedir)" (carrossel)

[Peça](conteudo/posts/2026-10-02-o-que-um-seguro-empresarial-cobre.md) do lote de outubro. Fecha a semana de Empresarial do [trimestral §5](estrategia/2026-09-a-11-trimestral.md), a que atravessa a virada do mês.

**Não era uma escolha, era uma promessa a cumprir:** a peça de [28/09](conteudo/posts/2026-09-28-o-seguro-que-quase-ninguem-sabe-que-existe.md) anunciou em público que "sexta lista o que um seguro empresarial cobre, item por item".

**O giro que evita o carrossel de catálogo:** listar cobertura é o conteúdo mais genérico que uma corretora publica. Aqui a lista é dividida em **duas colunas de leitura** — o que costuma vir na apólice (incêndio/raio/explosão, vendaval/granizo/alagamento, roubo e furto qualificado, danos elétricos) e o que só entra se for pedido pelo nome (responsabilidade civil, lucro cessante). Isso continua o argumento da semana e transforma a lista numa ferramenta de conferência da apólice do leitor.

🔴 **Esta é a peça do trimestre que mais depende do gate técnico** ([PADROES §2](PADROES.md)): seis coberturas descritas são seis claims. A peça leva anexada uma lista numerada pro corretor validar **item por item**, com a instrução de que item não confirmado **sai do carrossel** em vez de virar condicional fraca — lista de seis vira lista de quatro sem prejuízo.

⚠️ **Buraco de calendário registrado:** o vídeo de quarta **30/09** ("A loja fechou 15 dias. O aluguel não fechou junto"), previsto no trimestral e anunciado em público na peça de 28/09, **ainda não foi escrito**.

---

## 2026-09-25 — Post de segunda 28/09: "Sua loja pode estar totalmente segurada. E ainda assim fechar as portas."

Tema puxado do [trimestral §5](estrategia/2026-09-a-11-trimestral.md): abre a semana de **Empresarial/lucro cessante** (28/09-02/10, semana que atravessa a virada do mês por regra do [PADROES §10](PADROES.md)). [Peça escrita](conteudo/posts/2026-09-28-o-seguro-que-quase-ninguem-sabe-que-existe.md): cartaz tipográfico, mesmo molde das segundas anteriores. Estático — quarta (30/09) carrega o vídeo da semana.

**Por que não repete a semana passada:** 21/09 abriu em Auto (danos a terceiros). Esta é a primeira vez que lucro cessante vira post de feed (só existia em roteiro de vídeo até aqui) — zero sobreposição de ramo.

**CTA "comenta LOJA"**, reabrindo o rodízio: 14/09 foi comentar, 18/09 direct, 21/09 salva — comentário não repete desde 14/09.

**Gate técnico cumprido com ressalva marcada:** usei a redação pré-aprovada do [PADROES §2](PADROES.md) pra lucro cessante ("cobre o que você deixa de faturar, dentro do que a apólice prevê"). Mas incluí uma frase nova — "na maioria dos planos empresariais ela não vem junto por padrão; entra como item à parte" — que é inferência minha de mercado, **não confirmada pela Atlas**. Sinalizei no arquivo que o corretor precisa validar essa frase especificamente antes de publicar (ou ela enfraquece pra "costuma entrar como item à parte, dependendo da seguradora"). Zero número/percentual na peça.

**Pendências que seguem em aberto:**
- [OQ #3](OPEN-QUESTIONS.md) — plano contratado (12 ou 13 posts/mês). O trimestral marca esta peça como *flexível*: é a que cai se o plano for 12. Confirmar com PH antes de fechar o mês.
- [OQ #1](OPEN-QUESTIONS.md)/[#2](OPEN-QUESTIONS.md) — nome do corretor e agenda de gravação seguem sem resposta (não travam esta peça, que é estática).
- Claim novo sobre venda de lucro cessante à parte (acima) — validar com o corretor antes de publicar.

---

## 2026-09-21 — Post de segunda: "Bateu em outro carro. E o prejuízo do outro?" (abre a semana de Auto)

Tema já mapeado no [trimestral §5](estrategia/2026-09-a-11-trimestral.md) — danos a terceiros, semana ancorada na Semana Nacional do Trânsito (18-25/09). [Peça](conteudo/posts/2026-09-21-bateu-em-outro-carro-e-o-prejuizo-do-outro.md): cartaz tipográfico, mesmo molde das segundas anteriores. "Responsabilidade civil" aparece uma vez, traduzida na mesma frase; cobertura afirmada só com condicional ("na maioria das apólices", "só precisa estar na sua"), zero número. CTA "salva esse post" (14/09 foi comentar, 18/09 direct). **Corretor confere antes de publicar** — cita função de produto.

## 2026-09-17 (6) — Roteiro "Cobre ou não cobre": 7 situações da referência real + fecho de venda

PH mandou a transcrição do vídeo de referência (@alexsandra_corretora) que embasou o roteiro original de 15/09 — 7 perguntas e respostas, bem mais específicas que as 4 situações que eu tinha inventado na v1 (esquecer o carro fora da garagem, pneu careca, sinal vermelho, CNH suspensa, árvore caindo em cima do carro, colisão entre parentes de primeiro grau, alagamento parado × atravessando). Reescrevi [conteudo/roteiros/2026-09-15-cobre-ou-nao-cobre-seguro-auto.md](conteudo/roteiros/2026-09-15-cobre-ou-nao-cobre-seguro-auto.md) (v2) com as 7 situações, cada uma com a condicional que o gate técnico exige — a referência fala em tom afirmativo direto porque já é perfil estabelecido, a Atlas ainda não tem esse selo, então mantive "tende a"/"costuma ser" mesmo com o rótulo binário na tela.

**Fecho também mudou por pedido do PH:** de "salva esse vídeo" (utilidade) pra "fala com a gente" com CTA de link na bio (venda). Sinalizei que "link na bio" é CTA novo pra essa conta — nunca usado antes na Atlas (padrão sempre foi direct/WhatsApp) — vale confirmar com PH se o link já tem destino certo antes de publicar.

---

## 2026-09-17 (5) — PDF do cliente ajustado: tira "texto na tela", explica o porquê do respiro/repetição

PH pediu dois ajustes no PDF de entrega: (1) tirar as menções de "texto na tela" (Take 3B e 4) — isso é decisão de edição da Lone, não algo que o cliente precisa saber; (2) explicar o porquê de repetir cada take 3-4 vezes (pra gente escolher a melhor versão na montagem) e segurar 1-2s de silêncio antes/depois (é o tempo que a edição usa pra cortar certinho) — antes só mandava fazer, sem dizer pra quê. Reescrevi a intro de "Como funciona a gravação" no [HTML](apresentacoes/2026-09-17-roteiro-byd-oficina-parceira.html) com essas duas explicações e removi os badges de texto na tela; PDF regerado.

**Padrão a manter:** doc de entrega ao cliente explica o "pra quê" de qualquer instrução técnica que peça esforço extra dela (repetir, segurar silêncio) — sem isso vira ordem sem contexto. Já as decisões que são só da Lone (onde entra texto na tela, corte, ritmo) ficam fora do documento do cliente, só no roteiro interno.

---

## 2026-09-17 (4) — Regra nova de conta: nenhum take pode ser "parado" sem ação

PH corrigiu um ponto que vale pra toda a carteira de Reels da Atlas, não só pra este roteiro: "parado" descreve a câmera (sem tremer), nunca a pessoa — todo plano de fala precisa ter algum tipo de gancho/ação acontecendo (ela fechando o notebook, mexendo em algo, apoiando a mão no carro), senão quem grava fica sem saber o que fazer com as mãos. Registrei como regra permanente em [PADROES §11](PADROES.md) e apliquei sugestão de ação em cada take de câmera do roteiro do BYD — take 1 (fecha tampa do carregador/apoia no capô), 2a (segura prancheta/tablet), 2c (fecha a prancheta/notebook), 3b (apoia a mão no carro/aponta pro logo BYD), 4 (gesto de mão aberta, já sugerido antes, agora explicitamente é o "gancho" do take). Take 2b já tinha o andar como gancho; 3a fica de fora por ser só áudio, sem o rosto dela em cena.

Atualizei o [roteiro interno](conteudo/roteiros/2026-08-20-byd-oficina-parceira.md) (v5) e o [PDF de entrega ao cliente](apresentacoes/2026-09-17-roteiro-byd-oficina-parceira.html) com as mesmas sugestões, PDF regerado.

---

## 2026-09-17 (3) — Roteiro do BYD convertido pro formato de entrega ao cliente (HTML/PDF)

PH pediu a versão "pra mandar pro cliente" — sem as notas de decisão interna da Lone (gate técnico, PADROES, OPEN-QUESTIONS, histórico de revisões), só o conteúdo prático que a Atlas precisa pra gravar. Criei [apresentacoes/2026-09-17-roteiro-byd-oficina-parceira.html](apresentacoes/2026-09-17-roteiro-byd-oficina-parceira.html) + PDF gerado via Chrome headless, mesma identidade visual usada no roteiro "Cobre ou não cobre".

Diferente daquele caso: aqui a instrução de "como gravar" por take **ficou no documento do cliente**, porque quem grava é a própria Atlas (sem equipe de produção junto) — não é nota de bastidor da Lone, é instrução operacional que ela precisa pra executar sozinha. O que saiu foi só a camada de raciocínio interno (por que o gate técnico existe, referências a PADROES/OPEN-QUESTIONS, versionamento). O roteiro de trabalho completo continua em [conteudo/roteiros/2026-08-20-byd-oficina-parceira.md](conteudo/roteiros/2026-08-20-byd-oficina-parceira.md) (v4).

---

## 2026-09-17 (2) — Roteiro do BYD: blocos 2 e 3 divididos em takes menores + conceito de "take áudio"

PH achou as falas dos blocos 2 e 3 grandes demais pra gravar de um fôlego só e marcou no próprio arquivo onde queria cortar em takes separados. Reescrevi as instruções de gravação: bloco 2 virou 3 takes curtos (2a/2b/2c, com 2b sugerido andando pra variar o visual), bloco 3 virou 2 takes — 3a é **só áudio** (ela grava a voz lendo o texto, sem se preocupar com quadro; na edição entra coberto por B-roll de conserto de carro ou do estoque/estrutura da oficina) e 3b volta a ser gravado normal, olhando pra câmera.

**Ponto de atenção que sinalizei pro PH, não resolvi sozinho:** na edição dele, a frase condicional do gate técnico ("dependendo da seguradora e das coberturas contratadas") saiu da fala do bloco 3 — ficou só na legenda agora. Registrei como pendência aberta na seção "Gate técnico" do roteiro ([PADROES §2](PADROES.md)) até PH confirmar com o corretor se isso é suficiente ou se a condicional precisa voltar pra fala. v4 no histórico do arquivo.

---

## 2026-09-17 — Roteiro do BYD: copy trocada pela versão final do institucional (PDF entregável)

PH mandou o PDF "Roteiro - Lone Mídia x Atlas" (Roteiro 01, formato vídeo institucional, 10 cenas) e pediu pra atualizar a fala do [conteudo/roteiros/2026-08-20-byd-oficina-parceira.md](conteudo/roteiros/2026-08-20-byd-oficina-parceira.md) com essa copy nova — mantendo intacta a estrutura de 4 blocos e as instruções de "como gravar" por take (v2, escritas em 16/09).

Mapeei as 10 cenas do PDF nos 4 blocos existentes: gancho = cena 01, contexto/dor = cenas 02-04, benefício = cenas 05-08, CTA = cenas 09-10. Duas mudanças de fundo além da troca de texto: o CTA passou de "chama no direct" pra "fale com a Atlas" (é o que o PDF define), e a frase de segurança do gate técnico ([PADROES §2](PADROES.md)) deixou de ser uma assinatura fixa no fim do bloco 3 pra virar a abertura condicional da própria copy ("dependendo da seguradora e das coberturas contratadas..."). Legenda reescrita a partir do texto novo. v3 no histórico de revisões do arquivo.

**Houve um mal-entendido no meio da conversa:** PH avisou que a copy "mudou muita coisa" e eu tinha comparado contra o PDF (que já era a versão nova) em vez de contra o roteiro salvo no projeto — só bateu quando PH apontou o arquivo exato. Vale de lição: quando PH diz que uma copy "mudou", checar primeiro o que está salvo no repositório, não assumir que a referência é o próprio material que ele acabou de colar.

---

## 2026-09-16 — Roteiro do BYD (carro elétrico) reescrito com instrução de take por bloco

PH pediu pra reverter o roteiro do carro elétrico (parado sem gravar há semanas, [OQ #2](OPEN-QUESTIONS.md)) pra voltar a trazer direção de **como gravar** cada take — não de edição, já que quem grava é a própria consultora sozinha e manda material bruto pra Lone montar. Isso é diferente do resto da carteira, onde a equipe da Lone filma e decide o take na hora.

Analisei os dois Reels já publicados da conta que o PH tem salvos na máquina (estacionamento/showroom e escritório) pra extrair o padrão visual real: plano médio parado com celular firme olhando pra lente, blocos em pé viram tomada única de frase inteira com 1-2s de respiro antes/depois (espaço pra edição cortar e encaixar texto), blocos andando acompanham o passo, e a conta já usa B-roll de ambiente/objeto (mãos, estrutura do local) pra variar o corte sem depender só do rosto.

Reescrevi [conteudo/roteiros/2026-08-20-byd-oficina-parceira.md](conteudo/roteiros/2026-08-20-byd-oficina-parceira.md) (v2) com um bloco "Como gravar este take" por seção — enquadramento, quantas repetições, quando gravar B-roll separado, e destaque pra gravar isolada a frase de segurança do gate técnico ("condições variam por apólice..."). Fala e estrutura (Gancho→Dor→Benefício→CTA) não mudaram. Registrei o padrão como regra permanente da conta em [PADROES §11](PADROES.md) — vale pra todo roteiro futuro da Atlas, não só este.

---

## 2026-09-15 (3) — Post de sexta 18/09 escrito antecipado: "Já tem pelo trabalho?"

PH pediu os posts de sexta 18/09 pra Atlas, Veterinária Regional, Veneza e CIIL de uma vez. [Carrossel escrito](conteudo/posts/2026-09-18-ja-tem-pelo-trabalho.md) — fecha a semana de Planejamento familiar do [trimestral](estrategia/2026-09-a-11-trimestral.md), tema já mapeado ("seguro do emprego × seguro seu"). Ângulo: plano de vida em grupo da empresa acompanha o vínculo empregatício, não a pessoa — objeção "já tenho pelo trabalho" desmontada sem virar mentira, só prazo de validade que ninguém avisa. Segue §8 (renda, não evento) e §9 (planejamento familiar + ponte pra seguro de vida). CTA "chama no direct", fecha a semana em conversão. Sem agenda de corretor confirmada, então carrossel, não Reel — mesmo critério das peças anteriores.

---

## 2026-09-15 (2) — Roteiro "Cobre ou não cobre" convertido pro formato de entrega padrão (HTML/PDF)

PH pediu que o roteiro saísse "só como o nosso roteiro base que a gente manda pros clientes" — mandou de referência o PDF do roteiro Dijana (Mês do Cliente/Air Fryer) como modelo de formatação. Recriei a mesma estrutura (capa + página de cenas, identidade Lone Mídia) em [apresentacoes/2026-09-15-roteiro-cobre-ou-nao-cobre.html](apresentacoes/2026-09-15-roteiro-cobre-ou-nao-cobre.html) + PDF gerado via Chrome headless (regra já registrada — nunca Cmd+P na página do artifact).

**Diferença do .md interno de ontem:** este é o documento "limpo" pro cliente — só timeline (6 cenas), legenda e hashtags, sem as notas de compliance/estratégia internas. Os 4 vereditos [cobre/não cobre] entram como placeholder em colchetes (mesmo padrão do roteiro Dijana, que usa `[data inicial]`, `[número]` etc.) em vez de afirmação fechada — e ganharam um bloco de destaque ("Cobertura sujeita a confirmação") fazendo o papel do "RODAPÉ OBRIGATÓRIO" do modelo de referência, adaptado pro gate técnico desta conta ([PADROES §2](PADROES.md)) em vez do texto de regulamento de sorteio que a Dijana usa.

O roteiro de trabalho interno (com toda a análise, tabela de sugestão de veredito e notas de gravação) continua em [conteudo/roteiros/2026-09-15-cobre-ou-nao-cobre-seguro-auto.md](conteudo/roteiros/2026-09-15-cobre-ou-nao-cobre-seguro-auto.md) — este HTML/PDF é a versão de entrega, derivada dele.

---

## 2026-09-15 — Roteiro novo a pedido do cliente: "Cobre ou não cobre? Seguro Auto" (vídeo)

PH repassou que o cliente quer um vídeo no formato "pode não pode / cobre e não cobre", com referência já baixada (Reel de @alexsandra_corretora). Formato descrito em [referencias/2026-09-15](referencias/2026-09-15-referencia-formato-cobre-nao-cobre.md): rótulo binário COBRE (verde)/NÃO COBRE (vermelho) por situação, corretora falando direto pra câmera, lista rápida.

[Roteiro escrito](conteudo/roteiros/2026-09-15-cobre-ou-nao-cobre-seguro-auto.md) — 4 situações de Seguro Auto (emprestou o carro, furou o sinal, bateu bêbado, deixou destravado), cada uma com sugestão de veredito de mercado geral **pendente de confirmação da corretora** ([OPEN-QUESTIONS #5b](OPEN-QUESTIONS.md)) — é o formato que mais assume risco de afirmação de cobertura de toda a conta, então o gate técnico ([PADROES §2](PADROES.md)) entra reforçado: rótulo visual pode ser binário, mas a fala de cada situação sempre carrega a condicional ("na maioria das apólices", "depende da sua").

Primeira vez que o pilar P2 (mitos/cobre×não cobre, ~20% do mix) vira vídeo nesta conta — até aqui só rodava estático/carrossel. Encaixe natural é a semana de Auto do trimestral (21-25/09, que já ancora a Semana Nacional do Trânsito) — fica como opção pro slot de quarta (23/09), inclusive como substituto do Reel da BYD se ele não fechar a tempo. Decisão de PH. Segue bloqueado pelos mesmos gargalos de sempre: rosto/nome da corretora ([OQ #1](OPEN-QUESTIONS.md)) e data de gravação ([OQ #2](OPEN-QUESTIONS.md)).

---

## 2026-09-14 — Peça de segunda: abre a semana de Planejamento familiar

Post de hoje escrito: [conteudo/posts/2026-09-14-quanto-tempo-a-casa-se-sustenta-sem-a-renda.md](conteudo/posts/2026-09-14-quanto-tempo-a-casa-se-sustenta-sem-a-renda.md). Estático, P3 (posicionamento), CTA "comenta CONTA".

**Segui o tema já mapeado no [trimestral §5](estrategia/2026-09-a-11-trimestral.md)** pra 14/09: "Quanto tempo a sua casa se sustenta sem a sua renda?" — a semana de 14-18/09 fecha em Planejamento familiar (segunda apresenta, quarta explica com gate reforçado, sexta vende), rodízio do [PADROES §10](PADROES.md).

**Estático, não vídeo.** Segunda-feira é slot leve/educativo do playbook da Lone e não exige vídeo — o Reel da semana fica pra quarta (16/09). Também não havia agenda de gravação confirmada pra hoje, mesmo bloqueio de sempre ([OQ #1](OPEN-QUESTIONS.md)/[#2](OPEN-QUESTIONS.md)), mas isso não travou esta peça porque ela nunca dependeu de gravação.

**Tom ([PADROES §8](PADROES.md)) respeitado sem esforço:** a peça fala de renda e de quem depende dela ("quem hoje vive, mesmo que em parte, da renda que você traz"), nunca do evento — zero menção a morte/morrer, nem negada.

**Gate técnico ([PADROES §2](PADROES.md)):** a única afirmação sobre o produto usa "ajuda a cobrir" com ressalva explícita de que tempo e condição dependem da apólice. Nenhum valor, prazo ou percentual citado. Ainda assim, sinalizado pro corretor bater o olho antes de publicar.

**CTA saiu do rodízio de direct das últimas peças** (07/09, 11/09) — troquei pra "comenta CONTA", que não entrava há um tempo, seguindo o rodízio do [PADROES §5](PADROES.md).

**Nome do corretor:** não usado, sem necessidade de placeholder — peça não é autoapresentação. [OQ #1](OPEN-QUESTIONS.md) segue sem resposta.

---

## 2026-09-08 (2) — Reunião mensal Lone×Atlas: feedback, Stories, e destravas puxadas

Reunião de acompanhamento (Carlos, pela Lone · Laís, pela Atlas). Resumo completo em [reuniao-mensal/resumos/2026-09-08-resumo-reuniao.md](reuniao-mensal/resumos/2026-09-08-resumo-reuniao.md).

**O que mudou de fato:**
- Cliente aprovou explicitamente a estética atual (formal/corporativa/limpa) e o tom do perfil.
- Confirmado fluxo de **Stories com caixinha de perguntas** → dúvidas relevantes viram post de feed (não depende de gravação formal, roda em paralelo ao gargalo do corretor).
- Surgiu candidata a rosto dos vídeos: **Mayara**, consultora nova — ainda não confirmada, [OQ #1](OPEN-QUESTIONS.md) atualizada.
- **Consciência Negra (20/11)** ganhou formato definido: homenagem estática, sem venda — falta só o conteúdo específico ([OQ #16](OPEN-QUESTIONS.md)).
- Cliente vai passar a indicar um **"destaque do mês"** (tema principal de seguro), estruturado com a Mayara — resolve operacionalmente a pergunta obrigatória #1 do briefing mensal da Lone daqui pra frente ([OQ](OPEN-QUESTIONS.md)).
- Cadência de reuniões fechada: mensal rápida com Carlos, mais aprofundada com Roberto quando precisar.

**O que ficou pendente:** disponibilidade da Mayara, motivo do atraso na gravação do roteiro de carros elétricos, conteúdo da homenagem de 20/11, e o primeiro "destaque do mês" (setembro).

---

## 2026-09-08 — Peça de sexta 11/09 escrita (fecha a semana de Residencial)

PH pediu os posts do dia 11 pra carteira toda. [Carrossel "o que faz o preço do seguro residencial" escrito](conteudo/posts/2026-09-11-o-que-faz-o-preco-do-seguro-residencial.md) — fecha a semana que abriu com a casa vazia no feriado (07/09) e o roubo (09/09).

**Formato escolhido:** carrossel, não Reel. Sem agenda do corretor confirmada pra essa data ([OPEN-QUESTIONS #1](OPEN-QUESTIONS.md)), e o tema — fatores que mexem no preço — é exatamente o uso que o PADROES §4 recomenda pro carrossel (conteúdo de checklist/salvamento).

**Zero número na peça inteira.** Nem preço, nem franquia, nem percentual — só os quatro fatores (localização, custo de reconstrução, segurança já instalada, histórico de sinistro), sem cravar valor nenhum. Gate técnico do corretor ([PADROES §2](PADROES.md)) cumprido por desenho, não por revisão depois.

**CTA voltou pro direct** — rodízio: a peça de segunda (07/09) puxou "salva esse post" (alcance), sexta fecha a semana em conversão.

---

## 2026-09-07 (2) — Peça de feriado, a pedido de PH

Eu tinha argumentado, na peça de residencial do mesmo dia, que data cívica não merece slot de feed numa conta de 172 seguidores. **PH pediu a saudação mesmo assim — decisão dele.** [Peça escrita](conteudo/posts/2026-09-07-feriado-independencia.md).

**Feita pra não ser cartão genérico.** Duas escolhas carregam isso: **não pintei a peça de verde-e-amarelo** (o PADROES §7 proíbe paleta nova, e card cívico com cara de bandeira é o que faz toda marca ficar idêntica no dia 7 — o verde entra como filete, não como fundo); e **cortei o trocadilho de "independência financeira"**, que é o gancho que toda corretora e todo banco usam, e que chega no feed do leitor pela quinta vez até o almoço.

O que sobrou de específico é a linha de apoio: *"bom feriado pra quem vai descansar hoje — e pra quem vai trabalhar."* É verdadeira, boa parte do país trabalha, e ninguém escreve isso.

**Sem CTA.** Peça de data que pede direct vira anúncio disfarçado. O CTA único da conta fica com a peça de residencial.

**As duas peças do dia não concorrem:** saudação de manhã (presença), residencial no fim da tarde (pega quem volta de viagem). Se PH quiser só uma no feed, a recomendação registrada é a saudação ir pros **stories** — ela funciona igual lá e não gasta slot de alcance.

---

## 2026-09-07 — Semana de residencial abre virando o ângulo do trimestral

Peça de segunda escrita: [antes de desfazer a mala, dá uma volta pela casa](conteudo/posts/2026-09-07-antes-de-desfazer-a-mala.md). Estático, P2, CTA de salvamento.

**O trimestral previa "o que checar antes de viajar" — e isso chegaria três dias atrasado.** 07/09 é o **último dia** do feriadão (sáb 05, dom 06, seg 07). Quem ia viajar já viajou na sexta. Mantive tema, produto e função na semana, e virei o momento: a peça fala com quem **está voltando hoje**, com uma lista de inspeção de chegada — quadro de energia, hidrômetro com tudo fechado, teto e canto de parede, portas e janelas dos fundos.

**A regra que sai daqui, e vale pro trimestre inteiro:** conteúdo de "antes de viajar" sai na **véspera** do feriado, não no feriado. Quando a véspera já está ocupada (04/09 era a peça de venda de auto), a saída é virar o momento, não o tema — assim a semana temática não se desfaz.

**Não repete a residencial de agosto.** [10/08](conteudo/posts/2026-08-10-seguro-residencial-alem-do-incendio.md) foi lista de **coberturas**; esta é lista de **inspeção** — o leitor faz alguma coisa com ela hoje, dentro de casa. Mesmo produto, mecanismo diferente.

**Passa limpo no gate técnico sem precisar do corretor:** a peça **não afirma nenhuma cobertura**. Vira a pergunta pro leitor ("a *minha* apólice cobre isso?") e diz que muda por plano e seguradora. Deixei três perguntas listadas pro corretor — dano elétrico por queda de energia, a distinção entre dano do vazamento e conserto do cano, e tentativa de arrombamento sem furto consumado. Nenhuma trava a publicação; as três renderiam peça própria de P2.

**Decisão de CTA que contraria o hábito da conta, de propósito:** cortei o fecho padrão "chama que eu confiro a sua". Ele é assinatura verbal ([PADROES §2](PADROES.md)), mas com o CTA de salvamento viraria **dois caminhos concorrendo**, que a §5 proíbe. A ressalva de apólice ficou como informação, não como chamada. A peça de 10/08 tinha os dois — fica registrado que aquilo era o vício, não o padrão.

📌 **Nada de 7 de setembro cívico.** O feriado é o contexto (casa vazia por três dias), nunca o tema — sem bandeira, sem verde-e-amarelo, sem "Feliz Independência". Conta de 172 seguidores não ganha nada com peça de data vazia.

📌 **Publicar no fim da tarde**, quando quem viajou está chegando. De manhã pega o leitor na estrada.

---

## 2026-08-31 — Semana de auto abre com franquia

Peça de segunda escrita: [franquia, o número que ninguém olha](conteudo/posts/2026-08-31-franquia-o-numero-que-ninguem-olha.md). Estático, P2 (cobre × não cobre), CTA no direct.

**Abre a semana de auto** que o [trimestral](estrategia/2026-09-a-11-trimestral.md) fecha em 02 e 04/09 — a semana começa hoje mesmo o documento começando em setembro, aplicando a [PADROES §10](PADROES.md) (a semana atravessa o mês).

**O ângulo evita colisão dentro da própria semana:** quarta e sexta falam do preço da apólice (o que faz custar mais ou menos); a segunda fala do número que aparece do outro lado, na hora de usar. Franquia nunca tinha sido tema central da conta — só aparecia de passagem em residencial (10/08) e no motion flyer de 26/08.

⚠️ Três pontos pro gate do corretor listados no arquivo, sobretudo a relação franquia baixa/apólice cara e se o efeito no bônus de renovação deve entrar.

---

## 2026-08-27 (4) — O PDF do trimestral passa a sair pronto

PH imprimiu o calendário pelo Cmd+P na página do artifact e o PDF saiu com card partido no meio da página, a última peça cortada e a URL do navegador carimbada em todo rodapé.

**A causa:** a página do artifact roda dentro de um iframe, então o print sai do documento hospedeiro e as regras de paginação do CSS não valem — e cabeçalho/rodapé de navegador nenhum CSS remove.

**O que fiz:** reforcei o CSS de impressão (as duas grafias de `break-inside`, `@page` A4, rótulo de semana que não fica órfão no pé da página, etiqueta de formato legível mesmo sem fundo impresso) e passei a **gerar o PDF direto do arquivo**, pelo Chrome headless. O [PDF](apresentacoes/2026-08-27-calendario-editorial-trimestral.pdf) agora fica versionado ao lado do HTML.

Vale pra qualquer entregável da carteira, não só este.

---

## 2026-08-27 (3) — Correção: a linha temática é semanal, não mensal

PH reprovou a estrutura do trimestral v1: *"o tema dos serviços muda a cada semana, não mês. Uma semana inteira nós falamos de seguro de vida, na outra a gente fala de seguro auto."*

**Onde eu errei:** peguei o teste de linha temática única — que nasceu **semanal** na semana de 24-28/08 — e generalizei pra cima, achando que trimestre pedia uma unidade maior. Escala de documento não muda a unidade da regra. Um trimestre é treze semanas, não três meses.

**O que mudou na prática:** as mesmas 39 datas, redistribuídas em rodízio de quatro serviços — auto · residencial · planejamento familiar · empresarial — sem repetir serviço em semanas seguidas. Dentro da semana, o serviço é fixo e a função varia (seg apresenta · qua explica · sex vende), que é o que faz a linha única conviver com o mix da casa.

**Duas coisas que só apareceram com a rotação semanal:**

- **A semana atravessa o mês.** 28/09 a 02/10 é empresarial dos dois lados da virada. Isso é a prova visível da regra no documento — quem lê entende sozinho que a unidade é a semana.
- **Datas empurrando pro mesmo serviço.** O feriado de 07/09 (estrada) e o Reel da concessionária caíam os dois em auto, em semanas coladas. Resolvido trocando o ângulo do feriado pra **casa vazia** — residencial. A data continua sendo usada, só que pelo outro produto.

**Uma semana fora do rodízio:** 12-16/10, do Dia do Corretor de Seguros. Data da profissão, não de produto.

Regra registrada em [PADROES §10](PADROES.md), trimestral reescrito em [v2.0](estrategia/2026-09-a-11-trimestral.md).

---

## 2026-08-27 (2) — Planejamento trimestral: set → nov/2026

O cliente pediu visão de trimestre. Feitos dois arquivos: a [estratégia trimestral](estrategia/2026-09-a-11-trimestral.md) (interna, com a lógica e as travas) e o [calendário editorial em HTML](apresentacoes/2026-08-27-calendario-editorial-trimestral.html) (o que vai pro cliente — tema, objetivo e formato por peça, sem copy, tema claro, identidade da Lone).

**39 datas: 36 peças + 3 slots livres**, um por mês, reservados pra dúvida da caixinha. Cadência intacta: seg estático · qua vídeo · sex carrossel/venda, com a correção de 31/07 ("atlas não é dia de reels") valendo o trimestre inteiro.

**A linha de cada mês vem de uma data real** *(⚠️ superado em 2026-08-27 (3) — a linha é semanal; as datas abaixo seguem valendo como âncora)*:

- **Setembro · auto** — Semana Nacional do Trânsito (18-25/09) e Dia Nacional do Trânsito (25/09). É a única janela do ano em que o assunto circula sozinho.
- **Outubro · casa + o corretor** — 12/10 é o Dia do Corretor de Seguros, e é a data que justifica colocar o rosto na câmera sem soar autopromocional. A apresentação parqueada desde julho ganha slot ali.
- **Novembro · empresarial** — Black Friday (27/11) e o Natal atrás. Estoque cheio e movimento alto é o único momento em que lucro cessante vira conta na ponta do lápis, e não conceito.

**Duas peças do trimestre já estão escritas** e caíram em data: o motion flyer de vendidos × roubados em 02/09 e o Reel da concessionária parceira em 09/09.

⚠️ **Setembro Amarelo fica fora.** A única ponte com o produto é a que a [§8](PADROES.md) proíbe. Se o cliente pedir, a saída é apoio institucional puro, sem produto na peça. Mesmo raciocínio no 02/11 (Finados), que recebe peça neutra.

🔴 **O trimestre não muda o gargalo.** Nove dos doze vídeos rodam em motion flyer; três dependem do corretor na câmera — 09/09, 12/10 e 14/10. Se não destravar até o fim de setembro, outubro perde a semana desenhada pra instalar o rosto.

---

## 2026-08-27 — Peça de sexta vira estático

PH pediu a peça de 28/08 em **estático**, não carrossel. Convertida na [própria peça](conteudo/posts/2026-08-28-quando-vale-a-pena-planejamento-familiar.md) (v4) — premissa e ângulo intactos, já que o ajuste de tom foi fechado em 24/08.

**O que a conversão exigiu:** o carrossel dava um slide por momento, com respiro; numa arte só, os quatro momentos precisam caber juntos sem virar bullet de anúncio. As linhas de apoio saíram da arte e foram pra legenda, e a hierarquia foi **invertida** — os momentos dominam, a headline virou kicker. Isso não é preciosismo: a peça de segunda (24/08) já foi card tipográfico com headline em duas linhas + quatro itens em corpo menor, e repetir a diagramação faria as duas peças da semana lerem como a mesma no grid.

Com ela, a **semana Vida fecha completa** — primeiro ciclo executado do teste de linha temática única por semana.

---

## 2026-08-26 — Referência da Loovi vira peça de rankings — com o dado corrigido

PH trouxe um carrossel da **Loovi** (top vendidos × top roubados) como referência de formato. Peça escrita: [conteudo/roteiros/2026-09-02-motion-flyer-vendidos-x-roubados.md](conteudo/roteiros/2026-09-02-motion-flyer-vendidos-x-roubados.md).

🔴 **O achado que mudou a peça: os dados da referência não batem.** A Loovi publica como "top carros mais vendidos do Brasil" um ranking liderado por BYD Dolphin, Geely EX2 e BYD Dolphin Mini, com a Strada em 10º. O ranking real da **Fenabrave (jan–jul/2026)** é Fiat Strada em 1º com 97.941 emplacamentos, VW Polo em 2º, T-Cross em 3º. O número deles parece vir de um recorte não declarado (elétricos, ou varejo de um mês). Copiar aquela lista colocaria a Atlas afirmando publicamente um ranking errado — inaceitável numa conta que vende confiança em ramo regulado.

**E o dado real deu uma peça melhor que a da referência.** Cruzando os dois rankings verdadeiros aparece o que a Loovi não mostra: **os carros mais roubados não são os que mais vendem hoje, são os que mais venderam há dez anos.** Gol e Uno lideram roubo e nem estão no top 10 de vendas. A faixa de ano fecha o raciocínio — HB20 2012-2019, Gol 2010-2017, Uno 2011-2015 — geração anterior à obrigatoriedade de rastreador de fábrica.

Isso é território exato da Atlas: explica por que duas pessoas com o mesmo modelo pagam preços diferentes de seguro, porque a seguradora pesa modelo **e ano**. Quase ninguém no Instagram brasileiro explica isso.

**Motion flyer, não carrossel.** A referência é estática porque a Loovi tem alcance; a Atlas tem 172 seguidores e precisa de vídeo (3.876 views por Reel contra mediana de 2 curtidas no estático). Motion flyer conta como vídeo, ocupa o slot de quarta, não depende de gravação — e ranking animado prende mais que lista parada. O arquivo traz a conversão pra carrossel se PH preferir.

**Gancho próprio, de propósito:** a frase da Loovi ("todo mundo torce pro carro aparecer só na primeira lista") ficou de fora. Num nicho pequeno onde as contas se acompanham, repetir a sacada vira cópia identificável.

🔴 **Trava antes de produzir:** o ranking de **roubo** ainda não tem fonte primária — só blogs de corretora, que divergem entre si na ordem. Precisa vir da Susep ou de relatório de seguradora parceira, com **fonte declarada no rodapé da arte**. Plano B registrado: rodar só com o bloco de vendas e o raciocínio da faixa de ano. O corretor também precisa validar a explicação de precificação ([PADROES §2](PADROES.md)).


## 2026-08-24 (4) — 🏷️ Nomenclatura da casa: a Atlas chama seguro de vida de "planejamento familiar"

PH informou o termo que o cliente usa. Aplicado nas **três peças da semana temática**, duas delas renomeadas:

- [24/08 — "Planejamento familiar é menos sobre você do que parece"](conteudo/posts/2026-08-24-conversa-sobre-planejamento-familiar.md) (v3)
- [26/08 — motion flyer](conteudo/roteiros/2026-08-26-motion-flyer-quem-esta-na-sua-apolice.md) (v2) — a cena 01 perdeu o "de vida" e ficou só *"tem um nome escrito na sua apólice"*, que ficou mais forte na tela
- [28/08 — "Quando vale a pena começar um planejamento familiar"](conteudo/posts/2026-08-28-quando-vale-a-pena-planejamento-familiar.md) (v3)

**Como apliquei:** o termo da casa é o dominante (arte, gancho, headline), e "seguro de vida" aparece **uma vez por peça, como ponte na legenda** — porque quem procura esse produto ainda procura por esse nome. Regra em [PADROES §9](PADROES.md).

**Encaixe feliz com a [§8](PADROES.md):** "seguro de vida" nomeia o produto pelo **evento**; "planejamento familiar" nomeia pela **função**. É exatamente a direção que PH já tinha dado horas antes (falar de renda e de quem depende dela, não do evento) — as duas regras se reforçam.

⚠️ **Um alerta pra você conferir:** `#PlanejamentoFamiliar` tem outro significado consolidado em português — **saúde reprodutiva e contracepção**, que é o nome da política pública. Uma peça de seguro pode cair num feed de assunto totalmente diferente. Mantive `#SeguroDeVida` nas três peças (é por esse nome que a busca acontece) e coloquei `#PlanejamentoFamiliar` na frente, mas **vale dar uma olhada no que aparece nessa busca** antes de fixá-la. Se for ruído, ela sai e o termo fica só na copy — que é onde ele importa de verdade.

---

## 2026-08-24 (3) — 🔓 Motion flyer liberado: a semana de Vida fica completa e o gargalo de gravação afrouxa

PH liberou **motion flyer** pra Atlas. Escrito: [conteudo/roteiros/2026-08-26-motion-flyer-quem-esta-na-sua-apolice.md](conteudo/roteiros/2026-08-26-motion-flyer-quem-esta-na-sua-apolice.md) — 18-20s, texto animado, sem rosto e sem locução obrigatória.

**Por que isso é maior que uma peça:** os 4 Reels de agosto não foram gravados até hoje, e a estratégia inteira do mês depende de vídeo ([OQ #1](OPEN-QUESTIONS.md) nome + [OQ #2](OPEN-QUESTIONS.md) data de gravação). Motion flyer é **vídeo que não depende de ninguém aparecer** — entra no slot de quarta, alimenta a métrica que a conta precisa (3.876 views médios em Reel × mediana de 2 curtidas no estático) e não espera agenda. Registrado em [PADROES §4](PADROES.md) e sinalizado como alívio parcial em [OQ #2](OPEN-QUESTIONS.md).
⚠️ **Não substitui o corretor:** P3 (prova/conexão) e a apresentação dele continuam sem alternativa em motion. O que muda é o calendário deixar de ficar refém.

**A peça:** ocupa a **peça 11** da semana temática de Vida (26/08), que estava mapeada como Reel gravado e por isso nunca tinha sido escrita — agora a semana fecha completa (24 posicionamento · 26 educativo · 28 venda). Ângulo: *"tem um nome escrito na sua apólice de vida — você lembra qual?"*, sobre beneficiário desatualizado. A cena central acumula na tela os marcos que mudaram desde a contratação (casou, teve filho, separou, trocou de emprego, financiou a casa) contra o nome que continua o mesmo. CTA "comenta", como o calendário previa.

**Tom:** respeita a [§8](PADROES.md) sem esforço — o assunto é um documento desatualizado, não o evento. Nenhuma menção a morte, nem negada.

💡 **Desdobramento proposto:** se o formato performar, ele destrava os outros Reels parados — lucros cessantes, franquia e "emprestei o carro" são todos temas de lista/situação, que é o que motion flyer faz bem. Vale medir esta peça antes de converter as outras.

---

## 2026-08-24 (2) — 🔴 Regra nova de tom: seguro de vida fala de renda, não do evento

PH corrigiu as peças da semana de Vida no mesmo dia: *"ao invés de falar sobre morte ou algo do tipo temos que ter cuidado com esse tipo de premissa, é importante falar sobre o pior mas nenhum usuário está com vontade de pensar em morrer."*

**O que estava errado:** a peça de 24/08 abria em "a primeira pergunta não é sobre morrer". Mesmo **negando** a premissa, ela instalava — o leitor processa a palavra antes da negação.

**Corrigido:**
- [PADROES §8](PADROES.md) — regra nova, com tabela de substituição (evento → consequência prática) e extensão pro visual (sem símbolo fúnebre).
- [Peça de 24/08](conteudo/posts/2026-08-24-conversa-sobre-seguro-de-vida.md) reescrita (v2): headline agora é "seguro de vida é menos sobre você do que parece — é sobre quem conta com a sua renda todo mês". O pior cenário entra pela porta da conta doméstica ("aluguel, escola, financiamento e mercado seguem chegando no mesmo dia do mês").
- [Peça de 28/08](conteudo/posts/2026-08-28-quando-vale-a-pena-seguro-de-vida.md) ajustada (v2): três linhas reescritas — capa, slide 2 e o parágrafo do sócio. Estrutura e ângulo mantidos.

Nenhuma ocorrência de morte/morrer/falecimento/"estar aqui" sobrou nas duas peças, nem negada.

---

## 2026-08-24 — Semana temática de Vida escrita inteira (peças 10 e 12)

PH pediu posts "focando na nossa nova linha editorial" — a linha temática única por semana, formalizada em 20/08. Escrevi as **duas peças de post** da semana 24-28/08, que fecha em **Seguro de Vida**:

- **Segunda 24/08 (peça 10, P3 Prova, estático):** [conteudo/posts/2026-08-24-conversa-sobre-seguro-de-vida.md](conteudo/posts/2026-08-24-conversa-sobre-seguro-de-vida.md) — "a primeira pergunta não é sobre morrer, é sobre quem depende de você hoje". Bastidor do **método** de atendimento, não de um caso real, então não depende de autorização de cliente ([PADROES §3](PADROES.md)) nem do nome do corretor ([OQ #1](OPEN-QUESTIONS.md)). CTA: chama no direct.
- **Sexta 28/08 (peça 12, venda, carrossel de 6 slides):** [conteudo/posts/2026-08-28-quando-vale-a-pena-seguro-de-vida.md](conteudo/posts/2026-08-28-quando-vale-a-pena-seguro-de-vida.md) — quatro momentos-gatilho (virou a renda principal, nasceu filho, financiou imóvel, abriu negócio com sócio). Escrita junto pra a semana sair fechada de uma vez.

**Quarta 26/08 (peça 11, Reel "quem recebe?") não foi escrita** — é roteiro de vídeo e segue presa ao mesmo gargalo de sempre: sem confirmação de quem grava e quando ([OQ #2](OPEN-QUESTIONS.md)). Se PH confirmar gravação, escrevo o roteiro; se a quarta precisar sair sem gravação, o tema vira estático de reserva sem quebrar a linha da semana.

**Gate técnico ([PADROES §2](PADROES.md)):** nenhuma das duas cita valor, percentual ou seguradora. Os dois pontos que precisam do corretor antes de publicar estão listados dentro de cada arquivo — o principal é o claim de que financiamento imobiliário costuma vir com cobertura embutida (peça de sexta).

**Primeiro ciclo completo do teste de linha temática** ([docs/OPEN-QUESTIONS.md](../../docs/OPEN-QUESTIONS.md)): produto fixo, função variável (posicionamento → educativo → venda). Vale comparar alcance/salvamento das três peças com a semana de 17-21/08, que foi temática por coincidência.

---

## 2026-08-20 (3) — Pauta BYD/oficina parceira destravada e roteirizada

PH resolveu os 3 pontos que travavam a pauta trazida pela dona da Atlas desde 29/07 ([referencias/2026-07-29-feedback-video-oficinas-byd.md](referencias/2026-07-29-feedback-video-oficinas-byd.md), [OQ #15](OPEN-QUESTIONS.md)): pode citar "BYD" nominalmente (parceria confirmada), dá pra gravar dentro da oficina da marca, e o escopo exato do benefício por apólice não precisa travar o roteiro — fica coberto pela assinatura padrão "condições variam por apólice" (decisão explícita de PH: "não é da nossa conta").

**Roteiro escrito:** [conteudo/roteiros/2026-08-20-byd-oficina-parceira.md](conteudo/roteiros/2026-08-20-byd-oficina-parceira.md) — Reel institucional/oferta, gravado na oficina BYD, benefício de acesso à oficina parceira ao fechar seguro com a Atlas.

**Slot confirmado por PH: pauta de setembro** — não entra no buffer de 31/08 (mantém o plano original, pergunta da caixinha de dúvidas). Entra ao lado de lucros cessantes como segunda aposta forte do próximo mês. Logística extra sinalizada: precisa combinar data/acesso com a concessionária BYD, separado do lote de gravação padrão dos outros Reels.

---

## 2026-08-20 (2) — "Linha temática única por semana" formalizada: semana de 24-28/08 = Vida

PH perguntou se eu tava aplicando de propósito a direção do chefe dele (linha temática única por semana, registrada em [docs/OPEN-QUESTIONS.md](../../docs/OPEN-QUESTIONS.md) desde 10/08). Resposta: não — a semana de 17-21/08 saiu inteira em auto (peças 7, 8, 9) por coincidência da rotação de pilares do calendário original de 27/07, escrito antes dessa direção existir. PH pediu pra formalizar daqui pra frente.

**Redesenho aplicado:** semana de **24-28/08 fecha em Seguro de Vida** — aproveitando que a peça 11 (26/08) já estava mapeada nesse produto. Peça 10 (24/08) recortada de "bastidor institucional genérico" pra "bastidor de uma conversa sobre seguro de vida". Peça 12 (28/08) trocada de "vale a pena acionar por dano pequeno" (auto, quebrava a linha) pra "quando vale a pena fazer um seguro de vida" (momentos-gatilho: casamento, filho, financiamento).

**Como resolvi a tensão com o mix obrigatório da Lone:** produto fixo (vida), função variável — 24/08 é posicionamento/prova, 26/08 é educativo/emocional, 28/08 é venda direta. Detalhe completo em [estratégia §2, Aposta 4](estrategia/2026-08.md#2-as-três-apostas). Espelhado em [docs/OPEN-QUESTIONS.md](../../docs/OPEN-QUESTIONS.md) como primeiro caso executado do teste do chefe do PH — os outros clientes seguem pendentes.

**Não mexido:** semana de 17-21/08 (já publicada/travada) e o buffer de 31/08 (reativo, depende da caixinha de dúvidas — não é preplanejável por produto).

---

## 2026-08-21 (esboço, escrito em 2026-08-20) — Peça de venda apelativa pra sexta 21/08: motorista de app

PH pediu que Atlas entrasse na rodada de "peças de venda apelativa pra sexta 21/08" que já tinha saído pros outros clientes da carteira (BodySkin, Veterinária Regional, CIIL, Maicom, Contele — [docs/PROGRESSO.md 2026-08-18](../../docs/PROGRESSO.md)). Aqui a peça já existia mapeada — é a **peça 9** da [estratégia de agosto](estrategia/2026-08.md), "Motorista de app", carrossel que nunca tinha sido escrita.

**Peça:** [conteudo/posts/2026-08-21-motorista-de-app-seguro-pode-nao-valer.md](conteudo/posts/2026-08-21-motorista-de-app-seguro-pode-nao-valer.md) — carrossel de 4 slides (Gancho→Situação→Solução→CTA), fonte do roteiro do PDF (Dia 10) com o ajuste de comparação de preço do [PADROES §2](PADROES.md) aplicado. CTA "chama no direct" — não depende de gravação (100% tipográfico), então não esbarra nos bloqueios de nome do corretor/data de gravação que travam os Reels.

---

## 2026-08-20 — Primeira peça de venda para Meta Ads (anúncio pago)

PH pediu a primeira peça pensada desde o início como **anúncio pago**, não post orgânico impulsionado depois — foco na dor do lead, tom bem apelativo. Entregue: [conteudo/roteiros/2026-08-20-o-que-seu-seguro-nao-cobre-anuncio-meta-ads.md](conteudo/roteiros/2026-08-20-o-que-seu-seguro-nao-cobre-anuncio-meta-ads.md).

**Ângulo escolhido:** dor comum aos três núcleos de público ([OQ #5](OPEN-QUESTIONS.md) segue sem resposta) — "você só descobre o que a apólice não cobre no pior momento", com um exemplo rápido por núcleo (carro emprestado que bateu, negócio parado, família sem reserva). Funciona como triagem de topo: alcança os três públicos, qualifica no direct. Se PH quiser testar por produto, o bloco de dor é modular.

**Formato:** roteiro de vídeo (Reels/Stories ad), estrutura clássica Gancho→Dor→Solução→Benefícios→CTA — primeira peça da conta que é venda desde a concepção. Inclui também copy pronta pro Gerenciador de Anúncios (título, texto principal, descrição) e nota de objetivo de campanha sugerido (Mensagens/Direct).

**Gate técnico mantido:** anúncio não abre exceção ao [PADROES §2](PADROES.md) — sem afirmação de cobertura específica, sem número, com a assinatura "condições variam por apólice". Passa pelo corretor antes de gravar, mesmo bloqueio de sempre ([OQ #1](OPEN-QUESTIONS.md) nome + [OQ #2](OPEN-QUESTIONS.md) data de gravação).

**Novo tipo de deliverable:** primeiro cliente da carteira com peça desenhada nativamente pra tráfego pago. Guardado em `conteudo/roteiros/` (não existe pasta própria de anúncios ainda) — revisar se compensa criar `conteudo/anuncios/` caso vire rotina.

---

## 2026-08-10 — Semana 10-14/08: post de segunda pronto + esboços de quarta e sexta

PH pediu o calendário da semana com prioridade no post estático de hoje (segunda), pronto pra mandar pro designer. **Aviso registrado, não aplicado:** existe direção nova (do chefe do PH) de linha temática única por semana por cliente — só entra em vigor a partir de 17/08. Esta semana segue o mix normal (venda + posicionamento + emocional + educativo + prova social + remarketing).

### Segunda 10/08 — produzido

**Tema novo, não do calendário original.** O slot de 10/08 pertencia à peça 4 ("Dá pra contratar seguro pelo app do banco?"), mas essa peça já foi ao ar em 27/07 (antecipada como estreia da conta) — publicar de novo hoje seria duplicar conteúdo de duas semanas atrás. Também evitei reaproveitar "lucros cessantes" (peça 2): o roteiro existe desde 31/07 mas segue sem gravação confirmada, e não fazia sentido lançar uma versão estática do mesmo território antes do Reel sair.

Puxei um tema direto do **banco de temas de dúvida do PDF original** que nunca virou roteiro nem post: *"Seguro residencial cobre o quê além de incêndio?"* Entregue: [conteudo/posts/2026-08-10-seguro-residencial-alem-do-incendio.md](conteudo/posts/2026-08-10-seguro-residencial-alem-do-incendio.md).

**Conteúdo:** card único (mesmo molde da peça 7 "Perfil do seguro") listando o que costuma entrar numa apólice residencial além de incêndio — roubo, dano elétrico, vendaval, vazamento — sempre com a condicional "dependendo do que foi contratado". CTA: **salva** (as três peças mais recentes — 29/07, 03/08, 07/08 — usaram "chama no direct"; troquei pra diversificar a rotação do [PADROES §5](PADROES.md)).

**Gate técnico:** a peça afirma o que costuma estar incluso numa apólice residencial (mesmo com ressalva em cada item) — **precisa do olhar do corretor antes de publicar**, mesmo sem citar seguradora, valor ou percentual. Sinalizado nas Observações do arquivo.

**Decisão sinalizada, não resolvida sozinho — mix da semana:** quarta e sexta também são peças de Mitos/educativo no calendário original (Franquia e "o que o auto não cobre"), o que deixa a semana com 3 peças do mesmo pilar em vez de mix variado. Diversifiquei pelo **ramo** (residencial hoje × auto na quarta e na sexta) em vez de pelo pilar, já que emocional, prova e institucional foram usados nos dias 03, 04 e 09/08. PH pode preferir trocar uma das três por outro ângulo — sinalizado no arquivo do post.

### Quarta 12/08 — esboço (peça 5 do calendário, Reel P2 Mitos)

**Tema:** Franquia do seguro. **Gancho de tela:** "Bateu o carro e ainda teve que PAGAR? Isso tem nome." Roteiro-base já existe no PDF (Dia 3) e a linguagem já nasce majoritariamente segura ("varia de acordo com o plano"), mas ainda passa pelo ajuste/validação do [PADROES §2](PADROES.md) e do corretor antes de gravar — nunca foi escrito nem gravado até aqui.

**Por que encaixa no mix:** reforça a aposta 1 da [estratégia de agosto](estrategia/2026-08.md) (Reels só na quarta), tema pedido pelo próprio cliente, e franquia é — segundo o PDF — a dúvida mais universal do seguro auto, com alta retenção e compartilhamento.

🔴 **Bloqueio real, não contornado:** quem grava e quando segue sem resposta ([OQ #2](OPEN-QUESTIONS.md)). Não presumi gravação marcada. Duas rotas pra PH escolher até terça:
- **(a) Escrever o roteiro completo agora**, pronto pra entrar na fila assim que a sessão em lote for marcada — mesmo tratamento já dado à peça 2 (lucros cessantes). Recomendado: custo baixo, roteiro-base do PDF já existe.
- **(b) Se quarta precisar sair sem gravação**, cai pra estático de reserva com o mesmo tema (mito da franquia), no molde já validado das peças "Perfil do seguro" e "Seguro residencial" de hoje.

### Sexta 14/08 — esboço (peça 6 do calendário, Carrossel P2 Mitos)

**Tema:** "O que o seguro auto NÃO cobre." Convertido de Reel pra carrossel na correção de 31/07 ("atlas não é dia de reels"). Conteúdo-base do PDF (Dia 5): dirigir alcoolizado, emprestar o carro pra quem não está na apólice em certos casos, usar carro particular pra trabalho de app sem avisar — cada situação com a ressalva de que depende do contrato e da apólice.

**Por que encaixa no mix:** fecha a semana com peça de alto potencial de salvamento/compartilhamento (formato lista, uma situação por slide), sem depender de nenhum bloqueio de produção — não precisa do corretor em vídeo, só da validação técnica de conteúdo antes de publicar ([PADROES §2](PADROES.md)).

**Bloqueio:** nenhum de produção. Só falta a validação técnica do corretor no roteiro antes de ir pro designer, mesmo gate de sempre.

---

## 2026-08-06 — Post de sexta 07/08: peça 3 do calendário ("Você conhece a Atlas?")

PH pediu o post de sexta-feira (07/08). Sexta é o slot padrão de carrossel/venda da casa, e a estratégia já mapeava exatamente essa data como a **peça 3** (P4 Institucional, Carrossel, "Você conhece a Atlas?") — produzi a peça mapeada, sem reagendamento. Entregue: [conteudo/posts/2026-08-07-voce-conhece-a-atlas.md](conteudo/posts/2026-08-07-voce-conhece-a-atlas.md).

**Conteúdo:** 4 slides — provocação (quem só conhece a Atlas pelos vídeos de seguro auto) → os 4 ramos que a corretora atende (auto, vida, residencial, empresarial com lucro cessante) → por que multi-seguradora (compara entre parceiras, sem citar nenhuma pelo nome — [OQ #10](OPEN-QUESTIONS.md) segue aberto) → atendimento 100% digital pro Brasil inteiro + CTA.

**Duas decisões sinalizadas, não resolvidas sozinho:**
1. **A peça pressupõe a peça 1 (apresentação do corretor) já ter ido ao ar** ("pessoa primeiro, empresa depois", conforme [estratégia §4](estrategia/2026-08.md)) — mas a peça 1 segue parqueada, sem nome do corretor nem gravação ([OQ #1](OPEN-QUESTIONS.md)/[#2](OPEN-QUESTIONS.md)). Produzi assim mesmo por ser peça 100% institucional (fala em nome da empresa, não do corretor), mesmo padrão já usado nas peças 4 e 10.
2. **CTA trocado.** A estratégia sugeria "Faça sua cotação: link na bio"; troquei pra "chama no direct" porque o canal de atendimento do CTA segue pendência aberta ([OQ #4](OPEN-QUESTIONS.md)) — não sabemos se o Linktree está ativo nem quem responde por ele. Direct já é canal validado nas peças anteriores.

**Gate técnico:** peça não afirma cobertura de nenhum ramo específico, só lista o que a Atlas trabalha (fato confirmado no [context.md](context.md)) — passa limpa pelo [PADROES §2](PADROES.md). Vale o corretor bater o olho antes de ir ao ar por ser institucional de empresa inteira.

**Pendências que seguem abertas, sem bloquear esta peça:** nome do corretor (OQ #1), quem grava (OQ #2), canal de CTA definitivo (OQ #4).

---

## 2026-08-04 — Homenagem de Dia dos Pais

Ação da Lone em vários clientes da carteira, todos publicando no dia exato do Dia dos Pais (09/08/2026, domingo). Peça 100% emocional/institucional — sem preço, oferta, cobertura ou CTA de venda. Ângulo escolhido: o instinto de proteção como traço paterno ("pensar no que pode dar errado antes de qualquer um perceber o risco"), ecoando o posicionamento da Atlas ("explica antes de você precisar") sem citar seguro específico — passa limpo pelo gate técnico do corretor por não afirmar nada sobre cobertura. Entregue: conteudo/posts/2026-08-09-feliz-dia-dos-pais.md (peça removida na limpeza de 2026-08-24).

---

## 2026-08-04 — Peça extra: "Do que você mais tem medo?" (adaptação de referência de Pinterest)

PH trouxe uma referência de post do Pinterest (@yampaoficial, "Finanças para empresas") — formato de comparação em 2 painéis, "medo bobo vs. medo real do nicho", com humor e humanização — pedindo pra adaptar pra Atlas.

Pra Atlas, adaptei pro medo de "bater o carro numa estrada vazia sem seguro" contra um medo bobo genérico (bungee jump) — peça passa limpa pelo gate técnico do corretor porque não afirma cobertura, só nomeia o medo de estar desprotegido. Entregue: [conteudo/posts/2026-08-04-do-que-voce-mais-tem-medo.md](conteudo/posts/2026-08-04-do-que-voce-mais-tem-medo.md).

**Sem slot no calendário de agosto** — os 12 já estão todos com pauta própria. Fica como peça extra, sugerida pro buffer de 31/08 ou como bônus fora da grade, a critério de PH.

---

## 2026-07-31 (3) — Correção de PH: "atlas não é dia de reels" — calendário revisado

PH cortou a exceção do calendário de agosto que colocava Reel em segunda e sexta (03, 21, 28/08) — Atlas segue o padrão puro da casa, vídeo só na quarta. Apliquei em [estratégia §2 e §4](estrategia/2026-08.md): peças 9 (21/08) e 12 (28/08) convertidas de Reel pra Carrossel (formato de sexta); peça 1 já estava resolvida como estático; buffer de 31/08 deixou de assumir "Reel nº 8".

**Formato do mês, revisado:** 4 Reels (33%, só quarta) · 4 carrosséis (33%) · 4 estáticos (33%) — era 7/2/3.

🔴 **Tensão sinalizada, não resolvida sozinho:** a meta pactuada no plano de entrada era 8 Reels em 30 dias. Com Reel só na quarta, agosto comporta 4. Registrado no §2 e §8 da estratégia — preciso que PH decida entre aceitar a meta menor, dobrar Reel nalguma quarta, ou estender a meta pra setembro.

---

## 2026-07-31 (2) — Post de segunda 03/08: peça 10 antecipada (bastidor de atendimento)

PH pediu posts pros clientes pro dia 03/08. A peça 1 (Reel "Quem responde aqui") segue parqueada — nome do corretor e gravação ainda não resolvidos ([OQ #1](OPEN-QUESTIONS.md)/[#2](OPEN-QUESTIONS.md)). Puxei a **peça 10** ("Bastidor — como funciona um atendimento aqui", P3 Prova, originalmente 24/08) pra ocupar o slot — mesmo pilar da peça 1, mesmo objetivo (instalar confiança antes de vender), sem depender de rosto nem gravação. Entregue: [conteudo/posts/2026-08-03-como-funciona-um-atendimento-aqui.md](conteudo/posts/2026-08-03-como-funciona-um-atendimento-aqui.md). Nota da substituição registrada em [estratégia §4](estrategia/2026-08.md).

**Gate técnico:** peça descreve só o processo de atendimento (comparar seguradoras, explicar sem juridiquês), sem afirmar cobertura — passa limpa pelo [PADROES §2](PADROES.md).

**Pendência que segue:** quando 24/08 chegar, esse slot original precisa de pauta nova de P3 (ou recebe a peça 1, se o corretor/gravação destravarem antes).

---

## 2026-07-29 — Pauta nova sugerida pela dona da Atlas: vídeo de oficinas/concessionária + BYD

PH repassou feedback direto da dona da Atlas: ideia de vídeo mostrando o benefício de fechar seguro com a Atlas — cliente pode levar o veículo na concessionária da marca dele, com destaque pra **BYD/elétricos**, que precisam de mão de obra qualificada. Registrado na íntegra em [referencias/2026-07-29-feedback-video-oficinas-byd.md](referencias/2026-07-29-feedback-video-oficinas-byd.md).

**Não virou roteiro ainda.** É afirmação de cobertura (rede referenciada varia por seguradora/plano) — passa pelo gate do corretor ([PADROES §2](PADROES.md)) antes de qualquer coisa ir ao ar, e falta saber quais marcas exatamente têm essa rede e se dá pra gravar num local real. Abri [OQ #15](OPEN-QUESTIONS.md) com os pontos que faltam. Adicionado como ângulo do Pilar P4 em [context.md](context.md).

**Sem slot no calendário de agosto** (12 peças já fechadas + buffer de 31/08 reservado pra pergunta da caixinha de dúvidas). Candidato pro buffer, se o corretor validar a tempo, ou pauta de setembro.

**Atualização no mesmo dia — PH confirmou que dá pra escrever o roteiro.** "Mostrando as oficinas" é a equipe da Lone indo até a concessionária filmar, não um pedido genérico — a gravação no local está prevista. PH também corrigiu escopo: **o roteiro não deve opinar sobre take/ângulo/plano de câmera** — isso é decisão da equipe de produção. Escrevi o roteiro só com fala e estrutura, sem instrução de câmera: [conteudo/roteiros/2026-07-29-oficina-concessionaria-byd.md](conteudo/roteiros/2026-07-29-oficina-concessionaria-byd.md). Segue com linguagem condicional nos pontos que dependem do corretor confirmar (rede referenciada por apólice/seguradora, marcas além da BYD) — gate do [PADROES §2](PADROES.md) segue aberto antes de gravar.

---

## 2026-07-29 (3) — Estático "Perfil do seguro: por que mentir sai caro" (peça 7 antecipada)

PH pediu "um estático da Atlas, não precisa ser dessa premissa" — deixando claro que não era pra seguir a ideia de oficina/concessionária/BYD ainda em aberto. Escolhi a **peça 7** do calendário de agosto (originalmente 17/08, P2 Mitos), antecipada por ser card de frase forte 100% tipográfico — não depende do nome do corretor nem de gravação, os dois gargalos que travam o mês. Entregue: [conteudo/posts/2026-07-29-perfil-do-seguro-mentir-sai-caro.md](conteudo/posts/2026-07-29-perfil-do-seguro-mentir-sai-caro.md).

**Gate técnico aplicado:** a peça afirma que perfil divergente pode reduzir/negar indenização — usei linguagem condicional ("pode ser reduzida ou negada, dependendo da apólice") em vez de afirmação seca. Segue precisando do olhar do corretor antes de publicar, mesmo sem gravação envolvida.

---

## 2026-07-31 — Roteiro da peça 2 escrito: "lucros cessantes" (dentro da sequência de produção prevista)

PH pediu roteiro de vídeo pra hoje. Escrevi a **peça 2** do calendário de agosto (05/08, Reel de dúvida "lucros cessantes") a partir do roteiro do PDF, com o ajuste de linguagem obrigatório do [PADROES §2](PADROES.md) aplicado duas vezes na fala. Entregue: [conteudo/roteiros/2026-07-31-lucros-cessantes.md](conteudo/roteiros/2026-07-31-lucros-cessantes.md).

**Isso bate com a própria sequência de produção da estratégia** ([estratégia §9](estrategia/2026-08.md)): "29–31/07: roteiros das peças 1, 2 e 5 escritos e validados pelo corretor". A peça 1 já existia (parqueada); esta é a peça 2.

**Sinalizei uma tensão de sequenciamento, não resolvi sozinho:** a estratégia diz que a peça 1 (apresentação) deveria abrir a conta antes de qualquer dúvida técnica — "sem ela as onze seguintes são um perfil anônimo dando aula". Como as duas seguem parqueadas pelo mesmo motivo (nome do corretor + gravação não marcada), deixei registrado no roteiro que a ordem final (1→2, ou aceitar a inversão) é decisão de PH, não algo que eu deveria decidir sozinho.

**Não precisa do nome do corretor no texto** — diferente da peça 1, esta não é autoapresentação, então não depende do placeholder `[NOME DO CORRETOR]`. A gravação em si segue dependendo da mesma pessoa e sessão em lote.

---

## 2026-07-27 (2) — Estreia trocada de Reel pra estático: peça 4 antecipada em vez da peça 1

PH pediu post pra hoje (segunda 27/07). Primeira tentativa: antecipar a **peça 1** da estratégia de agosto (Reel "Quem responde aqui", corretor se apresentando). Escrevi o roteiro completo — [conteudo/roteiros/2026-07-27-quem-responde-aqui.md](conteudo/roteiros/2026-07-27-quem-responde-aqui.md) — com estrutura adaptada (Gancho→Apresentação→Motivo→Convite, já que a peça não resolve dor nenhuma) e com `[NOME DO CORRETOR]`, `[TEMPO DE ESTRADA]` e `[MOTIVO PESSOAL]` como placeholders explícitos, porque **nenhum desses três fatos está no BRIEFING** ([OQ #1](OPEN-QUESTIONS.md), ainda 🔴) — não é dado pra Lone inventar.

**No mesmo dia, PH corrigiu:** o post de hoje precisa ser **estático**, não Reel. Como o roteiro de vídeo depende do nome do corretor E de gravação marcada (nenhum dos dois resolvido), ele **fica parqueado** pra quando esses dois pontos fecharem — não descartado.

**No lugar, antecipei a peça 4** ("Dá pra contratar seguro pelo app do banco? Por que passar por um corretor?", Pilar Institucional, Estático, originalmente 10/08): [conteudo/posts/2026-07-27-corretor-vs-app-banco.md](conteudo/posts/2026-07-27-corretor-vs-app-banco.md). Escolhida porque fala em nome da **agência**, não do corretor individual — não depende de nome, rosto nem gravação, e portanto não tem nenhuma pendência bloqueante em cima.

**Cuidado com o anti-padrão que já existia na conta:** o diagnóstico apontava "card estático levantando dúvida [sem responder]" como o vício do feed antigo. Esta peça evita repetir isso — levanta a objeção real (o app do banco) e **responde por completo**, na arte e na legenda, em vez de deixar a dúvida solta.

**Gate técnico:** a peça não afirma cobertura específica nem número — é comparação institucional app×corretor — então passa limpa pelo [PADROES §2](PADROES.md). Mesmo assim, deixei registrado no checklist da peça que vale o corretor bater o olho antes de publicar, por ser a estreia da conta.

**Pendência que segue:** a peça 1 (Reel de apresentação) ainda precisa do nome do corretor + gravação marcada pra sair do parque — reforça a urgência do OQ #1 e #2.

**Ajuste de formato (mesmo dia):** PH pediu carrossel de 2-3 slides em vez de estático de 1 arte só. Reestruturado em 3 slides — capa com a objeção sem resposta (gancho de swipe) → contraste app×corretor → diferencial do dia ruim + CTA. Resposta completa segue dentro da mesma peça, só distribuída — não é o anti-padrão de "dúvida sem resposta" da conta antiga.

---

## 2026-07-27 — Onboarding + estratégia de agosto/2026

Cliente novo: **Atlas Corretora de Seguros** (@__atlas.corretora — dois underscores) — corretora multi-seguradora **100% digital**, atendendo todo o Brasil. Vida, auto, residencial e empresarial com lucros cessantes. 172 seguidores, 181 publicações.

**Material de entrada:** PDF de 6 páginas produzido pela própria Lone (diagnóstico + plano de conteúdo, levantamento em 26/07/2026), repassado por PH. Transcrito em [referencias/2026-07-26-diagnostico-plano-lone.md](referencias/2026-07-26-diagnostico-plano-lone.md).

### O diagnóstico em três números

**172 seguidores** · **87% do feed é estático** com mediana de **2 curtidas** (52 de 60 na amostra, várias em zero) · **5 Reels fazendo 3.876 views de média**, com pico de 16.562.

O cliente pediu vídeo de dúvida no estilo do @danibarbizan e mandou também @chammah.seguralta como referência de copy. **O pedido dele bate exatamente com o que o dado da conta mostra** — o que faltava era virar execução.

### Criado

Estrutura padrão em [clients/atlas-corretora/](.) — [BRIEFING.md](BRIEFING.md), [context.md](context.md) v1.0 (3 núcleos de público inferidos, 4 pilares, voz), [PADROES.md](PADROES.md) v1.0, [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md) (5 bloqueantes + 5 importantes + 4 calibrações) e a [estratégia de agosto](estrategia/2026-08.md).

### A estratégia de agosto — o que decidi e por quê

**12 peças, Seg/Qua/Sex**, com **7 Reels (58%)**, 2 carrosséis e 3 estáticos — contra 8% / 5% / 87% de hoje. Pilares: Dúvidas 42% · Mitos 25% · Prova 17% · Institucional 17%, batendo o alvo do PDF.

**Três apostas:**

1. **Vídeo de 8% pra 58%.** Única alavanca com evidência na conta.
2. **Lucros cessantes é o território livre** — e essa é a aposta que o PDF não fez explicitamente. Franquia e "o que não cobre" são bons temas disputados por milhares de corretores; lucro cessante quase ninguém explica, é o maior ticket da lista, e o cliente já pediu o tema. Por isso abre a série de dúvidas em 05/08, em vez de esperar a quarta semana.
3. **O rosto antes do produto.** Conta de 172 seguidores não tem autoridade emprestada. O mês abre com o corretor se apresentando (03/08) e ele aparece em 7 das 12 peças.

**Cadência reconciliada:** o PDF propunha 6 publicações em 2 semanas numerando "Dia 1/3/5/8/10/12" — que é **exatamente Seg/Qua/Sex**. Diferente do BodySkin, aqui não houve conflito com o playbook: adotei 12/mês e absorvi os 6 roteiros prontos nos slots.

**Exceção declarada ao playbook:** Reel em segunda e sexta (03, 21 e 28/08), não só na quarta. Justificativa: o pivô pedido pelo cliente, o dado da conta e a meta de **8 Reels em 30 dias** que veio do próprio plano de entrada. O buffer de 31/08 existe pra ser o oitavo Reel, com tema vindo da caixinha de dúvidas — nasce da palavra que o público usou.

### ⚠️ O que acrescentei ao material de entrada

**1. Gate técnico do corretor.** O PDF registrava, só nas limitações, que os roteiros simplificam regras de seguro e que tudo varia por apólice. Virou processo no [PADROES §2](PADROES.md): **todo roteiro que afirme cobertura passa pelo corretor antes de gravar** — depois de gravado, corrigir custa regravação. Mesmo padrão de gate da CIIL e da BodySkin.

Junto veio a revisão dos roteiros prontos, com **cinco ajustes de linguagem** que eu não deixaria ir ao ar:
- "ele cobre justamente o que você deixou de faturar" → precisa do "dentro do que a apólice prevê"
- "o seguro paga? Na maioria dos casos, sim" → a resposta abre em "depende da sua apólice"
- "sai mais em conta do que perder o carro inteiro" → comparação de preço sai
- "a gente compara **as melhores** seguradoras" → superlativo comparativo sai
- todo Reel ganha a assinatura verbal **"condições variam por apólice, chama que eu confiro a sua"** — resolve o gate de uma vez e, repetida, vira marca do corretor

**2. Regra de prova e dado de cliente.** Caso de sinistro carrega dado sensível. Nome, imagem, print e documento só com autorização por escrito.

**3. Checagem obrigatória antes de publicar.** Nasceu de um erro real registrado no PDF: uma publicação foi ao ar começando em *"Aqui estão algumas opções de legendas para a imagem da Atlas Corretora..."* — rascunho de IA publicado num negócio que vende confiança. Virou checklist de 30 segundos no [PADROES §1](PADROES.md).

### O que este cliente tem de diferente dos outros da carteira

- **Chega com marca pronta e boa** (azul-marinho, serifada, monograma "A", escudo). Não há kit a criar, há kit a **aplicar em vídeo**. É o oposto do BodySkin.
- **Atende o Brasil inteiro, remoto.** Cai a âncora regional que vale pra todos os outros clientes da Lone — sem hashtag de Araruama, sem referência de Região dos Lagos.
- **Já tem rosto disponível.** O corretor aparece em posts com a camisa da Atlas, que é justamente o insumo que o formato exige.

### Bloqueantes pra começar a produzir

🔴 **quem grava e quando** (7 Reels = 2 sessões em lote; é o gargalo do mês inteiro) · 🔴 nome e identificação do corretor (SUSEP nas peças?) · 🔴 validação técnica dos roteiros antes de gravar · 🔴 canal de atendimento no CTA (direct, WhatsApp ou link) · 🔴 público prioritário (o PDF não define avatar — auto tem volume, lucros cessantes tem margem) · 🟡 acesso ao Insights, sem o qual o mês fecha sem prova · 🟡 plano contratado.

**Próximo passo:** PH valida o calendário → manda as pendências 🔴 pro cliente → com a gravação marcada, os 12 roteiros e posts viram arquivos em `conteudo/`.
