"""Araruama Tintas · S7 do banco de dezembro · lata de tinta como enfeite da árvore.
Molde da conta (fundo azul, catavento, tarjas, barra de endereço). Galho, luzes e lata desenhados aqui: nada de IA.
Uso: python3 gerar.py <pasta-de-saida>"""
import sys, os, math, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops

random.seed(7)
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets')
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))
K = 2
W, H = 1080 * K, 1350 * K
AV = '/System/Library/Fonts/Avenir Next.ttc'
def F(size, w='heavy'):
    return ImageFont.truetype(AV, int(size * K), index={'heavy': 8, 'bold': 0, 'demi': 2, 'medium': 5}[w])

PINK = (255, 32, 122)
BAR = (24, 110, 255)
NAVY = (14, 52, 190)
TEAL, YEL, PUR = (22, 224, 170), (255, 192, 26), (104, 46, 214)

# ---------- fundo azul do template ----------
def fundo():
    c = Image.new('RGB', (W, H))
    d = ImageDraw.Draw(c)
    cx, cy = W * 0.5, H * 0.5
    rmax = math.hypot(W, H) * 0.62
    inner, outer = (34, 92, 255), (6, 30, 140)
    for r in range(int(rmax), 0, -6):
        t = r / rmax
        col = tuple(int(inner[i] * (1 - t) + outer[i] * t) for i in range(3))
        d.ellipse((cx - r, cy - r * 1.1, cx + r, cy + r * 1.1), fill=col)
    return c.filter(ImageFilter.GaussianBlur(20)).convert('RGBA')

# ---------- luzinhas desfocadas nas cores do catavento ----------
def bokeh(c):
    cores = [YEL, PINK, TEAL, (255, 214, 120), PUR, (120, 190, 255)]
    for blur, n, rmin, rmax, a in [(38, 14, 70, 140, 120), (18, 16, 34, 70, 170)]:
        lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(lay)
        for _ in range(n):
            x = random.uniform(0, W); y = random.uniform(H * 0.3, H * 0.86)
            if W * 0.3 < x < W * 0.7 and H * 0.42 < y < H * 0.8:   # deixa a lata limpa
                continue
            r = random.uniform(rmin, rmax) * K / 2
            col = random.choice(cores)
            d.ellipse((x - r, y - r, x + r, y + r), fill=col + (a,))
        c.alpha_composite(lay.filter(ImageFilter.GaussianBlur(blur * K / 2)))

# ---------- galho de pinheiro ----------
def bez(p0, p1, p2, n):
    return [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
             (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]) for t in [i / n for i in range(n + 1)]]

def galho(lay, pts, nl, larg):
    d = ImageDraw.Draw(lay)
    d.line(pts, fill=(70, 46, 30, 255), width=int(larg), joint='curve')
    for i in range(1, len(pts)):
        x0, y0 = pts[i - 1]; x1, y1 = pts[i]
        ang = math.atan2(y1 - y0, x1 - x0)
        prog = i / len(pts)
        L = nl * (0.55 + 0.45 * math.sin(math.pi * min(1, prog * 1.15)))
        for k in range(7):
            t = k / 7
            px, py = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
            for lado in (-1, 1):
                a = ang + lado * math.radians(random.uniform(38, 62))
                l = L * random.uniform(0.8, 1.1)
                ex, ey = px + l * math.cos(a), py + l * math.sin(a) + l * 0.12
                g = random.randint(0, 3)
                col = [(18, 64, 40), (26, 86, 50), (40, 110, 62), (64, 138, 80)][g]
                d.line((px, py, ex, ey), fill=col + (255,), width=max(2, int(3.2 * K)))
                if g == 3:
                    d.line((px, py - K, ex, ey - K), fill=(120, 180, 120, 160), width=K)

def pinheiro(c, foco=True):
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    if foco:
        main = bez((W + 60 * K, 560 * K), (720 * K, 520 * K), (210 * K, 590 * K), 70)
        galho(lay, main, 62 * K, 9 * K)
        for (i, ex, ey) in [(8, 930, 520), (18, 770, 650), (30, 600, 525), (44, 350, 660), (56, 250, 530)]:
            p = main[i]
            galho(lay, bez(p, ((p[0] + ex * K) / 2, (p[1] + ey * K) / 2 - 10 * K), (ex * K, ey * K), 14), 46 * K, 5 * K)
        sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        sh.paste((0, 8, 50, 150), mask=lay.split()[3])
        c.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14 * K)), (0, 16 * K))
        c.alpha_composite(lay)
    else:   # galho desfocado no canto de baixo, dá profundidade
        main = bez((-40 * K, 900 * K), (150 * K, 850 * K), (290 * K, 905 * K), 26)
        galho(lay, main, 58 * K, 8 * K)
        lay = lay.filter(ImageFilter.GaussianBlur(9 * K))
        c.alpha_composite(lay)

# ---------- lata-enfeite (galão com alça, rótulo da loja, glitter) ----------
def lata():
    cw, ch = 330 * K, 350 * K           # corpo
    ey = 36 * K                         # altura da elipse da tampa/fundo
    pad = 40 * K
    im = Image.new('RGBA', (cw + 2 * pad, ch + ey + 2 * pad), (0, 0, 0, 0))
    ox, oy = pad, pad + ey // 2

    # rótulo plano
    lab = Image.new('RGBA', (cw, ch + ey), (250, 250, 252, 255))
    d = ImageDraw.Draw(lab)
    d.polygon([(0, ch * 0.62), (cw, ch * 0.36), (cw, ch + ey), (0, ch + ey)], fill=BAR + (255,))
    d.polygon([(0, ch * 0.62), (cw, ch * 0.36), (cw, ch * 0.36 + 16 * K), (0, ch * 0.62 + 16 * K)], fill=PINK + (255,))
    cv = Image.open(f'{S}/catavento.png').crop((0, 0, 154, 154))
    cv = cv.resize((88 * K, 88 * K), Image.LANCZOS)
    lab.alpha_composite(cv, ((cw - cv.width) // 2, 16 * K))
    txt = Image.new('RGBA', (cw * 2, 120 * K), (0, 0, 0, 0))
    td = ImageDraw.Draw(txt)
    td.text((cw, 60 * K), 'ARARUAMA', font=F(42), fill=NAVY + (255,), anchor='mm')
    txt = txt.rotate(15.5, resample=Image.BICUBIC, expand=True)
    lab.alpha_composite(txt, (cw // 2 - txt.width // 2, int(ch * 0.40) - txt.height // 2))
    t2 = Image.new('RGBA', (cw * 2, 80 * K), (0, 0, 0, 0))
    ImageDraw.Draw(t2).text((cw, 40 * K), 'TINTAS', font=F(32), fill=(255, 255, 255, 255), anchor='mm')
    t2 = t2.rotate(15.5, resample=Image.BICUBIC, expand=True)
    lab.alpha_composite(t2, (cw // 2 - t2.width // 2 + 40 * K, int(ch * 0.74) - t2.height // 2))

    # sombra cilíndrica + brilho
    sh = Image.new('L', (cw, 1))
    for x in range(cw):
        u = x / (cw - 1)
        v = 0.55 + 0.45 * math.sin(math.pi * u) ** 0.6
        v += 0.35 * math.exp(-((u - 0.28) / 0.07) ** 2)
        sh.putpixel((x, 0), max(0, min(255, int(v * 200))))
    sh = sh.resize((cw, ch + ey))
    base = lab.convert('RGB')
    luz = Image.merge('RGB', (sh, sh, sh))
    corpo = ImageChops.multiply(base, Image.merge('RGB', [sh.point(lambda p: min(255, p * 1.27))] * 3))
    brilho = sh.point(lambda p: max(0, (p - 205) * 5))
    corpo = Image.composite(Image.new('RGB', (cw, ch + ey), (255, 255, 255)), corpo, brilho.point(lambda p: int(p * 0.55)))

    # glitter / "açúcar"
    gl = Image.new('RGBA', (cw, ch + ey), (0, 0, 0, 0))
    gd = ImageDraw.Draw(gl)
    for _ in range(2600):
        x, y = random.uniform(0, cw), random.uniform(0, ch)
        r = random.choice([0.6, 0.8, 1, 1, 1.4]) * K
        a = random.randint(40, 170)
        gd.ellipse((x - r, y - r, x + r, y + r), fill=(255, 255, 255, a))
    corpo = corpo.convert('RGBA')
    corpo.alpha_composite(gl)

    # máscara do corpo: retângulo com fundo elíptico
    m = Image.new('L', im.size, 0)
    md = ImageDraw.Draw(m)
    md.rectangle((ox, oy, ox + cw, oy + ch), fill=255)
    md.ellipse((ox, oy + ch - ey // 2, ox + cw, oy + ch + ey // 2), fill=255)
    full = Image.new('RGBA', im.size, (0, 0, 0, 0))
    full.paste(corpo, (ox, oy))
    im.paste(full, (0, 0), m)

    # aro de baixo e tampa prateados
    d = ImageDraw.Draw(im)
    d.arc((ox, oy + ch - ey // 2, ox + cw, oy + ch + ey // 2), 0, 180, fill=(150, 156, 170, 255), width=7 * K)
    for i, col in enumerate([(120, 126, 140), (205, 210, 220), (170, 176, 190)]):
        r = 0 if i == 0 else (6 * K if i == 1 else 26 * K)
        d.ellipse((ox + r, oy - ey // 2 + r * 0.25, ox + cw - r, oy + ey // 2 - r * 0.25), fill=col + (255,))
    d.ellipse((ox + 40 * K, oy - ey // 2 + 12 * K, ox + cw - 40 * K, oy + ey // 2 - 12 * K), outline=(235, 238, 245, 255), width=3 * K)
    return im, ox, oy, cw

def alca_e_cordao(c, lx, ly, ox, oy, cw, topo):
    d = ImageDraw.Draw(c)
    e1 = (lx + ox + 6 * K, ly + oy + 40 * K)
    e2 = (lx + ox + cw - 6 * K, ly + oy + 40 * K)
    top = (lx + ox + cw / 2, ly + oy - 105 * K)
    arco = bez(e1, (top[0], top[1] - 80 * K), e2, 40)
    d.line(arco, fill=(60, 66, 80, 255), width=8 * K, joint='curve')
    d.line([(x - 2 * K, y - 2 * K) for x, y in arco], fill=(200, 205, 215, 255), width=3 * K, joint='curve')
    for e in (e1, e2):
        d.ellipse((e[0] - 14 * K, e[1] - 14 * K, e[0] + 14 * K, e[1] + 14 * K), fill=(150, 156, 170, 255), outline=(90, 96, 110, 255), width=2 * K)
    pega = (top[0], top[1] - 40 * K + 4 * K)
    # cordão prateado (dois fios torcidos) até o galho
    for dx, col in [(-2 * K, (210, 214, 224, 255)), (2 * K, (160, 166, 180, 255))]:
        pts = [(pega[0] + dx + 3 * K * math.sin(i / 3), pega[1] - (pega[1] - topo) * i / 60) for i in range(61)]
        d.line(pts, fill=col, width=3 * K)
    # laçada sobre a alça
    d.ellipse((pega[0] - 16 * K, pega[1] - 10 * K, pega[0] + 16 * K, pega[1] + 14 * K), outline=(210, 214, 224, 255), width=3 * K)

def tarja(c, y, txt, size, cor=BAR, fg='white', padx=34, pady=10):
    d = ImageDraw.Draw(c)
    f = F(size)
    tw = d.textlength(txt, font=f)
    x0 = (W - tw) / 2 - padx * K
    bh = size * 1.18 * K + 2 * pady * K
    d.rectangle((x0, y, x0 + tw + 2 * padx * K, y + bh), fill=cor)
    d.text((W / 2, y + bh / 2 + size * 0.04 * K), txt, font=f, fill=fg, anchor='mm')
    return y + bh

# ---------- montagem ----------
c = fundo()
bokeh(c)

L = Image.open(f'{S}/logo_at2.png')
lw = 200 * K
L = L.resize((lw, int(L.height * lw / L.width)), Image.LANCZOS)
c.alpha_composite(L, ((W - lw) // 2, 34 * K))

d = ImageDraw.Draw(c)
y = 200 * K
f = F(24)
t = 'NESTE NATAL:'
tw = d.textlength(t, font=f)
d.rounded_rectangle(((W - tw) / 2 - 18 * K, y, (W + tw) / 2 + 18 * K, y + 44 * K), radius=22 * K, fill=YEL)
d.text((W / 2, y + 23 * K), t, font=f, fill=(20, 30, 90), anchor='mm')
y += 58 * K
y = tarja(c, y, 'SEU MAIOR PRESENTE', 52) + 10 * K
y = tarja(c, y, 'É UMA CASA PINTADA!', 70, cor=(255, 255, 255), fg=NAVY)

can, ox, oy, cw = lata()
lx = (W - can.width) // 2 + 20 * K
ly = 640 * K
alca_e_cordao(c, lx, ly, ox, oy, cw, topo=560 * K)
sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
ImageDraw.Draw(sh).ellipse((lx + 70 * K, ly + can.height - 40 * K, lx + can.width - 70 * K, ly + can.height + 10 * K), fill=(0, 8, 50, 120))
c.alpha_composite(sh.filter(ImageFilter.GaussianBlur(24 * K)))
c.alpha_composite(can, (lx, ly))
pinheiro(c, foco=True)

d = ImageDraw.Draw(c)
y = 1072 * K
d.text((W / 2, y), 'Quer pintar antes do Natal? A gente te diz o que levar.', font=F(30, 'demi'), fill='white', anchor='ma')
y += 56 * K
tarja(c, y, 'CHAMA NO WHATSAPP: (22) 99245-8813!', 34, cor=BAR, padx=40, pady=12)

# barra de endereço e WhatsApp, recortada da arte da própria loja
art = Image.open('/Users/user/Downloads/(Araruama tintas) lava facil da qualy.png').convert('RGBA')
p = art.crop((356, 2438, 1782, 2575))
m = Image.new('L', p.size, 0)
ImageDraw.Draw(m).rounded_rectangle((0, 0, p.width - 1, p.height - 1), radius=34, fill=255)
p.putalpha(m)
c.alpha_composite(p, ((W - p.width) // 2, H - p.height - 34 * K))

c.convert('RGB').save(f'{OUT}/S7-lata-enfeite-de-natal.png')
print('ok')
