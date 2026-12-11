#!/usr/bin/env python3
"""Gera index.html + PDF dos roteiros "Máquinas da MR" no layout do PDF da Dijana (Ofertas de Natal).

Uso: python3 gerar.py   (fonte de texto: conteudo/roteiros/2026-12-11-maquinas-da-mr.md)
"""
import html
import os
import subprocess

AQUI = os.path.dirname(os.path.abspath(__file__))
LOGO = "../../../../shared/identidade-lone/lone-midia-logo-azul-branco.png"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
RODAPE = "<b>Lone Mídia</b> × MR Distribuidora · Máquinas da MR · Dez/2026"
WHATS = "(22) 97405-9854"

ROTEIROS = [
    {
        "titulo": "Parafusadeiras e pinador",
        "eyebrow": "OFERTAS · MONTAGEM",
        "lista_sub": "Ofertas · montagem · 40 segundos",
        "lede": "Fala com quem monta móvel: duas parafusadeiras e o pinador, com o preço de cada um.",
        "meta": [("Duração", "40 segundos"), ("Tipo", "Ofertas · montagem"),
                 ("Argumento", "Parafusadeiras e pinador com preço"), ("Objetivo", "Gerar orçamentos"),
                 ("Formato", "Reels 9:16")],
        "cenas": [
            ("HOOK", "0–6s", "Apresentador no setor de ferramentas, segurando a parafusadeira 12 V.", [
                "Marceneiro de Araruama, tá com a parafusadeira falhando no meio da montagem? Então olha essas ofertas aqui da MR!"]),
            ("BODY: OFERTAS", "6–29s", "Mostrar cada máquina enquanto o apresentador fala.", [
                "Pra começar, a parafusadeira 12 volts da Sigma, com maleta e acessórios, por [[R$ 196,90]] à vista!",
                "Se precisa furar também, tem a furadeira e parafusadeira de impacto 21 volts, de bateria, por [[R$ 498,00]] à vista!",
                "E pra quem trabalha com pino, o pinador pneumático Sigma F50, que usa pino de 10 a 50 milímetros, por [[R$ 377,50]] à vista!"]),
            ("CTA", "29–40s", None, [
                "São máquinas pra quem monta móvel todo dia!",
                "Clique agora no WhatsApp da MR, confirme o modelo e a disponibilidade e venha buscar aqui em Outeiro, Araruama!"]),
        ],
        "ofertas": [("Parafusadeira 12 V Sigma", "R$ 196,90 à vista", "R$ 218,72 em até 6x"),
                    ("Furadeira parafusadeira de impacto 21 V · SGT-7102", "R$ 498,00 à vista", "R$ 554,40 em até 6x"),
                    ("Pinador pneumático F50 · 10 a 50 mm", "R$ 377,50 à vista", "R$ 444,00 em até 6x")],
        "tomadas": ["Apresentador no setor de ferramentas com a parafusadeira",
                    "Cada máquina enquanto o preço é falado",
                    "Maleta aberta com os acessórios"],
    },
    {
        "titulo": "Acabamento e bancada",
        "eyebrow": "OFERTAS · ACABAMENTO E BANCADA",
        "lista_sub": "Ofertas · lixar, pintar e afiar · 40 segundos",
        "lede": "Do acabamento do móvel à bancada da oficina: quatro máquinas, cada uma com o seu preço.",
        "meta": [("Duração", "40 segundos"), ("Tipo", "Ofertas · acabamento e bancada"),
                 ("Argumento", "Máquinas pra terminar o móvel e cuidar da oficina"), ("Objetivo", "Gerar consultas"),
                 ("Formato", "Reels 9:16")],
        "cenas": [
            ("HOOK", "0–6s", "Apresentador ao lado da lixadeira orbital.", [
                "Você de Araruama, tá na hora de lixar, pintar ou afiar as ferramentas da oficina? Então olha os preços que separamos aqui na MR!"]),
            ("BODY: OFERTAS", "6–29s", "Mostrar a lixadeira e a pistola primeiro.", [
                "Pra lixar a peça antes do acabamento, a lixadeira orbital Sigma de 200 watts, 110 volts, por [[R$ 282,00]] à vista!",
                "Tem também a pistola de ar direto da Sigma por [[R$ 52,50]] à vista!",
                "{{Transição para a bancada.}}",
                "Vai afiar ferramenta? Tem o motoesmeril de bancada de 6 polegadas, 360 watts, por [[R$ 340,00]] à vista!",
                "E tem a serra mármore Sigma de 1.300 watts por [[R$ 293,50]] à vista!"]),
            ("CTA", "29–40s", None, [
                "É máquina pra terminar o móvel e pra cuidar da oficina!",
                "Clique agora no WhatsApp da MR, confirme o modelo, a voltagem e a disponibilidade e venha conhecer a loja em Outeiro, Araruama!"]),
        ],
        "ofertas": [("Lixadeira orbital 200 W · SGT-4321 · 110 V", "R$ 282,00 à vista", "R$ 313,60 em até 6x"),
                    ("Pistola de ar direto · SGT9925", "R$ 52,50 à vista", "R$ 61,80 no cartão"),
                    ("Motoesmeril de bancada 6\" 360 W · SGT-4405", "R$ 340,00 à vista", "R$ 378,00 em até 6x"),
                    ("Serra mármore 1.300 W · SGT-5200", "R$ 293,50 à vista", "R$ 326,12 em até 6x")],
        "tomadas": ["Apresentador ao lado da lixadeira",
                    "Lixadeira e pistola, com o preço",
                    "Motoesmeril e serra mármore na bancada"],
    },
    {
        "titulo": "Serra tico-tico Sigma",
        "eyebrow": "OFERTA · CORTE",
        "lista_sub": "Oferta · corte · 40 segundos",
        "lede": "Um produto só: fala com quem precisa fazer recorte e curva no MDF.",
        "meta": [("Duração", "40 segundos"), ("Tipo", "Oferta · corte"),
                 ("Argumento", "Tico-tico por R$ 206,40 à vista"), ("Objetivo", "Vender a tico-tico"),
                 ("Formato", "Reels 9:16")],
        "cenas": [
            ("HOOK", "0–7s", "Apresentador no setor de ferramentas, segurando a tico-tico.", [
                "Marceneiro de Araruama, vai fazer recorte e curva no MDF e tá precisando de uma tico-tico? Então olha essa oferta aqui da MR!"]),
            ("BODY: OFERTA", "7–19s", "Mostrar a serra com o preço em destaque.", [
                "É a serra tico-tico Sigma de 500 watts, com capacidade de corte de 55 milímetros, por [[R$ 206,40]] à vista!",
                "Ou [[R$ 229,40]] em até 6 vezes no cartão!"]),
            ("BODY: NECESSIDADE", "19–29s", "Mostrar a lâmina e a base da serra.", [
                "Vai fazer recorte de tomada ou curva no painel? É com ela que você faz!",
                "E ela é 110 volts, então confere a tomada da sua oficina antes de levar!"]),
            ("CTA", "29–40s", None, [
                "Clique agora no WhatsApp da MR, confirme o modelo, a voltagem e a disponibilidade e garanta a sua!",
                "Ou venha buscar na Rodovia Amaral Peixoto, km 80, em Outeiro, Araruama!"]),
        ],
        "ofertas": [("Serra tico-tico 500 W · SGT-5221-PRO · 110 V", "R$ 206,40 à vista", "R$ 229,40 em até 6x")],
        "tomadas": ["Apresentador no setor de ferramentas com a tico-tico",
                    "A serra com o preço em destaque",
                    "Lâmina e base da serra"],
    },
    {
        "titulo": "Tem máquina na MR",
        "eyebrow": "CAMPANHA · MÁQUINAS DA LOJA",
        "lista_sub": "Campanha · variedade de máquinas · 40 segundos",
        "lede": "Mostra que, além de MDF e ferragem, a loja vende máquina pra oficina, sem preço.",
        "meta": [("Duração", "40 segundos"), ("Tipo", "Campanha · máquinas da loja"),
                 ("Argumento", "Chapa, ferragem e máquina no mesmo lugar"), ("Objetivo", "Atrair novos compradores"),
                 ("Formato", "Reels 9:16")],
        "cenas": [
            ("HOOK", "0–7s", "Apresentador na entrada da MR.", [
                "Você de Araruama, tá montando ou renovando a oficina e ainda não sabe onde comprar máquina pra marcenaria?"]),
            ("BODY: CAMPANHA", "7–19s", "Mostrar o setor de máquinas.", [
                "Então presta atenção! Aqui na MR, além do MDF e da ferragem, você encontra as máquinas da Sigma pra sua oficina!",
                "Assim você compra a chapa e a ferramenta no mesmo lugar e não precisa rodar loja atrás de máquina!"]),
            ("BODY: VARIEDADE", "19–30s", "Mostrar as máquinas em cortes rápidos.", [
                "Tem parafusadeira, furadeira, serra tico-tico, lixadeira, pinador, pistola, esmeril e serra mármore!",
                "É só escolher a que falta no seu serviço!"]),
            ("CTA", "30–40s", None, [
                "Clique agora no WhatsApp da MR, pergunte pela máquina que você precisa e confirme o modelo e a disponibilidade!",
                "Ou venha conhecer a MR, na Rodovia Amaral Peixoto, km 80, em Outeiro, Araruama!"]),
        ],
        "ofertas": [],
        "tomadas": ["Entrada da MR",
                    "Setor de máquinas",
                    "Máquinas em cortes rápidos: parafusadeira, furadeira, tico-tico, lixadeira, pinador, pistola, esmeril, serra mármore"],
    },
]

RESUMO_LEDE = ("Dois vídeos levam as ofertas de máquinas por etapa do serviço, um fala só da serra tico-tico "
               "e um apresenta as máquinas da loja.")
CAPA_LEDE = ("Quatro vídeos de 40 segundos: dois com as ofertas de máquinas, um só da serra tico-tico "
             "e um que apresenta as máquinas da loja. Todos terminam no WhatsApp da MR.")


def e(t):
    return html.escape(t, quote=False)


def fala(t):
    if t.startswith("{{") and t.endswith("}}"):
        return f'<p class="acao">[{e(t[2:-2])}]</p>'
    t = e(t)
    t = t.replace("[[", '<span class="preco">').replace("]]", "</span>")
    return f'<p class="fala">“{t}”</p>'


def pagina(n, total, rotulo, corpo, classe=""):
    return f"""
<section class="page {classe}">
  <header class="top"><img src="{LOGO}" alt="Lone Mídia"><span class="mono">{rotulo}</span></header>
  {corpo}
  <footer class="foot"><span>{RODAPE}</span><span>{n:02d} / {total:02d}</span></footer>
</section>"""


def capa(total):
    itens = "".join(
        f'<li><span class="num">{i:02d}</span><div><b>{e(r["titulo"])}</b><small>{e(r["lista_sub"])}</small></div></li>'
        for i, r in enumerate(ROTEIROS, 1))
    return f"""
<section class="page capa">
  <div class="slab"></div>
  <header class="top"><img src="{LOGO}" alt="Lone Mídia"><span class="mono">ROTEIROS DE VÍDEO · DEZ/2026</span></header>
  <div class="capa-corpo">
    <span class="pill mono">MR DISTRIBUIDORA · ARARUAMA</span>
    <h1 class="display"><span>MÁQUINAS</span><span class="hl">DA MR</span></h1>
    <p class="capa-lede">{e(CAPA_LEDE)}</p>
    <div class="lista"><p class="mono">OS {len(ROTEIROS)} ROTEIROS</p><ol>{itens}</ol></div>
  </div>
  <footer class="foot"><span><b>Lone Mídia</b> × MR Distribuidora MDF</span><span>Assessoria de marketing e vendas · lonemidia.com</span></footer>
</section>"""


def resumo(total):
    linhas = "".join(
        f'<tr><td class="num">{i:02d}</td><td><b>{e(r["titulo"])}</b></td><td>{e(dict(r["meta"])["Argumento"])}</td><td>{e(dict(r["meta"])["Objetivo"])}</td></tr>'
        for i, r in enumerate(ROTEIROS, 1))
    corpo = f"""
  <p class="eyebrow mono">OS {len(ROTEIROS)} CRIATIVOS</p>
  <h2>Resumo dos {len(ROTEIROS)} criativos</h2>
  <p class="lede">{e(RESUMO_LEDE)}</p>
  <table class="resumo"><thead><tr><th></th><th class="mono">VÍDEO</th><th class="mono">PRINCIPAL ARGUMENTO</th><th class="mono">OBJETIVO</th></tr></thead>
  <tbody>{linhas}</tbody></table>"""
    return pagina(2, total, "RESUMO DA CAMPANHA", corpo)


def roteiro(i, r, total):
    cenas = ""
    for k, (nome, tempo, acao, falas) in enumerate(r["cenas"], 1):
        acao_html = f'<p class="acao">[{e(acao)}]</p>' if acao else ""
        cenas += f"""
    <div class="cena"><p class="cena-tit mono">CENA {k:02d} · {e(nome)} <span>{e(tempo)}</span></p>
      {acao_html}{''.join(fala(f) for f in falas)}</div>"""
    meta = "".join(f'<div class="meta-row"><span class="mono">{e(a)}</span><span>{e(b)}</span></div>' for a, b in r["meta"])
    ofertas = ""
    if r["ofertas"]:
        itens = "".join(f'<div class="of"><span>{e(n)}</span><b>{e(p)}</b><small>{e(c)}</small></div>' for n, p, c in r["ofertas"])
        ofertas = f'<div class="box"><p class="box-tit mono">OFERTAS DO VÍDEO</p>{itens}</div>'
    tomadas = "".join(f"<li>{e(t)}</li>" for t in r["tomadas"])
    corpo = f"""
  <p class="eyebrow mono">ROTEIRO {i:02d} · {e(r["eyebrow"])}</p>
  <h2>{e(r["titulo"])}</h2>
  <p class="lede">{e(r["lede"])}</p>
  <div class="grid">
    <div class="cenas">{cenas}</div>
    <aside>
      <div class="meta">{meta}</div>
      {ofertas}
      <div class="box"><p class="box-tit mono">TOMADAS PARA GRAVAR</p><ul>{tomadas}</ul></div>
    </aside>
  </div>"""
    return pagina(i + 2, total, f"ROTEIRO {i:02d}", corpo, "alt" if i % 2 == 0 else "")


CSS = """
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #02031a; }
body { font-family: 'Inter', sans-serif; color: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.mono { font-family: 'JetBrains Mono', monospace; letter-spacing: .32em; text-transform: uppercase; }
.display { font-family: 'Anton', sans-serif; font-weight: 400; }
.page { width: 210mm; height: 297mm; position: relative; overflow: hidden; padding: 20mm 18.5mm 0;
  background: radial-gradient(120% 60% at 80% 0%, #0b1a8f 0%, rgba(11,26,143,0) 55%),
              radial-gradient(90% 50% at 0% 40%, rgba(16,40,190,.55) 0%, rgba(16,40,190,0) 60%), #02031a;
  break-after: page; page-break-after: always; }
.page.alt { background: radial-gradient(120% 55% at 50% 105%, #0c1fa8 0%, rgba(12,31,168,0) 60%), #02031a; }
.page:last-child { break-after: auto; page-break-after: auto; }
.top { display: flex; justify-content: space-between; align-items: center; position: relative; z-index: 2; }
.top img { height: 9.5mm; }
.top .mono { font-size: 7.5pt; color: #8b93c9; }
.foot { position: absolute; left: 18.5mm; right: 18.5mm; bottom: 11mm; border-top: 1px solid rgba(255,255,255,.12);
  padding-top: 4mm; display: flex; justify-content: space-between; font-family: 'JetBrains Mono', monospace;
  font-size: 7pt; letter-spacing: .08em; color: #8088b8; z-index: 2; }
.foot b { color: #fff; }
/* capa */
.capa .slab { position: absolute; inset: 0; background: linear-gradient(160deg, #2846ff 0%, #1a33e6 60%, #1428c8 100%);
  clip-path: polygon(72% 0, 100% 0, 100% 100%, 63% 100%, 50% 72%); z-index: 1; }
.capa-corpo { position: relative; z-index: 2; margin-top: 36mm; }
.pill { display: inline-block; border: 1px solid rgba(120,140,255,.45); border-radius: 30px; padding: 2.6mm 5mm;
  font-size: 7.5pt; color: #c9cff7; background: rgba(20,30,110,.35); }
.capa h1 { margin-top: 6mm; font-size: 64pt; line-height: 1.02; }
.capa h1 span { display: block; }
.capa h1 .hl { display: inline-block; background: #2340ff; padding: 0 3.5mm; margin-top: 1mm; }
.capa-lede { margin-top: 9mm; width: 118mm; font-size: 12pt; line-height: 1.5; color: #c9cdeb; }
.lista { margin-top: 15mm; width: 120mm; border: 1px solid rgba(255,255,255,.12); border-radius: 5mm;
  background: rgba(3,4,30,.92); padding: 6mm 6mm 2mm; }
.lista > p { font-size: 6.8pt; color: #8b93c9; margin-bottom: 2mm; }
.lista ol { list-style: none; }
.lista li { display: flex; gap: 10mm; align-items: center; border-top: 1px solid rgba(255,255,255,.1); padding: 4mm 0; }
.lista .num { font-family: 'Anton', sans-serif; font-size: 19pt; width: 9mm; }
.lista b { display: block; font-size: 11pt; }
.lista small { color: #a8aed6; font-size: 8.5pt; }
/* miolo */
.eyebrow { margin-top: 15mm; font-size: 7.5pt; color: #7f8cff; }
h2 { font-size: 24pt; font-weight: 800; letter-spacing: -.02em; margin-top: 3mm; }
.lede { margin-top: 2mm; color: #a9afd8; font-size: 10.5pt; line-height: 1.45; max-width: 160mm; }
.resumo { width: 100%; border-collapse: collapse; margin-top: 10mm; font-size: 11pt; }
.resumo th { text-align: left; font-size: 6.8pt; color: #8b93c9; font-weight: 400; padding: 0 3mm 4mm 0; border-bottom: 1px solid rgba(255,255,255,.14); }
.resumo td { padding: 6mm 3mm 6mm 0; border-bottom: 1px solid rgba(255,255,255,.12); vertical-align: top; color: #c6cbec; line-height: 1.4; }
.resumo td b { color: #fff; }
.resumo td.num { font-family: 'Anton', sans-serif; font-size: 20pt; color: #8f9bff; width: 15mm; line-height: 1; }
.grid { display: grid; grid-template-columns: 1fr 66mm; gap: 8mm; margin-top: 7mm; border-top: 1px solid rgba(255,255,255,.12); }
.cena { padding: 4.5mm 0; border-bottom: 1px solid rgba(255,255,255,.12); }
.cena-tit { font-size: 7.3pt; color: #7f8cff; font-weight: 700; }
.cena-tit span { color: #8088b8; font-weight: 400; letter-spacing: .1em; }
.acao { font-style: italic; font-size: 8.8pt; color: #8a90b8; margin-top: 2mm; }
.fala { font-size: 12pt; line-height: 1.42; margin-top: 2.4mm; }
.preco { color: #ffc61a; font-weight: 700; white-space: nowrap; }
aside { padding-top: 3mm; }
.meta-row { display: grid; grid-template-columns: 21mm 1fr; gap: 3mm; padding: 2.2mm 0; border-bottom: 1px solid rgba(255,255,255,.12); font-size: 8.6pt; }
.meta-row .mono { font-size: 6.2pt; letter-spacing: .2em; color: #8088b8; padding-top: .6mm; }
.box { margin-top: 4mm; border: 1px solid rgba(130,145,255,.25); border-radius: 4mm; background: rgba(16,22,80,.55); padding: 4mm 4.5mm; }
.box-tit { font-size: 6.5pt; color: #8f9bff; font-weight: 700; margin-bottom: 2mm; }
.of { padding: 1.8mm 0; border-bottom: 1px solid rgba(255,255,255,.1); }
.of:last-child { border-bottom: 0; }
.of span { display: block; font-size: 8.8pt; color: #c6cbec; }
.of b { display: block; font-family: 'Anton', sans-serif; font-weight: 400; font-size: 13pt; color: #ffc61a; margin-top: .5mm; }
.of small { font-size: 7.5pt; color: #8a90b8; }
.box ul { list-style: none; }
.box li { position: relative; padding-left: 5mm; font-size: 8.4pt; color: #c6cbec; line-height: 1.35; margin-top: 1.8mm; }
.box li::before { content: ""; position: absolute; left: 0; top: 1.6mm; width: 1.8mm; height: 1.8mm; border-radius: 50%; background: #7f8cff; }
"""


def main():
    total = 2 + len(ROTEIROS)
    paginas = capa(total) + resumo(total) + "".join(roteiro(i, r, total) for i, r in enumerate(ROTEIROS, 1))
    doc = f"""<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Roteiros de Vídeo · Lone Mídia × MR · Máquinas da MR</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;700;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body>{paginas}
</body></html>"""
    saida_html = os.path.join(AQUI, "index.html")
    saida_pdf = os.path.join(AQUI, "Roteiros de Video - Lone Midia x MR - Maquinas.pdf")
    with open(saida_html, "w", encoding="utf-8") as f:
        f.write(doc)
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                    "--virtual-time-budget=10000", f"--print-to-pdf={saida_pdf}",
                    "file://" + saida_html.replace(" ", "%20")], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(saida_pdf)


if __name__ == "__main__":
    main()
