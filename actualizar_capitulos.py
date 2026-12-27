#!/usr/bin/env python3
"""Genera js/capitulos.js a partir de:
  ../patreon_posts.json       (lo crea actualizar_patreon.py con la API oficial)
  ../youtube_megamaxlive.json (lista de vídeos del canal megamaxlive: id y título)
Cada fila es una publicación de Patreon, con el mismo número de capítulo que tiene allí.
Los títulos que no se saben clasificar se listan al final, sin inventar nada.
"""
import json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
P = json.load(open(os.path.join(AQUI, '..', 'patreon_posts.json'), encoding='utf-8'))
_y = os.path.join(AQUI, 'youtube_megamaxlive.json')   # copia dentro de la web (la mantiene actualizar_youtube.py)
Y = json.load(open(_y if os.path.exists(_y) else os.path.join(AQUI, '..', 'youtube_megamaxlive.json'), encoding='utf-8'))

# orden y nombre de los bloques de cada título
BLOQUES = [
 ('jojos', 'P1', 'Parte 1 · Phantom Blood'), ('jojos', 'P2', 'Parte 2 · Battle Tendency'), ('jojos', 'P3', 'Parte 3 · Stardust Crusaders'),
 ('sendokai', 'S', 'Sendokai Champions'), ('sendokai', 'R', 'Sendokai Champions 3: Rebirth'),
 ('black-clover', 'S', 'Black Clover'),
 ('invencible', 'T1', 'Temporada 1'), ('invencible', 'T2', 'Temporada 2'), ('invencible', 'T3', 'Temporada 3'), ('invencible', 'T4', 'Temporada 4'),
 ('arcane', 'T1', 'Temporada 1'), ('arcane', 'T2', 'Temporada 2'),
 ('avatar-netflix', 'T1', 'Temporada 1'),
 ('avatar', 'L1', 'Libro 1 · Agua'), ('avatar', 'L2', 'Libro 2 · Tierra'), ('avatar', 'L3', 'Libro 3 · Fuego'), ('avatar', 'PELI', 'Película'),
 ('korra', 'K1', 'Libro 1 · Aire'), ('korra', 'K2', 'Libro 2 · Espíritus'), ('korra', 'K3', 'Libro 3 · Cambio'), ('korra', 'K4', 'Libro 4 · Balance'),
 ('one-piece', 'S', 'Capítulos'),
 ('quintillizas', 'T1', 'Temporada 1'), ('quintillizas', 'T2', 'Temporada 2'), ('quintillizas', 'X', 'OVAs y película'),
 ('re-zero', 'T1', 'Temporada 1'), ('re-zero', 'T2', 'Temporada 2'), ('re-zero', 'T3', 'Temporada 3'), ('re-zero', 'T4', 'Temporada 4'),
 ('mushoku-tensei', 'T1', 'Temporada 1'), ('mushoku-tensei', 'T2', 'Temporada 2'), ('mushoku-tensei', 'T3', 'Temporada 3'),
 ('fma-brotherhood', 'S', 'Capítulos'), ('gachiakuta', 'S', 'Capítulos'), ('wind-breaker', 'T2', 'Temporada 2'),
 ('hunter-x-hunter', 'S', 'Capítulos'), ('hunter-x-hunter', 'X', 'Película'),
 ('vinland-saga', 'T1', 'Temporada 1'), ('vinland-saga', 'T2', 'Temporada 2'),
 ('shingeki-peliculas', 'S', 'Películas'),
 ('pancreas', 'S', 'Película'), ('como-entrenar-a-tu-dragon', 'S', 'Películas'),
]
KORRA = {'AIRE': 'K1', 'ESPÍRITUS': 'K2', 'CAMBIO': 'K3', 'BALANCE': 'K4'}


def nums(s):
    return [int(x) for x in re.findall(r'\d+', re.sub(r'\([^)]*\)', '', s))]


def patreon(t):
    """título de Patreon → (título del catálogo, bloque, cola con los números) o None"""
    T = t.upper().strip()
    m = re.match(r'JOJOS PARTE (\d)\s*[:\-]\s*(.+)$', T)
    if m: return 'jojos', 'P' + m.group(1), m.group(2)
    m = re.match(r'RE ZERO T(\d) - (.+)$', T) or re.match(r'RE:ZERO - S(\d) - (.+)$', T)
    if m: return 're-zero', 'T' + m.group(1), m.group(2)
    m = re.match(r'RE:ZERO - (\d.*)$', T)
    if m: return 're-zero', 'T1', m.group(1)
    m = re.match(r'MUSHOKU TENSEI T(\d) - (.+)$', T) or re.match(r'MUSHOKU TENSEI - S(\d) - (.+)$', T)
    if m: return 'mushoku-tensei', 'T' + m.group(1), m.group(2)
    m = re.match(r'MUSHOKU TENSEI - (.+)$', T)
    if m: return 'mushoku-tensei', ('T2' if 'ESPECIAL' in T else 'T1'), m.group(1)
    m = re.match(r'INVENCIBLE S(\d) - (.+)$', T)
    if m: return 'invencible', 'T' + m.group(1), m.group(2)
    m = re.match(r'INVENCIBLE - (.+)$', T)
    if m: return 'invencible', 'T1', m.group(1)
    m = re.match(r'SENDOKAI CHAMPIONS - (.+)$', T)
    if m: return 'sendokai', 'S', m.group(1)
    m = re.match(r'SENDOKAI CHAMPIONS 3: REBIRTH \| EP\. (.+)$', T)
    if m: return 'sendokai', 'R', m.group(1)
    m = re.match(r'BLACK CLOVER - (.+)$', T)
    if m: return 'black-clover', 'S', m.group(1)
    m = re.match(r'ARCANE \| S(\d) \| (.+)$', T)
    if m: return 'arcane', 'T' + m.group(1), m.group(2)
    m = re.match(r'ARCANE - (.+)$', T)
    if m: return 'arcane', 'T1', m.group(1)
    m = re.match(r'AVATAR, LA LEYENDA DE AANG S1 - (.+)$', T)
    if m: return 'avatar-netflix', 'T1', m.group(1)
    m = re.match(r'AVATAR, LA LEYENDA DE KORRA \| LIBRO (\w+)\W*\|\s*(.+)$', T)
    if m and m.group(1) in KORRA: return 'korra', KORRA[m.group(1)], m.group(2)
    if T.startswith('AVATAR, LA LEYENDA DE AANG'):
        if 'PELÍCULA' in T: return 'avatar', 'PELI', 'La película (2026)'
        cola = re.split(r'[|\-]', T)[-1].strip()
        return 'avatar', ('L3' if 'FUEGO' in T else 'L2' if 'TIERRA' in T else 'L1'), cola
    m = re.match(r'ONE PIECE - (.+)$', T)
    if m: return 'one-piece', 'S', m.group(1)
    if T.startswith('LAS QUINTILLIZAS'):
        if 'PELICULA' in T or 'PELÍCULA' in T: return 'quintillizas', 'X', 'La película'
        if 'OVA' in T: return 'quintillizas', 'X', 'OVA 1 y 2'
        m = re.match(r'LAS QUINTILLIZAS - S2 - (.+)$', T)
        if m: return 'quintillizas', 'T2', m.group(1)
        m = re.match(r'LAS QUINTILLIZAS - (.+)$', T)
        if m: return 'quintillizas', 'T1', m.group(1)
    m = re.match(r'FMAB\s*-\s*(.+)$', T)
    if m: return 'fma-brotherhood', 'S', m.group(1)
    if T == 'HUNTER X HUNTER - LA PELÍCULA': return 'hunter-x-hunter', 'X', 'La película'
    m = re.match(r'HUNTER X HUNTER(?: -)? (\d.*)$', T)
    if m: return 'hunter-x-hunter', 'S', m.group(1)
    m = re.match(r'WIND BREAKER S2 - (.+)$', T)
    if m: return 'wind-breaker', 'T2', m.group(1)
    m = re.match(r'GACHIAKUTA - (.+)$', T)
    if m: return 'gachiakuta', 'S', m.group(1)
    m = re.match(r'VINLAND SAGA S2 - (.+)$', T)
    if m: return 'vinland-saga', 'T2', m.group(1)
    m = re.match(r'VINLAND SAGA - (.+)$', T)
    if m: return 'vinland-saga', 'T1', m.group(1)
    if T == 'SHINGEKI NO KYOJIN - LA PELÍCULA 1': return 'shingeki-peliculas', 'S', 'Película 1'
    if T == 'SHINGEKI PELÍCULA 2': return 'shingeki-peliculas', 'S', 'Película 2'
    if T == 'QUIERO COMERME TU PANCREAS': return 'pancreas', 'S', 'La película'
    m = re.match(r'C[OÓ]MO ENTRENAR A TU DRAG[OÓ]N(?: -)? (\d)', T)
    if m: return 'como-entrenar-a-tu-dragon', 'S', 'Película ' + m.group(1)
    return None


def youtube(t):
    """título de YouTube → (título del catálogo, bloque, desde, hasta) o None"""
    T = t.upper()
    def r(serie, bloque, cola): n = nums(cola); return (serie, bloque, min(n), max(n)) if n else None
    m = re.search(r"JOJO'S P(\d) CAPS? (.+)$", T)
    if m: return r('jojos', 'P' + m.group(1), m.group(2))
    if 'FINAL DE JOJO' in T: return 'jojos', 'P2', 14, 17
    m = re.search(r'MUSHOKU TENSEI T(\d) EP\. (.+)$', T)
    if m: return r('mushoku-tensei', 'T' + m.group(1), m.group(2))
    m = re.search(r'INVINCIBLE(?: S(\d))?\s*\|?\s*EP\. (.+)$', T)
    if m: return r('invencible', 'T' + (m.group(1) or '1'), m.group(2))
    m = re.search(r'ARCANE(?: S(\d))?\s*\|\s*EP\. ([\d, Y]+)', T)
    if m: return r('arcane', 'T' + (m.group(1) or '1'), m.group(2))
    m = re.search(r'\((\d)X0*(\d+)\s*[-,]\s*\dX0*(\d+)\)', T)
    if m:
        l, a, b = m.group(1), int(m.group(2)), int(m.group(3))
        if 'KORRA' in T: return 'korra', 'K' + l, a, b
        if 'NETFLIX' in T: return 'avatar-netflix', 'T1', a, b
        return 'avatar', 'L' + l, a, b
    m = re.search(r'AVATAR, LA LEYENDA DE AANG \| ([\d, ]+) \|', T)
    if m: return r('avatar', 'L1', m.group(1))
    if 'QUINTILLIZAS' in T:
        if 'PELÍCULA' in T: return 'quintillizas', 'X', 'La película', None
        if 'OVAS' in T: return 'quintillizas', 'X', 'OVA 1 y 2', None
        return r('quintillizas', 'T2' if 'S2' in T else 'T1', T.replace('S2', ''))
    m = re.search(r'SENDOKAI CHAMPIONS (\d\d)', T)
    if m: return 'sendokai', 'S', int(m.group(1)), int(m.group(1))
    if 'SENDOKAI' in T and 'REBIRTH' in T: return 'sendokai', 'R', 1, 2
    m = re.search(r'BLACK CLOVER EP\. (\d+)', T)
    if m: return 'black-clover', 'S', int(m.group(1)), int(m.group(1))
    return None


def etiqueta(cola):
    cola = re.sub(r'\s+', ' ', cola).strip()
    if not cola[:1].isdigit(): return cola
    c = re.sub(r'\s*\(resubido[^)]*\)', '', cola.lower()).replace('(final de temporada)', '(final)')
    return ('Capítulos ' if len(nums(cola)) > 1 else 'Capítulo ') + c


filas = {}      # (serie, bloque) → lista de filas
sin = []
for p in P:
    r = patreon(p['titulo'])
    if not r: sin.append(p['titulo']); continue
    s, b, cola = r
    n = nums(cola) if cola[:1].isdigit() else []
    filas.setdefault((s, b), []).append({'t': etiqueta(cola), 'n': n, 'p': p['url'], 'y': []})

yt_sin = []
for v in Y:
    r = youtube(v['titulo'])
    if not r: yt_sin.append(v['titulo']); continue
    s, b, a, z = r
    lista = filas.setdefault((s, b), [])
    if z is None:   # especial (OVAs, película): se empareja por nombre
        f = next((x for x in lista if x['t'] == a), None)
        if f: f['y'].append([v['id'], ''])
        else: lista.append({'t': a, 'n': [], 'p': '', 'y': [[v['id'], '']]})
        continue
    hay = False
    for f in lista:
        if any(a <= c <= z for c in f['n']):
            f['y'].append([v['id'], str(a) if a == z else '%d-%d' % (a, z)]); hay = True
    if not hay:     # está en YouTube pero no en Patreon
        lista.append({'t': ('Capítulo %d' % a) if a == z else 'Capítulos %d a %d' % (a, z), 'n': list(range(a, z + 1)), 'p': '', 'y': [[v['id'], '']]})

L = ['// GENERADO por actualizar_capitulos.py — no editar a mano.',
     '// Cada fila: t = nombre como en Patreon, p = publicación de Patreon, y = vídeos de YouTube [id, capítulos].',
     'const CAPITULOS = {']
actual = None
total = 0
for s, b, nombre in BLOQUES:
    fs = filas.get((s, b))
    if not fs: continue
    fs.sort(key=lambda f: (0, min(f['n']), max(f['n'])) if f['n'] else (1, 0, 0))
    for f in fs:
        f['y'].sort(key=lambda y: int(re.match(r'\d+', y[1]).group()) if y[1] else 0)
        if len(f['y']) == 1: f['y'][0][1] = ''
    if s != actual:
        if actual: L.append('  ],')
        L.append("  '%s': [" % s); actual = s
    L.append('    { nombre: %s, filas: [' % json.dumps(nombre, ensure_ascii=False))
    for f in fs:
        d = {'t': f['t']}
        if f['n']: d['n'] = [min(f['n']), max(f['n'])]
        if f['p']: d['p'] = f['p']
        if f['y']: d['y'] = f['y']
        L.append('      ' + json.dumps(d, ensure_ascii=False) + ','); total += 1
    L.append('    ] },')
L += ['  ],', '};']
open(os.path.join(AQUI, 'js', 'capitulos.js'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
# recuento de filas por ficha, para el catálogo y las estadísticas (se carga en todas las páginas)
_n = {}
for (_s, _b), _fs in filas.items():
    if any(_s == x[0] and _b == x[1] for x in BLOQUES): _n[_s] = _n.get(_s, 0) + len(_fs)
open(os.path.join(AQUI, 'js', 'capitulos_n.js'), 'w', encoding='utf-8').write('// GENERADO por actualizar_capitulos.py — no editar a mano.\nconst CAPS_N = ' + json.dumps(_n, ensure_ascii=False, sort_keys=True) + ';\n')
print(total, 'filas en js/capitulos.js')
print('\nPublicaciones de Patreon sin clasificar (%d):' % len(sin))
for t in sin: print('  -', t)
if '-v' in sys.argv:
    print('\nVídeos de YouTube sin clasificar (%d):' % len(yt_sin))
    for t in yt_sin: print('  -', t)
