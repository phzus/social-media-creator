"""Arte do motion de 16/12 da Max no molde do último post (dono em primeiro plano,
estante azulada com linha de gráfico, névoa azul-clara embaixo, título em tarja marinho)."""
import os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops, ImageEnhance

S = '/private/tmp/claude-501/s/616165800280/scratchpad/max16'
OUT = sys.argv[1]
W, H = 1080, 1350
AV = '/System/Library/Fonts/Avenir Next.ttc'
def F(size, w='bold'):
    return ImageFont.truetype(AV, size, index={'heavy': 8, 'bold': 0, 'demi': 2, 'medium': 5, 'regular': 7}[w])

FRAME = f'{S}/own/o_40.50.jpg'
CUT = f'{S}/own/dono_recorte.png'
ZOOM, DX, DY = 1.12, 40, -150   # dono um pouco maior e mais alto

BOX = (190, 880, 190 + 1760, 880 + 2200)
def place(im):
    return im.crop(BOX).resize((W, H), Image.LANCZOS)

def grade(im, amount=1.0):
    """tom azul-petróleo do post de referência"""
    g = ImageEnhance.Color(im).enhance(1 - 0.55 * amount)
    tint = Image.new('RGB', im.size, (40, 120, 175))
    g = ImageChops.blend(g, ImageChops.multiply(g, tint).point(lambda v: min(255, int(v * 1.9))), 0.75 * amount)
    return ImageEnhance.Brightness(g).enhance(1.02)

def chart_line(size):
    lay = Image.new('RGBA', size, (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    pts = [(-20, 700), (80, 660), (150, 675), (215, 560), (270, 600), (330, 380), (390, 470), (450, 300), (520, 340), (600, 150), (680, 300), (770, 260), (880, 340), (1100, 220)]
    glow = Image.new('RGBA', size, (0, 0, 0, 0))
    ImageDraw.Draw(glow).line(pts, fill=(120, 210, 255, 200), width=18, joint='curve')
    glow = glow.filter(ImageFilter.GaussianBlur(16))
    d.line(pts, fill=(205, 240, 255, 255), width=5, joint='curve')
    for x, y in pts[1:-1]:
        d.ellipse((x - 7, y - 7, x + 7, y + 7), fill=(225, 248, 255, 255))
    return Image.alpha_composite(glow, lay)

def fog(c):
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    y0 = 640
    for y in range(y0, H):
        t = min((y - y0) / 480, 1)
        a = int(250 * (t ** 1.15))
        d.line([(0, y), (W, y)], fill=(126, 178, 214, a))
    c.alpha_composite(lay)
    # MAX grande e apagado atrás do texto, como no post
    L = Image.open(f'{S}/logo.png')
    L = L.resize((980, int(L.height * 980 / L.width)), Image.LANCZOS)
    L.putalpha(L.split()[3].point(lambda v: int(v * 0.10)))
    c.alpha_composite(L, ((W - 980) // 2, 1010))

def logo(c):
    L = Image.open(f'{S}/logo.png')
    L = L.resize((250, int(L.height * 250 / L.width)), Image.LANCZOS)
    c.alpha_composite(L, (W - 250 - 60, 60))

def box_text(c, y, lines, size, weight, fill, padx=34, pady=14, upper=True, tw=None):
    d = ImageDraw.Draw(c)
    f = F(size, weight)
    asc, desc = f.getmetrics()
    lh = int(size * 1.08)
    widths = [d.textlength(l, font=f) for l in lines]
    bw = max(widths) + 2 * padx
    bh = lh * len(lines) + 2 * pady
    x0 = (W - bw) / 2
    if fill:
        lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(lay).rectangle((x0, y, x0 + bw, y + bh), fill=fill)
        c.alpha_composite(lay)
    d = ImageDraw.Draw(c)
    for i, (l, w) in enumerate(zip(lines, widths)):
        ty = y + pady + i * lh - int(size * 0.13)
        d.text(((W - w) / 2 + 2, ty + 3), l, font=f, fill=(10, 40, 70, 90))
        d.text(((W - w) / 2, ty), l, font=f, fill='white')
    return y + bh

def pill(c, y, text):
    d = ImageDraw.Draw(c)
    f = F(40, 'heavy')
    tw = d.textlength(text, font=f)
    bw, bh = tw + 180, 92
    x0 = (W - bw) / 2
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lay)
    ld.rounded_rectangle((x0, y, x0 + bw, y + bh), radius=bh // 2, fill=(160, 200, 232, 215))
    c.alpha_composite(lay)
    d = ImageDraw.Draw(c)
    d.text((x0 + 56, y + 18), text, font=f, fill='white')
    cx, cy, r = x0 + bw - 80, y + bh / 2, 30
    d.ellipse((cx - r, cy - r, cx + r, cy + r), outline='white', width=5)
    d.line((cx - 14, cy, cx + 13, cy), fill='white', width=6)
    d.line((cx + 2, cy - 12, cx + 14, cy), fill='white', width=6)
    d.line((cx + 2, cy + 12, cx + 14, cy), fill='white', width=6)

def base():
    fr = Image.open(FRAME).convert('RGB')
    bg = grade(place(fr), 1.0).filter(ImageFilter.GaussianBlur(2)).convert('RGBA')
    bg.alpha_composite(chart_line((W, H)))
    if os.path.exists(CUT):
        cut = place(Image.open(CUT).convert('RGBA'))
        rgb = ImageEnhance.Contrast(ImageEnhance.Color(cut.convert('RGB')).enhance(0.95)).enhance(1.05).convert('RGBA')
        rgb.putalpha(cut.split()[3])
        # contorno claro sutil, como no recorte do post
        bg.alpha_composite(rgb)
    fog(bg)
    logo(bg)
    return bg

BASE = base()

def contato(c, y):
    d = ImageDraw.Draw(c)
    f = F(30, 'demi')
    t = '(22) 99856-6220  ·  R. Visc. do Rio Branco, 350  ·  São Cristóvão, Cabo Frio'
    d.text(((W - d.textlength(t, font=f)) / 2, y), t, font=f, fill=(255, 255, 255, 235))

def estatico(name, kicker, head, sub, cta, head_size):
    c = BASE.copy()
    def run(c, y):
        y = box_text(c, y, kicker, 50, 'demi', None, pady=6) + 6
        y = box_text(c, y, head, head_size, 'bold', (30, 78, 122, 230)) + 24
        y = box_text(c, y, sub, 36, 'regular', (62, 128, 186, 230), pady=10, padx=26) + 34
        pill(c, y, cta); y += 104 + 26
        contato(c, y); return y + 40
    end = run(c.copy(), 0)
    run(c, H - 60 - end)
    c.convert('RGB').save(f'{OUT}/{name}.png')

estatico('2026-12-16-estatico-desistir-ate-20-12',
    ['PEDIU ENTRADA NO SIMPLES PRA 2027?'],
    ['DÁ PRA DESISTIR', 'ATÉ DOMINGO, 20/12!'],
    ['DEPOIS DISSO, A ESCOLHA VALE PRA 2027 INTEIRO'],
    'MANDA "REVER" NO WHATSAPP', 82)
