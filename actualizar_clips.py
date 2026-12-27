#!/usr/bin/env python3
"""Clasifica los clips de TikTok (../tiktok_megamax.tsv: id<TAB>texto) por anime y escribe js/clips.js.
Uso: python3 actualizar_clips.py [--resumen]"""
import re, json, sys, os, datetime, collections
AQUI = os.path.dirname(os.path.abspath(__file__))
# id de la ficha -> etiquetas (hashtags sin #) y palabras sueltas del texto
REGLAS = [
 ('one-piece', 'onepiece luffy wano zoro sanji oden usopp gear5 yamato ace kaido doflamingo katakuri monkeydluffy robin roronoazoro chopper roger nami shirohige jinbe trafalgarlaw law marineford brook zorororonoa portgasdace garp jinbei mugiwara momonosuke kozukioden goldroger bigmom sabo onepieceodyssey op'),
 ('boruto', 'boruto borutonarutonextgenerations'),
 ('naruto', 'naruto narutoshippuden sasuke itachi jiraiya kakashi kurama narutouzumaki obito sakura hinata madara minato uchiha ino narutoedit rocklee akatsuki pain shikamaru tsunade narutoshipuden orochimaru kakashihatake itachiuchiha gaara'),
 ('inazuma-eleven', 'inazumaeleven inazuma inazumaelevengo axelblaze'),
 ('hunter-x-hunter', 'hunterxhunter hxh'),
 ('invencible', 'invincible omniman invincibleseason4 invincibleseason3 invincibleseason2 invencible conquest'),
 ('korra', 'korra legendofkorra leyendadekorra'),
 ('avatar', 'avatar aang'),
 ('haikyuu', 'haikyuu haikyu nishinoya kageyama'),
 ('re-zero', 'rezero subaru rezerotemporada4 rezeroedit rem emilia'),
 ('quintillizas', 'gotobunnohanayome quintillizas'),
 ('kuroko', 'kurokonobasket kuroko'),
 ('dragon-ball', 'dragonball goku dragonballz dbz vegeta dbs dragonballsuper'),
 ('jojos', 'jojos jojo jojosbizarreadventure'),
 ('kimetsu', 'kimetsunoyaiba kimetsu kny tanjiro rengoku demonslayer'),
 ('vinland-saga', 'vinlandsaga vinland'),
 ('bleach', 'bleach ichigo aizen rukia'),
 ('black-clover', 'blackclover asta'),
 ('shingeki', 'shingekinokyojin snk attackontitan aot'),
 ('mushoku-tensei', 'mushokutensei mushoku'),
 ('blue-lock', 'bluelock'),
 ('fma-brotherhood', 'fmab fullmetalalchemist fullmetalalchemistbrotherhood fullmetal'),
 ('sendokai', 'sendokai sendokaichampions'),
 ('code-lyoko', 'codelyoko codigolyoko'),
 ('boku-no-hero', 'bokunoheroacademia bokunohero bnha deku bnh allmight myheroacademia'),
 ('como-entrenar-a-tu-dragon', 'howtotrainyourdragon comoentrenaratudragon'),
 ('solo-leveling', 'sololeveling'),
 ('chainsaw-man', 'chainsawman csm'),
 ('jujutsu-kaisen', 'jujutsukaisen jujutsukaisen0 jjk0 gojo jjk'),
 ('death-note', 'deathnote lightyagami ryuk'),
 ('your-name', 'yourname kiminonawa'),
 ('tokyo-revengers', 'tokyorevengers'),
 ('ao-ashi', 'aoashi'),
 ('gachiakuta', 'gachiakuta gachiakutamanga'),
 ('shigatsu', 'shigatsuwakiminouso kaorimiyazono kaori'),
 ('mob-psycho', 'mobpsycho100 mobpsycho'),
 ('arcane', 'arcane'), ('wind-breaker', 'windbreaker'), ('pancreas', 'pancreas quierocomermetupancreas'),
 ('baki', 'baki'), ('one-punch-man', 'saitama onepunchman'), ('tensura', 'rimuru tensura'),
 ('keroro', 'keroro'), ('pokemon', 'pokemon'), ('harry-potter', 'harrypotter'),
]
# sin hashtags de anime: se mira el nombre en el texto (los avisos «HOY KORRA A LAS…» llevan un clip de esa serie)
TEXTO = [('korra', r'KORRA'), ('avatar', r'AVATAR|AANG|LIBRO (FUEGO|TIERRA|AGUA)'), ('invencible', r'OMNI ?MAN'), ('arcane', r'ARCANE'), ('invencible', r'INVENCIBLE|INVINCIBLE'), ('one-piece', r'ONE ?PIECE'),
 ('boruto', r'BORUTO'), ('naruto', r'NARUTO'), ('jojos', r'JOJO'), ('re-zero', r'RE:? ?ZERO'), ('mushoku-tensei', r'MUSHOKU'), ('hunter-x-hunter', r'HUNTER|HXH'),
 ('vinland-saga', r'VINLAND'), ('quintillizas', r'QUINTILLIZAS'), ('gachiakuta', r'GACHIAKUTA'), ('wind-breaker', r'WIND ?BREAKER'), ('fma-brotherhood', r'FULLMETAL|FMA'),
 ('black-clover', r'BLACK CLOVER'), ('sendokai', r'SENDOKAI'), ('inazuma-eleven', r'INAZUMA|CHRONO STONE'), ('haikyuu', r'HAIKYU'), ('kuroko', r'KUROKO'),
 ('blue-lock', r'BLUE ?LOCK'), ('code-lyoko', r'LYOKO'), ('dragon-ball', r'DRAGON BALL'), ('bleach', r'BLEACH'), ('shingeki', r'SHINGEKI'), ('pancreas', r'P[AÁ]NCREAS')]
JUEGOS = set('wutheringwaves wuwa fortnite toweroffantasy tof genshin genshinimpact fallguys poppyplaytime eldenring minecraft rocketleague gacha phrolova fallguysmoments poppy squidgame'.split())
def fecha(i): return datetime.datetime.utcfromtimestamp(int(i) >> 32).strftime('%Y-%m-%d')
def lee():
    L = open(os.path.join(AQUI, '..', 'tiktok_megamax.tsv'), encoding='utf-8').read().split('\n')
    if L and L[0].startswith('d='): L[0] = L[0][2:]
    return [l.rstrip('\r').split('\t', 1) for l in L if '\t' in l]
def clasifica(t):
    tags = set(re.findall(r'#(\w+)', t.lower()))
    if tags & JUEGOS: return None
    for fid, pal in REGLAS:
        if tags & set(pal.split()): return fid
    if tags - {'megamax', 'anime', 'reaccion', 'fyp', 'parati', 'humor', 'viral'}: return None
    T = t.upper()
    for fid, rx in TEXTO:
        if re.search(rx, T): return fid
    return None
def anuncio(t):
    return bool(re.search(r'^\W*(HOY|EN DIRECTO|ESTOY AHORA|SEGUIMOS CON)|\d\d:\d\d|ENTRA AL LIVE', t, re.I))
def limpia(t):
    if anuncio(t): return 'Clip de la reacción'
    t = re.sub(r'#(d[uú]o|duet)\s+(con|with)\s+@\S+', '', t, flags=re.I)
    t = re.sub(r'#\w+', '', t); t = re.sub(r'\s+', ' ', t).strip(' .·-|')
    return t or 'Clip'
QUITAR_IDS = {'7051633700458581253'}   # clips sueltos que Max pidió quitar (Shingeki: Reiner VS Eren, 2022)
QUITAR = {('dragon-ball', '2021'), ('haikyuu', '2022'), ('bleach', '2021'), ('fma-brotherhood', '2021'), ('fma-brotherhood', '2022'), ('fma-brotherhood', '2023')}
MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
SAGAS = [{'avatar', 'avatar-netflix', 'korra'}]
# títulos sin posts de Patreon cuyas etapas se saben por los avisos («EMPEZAMOS GO», «EMPEZAMOS CHRONO STONES»…): (desde, nombre)
# arcos por número de capítulo (para títulos con un solo bloque en Patreon): (desde el capítulo, nombre)
ARCOS = {'hunter-x-hunter': [(1, 'Examen del Cazador'), (27, 'Torre Celestial'), (37, 'Ciudad de York'), (59, 'Greed Island'), (76, 'Hormigas Quimera'), (137, 'Elecciones')]}
ETAPAS = {
 'inazuma-eleven': [('2024-06-01', 'Inazuma Eleven'), ('2024-08-02', 'Inazuma Eleven GO'), ('2024-08-20', 'GO · Chrono Stones'), ('2024-09-05', 'GO · Galaxy')],
 # One Piece: fechas deducidas de los textos («FINAL DE ARABASTA» 3-feb-2022, «final de Sabaody» 22-mar, «final de Marineford» 3-abr, Dressrosa en mayo-junio, Whole Cake en julio, Wano desde el 25-jul…)
 'one-piece': [('2021-01-01', 'Antes de verla en directo'), ('2022-01-01', 'East Blue y Arabasta'), ('2022-02-04', 'Skypiea'), ('2022-02-14', 'Water 7 y Enies Lobby'), ('2022-03-05', 'Thriller Bark'),
   ('2022-03-17', 'Sabaody, Amazon Lily e Impel Down'), ('2022-03-29', 'Marineford'), ('2022-04-07', 'Isla Gyojin y Punk Hazard'), ('2022-05-16', 'Dressrosa'), ('2022-06-13', 'Zou'),
   ('2022-06-23', 'Whole Cake'), ('2022-07-25', 'Wano'), ('2024-01-01', 'Egghead'), ('2026-03-01', 'Wano · capítulos 1015 a 1023')],
 'haikyuu': [('2022-01-01', 'Clips de 2022'), ('2025-01-01', 'Temporadas 1 y 2'), ('2025-01-24', 'Temporada 3'), ('2025-01-28', 'Temporada 4'), ('2025-02-06', 'Película · La batalla del basurero')],
 'kuroko': [('2025-02-10', 'Temporada 1'), ('2025-02-21', 'Temporadas 2 y 3'), ('2025-03-14', 'Película · Last Game')],
 'code-lyoko': [('2024-11-29', 'Temporada 1'), ('2024-12-11', 'Temporada 2'), ('2024-12-21', 'Temporada 3'), ('2024-12-26', 'Temporada 4')],
 'shingeki': [('2022-01-01', 'Clips de 2022'), ('2025-03-17', 'La serie'), ('2025-04-22', 'Películas finales')],
}
def temporadas():
    """rangos de fechas de cada temporada según los posts de Patreon: {ficha: [(ini, fin, nombre)]}"""
    import io, contextlib
    with contextlib.redirect_stdout(io.StringIO()):
        import actualizar_capitulos as c
    nombres = {(b[0], b[1]): b[2] for b in c.BLOQUES}
    r = collections.defaultdict(list)
    for p in json.load(open(os.path.join(AQUI, '..', 'patreon_posts.json'), encoding='utf-8')):
        x = c.patreon(p['titulo'])
        if x: r[(x[0], x[1])].append(p['fecha'][:10])
    out = collections.defaultdict(list)
    for (f, k), v in r.items(): out[f].append((min(v), max(v), nombres.get((f, k), k)))
    for f, arcos in ARCOS.items():   # un rango por arco, con las fechas de los posts de sus capítulos
        ra = collections.defaultdict(list)
        for p in json.load(open(os.path.join(AQUI, '..', 'patreon_posts.json'), encoding='utf-8')):
            x = c.patreon(p['titulo'])
            if x and x[0] == f and c.nums(x[2]) and len(out[f]) and x[1] == 'S':
                ra[[n for d, n in arcos if c.nums(x[2])[0] >= d][-1]].append(p['fecha'][:10])
        if ra: out[f] = [(min(v), max(v), n) for n, v in ra.items()] + [r for r in out[f] if r[2] != 'Capítulos']
    return out
def dias(a, b): return abs((datetime.date.fromisoformat(a) - datetime.date.fromisoformat(b)).days)
def lejos(d, rangos): return min(0 if a <= d <= b else min(dias(d, a), dias(d, b)) for a, b, _ in rangos)
def bloque(f, d, T):
    """(ficha corregida, nombre del bloque) para un clip de la ficha f con fecha d"""
    for saga in SAGAS:   # mismo universo: manda la serie que se estaba viendo ese día
        if f in saga:
            cand = [(lejos(d, T[x]), x) for x in saga if T.get(x)]
            if cand and min(cand)[0] <= 4: f = min(cand)[1]
    if T.get(f) and d < min(r[0] for r in T[f]) and dias(d, min(r[0] for r in T[f])) <= 30:   # clips del directo, antes de subir el primer post
        if min(T[f])[2] != 'Capítulos': return f, min(T[f])[2]
    if T.get(f) and lejos(d, T[f]) <= 6:
        a, b, n = min(T[f], key=lambda r: (0 if r[0] <= d <= r[1] else min(dias(d, r[0]), dias(d, r[1])), r[0]))
        if len(T[f]) > 1 or n not in ('Capítulos',): return f, n
    if f in ETAPAS and d >= ETAPAS[f][0][0]:
        return f, [n for desde, n in ETAPAS[f] if d >= desde][-1]
    return f, 'Clips de ' + d[:4]

if __name__ == '__main__':
    filas = lee(); por = collections.defaultdict(list); resto = []
    filas.sort(key=lambda x: int(x[0]))
    cl = [clasifica(t) for i, t in filas]; ts = [int(i) >> 32 for i, t in filas]; deducidos = 0
    # avisos sin nombre («HOY EPISODIO 7…») y clips sin texto: se asignan al anime del clip clasificado más cercano (menos de 36 h)
    for k, (i, t) in enumerate(filas):
        if cl[k] or not (anuncio(t) or not t.strip()) or set(re.findall(r'#(\w+)', t.lower())) & JUEGOS: continue
        cerca = [(abs(ts[j] - ts[k]), cl[j]) for j in list(range(max(0, k - 40), k)) + list(range(k + 1, min(len(filas), k + 41))) if cl[j] and isinstance(cl[j], str)]
        if cerca and min(cerca)[0] < 36 * 3600: cl[k] = (min(cerca)[1],); deducidos += 1
    T = temporadas(); blo = {}
    for k, (i, t) in enumerate(filas):
        f = cl[k][0] if isinstance(cl[k], tuple) else cl[k]
        if f: f, blo[i] = bloque(f, fecha(i), T)
        if f and (f, fecha(i)[:4]) in QUITAR or str(i) in QUITAR_IDS: f = None   # años que Max pidió quitar de un título
        if f and blo[i] == 'Antes de verla en directo': f = None   # Max: fuera los vídeos anteriores a ver la serie en directo
        (por[f] if f else resto).append((i, t))
    print('asignados por fecha:', deducidos)
    if '--resumen' in sys.argv:
        for f, v in sorted(por.items(), key=lambda x: -len(x[1])):
            ds = sorted(fecha(i) for i, _ in v); du = sum(1 for _, t in v if re.search(r'#(d[uú]o|duet)\b', t.lower()))
            print(f'{f:28} {len(v):4}  {ds[0]} … {ds[-1]}  dúos:{du}')
        print('sin clasificar:', len(resto), ' con hashtag:', sum(1 for _, t in resto if '#' in t))
    else:
        sal = {f: [{'i': i, 't': limpia(t), 'f': fecha(i), 'b': blo[i]} for i, t in sorted(v, key=lambda x: int(x[0]))] for f, v in por.items()}
        open(os.path.join(AQUI, 'js', 'clips.js'), 'w', encoding='utf-8').write('// GENERADO por actualizar_clips.py — no editar a mano\nconst CLIPS = ' + json.dumps(sal, ensure_ascii=False, separators=(',', ':')) + ';\n')
        open(os.path.join(AQUI, 'js', 'clips_n.js'), 'w', encoding='utf-8').write('// GENERADO por actualizar_clips.py — no editar a mano\nconst CLIPS_N = ' + json.dumps({f: len(v) for f, v in sal.items()}, separators=(',', ':')) + ';\n')
        print(sum(len(v) for v in sal.values()), 'clips en js/clips.js,', len(sal), 'títulos')
