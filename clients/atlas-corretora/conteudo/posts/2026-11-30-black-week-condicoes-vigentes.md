# Estático — Black Week da Tokio Marine, só com as condições que seguem valendo (refação da arte no ar)

**Cliente:** atlas-corretora · **Data:** a partir de seg 30/11/2026, serve até sáb 05/12 (o Residencial acaba dom 06/12) · **Formato:** estático 4:5 + 9:16 pra stories
**Objetivo:** cotação pelo direct. BOFU.
**Base:** arte que a Atlas já publicou ("SEGURO TAMBÉM TEM BLACK FRIDAY!", grade 2×2, fundo preto-azulado, CTA azul). Pedido de PH (30/11): refazer a copy só com as promoções que continuam.
**Fonte:** [mensagem da Tokio Marine](../../referencias/2026-11-23-black-week-tokio-marine.md) · [PADROES §12](../../PADROES.md)
**Status:** v1.1 (validador-copy, 30/11)

## O que mudou em relação à arte no ar

| Na arte publicada | Situação em 30/11 | Na refação |
|---|---|---|
| Seguro Auto até 10% OFF | ❌ **Vencido.** Valia de 23 a 29/11 | Sai |
| Seguro Residencial até 50% OFF | ✅ Vale até **dom 06/12** | Vira o destaque, com a data |
| Seguro Viagem 60% OFF | ✅ Sem data ("por tempo limitado") | Fica |
| Seguro Empresarial **até 50% OFF** | 🔴 **Número errado na arte.** A Tokio Marine mandou **até 15% OFF** | Fica, corrigido pra **até 15% OFF** |
| "SEGURO TAMBÉM TEM BLACK FRIDAY!" | A Black Friday foi 27/11. A campanha da seguradora é a Black Week (23/11 a 06/12) | "BLACK FRIDAY" vira "BLACK WEEK" |

## Copy da arte

**Kicker:** BLACK WEEK DA TOKIO MARINE

**Headline:**
> **SEGURO TAMBÉM TEM BLACK WEEK!**

**Linha de apoio:** CONDIÇÕES DA TOKIO MARINE PRA COTAR PELA ATLAS:

**Bloco principal (largura inteira, no lugar de Auto + Residencial):**
> SEGURO RESIDENCIAL
> **até 50% OFF**
> SÓ ATÉ DOMINGO, 06/12

**Dois blocos menores (na linha de baixo, onde estão hoje):**
> SEGURO VIAGEM · **60% OFF**
> SEGURO EMPRESARIAL · **até 15% OFF**

**CTA (o da arte, mantido):** SOLICITE SUA COTAÇÃO PELO DIRECT!

**Pequeno:** Promoção da Tokio Marine, por tempo limitado. Descontos e condições variam conforme o perfil e a apólice.

### Headline alternativa (se PH quiser o Residencial na frente de tudo)

> **RESIDENCIAL TOKIO MARINE COM ATÉ 50% OFF: VALE ATÉ DOMINGO, 06/12!**

Nesse caso, Viagem e Empresarial descem pra uma linha só, embaixo do bloco da casa.

## Legenda

> A Black Week da Tokio Marine tem estas condições, e você cota pela Atlas:
>
> • Residencial: até 50% OFF, válido até domingo, 06/12
> • Viagem: 60% OFF
> • Empresarial: até 15% OFF
>
> Também têm desconto (só os ramos que o corretor confirmar que a Atlas cota):
>
> • Placas solares e equipamentos: até 30% OFF
> • Riscos de engenharia e responsabilidade civil de obras: até 30% OFF
> • Ataque digital (cyber): 25% OFF
> • Responsabilidade profissional: 25% OFF (saúde: 15% OFF)
> • Responsabilidade civil de operações, eventos, prestação de serviços, ambiental e transportes: 15% OFF
>
> Chama no direct e diz o que você quer proteger. A gente confere a sua condição e manda a cotação por mensagem, de qualquer lugar do Brasil.
>
> Promoção da Tokio Marine, por tempo limitado. Descontos e condições variam conforme o perfil e a apólice.
>
> #BlackWeek #SeguroResidencial #SeguroViagem #SeguroEmpresarial #CorretoraDeSeguros

## Stories (1 tela)

> **SEGURO RESIDENCIAL TOKIO MARINE COM ATÉ 50% OFF**
> Só até domingo, 06/12 · Viagem 60% OFF · Empresarial até 15% OFF
> **Responde aqui e pede a sua cotação.**
> *Promoção da Tokio Marine. Condições variam conforme o perfil e a apólice.*

Na sexta 04/12 ou no sábado 05/12, um stories só do Residencial: **"RESIDENCIAL TOKIO MARINE COM ATÉ 50% OFF: ACABA DOMINGO, 06/12!"**, com a mesma ressalva.

## Brief pro designer

- **Aproveitar a arte publicada:** logo, fundo, tipografia serif da headline, tarja preta dos percentuais e botão azul do CTA continuam iguais. Muda só o texto e a grade.
- **Grade nova:** em cima, um bloco de largura inteira pro Residencial (foto da casinha com a chave, que já está na arte), com "SÓ ATÉ DOMINGO, 06/12" logo abaixo do percentual. Embaixo, Viagem e Empresarial lado a lado, com as fotos que já estão na arte.
- **A foto do Auto sai.**
- O "até" fica legível, com pelo menos metade da altura do número.
- **Empresarial: conferir que o número é 15%.** Na arte no ar está 50%.
- Textos dentro dos ~1012 px centrais (grid 3:4).

## Checagem

- **Validador-copy (30/11), aplicado na v1.1:** a headline v1.0 era "A BLACK DO SEGURO AINDA ESTÁ VALENDO!", com apoio "OS DESCONTOS QUE CONTINUAM". As duas afirmavam vigência que a fonte só garante pro Residencial, e foram trocadas. O nome da Tokio Marine passou a ir junto do número na headline alternativa e no stories. O "E tem mais:" da legenda saiu. A parte "também têm desconto" ficou condicionada ao corretor.

- Condições batem com a mensagem da Tokio Marine e o PADROES §12. Data só no Residencial, o único ramo com prazo. Viagem e Empresarial vão sem data, cobertos pelo "por tempo limitado" da ressalva.
- "Até" acompanha o número onde a seguradora escreveu. O Viagem vai sem "até", como veio.
- Sem renovação, cupom ou "de/por" (PADROES §12).
- **Datas de 30/11 e 01/12:** Cyber Monday, Dia do Evangélico e Dia do Teólogo (30/11), e Dia Mundial de Luta contra a Aids (01/12). Todas descartadas, sem ponte com a oferta.

## Pendências

- 🔴 **Arte no ar com Empresarial "até 50% OFF".** A Tokio Marine mandou até 15%. É anúncio de desconto com número maior que o real: corrigir ou arquivar a arte publicada, não só subir a nova.
- 🟡 **Corretor, antes de publicar:** Viagem e Empresarial continuam valendo? A Tokio Marine não deu data de fim.
- 🟡 Atlas cota os ramos de responsabilidade civil e profissional e o ataque digital (OQ #12)? Se não cotar, essa parte sai da legenda. O Viagem fica, porque já estava na arte que a cliente publicou.
