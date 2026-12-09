"""Documento do cliente: planejamento de dezembro da Max, sem prévia de feed e sem artes (PH, 09/12/2026).
Uso: python3 gerar-doc.py  →  ../2026-12-09-planejamento-dezembro.html e .pdf (Chrome headless)."""
import base64, html, pathlib, subprocess

AQUI = pathlib.Path(__file__).resolve().parent
RAIZ = AQUI.parents[3]
SAIDA = AQUI.parent / "2026-12-09-planejamento-dezembro"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
lone = base64.b64encode((RAIZ / "shared/identidade-lone/lone-midia-logo-azul-preto.png").read_bytes()).decode()

FECHO = ("Cabo Frio: R. Visconde do Rio Branco, 350, São Cristóvão · WhatsApp (22) 99856-6220\n"
         "Unamar: Av. Independência, 6368, próx. à Madeireira Marbel · WhatsApp (22) 98811-2957\n"
         "Max Contabilidade · desde 1996")

SEMANAS = [
    ("07 a 11/12", "O imposto novo, regime por regime", "07 · Arte: o que muda em 1º de janeiro", "09 · sem post", "11 · Carrossel"),
    ("14 a 18/12", "Últimos dias pra rever a escolha do Simples", "14 · Arte: Cabo Frio e Unamar", "16 · Vídeo animado: faltam 4 dias", "18 · Arte: até domingo, 20/12"),
    ("21 a 25/12", "Sorveteria e restaurante na temporada", "21 · Arte: sorvete saiu da substituição tributária", "23 · Vídeo animado: a gorjeta muda em 1º/01", "25 · sem post (Natal)"),
    ("28 a 30/12", "Pousada e franquia: a conta de 2027", "28 · Carrossel: pousada no Simples", "30 · Vídeo animado: franquia, o royalty não abate", "—"),
]

# (data, dia, formato, título, objetivo, rótulo do bloco, linhas do bloco, legenda)
PECAS = [
 ("11/12", "sexta", "Carrossel", "O que muda no imposto da sua empresa em 1º de janeiro",
  "Mostrar o que a CBS muda em cada regime e levar o empresário a mandar o regime dele.",
  "Slides", [
   "<b>O QUE MUDA NO IMPOSTO DA SUA EMPRESA EM 1º DE JANEIRO</b><br>PIS e Cofins saem e entra a CBS (contribuição que substitui os dois). O efeito na guia muda de regime pra regime.",
   "<b>SIMPLES NACIONAL</b><br>A guia continua sendo o DAS. A parte que hoje é PIS e Cofins vira CBS, dentro da mesma guia. A exceção é quem escolheu pagar IBS e CBS fora do DAS no 1º semestre de 2027: essa escolha pode ser cancelada até 20 de dezembro.",
   "<b>LUCRO PRESUMIDO</b><br>Hoje o PIS e a Cofins saem do faturamento, sem descontar nada do que a empresa comprou. Com a CBS, o imposto que veio nas compras com nota abate o que a empresa deve. IRPJ e CSLL continuam no Presumido.",
   "<b>LUCRO REAL</b><br>O crédito nas compras continua, agora na CBS, com nota eletrônica e imposto pago na outra ponta. O crédito de PIS e Cofins que sobrar de 2026 não se perde.",
   "<b>CADA REGIME PEDE UMA CONFERÊNCIA DIFERENTE ANTES DA PRIMEIRA NOTA DE 2027.</b><br>Chama no WhatsApp com o regime da sua empresa e o que ela vende, e a gente mostra o que muda no seu caso."],
  "Em 1º de janeiro de 2027 o PIS e a Cofins saem e entra a CBS, a contribuição que substitui os dois. O que isso muda na guia depende do regime da empresa:\n\n• Simples Nacional: o DAS continua, e a parte do PIS e da Cofins vira CBS dentro dele. Quem escolheu pagar IBS e CBS fora do DAS pode cancelar essa escolha até 20 de dezembro\n• Lucro Presumido: a CBS desconta o imposto que veio nas compras com nota. O imposto de renda e a contribuição sobre o lucro seguem no Presumido\n• Lucro Real: o crédito nas compras segue na CBS, e o crédito de PIS e Cofins que sobrar continua valendo\n\nA alíquota da CBS de 2027 ainda está sendo fixada, então a conta de cada empresa se faz com os números dela, antes da primeira nota do ano.\n\nChama no WhatsApp com o regime da sua empresa e o que ela vende, e a gente mostra o que muda no seu caso."),
]

def bloco(rot, linhas, tipo):
    if tipo == "lista":
        itens = "".join(f"<li>{l}</li>" for l in linhas)
        return f"<b class='r'>{rot}</b><ol>{itens}</ol>"
    return f"<b class='r'>{rot}</b>" + "".join(f"<p>{l}</p>" for l in linhas)

def paras(t):
    return "".join("<p>" + html.escape(p).replace("\n", "<br>") + "</p>" for p in t.split("\n\n"))

def pagina_peca(p):
    data, dia, fmt, tit, obj, rot, linhas, leg = p
    tipo = "lista" if fmt in ("Carrossel", "Vídeo animado") else "texto"
    return f"""<section class="peca"><div class="cab"><span class="d">{data}</span><span class="dia">{dia}</span><span class="f">{fmt}</span></div>
<h2>{tit}</h2><p class="obj">{obj}</p>
<div class="cols"><div>{bloco(rot, linhas, tipo)}</div><div><b class='r'>Legenda</b>{paras(leg)}{paras(FECHO)}</div></div></section>"""

PRECISA = []

def gerar(pecas, precisa):
    sem = "".join(f"<tr><td><b>{s[1]}</b><span>{s[0]}</span></td><td>{s[2]}</td><td>{s[3]}</td><td>{s[4]}</td></tr>" for s in SEMANAS)
    n_art = sum(1 for p in pecas if p[2] == "Arte"); n_car = sum(1 for p in pecas if p[2] == "Carrossel"); n_vid = sum(1 for p in pecas if p[2] == "Vídeo animado")
    lista = "".join(f"<li>{t} <em>até {d}</em></li>" for t, d in precisa)
    doc = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Planejamento de dezembro · Max Contabilidade</title><style>
@page{{size:A4 landscape;margin:0}}
*{{box-sizing:border-box}}body{{margin:0;font:400 10.5pt/1.45 'Avenir Next',sans-serif;color:#1f2a30;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
section{{width:297mm;height:210mm;padding:16mm 18mm;break-after:page;page-break-after:always;overflow:hidden;position:relative}}
section:last-child{{break-after:auto;page-break-after:auto}}
h1,h2{{font-family:Charter,Georgia,serif;font-weight:700;margin:0;letter-spacing:-.01em;line-height:1.05}}
.capa{{background:#f4efe6;display:flex;flex-direction:column;justify-content:center}}
.capa .k{{font:600 10pt 'Avenir Next';letter-spacing:.14em;text-transform:uppercase;color:#7a5a2e}}
.capa h1{{font-size:54pt;margin:6mm 0 5mm;max-width:12em}}.capa h1 i{{font-style:italic;color:#7a5a2e}}
.capa p{{font-size:15pt;max-width:30em;margin:0}}
.capa .uni{{display:flex;gap:16mm;margin-top:12mm;font-size:11pt}}.capa .uni b{{display:block;font-family:Charter,serif;font-size:15pt}}
.capa .lone{{position:absolute;left:18mm;bottom:14mm;height:9mm}}.capa .ver{{position:absolute;right:18mm;bottom:15mm;font-size:9pt;color:#6b6b6b}}
h2{{font-size:26pt;margin-bottom:3mm}}.sub{{font-size:12pt;color:#55606a;max-width:46em;margin:0 0 7mm}}
.tres{{display:grid;grid-template-columns:repeat(3,1fr);gap:10mm;margin-bottom:9mm}}.tres b{{display:block;font:600 9pt 'Avenir Next';letter-spacing:.14em;text-transform:uppercase;color:#7a5a2e}}.tres h3{{font:700 19pt Charter,serif;margin:1mm 0 2mm}}.tres p{{margin:0;color:#3b464e}}
table{{width:100%;border-collapse:collapse;font-size:10pt}}th{{text-align:left;font:600 8.5pt 'Avenir Next';letter-spacing:.12em;text-transform:uppercase;color:#7a5a2e;padding:0 3mm 2mm 0}}
td{{width:23%;border-top:1px solid #ddd3c4;padding:3mm 3mm 3mm 0;vertical-align:top}}td b{{display:block;font:700 12pt Charter,serif}}td span{{color:#6b6b6b;font-size:9pt}}
.peca .cab{{display:flex;gap:4mm;align-items:baseline;margin-bottom:2mm}}.peca .d{{font:700 20pt Charter,serif}}.peca .dia{{color:#6b6b6b}}.peca .f{{font:600 8.5pt 'Avenir Next';letter-spacing:.1em;text-transform:uppercase;background:#efe5d3;color:#6a4a1e;padding:1mm 3mm}}
.peca h2{{font-size:20pt}}.obj{{color:#55606a;margin:0 0 5mm;font-size:11pt}}
.cols{{display:grid;grid-template-columns:1.1fr 1fr;gap:12mm;border-top:1px solid #ddd3c4;padding-top:4mm}}
.r{{display:block;font:600 8.5pt 'Avenir Next';letter-spacing:.14em;text-transform:uppercase;color:#7a5a2e;margin-bottom:2mm}}
.cols p{{margin:0 0 2mm}}.cols ol{{margin:0;padding-left:5mm}}.cols li{{margin-bottom:2mm}}.cols li b,.cols>div:first-child>p b{{font-family:Charter,serif;font-size:11.5pt}}
.cols>div:last-child{{font-size:9.6pt;color:#333}}
ul.l{{list-style:none;padding:0;margin:0;display:grid;gap:4mm;font-size:12pt;max-width:60em}}ul.l li{{padding-left:8mm;position:relative}}ul.l li:before{{content:"";position:absolute;left:0;top:1.2mm;width:3.5mm;height:3.5mm;border:1.5px solid #7a5a2e}}ul.l em{{font-style:normal;font-weight:600;color:#7a5a2e;white-space:nowrap}}
</style></head><body>
<section class="capa"><span class="k">Max Contabilidade · Cabo Frio e Unamar</span><h1>Planejamento de <i>dezembro</i></h1>
<p>{len(pecas)} publicações de 11 a 30 de dezembro: {n_art} artes, {n_car} carrosséis e {n_vid} vídeos animados. Todas sobre imposto, e todas terminando numa conversa no WhatsApp.</p>
<div class="uni"><div><b>Cabo Frio</b>R. Visconde do Rio Branco, 350, São Cristóvão<br>(22) 99856-6220</div><div><b>Unamar</b>Av. Independência, 6368, próx. à Madeireira Marbel<br>(22) 98811-2957</div></div>
<img class="lone" src="data:image/png;base64,{lone}" alt="Lone Mídia"><span class="ver">Material para aprovação · 09/12/2026</span></section>
<section><h2>Como o mês funciona</h2><p class="sub">Até o dia 18, o último prazo do ano: a desistência das escolhas do Simples de 2027, que termina no domingo, 20 de dezembro. Depois, os negócios que Cabo Frio tem de sobra: sorveteria, restaurante e bar, pousada e franquia. Toda peça leva as duas unidades, com endereço e WhatsApp.</p>
<div class="tres"><div><b>Segunda</b><h3>Descobre</h3><p>Uma regra de imposto que o empresário precisa saber, dita de forma simples.</p></div><div><b>Quarta</b><h3>Vê</h3><p>Vídeo animado de 20 segundos, com texto e trilha, sem precisar gravar.</p></div><div><b>Sexta</b><h3>Fecha</h3><p>Um motivo pra chamar no WhatsApp agora: o prazo, o ramo, a unidade mais perto.</p></div></div>
<table><tr><th>Tema da semana</th><th>Segunda</th><th>Quarta</th><th>Sexta</th></tr>{sem}</table></section>
{''.join(pagina_peca(p) for p in pecas)}
<section><h2>O que precisamos de vocês</h2><p class="sub">Com isso, as publicações saem nas datas.</p><ul class="l">{lista}</ul></section>
</body></html>"""
    SAIDA.with_suffix(".html").write_text(doc, encoding="utf-8")
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", f"--print-to-pdf={SAIDA.with_suffix('.pdf')}", SAIDA.with_suffix(".html").as_uri()],
                   check=True, capture_output=True)
    print("ok:", SAIDA.with_suffix(".pdf"))

if __name__ == "__main__":
    from pecas import PECAS as RESTO, PRECISA as P2
    gerar(PECAS + RESTO, P2)
