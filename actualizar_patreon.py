#!/usr/bin/env python3
"""Descarga la lista de publicaciones de Patreon de MegaMax (título, enlace y fecha)
con la API oficial de Patreon y la clave de creador.

La clave NO va en este archivo ni en el disco SSD: se lee de ~/.patreon_token
(o de la variable de entorno PATREON_TOKEN). Solo se piden títulos, enlaces y fechas.
Resultado: ../patreon_posts.json (fuera de la carpeta que se publica).
"""
import json, os, sys, time, urllib.parse, urllib.request

API = 'https://www.patreon.com/api/oauth2/v2'
AQUI = os.path.dirname(os.path.abspath(__file__))
SALIDA = os.path.join(AQUI, '..', 'patreon_posts.json')


def clave():
    t = os.environ.get('PATREON_TOKEN', '').strip()
    if not t:
        ruta = os.path.expanduser('~/.patreon_token')
        if os.path.exists(ruta):
            t = open(ruta).read().strip()
    if not t:
        sys.exit('Falta la clave: guárdala en ~/.patreon_token')
    return t


def pedir(url, token):
    r = urllib.request.Request(url, headers={'Authorization': 'Bearer ' + token, 'User-Agent': 'MegaMaxWeb/1.0', 'Accept': 'application/json'})
    with urllib.request.urlopen(r, timeout=40) as f:
        return json.load(f)


def main():
    token = clave()
    camp = pedir(API + '/campaigns', token).get('data', [])
    if not camp:
        sys.exit('La clave no devuelve ninguna campaña')
    cid = camp[0]['id']
    url = API + '/campaigns/' + cid + '/posts?' + urllib.parse.urlencode({'fields[post]': 'title,url,published_at,is_public', 'page[count]': '100'})
    posts = []
    while url:
        d = pedir(url, token)
        for p in d.get('data', []):
            a = p.get('attributes', {})
            enlace = a.get('url') or ''
            if enlace.startswith('/'):
                enlace = 'https://www.patreon.com' + enlace
            posts.append({'id': p.get('id'), 'titulo': a.get('title') or '', 'url': enlace, 'fecha': a.get('published_at') or '', 'publico': a.get('is_public')})
        url = (d.get('links') or {}).get('next')
        time.sleep(0.4)
    with open(SALIDA, 'w', encoding='utf-8') as f:
        json.dump(posts, f, ensure_ascii=False, indent=1)
    print(len(posts), 'publicaciones guardadas en', os.path.normpath(SALIDA))


if __name__ == '__main__':
    main()
