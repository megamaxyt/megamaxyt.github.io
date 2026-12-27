// ═══════════════════════════════════════════════════════════════════
//  DATOS DE LA WEB — este es el único archivo que hay que tocar
//  para añadir títulos, cambiar notas o actualizar enlaces.
// ═══════════════════════════════════════════════════════════════════

const PERFIL = {
  nombre: 'MEGAMAX',
  lema: 'Streamer y creador de contenido',
  goatcounter: 'megamax',   // panel de visitas: megamax.goatcounter.com
  visitasBase: 400,         // visitas estimadas por Max antes de instalar el contador (27-dic-2026); se suman al total
  lugar: 'Tokyo - Japan',   // sale debajo del lema en la portada
  frase: 'Reacciones a anime, series y películas, en directo y completas.',
  // logo: img/logo.png si existe; si no, la foto de perfil de Kick
  logo: 'img/logo.png',
  logo_reserva: 'https://files.kick.com/images/user/4565522/profile_image/conversion/94da41e5-daef-4f34-beb0-c547fc3f06f4-fullsize.webp',
  kick: 'megamax',
  patreon: 'https://www.patreon.com/megamaxyt',
  enEmision: 'jojos',   // id del título que estoy viendo ahora en directo (vacío para ocultarlo)
  lootbar: 'https://www.lootbar.com/shop/MEGAMAXSHOP',   // mi tienda en LootBar (juegos y recargas)
  contacto: '',                       // correo de contacto público (vacío = no se muestra)
  formulario: 'be7d5f141c1a5ec88843a96ac094da7d',   // código de FormSubmit del correo de contacto (vacío = sin formulario)
  horarios: [['🇪🇸', '22:30'], ['🇲🇽', '15:30'], ['🇨🇴', '16:30'], ['🇦🇷', '18:30']],
  redes: [
    { nombre: 'Kick',      usuario: 'megamax',       url: 'https://kick.com/megamax',              color: '#53FC18', nota: 'Directos' },
    { nombre: 'Patreon',   usuario: 'megamaxyt',     url: 'https://www.patreon.com/megamaxyt',     color: '#FF7A59', nota: 'Capítulos completos sin censura' },
    { nombre: 'YouTube',   usuario: '@megamaxlive',  url: 'https://www.youtube.com/@megamaxlive',  color: '#FF4040', nota: 'Reacciones' },
    { nombre: 'YouTube',   usuario: '@megamaxplus',  url: 'https://www.youtube.com/@megamaxplus', color: '#FF4040', nota: 'CANAL WUTHERING WAVES' },
    { nombre: 'Instagram', usuario: '@megamaxyt',    url: 'https://www.instagram.com/megamaxyt/',  color: '#FF5CAA', nota: '' },
    { nombre: 'TikTok',    usuario: '@megamax',      url: 'https://www.tiktok.com/@megamax',       color: '#B07CFF', nota: '' },
    { nombre: 'X',         usuario: '@megam4x',      url: 'https://x.com/megam4x',                 color: '#4CC9FF', nota: '' }
  ]
};

// Cada título:
//   id        nombre corto sin espacios (sale en la dirección de la ficha)
//   titulo, tipo ('anime' | 'serie' | 'pelicula'), anio
//   nota      de 0 a 5 (admite decimales); null = todavía sin nota
//   favorito  true / false
//   orden     posición en tu Patreon (1 = lo más reciente); ordena "Lo último"
//   capitulos número de publicaciones de la colección en Patreon
//   resena    tu opinión (vacío = no se muestra)
//   poster    imagen en img/posters/ o dirección https (vacío = carátula automática)
//   patreon   enlace a la colección de Patreon      youtube  enlace al vídeo o lista
//   partes    temporadas o arcos, cada uno con su nota y su enlace (opcional)
//   saga      títulos con la misma saga se sugieren entre sí (opcional)
const EJEMPLO = false;

// Enlace de reserva para un título que aún no tenga su colección propia.
const COLECCIONES = 'https://www.patreon.com/megamaxyt/collections';

const CATALOGO = [
  { id: 'jojos', resena: "Rarísima y con un estilo que no se parece a nada. Cuando le pillas el punto, no puedes parar.", poster: 'img/posters/jojos.jpg', nota: 4, patreon: 'https://www.patreon.com/collection/2516845',             titulo: "JoJo's Bizarre Adventure",        tipo: 'anime',    anio: 2012, capitulos: 16 },
  { id: 'sendokai', capsAjuste: -1, resena: "A pesar de que la vi de mayor, llegó a gustarme casi tanto como a todos vosotros.", poster: 'img/posters/sendokai.jpg', nota: 4, patreon: 'https://www.patreon.com/collection/2427150',          titulo: 'Sendokai Champions',              tipo: 'serie',    anio: 2013, capitulos: 2 },
  { id: 'black-clover', resena: "Shonen de los de toda la vida: gritos, superación y unos combates que suben de nivel sin parar.", poster: 'img/posters/black-clover.png', nota: 4, patreon: 'https://www.patreon.com/collection/2418035',      titulo: 'Black Clover',                    tipo: 'anime',    anio: 2017, capitulos: 1 },
  { id: 'invencible', resena: "Superhéroes sin filtro. Brutal cuando quiere y con giros que te dejan mal cuerpo.", poster: 'img/posters/invencible.jpg', nota: 4.3, patreon: 'https://www.patreon.com/collection/2356422',        titulo: 'Invencible',                      tipo: 'serie',    anio: 2021, capitulos: 32 },
  { id: 'arcane', resena: "Una obra maestra. Animación, música y personajes a un nivel que casi nadie alcanza.", poster: 'img/posters/arcane.jpg', nota: 5, patreon: 'https://www.patreon.com/collection/2309475',            titulo: 'Arcane',                          tipo: 'serie',    anio: 2021, capitulos: 18 },
  { id: 'avatar-netflix', resena: "Se deja ver y tiene momentos buenos, pero le falta el alma de la original.", poster: 'img/posters/avatar-netflix.jpg', nota: 3, patreon: 'https://www.patreon.com/collection/2266617',    titulo: 'Avatar: La leyenda de Aang (Netflix)', tipo: 'serie', anio: 2024, capitulos: 8, saga: 'avatar' },
  { id: 'korra', resena: "Me costó entrar porque no es Aang, pero Korra acaba ganándote. Los libros 3 y 4 son de lo mejor de la saga.", poster: 'img/posters/korra.jpg', nota: 4.3, patreon: 'https://www.patreon.com/collection/2059207', titulo: 'Avatar: La leyenda de Korra', tipo: 'serie', anio: 2012, capitulos: 24, saga: 'avatar' },
  { id: 'avatar', resena: "De lo mejor que se ha hecho en animación. Crece contigo y no le sobra ni un capítulo.", poster: 'img/posters/avatar.jpg', nota: 5, patreon: 'https://www.patreon.com/collection/2059207',            titulo: 'Avatar: La leyenda de Aang',      tipo: 'serie',    anio: 2005, capitulos: 25, saga: 'avatar' },
  { id: 'one-piece', resena: "Una aventura gigante que te hace reír y llorar. Larga, sí, pero cada arco importante merece la pena.", poster: 'img/posters/one-piece.jpg', nota: 4.7, patreon: 'https://www.patreon.com/collection/2043563',         titulo: 'One Piece',                       tipo: 'anime',    anio: 1999, capitulos: 3 },
  // ── títulos de los que solo hay clips en TikTok (sin reacción completa) ──
  { id: 'naruto', resena: "Con sus rellenos y todo, de las mejores historias que existen. Jiraiya, Itachi y Pain valen por la serie entera.", nota: 4.8, soloClips: true, poster: 'img/posters/naruto.jpg', titulo: 'Naruto y Naruto Shippuden', tipo: 'anime', anio: 2002 },
  { id: 'boruto', resena: "Tiene algún arco salvable, pero queda muy lejos de Naruto.", nota: 2, soloClips: true, poster: 'img/posters/boruto.jpg', titulo: 'Boruto: Naruto Next Generations', tipo: 'anime', anio: 2017, saga: 'naruto' },
  { id: 'inazuma-eleven', resena: "La vi de mayor y la disfruté como un niño. Técnicas imposibles y partidos épicos.", nota: 4.2, soloClips: true, poster: 'img/posters/inazuma-eleven.jpg', titulo: 'Inazuma Eleven', tipo: 'anime', anio: 2008 },
  { id: 'haikyuu', resena: "No me gustaba el vóley y acabé gritando cada punto. La tercera temporada es increíble.", nota: 4.5, soloClips: true, poster: 'img/posters/haikyuu.jpg', titulo: 'Haikyuu!!', tipo: 'anime', anio: 2014 },
  { id: 'kuroko', resena: "Baloncesto con superpoderes y partidos que te tienen en tensión hasta el último segundo.", nota: 4.1, soloClips: true, poster: 'img/posters/kuroko.jpg', titulo: 'Kuroko no Basket', tipo: 'anime', anio: 2012 },
  { id: 'kimetsu', resena: "La animación es una barbaridad y las peleas son un espectáculo; la historia es más sencilla.", nota: 3.9, soloClips: true, poster: 'img/posters/kimetsu.jpg', titulo: 'Kimetsu no Yaiba', tipo: 'anime', anio: 2019 },
  { id: 'dragon-ball', soloClips: true, poster: 'img/posters/dragon-ball.jpg', titulo: 'Dragon Ball', tipo: 'anime', anio: 1989 },
  { id: 'bleach', resena: "Tiene momentazos y un estilo único. No le doy más nota porque no llegué ni a la mitad de la serie.", nota: 3.5, soloClips: true, poster: 'img/posters/bleach.jpg', titulo: 'Bleach', tipo: 'anime', anio: 2004 },
  { id: 'shingeki', resena: "Cada temporada sube el listón y nunca sabes por dónde va a salir. De lo mejor que he visto.", nota: 5, soloClips: true, poster: 'img/posters/shingeki.jpg', titulo: 'Shingeki no Kyojin', tipo: 'anime', anio: 2013, saga: 'shingeki' },
  { id: 'blue-lock', resena: "Entretenida y con buenos momentos, pero la segunda temporada me mató la experiencia por culpa de la animación.", nota: 3.1, soloClips: true, poster: 'img/posters/blue-lock.jpg', titulo: 'Blue Lock', tipo: 'anime', anio: 2022 },
  { id: 'boku-no-hero', resena: "Empieza muy fuerte y tiene escenas enormes, pero se va desinflando.", nota: 3.3, soloClips: true, poster: 'img/posters/boku-no-hero.jpg', titulo: 'Boku no Hero Academia', tipo: 'anime', anio: 2016 },
  { id: 'code-lyoko', resena: "Verla de mayor tiene su gracia: se repite bastante, pero el cariño que le tengo no me lo quita nadie.", nota: 3.6, soloClips: true, poster: 'img/posters/code-lyoko.jpg', titulo: 'Código Lyoko', tipo: 'serie', anio: 2003 },
  { id: 'chainsaw-man', resena: "Bestia, rara y con mucho estilo. Me dejó con ganas de más.", nota: 3.8, soloClips: true, poster: 'img/posters/chainsaw-man.jpg', titulo: 'Chainsaw Man', tipo: 'anime', anio: 2022 },
  { id: 'death-note', resena: "Una partida de ajedrez entre dos genios que no te deja respirar. L es de los mejores personajes que he visto.", nota: 4.9, soloClips: true, poster: 'img/posters/death-note.jpg', titulo: 'Death Note', tipo: 'anime', anio: 2006 },
  { id: 'solo-leveling', resena: "Pura adrenalina. Los últimos capítulos son un espectáculo.", nota: 4.4, soloClips: true, poster: 'img/posters/solo-leveling.jpg', titulo: 'Solo Leveling', tipo: 'anime', anio: 2024 },
  { id: 'jujutsu-kaisen', resena: "Peleas y animación de otro nivel, y la película me encantó, pero la historia no me atrapó tanto.", nota: 3.5, soloClips: true, poster: 'img/posters/jujutsu-kaisen.jpg', titulo: 'Jujutsu Kaisen', tipo: 'anime', anio: 2020 },
  { id: 'your-name', resena: "Perfecta de principio a fin. Fui hasta las escaleras de la película en Tokio, con eso lo digo todo.", nota: 5, sinImpr: true, soloClips: true, poster: 'img/posters/your-name.jpg', titulo: 'Your Name', tipo: 'pelicula', anio: 2016 },
  { id: 'ao-ashi', resena: "El anime de fútbol más real que hay. Cada capítulo te enseña algo y te deja con ganas de más.", nota: 4.7, soloClips: true, poster: 'img/posters/ao-ashi.jpg', titulo: 'Ao Ashi', tipo: 'anime', anio: 2022 },
  { id: 'pancreas', nota: 4.1, resena: "Sabes desde el principio cómo va a acabar y aun así te deja tocado. Bonita, sencilla y muy triste.", poster: 'img/posters/pancreas.jpg', patreon: 'https://www.patreon.com/MegaMaxYT/posts/quiero-comerme-152575815', titulo: 'Quiero comerme tu páncreas', tipo: 'pelicula', anio: 2018, capitulos: 1 },
  { id: 'como-entrenar-a-tu-dragon', resena: "La primera es una maravilla y Desdentao se te queda para siempre. Las otras dos bajan un poco, pero la trilogía cierra muy bien.", poster: 'img/posters/como-entrenar-a-tu-dragon.jpg', nota: 4.4, partes: [{ nombre: 'Película 1', nota: 4.8 }, { nombre: 'Película 2', nota: 4.3 }, { nombre: 'Película 3', nota: 4 }], titulo: 'Cómo entrenar a tu dragón', tipo: 'pelicula', anio: 2010, capitulos: 3 },
  { id: 'quintillizas', capsAjuste: -1, resena: "Comedia romántica ligera para desconectar. Entretiene, sin más.", poster: 'img/posters/quintillizas.png', nota: 3.3, patreon: 'https://www.patreon.com/collection/1982363',      titulo: 'Las Quintillizas',                tipo: 'anime',    anio: 2019, capitulos: 9 },
  { id: 're-zero', resena: "Tiene momentos muy potentes y un prota que sufre de verdad, pero el ritmo va a trompicones.", poster: 'img/posters/re-zero.jpg', nota: 3.5, patreon: 'https://www.patreon.com/collection/1852148',           titulo: 'Re:Zero',                         tipo: 'anime',    anio: 2016, capitulos: 36 },
  { id: 'mushoku-tensei', resena: "Un mundo espectacular y una animación de diez. Rudeus me gusta, pero más me gusta Roxy.", poster: 'img/posters/mushoku-tensei.jpg', nota: 3.5, patreon: 'https://www.patreon.com/collection/1789841',    titulo: 'Mushoku Tensei',                  tipo: 'anime',    anio: 2021, capitulos: 53 },
  { id: 'fma-brotherhood', resena: "Pensaba que no me iba a gustar, pero tiene el mejor final que he visto nunca en una serie.", poster: 'img/posters/fma-brotherhood.jpg', nota: 5, patreon: 'https://www.patreon.com/collection/1726613',   titulo: 'Fullmetal Alchemist: Brotherhood', tipo: 'anime',   anio: 2009, capitulos: 60 },
  { id: 'gachiakuta', resena: "Buen arranque y un estilo visual con mucha personalidad. Todavía tiene que demostrar más.", poster: 'img/posters/gachiakuta.jpg', nota: 3.5, patreon: 'https://www.patreon.com/collection/1606667',        titulo: 'Gachiakuta',                      tipo: 'anime',    anio: 2025, capitulos: 3 },
  { id: 'wind-breaker', resena: "Peleas callejeras bien animadas y buen rollo, pero la historia se queda en la superficie.", poster: 'img/posters/wind-breaker.jpg', nota: 3.3, patreon: 'https://www.patreon.com/collection/1595108',      titulo: 'Wind Breaker',                    tipo: 'anime',    anio: 2024, capitulos: 8, partes: [{ nombre: 'Temporada 2', nota: 3.3, patreon: '' }] },
  { id: 'hunter-x-hunter', resena: "El shonen más inteligente que he visto. Cada arco es distinto, y el de las Hormigas Quimera es el mejor arco de anime que he visto nunca.", poster: 'img/posters/hunter-x-hunter.png', nota: 5, patreon: 'https://www.patreon.com/collection/1586579',   titulo: 'Hunter x Hunter',                 tipo: 'anime',    anio: 2011, capitulos: 105 },
  { id: 'vinland-saga', resena: "Empieza como una historia de venganza y acaba siendo algo mucho más grande. Imprescindible.", poster: 'img/posters/vinland-saga.jpg', nota: 5, patreon: 'https://www.patreon.com/collection/1468104',      titulo: 'Vinland Saga',                    tipo: 'anime',    anio: 2019, capitulos: 48 },
  { id: 'shingeki-peliculas', resena: "Un final a la altura de la serie. Épico, duro y de los que se te quedan dentro.", poster: 'img/posters/shingeki-peliculas.jpg', nota: 4.7, patreon: 'https://www.patreon.com/collection/1459341', titulo: 'Shingeki no Kyojin: películas',  tipo: 'pelicula', anio: 2023, capitulos: 2 }
].map((t, i) => Object.assign({ nota: null, favorito: t.nota === 5, orden: i + 1, resena: '', poster: '', patreon: t.soloClips ? '' : COLECCIONES, youtube: '' }, t)).map(t => { const n = typeof CAPS_N !== 'undefined' ? CAPS_N[t.id] : null; if (n != null) t.capitulos = n + (t.capsAjuste || 0); return t; });   // capítulos: recuento automático de Patreon (js/capitulos_n.js)
