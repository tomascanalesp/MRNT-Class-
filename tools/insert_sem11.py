import json
sl=json.load(open('tools/sem11_slides.json'))
def q(s): return "'"+s.replace("\\","\\\\").replace("'","\\'")+"'"
def val(v):
    if isinstance(v,str): return q(v)
    if isinstance(v,list): return '['+', '.join(val(x) for x in v)+']'
    return repr(v)
parts=[]
for s in sl:
    f=["type: 's-image'","src: "+q(s['src']),"icons: "+val(s['icons']),"alt: "+q(s['alt'])]
    if 'verses' in s: f+=["verses: "+val(s['verses']),"hotspots: "+val(s['hotspots'])]
    parts.append("{\n    "+",\n    ".join(f)+"\n  }")
block="""}, {
  id: '4t2026-sem11',
  week: 'Lección 11',
  weekLong: 'Undécima semana del trimestre',
  title: '11sem 4T 2026',
  subtitle: 'Manifestación profética en momentos cruciales · Jueces 4–5',
  icon: '🔥',
  folder: '4T 2026',
  theme: 'sermon',
  slides: ["""+", ".join(parts)+"]\n"
src=open('index.html',encoding='utf-8').read()
marker="}, {\n  id: 'sermon-a-quien-sirves',\n  week:"
assert marker in src and "4t2026-sem11'" not in src
open('index.html','w',encoding='utf-8').write(src.replace(marker,block+marker,1))
