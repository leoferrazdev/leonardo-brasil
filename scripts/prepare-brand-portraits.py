"""Composição determinística; não altera rosto, cabelo ou roupa."""
from pathlib import Path
from PIL import Image, ImageFilter
import hashlib, json

root = Path(__file__).resolve().parent.parent
out = root / 'public/brand'
sources = [
    (Path('D:/LEONARDO/Drive/Projetos/leobrasil/materiais/Retrato minimalista com moldura geométrica colorida.png'), 'retrato-original-sem-aro.png', 627, 620, 545, 1050),
    (Path('C:/Users/leona/.codex/generated_images/01a266fd-28f3-7da1-8de2-5e0d6258f899/exec-e87ad713-fbc1-4447-8b18-fe68e58949a5.png'), 'retrato-cintura-extensao-gerada.png', 540, 400, 325, 675),
]
records = []
for source, name, cx, cy, radius, limit in sources:
    im = Image.open(source).convert('RGB')
    mask = Image.new('L', im.size)
    px, mp = im.load(), mask.load()
    for y in range(min(limit, im.height)):
        for x in range(im.width):
            rgb = px[x,y]
            if (x-cx)**2+(y-cy)**2 > radius**2 and max(rgb)>150 and max(rgb)-min(rgb)>75:
                mp[x,y] = 255
    mask = mask.filter(ImageFilter.MaxFilter(15))
    mp = mask.load()
    for y in range(im.height):
        for x in range(im.width):
            rgb = px[x,y]
            if not (min(rgb)>130 or (max(rgb)>150 and max(rgb)-min(rgb)>75)):
                mp[x,y] = 0
    result = Image.composite(Image.new('RGB', im.size, '#ffffff'), im, mask)
    result.save(out / name, optimize=True)
    records.append({'source':str(source),'sha256':hashlib.sha256(source.read_bytes()).hexdigest(),'output':name,'size':im.size,'operation':'remoção do aro por máscara de cor periférica e composição branca; sem redimensionamento ou retoque facial','provenance':'foto original fornecida' if 'original' in name else 'extensão previamente gerada; rosto não substituído pelo original; não apresentar como foto integralmente real'})
(out/'retratos-procedencia.json').write_text(json.dumps(records,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
