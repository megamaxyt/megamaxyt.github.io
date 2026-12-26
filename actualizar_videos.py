#!/usr/bin/env python3
# Vuelve a leer los últimos vídeos del canal de YouTube y los guarda en js/videos.js.
# Se lanza con doble clic en "Actualizar videos.command".
import re, html, json, os, datetime, urllib.request

CANAL_ID = 'UCD6b21hEAvfnXVy2MxRwJxQ'          # MEGAMAX plus
CANAL_URL = 'https://www.youtube.com/@megamaxplus'
CANAL_NOMBRE = 'MEGAMAX plus'
CUANTOS = 6

aqui = os.path.dirname(os.path.abspath(__file__))
xml = urllib.request.urlopen('https://www.youtube.com/feeds/videos.xml?channel_id=' + CANAL_ID, timeout=30).read().decode('utf-8')
lista = []
for e in re.findall(r'<entry>(.*?)</entry>', xml, re.S):
    vid = re.search(r'<yt:videoId>([\w-]{11})</yt:videoId>', e)
    tit = re.search(r'<title>(.*?)</title>', e, re.S)
    fec = re.search(r'<published>(\d{4}-\d{2}-\d{2})', e)
    if not (vid and tit and fec): continue
    titulo = html.unescape(tit.group(1)).strip()
    corto = '#shorts' in titulo.lower() or '/shorts/' in e
    if corto: continue                      # los shorts no entran, solo vídeos largos
    lista.append({'id': vid.group(1), 'titulo': titulo.replace('#shorts', '').strip(), 'fecha': fec.group(1), 'corto': corto})
    if len(lista) == CUANTOS: break
if not lista: raise SystemExit('No se ha podido leer ningún vídeo; no se cambia nada.')
datos = {'canal': CANAL_NOMBRE, 'url': CANAL_URL, 'actualizado': datetime.date.today().isoformat(), 'lista': lista}
with open(os.path.join(aqui, 'js', 'videos.js'), 'w', encoding='utf-8') as f:
    f.write('// Generado por actualizar_videos.py. No editar a mano.\nconst VIDEOS = ' + json.dumps(datos, ensure_ascii=False, indent=2) + ';\n')
print('Guardados', len(lista), 'vídeos de', CANAL_NOMBRE)
