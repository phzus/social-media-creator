# Prévia interna do feed novo da MR (360 dez/jan). Uso: python3 gerar.py  ->  index.html (autocontido)
# Fotos: recortes das artes antigas da MR na Downloads (img/). Copy: versão de PH de 11/12.
import base64, json, os, re, urllib.request
from PIL import Image
from io import BytesIO

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '../../../..'))
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36'

def b64img(path, w=None, q=80):
    im = Image.open(path).convert('RGB')
    if w and im.width > w: im = im.resize((w, int(im.height * w / im.width)))
    buf = BytesIO(); im.save(buf, 'JPEG', quality=q)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()

# fontes: só o subset latin, embutido
css = open(os.path.join(AQUI, 'fontes/fonts.css'), encoding='utf-8').read()
blocos = re.findall(r'/\* (\S+) \*/\s*(@font-face \{.*?\})', css, re.S)
fontes = ''
for sub, bloco in blocos:
    if sub != 'latin': continue
    url = re.search(r'url\((.*?)\)', bloco).group(1)
    cache = os.path.join(AQUI, 'fontes', os.path.basename(url))
    if not os.path.exists(cache):
        req = urllib.request.Request(url, headers={'User-Agent': UA})
        open(cache, 'wb').write(urllib.request.urlopen(req).read())
    data = base64.b64encode(open(cache, 'rb').read()).decode()
    fontes += bloco.replace(f'url({url})', f'url(data:font/woff2;base64,{data})') + '\n'

IMG = {k: b64img(os.path.join(AQUI, 'img', k + '.jpg'), 1000) for k in
       ['fan', 'stack', 'fach', 'fita', 'loja', 'hinge', 'chapa', 'mdfs']}
IMG['logo'] = b64img(os.path.join(AQUI, 'img', 'logo.jpg'), 400, 88)
COLETA = os.path.join(RAIZ, 'clients/mr-distribuidora-mdf/referencias/2026-11-30-coleta-instagram')
HOJE = [b64img(os.path.join(COLETA, f'mr.distribuidoramdf-post-0{i}.jpg'), 420, 72) for i in range(1, 10)]
MESTRE = [b64img(os.path.join(RAIZ, f'clients/mestre-da-obra-araruama/apresentacoes/2026-12-planejamento/artes/{n}.jpg'), 420, 72)
          for n in ['02', '05', '08']]

# peças na ordem do grid (mais nova em cima, à esquerda). Copy da versão de PH.
PECAS = [
 dict(d='seg 11/01', t='combo', selo='Combinação pronta · 01', hl=['4 combinações de MDF', 'para testar no seu ', '*projeto.'],
      canto='1/6', nota='Carrossel. Combinações por família de cor (plano B), sem afirmar estoque.'),
 dict(d='sex 08/01', t='venda', foto='fita', selo='MR · MDF', hl=['MDF, CORTE E FITAGEM.', '*ORCE AS PEÇAS DO PROJETO!'],
      ap='Consulte os serviços para as medidas e especificações do seu projeto.', cta='Envie sua lista para orçamento',
      nota='🔒 Só sai se a MR confirmar corte e fitagem. Plano B: "Falta escolher as chapas!".'),
 dict(d='qua 06/01', t='video', foto='chapa', hl=['Olha essa chapa', '*na luz do dia.'], canto='Vídeo · 0:30',
      nota='Capa do Reels falado, gravado pela MR.'),
 dict(d='seg 04/01', t='claro', foto='stack', selo='Ficha do padrão · 01', hl=['[PADRÃO]', '*De ponta a ponta.'],
      etq=['[MARCA] · [LINHA]', '[MEDIDAS] · [ACABAMENTO]'], cta='Pergunte quais padrões a MR tem em estoque', layout='ficha',
      nota='Peça-modelo do sistema novo. Nome e foto do padrão vêm da MR.'),
 dict(d='seg 28/12', t='claro', foto='hinge', selo='Antes de chamar o marceneiro · 01', hl=['Antes de chamar', '*o marceneiro:'],
      lista=['O que guardar', 'Cor com o piso', 'Abrir ou correr', 'Quanto gastar'], cta='Salve para sua reforma', layout='lista',
      nota='Série nova pra quem vai reformar.'),
 dict(d='sex 25/12', t='natal', hl=['Que a mesa esteja cheia.', '*E a oficina, em descanso.'], ap='Feliz Natal! Equipe MR Distribuidora MDF.',
      nota='Foto da mesa posta ainda a produzir (o quadro quente marca o lugar).'),
 dict(d='seg 21/12', t='claro', foto='mdfs', selo='Oficina', hl=['Nem todo retalho', '*precisa ir embora.'],
      etq=['GABARITO · DIVISÓRIA', 'PRATELEIRA'], cta='Salve para organizar a oficina', layout='amostra',
      nota='Educativo pro marceneiro.'),
 dict(d='sex 18/12', t='venda', foto='fan', selo='MR · MDF', hl=['O MÓVEL É PARA JANEIRO.', '*O ORÇAMENTO PODE SER AGORA!'],
      ap='Já tem a lista de materiais do projeto? Consulte os valores com a MR.', cta='Envie sua lista para orçamento',
      nota='Venda. Textura em tela cheia, etiqueta branca, rodapé azul.'),
 dict(d='seg 14/12', t='claro', foto='fan', selo='15 de dezembro', hl=['O móvel começa no desenho.', '*E ganha forma na chapa.'],
      etq=['DIA DO ARQUITETO', 'E URBANISTA'], cta='Marque um arquiteto', layout='planta',
      nota='Data. Planta ao fundo, amostras reais por cima.'),
]

HTML = open(os.path.join(AQUI, 'molde.html'), encoding='utf-8').read()
HTML = (HTML.replace('/*FONTES*/', fontes)
        .replace('__DADOS__', json.dumps(dict(img=IMG, pecas=PECAS, hoje=HOJE, mestre=MESTRE), ensure_ascii=False)))
open(os.path.join(AQUI, 'index.html'), 'w', encoding='utf-8').write(HTML)
print('ok', round(len(HTML) / 1e6, 2), 'MB')
