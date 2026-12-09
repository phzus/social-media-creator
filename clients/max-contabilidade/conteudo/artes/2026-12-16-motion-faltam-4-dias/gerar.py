import re, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

S = '/private/tmp/claude-501/s/616165800280/scratchpad/max16'
OUT = sys.argv[1]
W, H = 1080, 1920
NAVY = (0, 56, 95)
NAVY2 = (0, 78, 119)
BLUE = (24, 128, 230)
LIGHT = (0, 167, 255)
AV = '/System/Library/Fonts/Avenir Next.ttc'
def F(size, w='heavy'):
    return ImageFont.truetype(AV, size, index={'heavy': 8, 'bold': 0, 'demi': 2, 'medium': 5}[w])

def photo_video(name, s, cx, bottom=2290):
    im = Image.open(f'{S}/frames/{name}.jpg').convert('RGB')
    w, h = 1080 / s, 1100 / s
    x0 = min(max(cx - w / 2, 0), 2160 - w)
    return im.crop((int(x0), int(bottom - h), int(x0 + w), bottom)).resize((1080, 1100), Image.LANCZOS)

def photo_fachada():
    a = Image.open('/Users/user/Downloads/(Max contabilidade)MAX_Localização.png').convert('RGB')
    a = a.crop((130, 0, 950, 590))
    k = 1080 / a.width
    a = a.resize((1080, int(a.height * k)), Image.LANCZOS)
    return a

def base(photo):
    c = Image.new('RGB', (W, H), NAVY)
    # degradê azul (claro em cima, marinho embaixo) como nas artes da Max
    g = Image.new('RGB', (1, H))
    for y in range(H):
        t = min(max((y - 700) / (H - 700), 0), 1)
        g.putpixel((0, y), tuple(int(BLUE[i] * (1 - t) + NAVY[i] * t) for i in range(3)))
    c.paste(g.resize((W, H)))
    ph = photo
    mask = Image.new('L', ph.size, 255)
    md = ImageDraw.Draw(mask)
    fade0 = ph.height - 420
    for y in range(fade0, ph.height):
        md.line([(0, y), (W, y)], fill=int(255 * (1 - (y - fade0) / 420) ** 1.6))
    c.paste(ph, (0, 0), mask)
    # leve tom azul por cima da foto + escurecido no topo pro logo
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(ov)
    for y in range(0, 420):
        od.line([(0, y), (W, y)], fill=(0, 30, 60, int(150 * (1 - y / 420))))
    for y in range(0, ph.height):
        od.line([(0, y), (W, y)], fill=(10, 90, 170, 40))
    c = Image.alpha_composite(c.convert('RGBA'), ov)
    return c

def marca(c):
    L = Image.open(f'{S}/logo.png')
    L = L.resize((1300, int(L.height * 1300 / L.width)), Image.LANCZOS)
    a = L.split()[3].point(lambda v: int(v * 0.07))
    L.putalpha(a)
    c.alpha_composite(L, ((W - L.width) // 2, 1560))

def logo(c):
    L = Image.open(f'{S}/logo.png')
    k = 260 / L.width
    L = L.resize((260, int(L.height * k)), Image.LANCZOS)
    c.alpha_composite(L, ((W - L.width) // 2, 215))

def pill(c):
    b = Image.open('/Users/user/Downloads/(Max contabilidade)MAX_Localização.png').convert('RGBA')
    p = b.crop((168, 1181, 912, 1291))
    m = Image.new('L', p.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, p.width - 1, p.height - 1), radius=p.height // 2, fill=255)
    p.putalpha(m)
    k = 900 / p.width
    p = p.resize((900, int(p.height * k)), Image.LANCZOS)
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    y = 1365
    ImageDraw.Draw(sh).rounded_rectangle(((W - 900) // 2, y + 10, (W + 900) // 2, y + 10 + p.height), radius=p.height // 2, fill=(0, 20, 40, 120))
    sh = sh.filter(ImageFilter.GaussianBlur(14))
    c.alpha_composite(sh)
    c.alpha_composite(p, ((W - 900) // 2, y))

def parse(line):
    # [texto] = tarja azul-clara
    return [(m.group(1) or m.group(2), bool(m.group(1))) for m in re.finditer(r'\[([^\]]+)\]|([^\[]+)', line)]

def text_block(c, blocks, bottom=1325):
    d = ImageDraw.Draw(c)
    rows = []
    for kind, size, w, lines, gap in blocks:
        f = F(size, w)
        for ln in lines:
            segs = parse(ln)
            asc, desc = f.getmetrics()
            hh = asc + desc
            rows.append((f, segs, hh, kind, gap if ln == lines[-1] else 0, size))
    pad = 0.16
    total = sum(r[2] * (1 + (0.32 if any(s[1] for s in r[1]) else 0.06)) + r[4] for r in rows)
    y = bottom - total
    for f, segs, hh, kind, gap, size in rows:
        hl = any(s[1] for s in segs)
        widths = [d.textlength(t, font=f) + (size * 0.5 if h else 0) for t, h in segs]
        x = (W - sum(widths)) / 2
        lh = hh * (1 + (0.32 if hl else 0.06))
        ty = y + (lh - hh) / 2
        for (t, h), wd in zip(segs, widths):
            if h:
                d.rounded_rectangle((x, ty - size * 0.10, x + wd, ty + hh * 0.98), radius=int(size * 0.16), fill=LIGHT)
                d.text((x + size * 0.25, ty), t, font=f, fill='white')
            else:
                d.text((x, ty), t, font=f, fill='white')
            x += wd
        y += lh + gap

def frame(photo, blocks, name, cta=True, com_logo=True):
    c = base(photo)
    marca(c)
    if com_logo:
        logo(c)
    text_block(c, blocks)
    if cta:
        pill(c)
    c.convert('RGB').save(f'{OUT}/{name}.png')
    return c

dono = photo_video('v1_6', 0.68, 1080)
trib = photo_video('v2_5', 0.95, 1250)
equipe = photo_video('v4_5', 0.95, 860)
mesa = photo_video('v3_3', 0.9, 1300)
fach = photo_fachada()

frame(dono, [
    ('h', 116, 'heavy', ['FALTAM [4 DIAS]'], 18),
    ('h', 71, 'heavy', ['ESCOLHA DO SIMPLES', 'DE 2027'], 0),
], '00-capa')

frame(dono, [
    ('h', 132, 'heavy', ['FALTAM', '[4 DIAS]'], 22),
    ('s', 56, 'demi', ['pra desistir da escolha', 'do Simples de 2027'], 0),
], '01-tela-1')

frame(trib, [
    ('h', 78, 'heavy', ['PEDIU ENTRADA', 'NO [SIMPLES] PRA 2027?'], 26),
    ('s', 51, 'demi', ['Ou escolheu pagar IBS e CBS,', 'os impostos novos, fora do DAS?'], 0),
], '02-tela-2')

frame(equipe, [
    ('h', 76, 'heavy', ['DÁ PRA DESISTIR ATÉ'], 14),
    ('h', 103, 'heavy', ['[DOMINGO, 20]'], 10),
    ('h', 76, 'heavy', ['DE DEZEMBRO.'], 0),
], '03-tela-3')

frame(mesa, [
    ('h', 73, 'heavy', ['DEPOIS DESSA DATA,', 'A ESCOLHA VALE', 'PRA [2027.]'], 26),
    ('s', 51, 'demi', ['Confira a conta até domingo, 20.'], 0),
], '04-tela-4')

frame(fach, [
    ('h', 89, 'heavy', ['MANDA [REVER]', 'NO WHATSAPP'], 0),
], '05-tela-5', com_logo=False)
