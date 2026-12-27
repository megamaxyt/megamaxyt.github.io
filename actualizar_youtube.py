#!/usr/bin/env python3
"""Añade a youtube_megamaxlive.json los vídeos nuevos del canal de reacciones (megamaxlive),
leyendo su lista pública (RSS). Solo añade; nunca borra lo que ya había."""
import html, json, os, re, urllib.request

CANAL_ID = 'UCq8W7Pd_kWesQZWGaFLkoUQ'   # MegaMaxLive (reacciones)
AQUI = os.path.dirname(os.path.abspath(__file__))
RUTA = os.path.join(AQUI, 'youtube_megamaxlive.json')

lista = json.load(open(RUTA, encoding='utf-8'))
tengo = {v['id'] for v in lista}
xml = urllib.request.urlopen('https://www.youtube.com/feeds/videos.xml?channel_id=' + CANAL_ID, timeout=30).read().decode('utf-8')
nuevos = []
for e in re.findall(r'<entry>(.*?)</entry>', xml, re.S):
    vid = re.search(r'<yt:videoId>([\w-]{11})</yt:videoId>', e)
    tit = re.search(r'<title>(.*?)</title>', e, re.S)
    if not (vid and tit) or vid.group(1) in tengo or '/shorts/' in e: continue
    nuevos.append({'id': vid.group(1), 'titulo': html.unescape(tit.group(1)).strip()})
if nuevos:
    with open(RUTA, 'w', encoding='utf-8') as f:
        json.dump(nuevos + lista, f, ensure_ascii=False, indent=1)
print(len(nuevos), 'vídeos nuevos de megamaxlive;', len(nuevos) + len(lista), 'en total')
