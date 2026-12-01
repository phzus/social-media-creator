# Calendário de varejo com posts substitutos

**Origem:** PH, 01/12/2026. Alguns clientes de varejo mudam preço o tempo todo e não dá pra planejar o mês inteiro com oferta: Casas Rio Bahia, Dijana, Maicom Minerais, Império Material de Construção, Araruama Tintas e Bazar Ribeiro. Pra eles, o mês sai num **calendário mais simples**, com **post substituto pronto** pra qualquer dia em que o preço não chegar. O cliente nunca fica sem post.
Também serve pros clientes com planejamento incompleto.

Não substitui o [workflow v2](../workflow-planejamento-mensal.md) (portões, documento com prévia): é a versão enxuta pra varejo.

## Estrutura do arquivo `clients/<slug>/estrategia/YYYY-MM.md`

1. **Ficha curta:** o que vende, condição de pagamento de sempre, quem grava, janela de compra do mês ([[venda-tem-janela-de-compra]]), datas.
2. **Calendário seg/qua/sex**, uma linha por dia:

   | Data | Formato | Tipo | Peça | Depende de preço? | Prazo do preço | Se o preço não vier |
   |---|---|---|---|---|---|---|
   | sex 04 | estático | oferta | Vitrine de [categoria] | sim | qua 02, 15h | Substituto S1 |
   | seg 07 | estático | sem preço | Dica/dor de [produto] | não | — | — |

   - **Prazo do preço:** dois dias úteis antes, até 15h (1 dia útil do designer + margem).
   - Peça de oferta já sai **escrita com [PREÇO]**, pronta pra preencher.
   - Pelo menos **metade do mês não depende de preço**.
3. **Banco de substitutos:** 5 a 6 posts **prontos** (copy + legenda + brief), sem preço e sem data presa a um dia, que entram em qualquer slot. Usado um, ele sai do banco.
4. **Roteiros das quartas** no [padrão do anúncio vencedor](../padrao-anuncio-mensagem-vencedor.md), com a versão sem preço.

## Selos de preço (PH, 01/12: "os posts que não dependem de preço são sinalizados?")

Toda peça abre com um selo logo abaixo do título, e o calendário traz um resumo "Status de preço" no topo:

| Selo | Quer dizer |
|---|---|
| `> 🟢 **SEM PREÇO**` | Pode ir pro designer agora |
| `> 🔵 **PREÇO DO SITE (data)**` | Preço tirado do site da loja; pode ir pro designer, com "Valores sujeitos a confirmação na loja" |
| `> 🟡 **DEPENDE DE PREÇO** — prazo · se não vier` | Espera a loja; o substituto já está indicado |
| `> 🎬 **VÍDEO · preço opcional**` | Grava/monta já; o preço entra na tela se chegar |

## Onde achar preço antes de pedir
1. **Site da loja** (quando a Lone fez): o catálogo fica em `dados.js`. Bruno das Tintas: brunodastintas.com · Araruama Tintas: araruama-tintas.vercel.app. Salvar um retrato em `clients/<slug>/referencias/YYYY-MM-DD-precos-do-site.md`, com a data informada no arquivo.
2. Tabela/cartaz/encarte da `~/Downloads` e do Drive.
3. Só então pedir à loja, com prazo.

## Formatos de substituto (sem preço, com cara de época)

| Formato | Como funciona | Referência |
|---|---|---|
| **A carta está chegando** | Mão de Papai Noel (luva branca) segurando um cartão/envelope: "O Natal tá chegando… e as ofertas da [loja] também!". Teaser que dá tempo pro preço chegar. **A oferta precisa vir depois.** | [carta](../referencias-pinterest/natal-2026/carta-do-papai-noel-esta-chegando.png) |
| **"Assim ó de…"** | Mão fazendo o gesto de "quase" (polegar e indicador quase encostando): "Você tá assim ó de [passar o Natal com a parede descascada]". Humor que entra pela dor. A mão muda por cliente: luva de pedreiro, mão suja de tinta, pata de cachorro ou gato (WT, VR). | [mão peluda](../referencias-pinterest/natal-2026/assim-o-de-perder-mao-peluda.png) |
| **Vitrine sem preço** | Produto real + "Tem na [loja]" + CTA "chama no WhatsApp e pergunta o preço do dia" | — |
| **Quanto falta pra [data]** | Contagem que vira dor de obra/casa ("Faltam 3 semanas pro Natal. A garagem fica pronta?") | — |
| **Dica do calor/verão** | Educativo curto com produto, ligado ao clima do mês | — |
| **Horário de festas** | Utilidade (feed só se a conta não tiver stories) | — |

⚠️ **Na arte "Assim ó":** usar o **gesto**, não o personagem. O Grinch é personagem protegido (Dr. Seuss/Universal), e a mão peluda verde da referência é ele. Mão de pintor, luva de obra ou pata resolvem e ficam com a cara do cliente.

## Regras que continuam valendo
- Janela de compra: venda pesada antes do Natal; 21 a 24/12 é reposição; 25 é homenagem; 28 a 31 só se o nicho compra (piso e tinta pra virada, não).
- Isolamento entre as lojas de tinta (Bruno × Araruama) e entre lojas de material da mesma região.
- Feriado não empurra post pra terça.
- **Variedade se confere no lote:** o mesmo formato substituto não sai no mesmo dia pra dois clientes.
