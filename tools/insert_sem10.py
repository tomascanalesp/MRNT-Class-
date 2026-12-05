import json
sl=json.load(open('tools/sem10_slides.json'))
def q(s): return "'"+s.replace("\\","\\\\").replace("'","\\'")+"'"
def val(v):
    if isinstance(v,str): return q(v)
    if isinstance(v,list): return '['+', '.join(val(x) for x in v)+']'
    return repr(v)
parts=[]
for s in sl:
    f=["type: 's-image'","src: "+q(s['src']),"icons: "+val(s['icons']),"alt: "+q(s['alt'])]
    if 'verses' in s: f+=["verses: "+val(s['verses']),"hotspots: "+val(s['hotspots'])]
    if 'note' in s: f.append("note: "+q(s['note']))
    parts.append("{\n    "+",\n    ".join(f)+"\n  }")
block="""}, {
  id: '4t2026-sem10',
  week: 'Lección 10',
  weekLong: 'Décima semana del trimestre',
  title: '10sem 4T 2026',
  subtitle: 'Autoridad y relevancia proféticas · Éxodo 3–4',
  icon: '📜',
  folder: '4T 2026',
  theme: 'sermon',
  slides: ["""+", ".join(parts)+"]\n"
src=open('index.html',encoding='utf-8').read()
marker="}, {\n  id: 'sermon-a-quien-sirves',\n  week:"
assert marker in src and "4t2026-sem10'" not in src
open('index.html','w',encoding='utf-8').write(src.replace(marker,block+marker,1))
