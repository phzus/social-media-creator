"""Araruama Tintas · sex 18/12/2026 · parede de fora desbotando no sol (oferta).
Molde da conta: fundo azul, catavento, tarjas de título, cards com preço em pílula rosa, barra de endereço."""
import sys, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

import os
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets')
OUT = sys.argv[1]
K = 2                       # desenha em 2160×2700, como as artes da loja
W, H = 1080 * K, 1350 * K
AV = '/System/Library/Fonts/Avenir Next.ttc'
def F(size, w='heavy'):
    return ImageFont.truetype(AV, int(size * K), index={'heavy': 8, 'bold': 0, 'demi': 2, 'medium': 5}[w])
def k(*v): return tuple(int(x * K) for x in v)

PINK = (255, 32, 122)
BEIGE = (238, 226, 205)
BAR = (24, 110, 255)
TEAL, YEL, PUR = (22, 224, 170), (255, 192, 26), (104, 46, 214)

def fundo():
    c = Image.new('RGB', (W, H))
    d = ImageDraw.Draw(c)
    cx, cy = W * 0.5, H * 0.42
    rmax = math.hypot(W, H) * 0.62
    inner, outer = (34, 92, 255), (6, 30, 140)
    for r in range(int(rmax), 0, -6):
        t = r / rmax
        col = tuple(int(inner[i] * (1 - t) + outer[i] * t) for i in range(3))
        d.ellipse((cx - r, cy - r * 1.1, cx + r, cy + r * 1.1), fill=col)
    return c.filter(ImageFilter.GaussianBlur(20)).convert('RGBA')

def catavento(c, cx, cy, r, rot, alpha=255):
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    cores = [TEAL, YEL, PUR, PINK]
    for i, col in enumerate(cores):
        a = math.radians(rot + i * 90)
        p0 = (cx, cy)
        p1 = (cx + r * math.cos(a), cy + r * math.sin(a))
        b = a + math.radians(90)
        p2 = (cx + r * 0.72 * math.cos(b - math.radians(45)) * 1.0, cy + r * 0.72 * math.sin(b - math.radians(45)))
        d.polygon([p0, p1, p2], fill=col + (alpha,))
        # meia-face mais escura, dá a dobra do papel
        dark = tuple(int(v * 0.82) for v in col)
        pm = ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2)
        d.polygon([p0, pm, p2], fill=dark + (alpha,))
    d.ellipse((cx - r * 0.13, cy - r * 0.13, cx + r * 0.13, cy + r * 0.13), fill=(10, 34, 130, alpha))
    c.alpha_composite(lay)

def tarja(c, y, txt, size, cor=BAR, padx=34, pady=10):
    d = ImageDraw.Draw(c)
    f = F(size)
    tw = d.textlength(txt, font=f)
    x0 = (W - tw) / 2 - padx * K
    bh = size * 1.18 * K + 2 * pady * K
    d.rectangle((x0, y, x0 + tw + 2 * padx * K, y + bh), fill=cor)
    d.text((W / 2, y + bh / 2 + size * 0.04 * K), txt, font=f, fill='white', anchor='mm')
    return y + bh

def card(c, x, y, w, h, lata, nome, sub, preco, prazo):
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rounded_rectangle((x, y, x + w, y + h), radius=28 * K, fill=(70, 130, 255, 70), outline=(140, 180, 255, 120), width=2 * K)
    c.alpha_composite(lay)
    im = Image.open(f'{S}/{lata}')
    lh = int(318 * K)
    im = im.resize((int(im.width * lh / im.height), lh), Image.LANCZOS)
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    lx, ly = int(x + (w - im.width) / 2), int(y + 26 * K)
    ImageDraw.Draw(sh).ellipse((lx + 10 * K, ly + lh - 14 * K, lx + im.width - 10 * K, ly + lh + 14 * K), fill=(0, 10, 60, 160))
    c.alpha_composite(sh.filter(ImageFilter.GaussianBlur(10 * K)))
    c.alpha_composite(im, (lx, ly))
    d = ImageDraw.Draw(c)
    ty = ly + lh + 22 * K
    for i, l in enumerate(nome):
        d.text((x + w / 2, ty + i * 38 * K), l, font=F(34), fill='white', anchor='ma')
    ty += len(nome) * 38 * K + 6 * K
    d.text((x + w / 2, ty), sub, font=F(21, 'demi'), fill=(205, 222, 255), anchor='ma')
    ty += 40 * K
    f = F(52)
    pw = d.textlength(preco, font=f) + 56 * K
    px = x + (w - pw) / 2
    d.rounded_rectangle((px, ty, px + pw, ty + 84 * K), radius=16 * K, fill=PINK)
    d.text((x + w / 2, ty + 44 * K), preco, font=f, fill='white', anchor='mm')
    ty += 84 * K - 4 * K
    f2 = F(19, 'heavy')
    l1, l2 = 'À VISTA', prazo
    bw = max(d.textlength(l1, font=f2), d.textlength(l2, font=f2)) + 40 * K
    bx = x + (w - bw) / 2
    d.rectangle((bx, ty, bx + bw, ty + 58 * K), fill=BEIGE)
    d.text((x + w / 2, ty + 16 * K), l1, font=f2, fill=(30, 30, 60), anchor='mm')
    d.text((x + w / 2, ty + 41 * K), l2, font=f2, fill=(30, 30, 60), anchor='mm')

c = fundo()
def canto(c, x, y, size, rot, blur):
    cv = Image.open(f'{S}/catavento.png')
    cv = cv.resize((size, int(cv.height * size / cv.width)), Image.LANCZOS).rotate(rot, expand=True, resample=Image.BICUBIC)
    cv = cv.filter(ImageFilter.GaussianBlur(blur))
    c.alpha_composite(cv, (int(x), int(y)))
canto(c, W - 330 * K, -150 * K, 520 * K, 15, 1.5 * K)
canto(c, -170 * K, H - 230 * K, 380 * K, -30, 2 * K)

L = Image.open(f'{S}/logo_at2.png')
lw = 200 * K
L = L.resize((lw, int(L.height * lw / L.width)), Image.LANCZOS)
c.alpha_composite(L, ((W - lw) // 2, 34 * K))

d = ImageDraw.Draw(c)
y = 200 * K
f = F(24, 'heavy')
t = 'SOL DE DEZEMBRO:'
tw = d.textlength(t, font=f)
d.rounded_rectangle(((W - tw) / 2 - 18 * K, y, (W + tw) / 2 + 18 * K, y + 44 * K), radius=22 * K, fill=YEL)
d.text((W / 2, y + 23 * K), t, font=f, fill=(20, 30, 90), anchor='mm')
y += 58 * K
y = tarja(c, y, 'PAREDE DE FORA DESBOTANDO NO SOL?', 40) + 10 * K
y = tarja(c, y, 'TEM TINTA FEITA PRA ISSO!', 62, cor=(255, 255, 255))
# texto da tarja branca em azul
d = ImageDraw.Draw(c)
f = F(62)
bh = 62 * 1.18 * K + 20 * K
d.rectangle((0, 0, 0, 0))
y0 = y - bh
tw = d.textlength('TEM TINTA FEITA PRA ISSO!', font=f)
d.rectangle(((W - tw) / 2 - 34 * K, y0, (W + tw) / 2 + 34 * K, y), fill='white')
d.text((W / 2, y0 + bh / 2 + 62 * 0.04 * K), 'TEM TINTA FEITA PRA ISSO!', font=f, fill=(14, 52, 190), anchor='mm')

cy = y + 34 * K
cw, ch, gap = 460 * K, 640 * K, 36 * K
x1 = (W - 2 * cw - gap) / 2
card(c, x1, cy, cw, ch, 'lata_emborrachada_1.png', ['EMBORRACHADA', '6 EM 1'], 'QUALYVINIL · PREMIUM BRANCO 18L', 'R$ 530,00', 'OU R$ 590,00 EM ATÉ 12X')
card(c, x1 + cw + gap, cy, cw, ch, 'lata_solchuva_1.png', ['SOL & CHUVA', 'ACRÍLICO TOTAL'], 'CORAL · BRANCO 18L', 'R$ 600,00', 'OU R$ 670,00 EM ATÉ 12X')

y = cy + ch + 26 * K
y = tarja(c, y, 'CHAMA NO WHATSAPP: (22) 99245-8813!', 34, cor=BAR, padx=40, pady=12)
d = ImageDraw.Draw(c)
d.text((W / 2, y + 22 * K), 'Valores sujeitos a confirmação na loja.', font=F(19, 'demi'), fill=(215, 228, 255), anchor='ma')

# barra de endereço e WhatsApp, recortada da arte da própria loja
art = Image.open('/Users/user/Downloads/(Araruama tintas) lava facil da qualy.png').convert('RGBA')
p = art.crop((356, 2438, 1782, 2575))
m = Image.new('L', p.size, 0)
ImageDraw.Draw(m).rounded_rectangle((0, 0, p.width - 1, p.height - 1), radius=34, fill=255)
p.putalpha(m)
c.alpha_composite(p, ((W - p.width) // 2, H - p.height - 34 * K))

c.convert('RGB').save(f'{OUT}/2026-12-18-parede-de-fora-desbotando-no-sol.png')
