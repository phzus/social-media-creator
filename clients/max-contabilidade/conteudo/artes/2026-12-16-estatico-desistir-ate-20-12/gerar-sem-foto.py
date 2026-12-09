"""Max 16/12, teste sem o dono: a contagem até domingo vira a imagem (semana em cartões)."""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops

S = '/private/tmp/claude-501/s/616165800280/scratchpad/max16'
OUT = sys.argv[1]
W, H = 1080, 1350
AV = '/System/Library/Fonts/Avenir Next.ttc'
def F(size, w='bold'):
    return ImageFont.truetype(AV, size, index={'heavy': 8, 'bold': 0, 'demi': 2, 'medium': 5, 'regular': 7}[w])

NAVY = (16, 52, 92)
LIGHT = (0, 167, 255)

def fundo():
    # estante do próprio escritório (vídeo da Max), desfocada e afundada no azul
    fr = Image.open(f'{S}/own/o_40.50.jpg').convert('RGB').crop((0, 0, 1000, 1250)).resize((W, H), Image.LANCZOS)
    fr = ImageEnhance.Color(fr).enhance(0.3).filter(ImageFilter.GaussianBlur(10))
    c = fr.convert('RGBA')
    lay = Image.new('RGBA', (W, H))
    d = ImageDraw.Draw(lay)
    top, bot = (14, 70, 125), (8, 36, 70)
    for y in range(H):
        t = y / H
        col = tuple(int(top[i] * (1 - t) + bot[i] * t) for i in range(3))
        d.line([(0, y), (W, y)], fill=col + (222,))
    c.alpha_composite(lay)
    # luz azul-clara vindo do canto, como a névoa do post
    glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse((380, 380, 1500, 1300), fill=(90, 170, 230, 90))
    c.alpha_composite(glow.filter(ImageFilter.GaussianBlur(160)))
    # MAX grande e apagado
    L = Image.open(f'{S}/logo.png')
    L = L.resize((1400, int(L.height * 1400 / L.width)), Image.LANCZOS)
    L.putalpha(L.split()[3].point(lambda v: int(v * 0.06)))
    c.alpha_composite(L, (-60, 760))
    return c

def texto(d, x, y, t, f, fill='white', anchor='la'):
    d.text((x, y), t, font=f, fill=fill, anchor=anchor)

def tarja(c, x, y, linhas, size, weight, cor, padx=26, pady=12, centro=False):
    d = ImageDraw.Draw(c)
    f = F(size, weight)
    lh = int(size * 1.1)
    ws = [d.textlength(l, font=f) for l in linhas]
    bw = max(ws) + 2 * padx
    bh = lh * len(linhas) + 2 * pady
    if centro:
        x = (W - bw) / 2
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rectangle((x, y, x + bw, y + bh), fill=cor)
    c.alpha_composite(lay)
    d = ImageDraw.Draw(c)
    for i, l in enumerate(linhas):
        texto(d, x + padx, y + pady + i * lh - int(size * 0.12), l, f)
    return y + bh

def cartoes(c, y):
    dias = [('QUA', '16'), ('QUI', '17'), ('SEX', '18'), ('SÁB', '19'), ('DOM', '20')]
    d = ImageDraw.Draw(c)
    gap, w4, h4 = 18, 150, 190
    w5, h5 = 300, 300
    total = 4 * w4 + 3 * gap + 26 + w5
    x = (W - total) / 2
    base = y + h5  # alinhados pela base
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lay)
    pos = []
    for i in range(4):
        x0 = x + i * (w4 + gap)
        ld.rounded_rectangle((x0, base - h4, x0 + w4, base), radius=18, fill=(255, 255, 255, 34), outline=(255, 255, 255, 80), width=2)
        pos.append(x0)
    x5 = x + 4 * (w4 + gap) + 8
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle((x5, base - h5 + 16, x5 + w5, base + 16), radius=26, fill=(0, 20, 50, 150))
    c.alpha_composite(sh.filter(ImageFilter.GaussianBlur(18)))
    ld.rounded_rectangle((x5, base - h5, x5 + w5, base), radius=26, fill=LIGHT + (255,))
    c.alpha_composite(lay)
    d = ImageDraw.Draw(c)
    fd, fn = F(30, 'demi'), F(84, 'bold')
    for i, x0 in enumerate(pos):
        cx = x0 + w4 / 2
        texto(d, cx, base - h4 + 28, dias[i][0], fd, (210, 230, 250), 'ma')
        texto(d, cx, base - 34, dias[i][1], fn, 'white', 'ms')
        if i == 0:
            fh = F(26, 'heavy')
            texto(d, cx, base - h4 - 18, 'HOJE', fh, (170, 215, 245), 'ms')
    cx = x5 + w5 / 2
    texto(d, cx, base - h5 + 34, 'DOMINGO', F(40, 'heavy'), 'white', 'ma')
    texto(d, cx, base - 74, '20', F(184, 'heavy'), 'white', 'ms')
    texto(d, cx, base - 28, 'DE DEZEMBRO', F(30, 'heavy'), (225, 242, 255), 'ms')
    # setinha ligando hoje → domingo
    ay = base - h4 - 40
    d.line((pos[0] + w4 / 2 + 50, ay - 10, x5 - 30, ay - 10), fill=(170, 215, 245), width=4)
    d.polygon([(x5 - 30, ay - 22), (x5 - 6, ay - 10), (x5 - 30, ay + 2)], fill=(170, 215, 245))
    return base

def pill(c, y, text):
    d = ImageDraw.Draw(c)
    f = F(40, 'heavy')
    tw = d.textlength(text, font=f)
    bw, bh = tw + 180, 92
    x0 = (W - bw) / 2
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rounded_rectangle((x0, y, x0 + bw, y + bh), radius=bh // 2, fill=(255, 255, 255, 240))
    c.alpha_composite(lay)
    d = ImageDraw.Draw(c)
    d.text((x0 + 56, y + 18), text, font=f, fill=NAVY)
    cx, cy, r = x0 + bw - 76, y + bh / 2, 28
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=LIGHT)
    d.line((cx - 13, cy, cx + 12, cy), fill='white', width=6)
    d.line((cx + 1, cy - 11, cx + 13, cy), fill='white', width=6)
    d.line((cx + 1, cy + 11, cx + 13, cy), fill='white', width=6)
    return y + bh

c = fundo()
d = ImageDraw.Draw(c)
L = Image.open(f'{S}/logo.png')
L = L.resize((230, int(L.height * 230 / L.width)), Image.LANCZOS)
c.alpha_composite(L, (W - 230 - 70, 70))

X = 80
texto(d, X, 200, 'PEDIU ENTRADA NO', F(50, 'demi'))
texto(d, X, 258, 'SIMPLES PRA 2027?', F(50, 'demi'))
y = tarja(c, X - 26, 345, ['DÁ PRA DESISTIR', 'ATÉ DOMINGO!'], 92, 'bold', (24, 74, 125, 235))
base = cartoes(c, y + 70)
y = tarja(c, 0, base + 48, ['DEPOIS DISSO, A ESCOLHA VALE PRA 2027 INTEIRO'], 34, 'medium', (60, 128, 190, 230), centro=True)
y = pill(c, y + 34, 'MANDA "REVER" NO WHATSAPP')
d = ImageDraw.Draw(c)
t = '(22) 99856-6220  ·  R. Visc. do Rio Branco, 350  ·  São Cristóvão, Cabo Frio'
f = F(29, 'demi')
d.text(((W - d.textlength(t, font=f)) / 2, y + 26), t, font=f, fill=(225, 238, 250))
c.convert('RGB').save(f'{OUT}/2026-12-16-estatico-desistir-ate-20-12-sem-foto.png')
