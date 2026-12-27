// Web de MegaMax — lógica común. Los datos están en datos.js.
(function () {
  const pagina = document.body.dataset.pagina;
  const $ = s => document.querySelector(s);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const svg = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  // logos oficiales de cada red (trazados de Simple Icons, 24×24)
  const MARCAS = {"kick": "M1.333 0h8v5.333H12V2.667h2.667V0h8v8H20v2.667h-2.667v2.666H20V16h2.667v8h-8v-2.667H12v-2.666H9.333V24h-8Z", "patreon": "M22.957 7.21c-.004-3.064-2.391-5.576-5.191-6.482-3.478-1.125-8.064-.962-11.384.604C2.357 3.231 1.093 7.391 1.046 11.54c-.039 3.411.302 12.396 5.369 12.46 3.765.047 4.326-4.804 6.068-7.141 1.24-1.662 2.836-2.132 4.801-2.618 3.376-.836 5.678-3.501 5.673-7.031Z", "youtube": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "instagram": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077", "tiktok": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z", "x": "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"};
  const I = {
    estrella: 'M12 2l2.9 6.6 7.1.7-5.4 4.700 1.600 7L12 17.300 5.800 21l1.600-7L2 9.300l7.100-.700z',
    corazon: 'M12 21s-7.500-4.600-9.600-9.300C.900 8 3 4.500 6.500 4.500c2 0 3.600 1 4.500 2.600h2c.900-1.600 2.500-2.600 4.500-2.600 3.500 0 5.600 3.500 4.100 7.200C19.500 16.400 12 21 12 21z',
    play: 'M8 5v14l11-7z',
    lupa: 'M10 3a7 7 0 1 0 4.400 12.500l5 5 1.500-1.500-5-5A7 7 0 0 0 10 3zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10z'
  };
  const TIPO = { anime: ['Anime', '#FF5CAA'], serie: ['Serie', '#4CC9FF'], pelicula: ['Película', '#B07CFF'] };
  const nota = n => n == null ? '—' : (Math.round(n * 10) / 10).toFixed(1);
  const caps = t => { const u = t.tipo === 'pelicula' ? ['película', 'películas'] : ['capítulo', 'capítulos']; return t.capitulos ? t.capitulos + ' ' + u[t.capitulos === 1 ? 0 : 1] : ''; };
  const sinTildes = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const nClips = t => (typeof CLIPS_N !== 'undefined' && CLIPS_N[t.id]) || 0;
  // «23 capítulos y 34 clips», «143 clips» o «30 capítulos»
  const resumen = t => { const n = nClips(t), c = caps(t), k = n ? n + (n === 1 ? ' clip' : ' clips') : ''; return c && k ? c + ' y ' + k : c || k; };
  const enlaceOk = u => /^https:\/\//.test(u || '');
  const externo = (a, url) => { a.href = url; a.target = '_blank'; a.rel = 'noopener'; return a; };
  const tono = t => { let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 360; };

  // ───────── piezas comunes ─────────
  function logo(clase) {
    const img = new Image();
    img.className = clase || ''; img.alt = 'Logo de ' + PERFIL.nombre;
    img.onerror = () => { if (img.src.indexOf(PERFIL.logo_reserva) < 0) img.src = PERFIL.logo_reserva; };
    img.src = PERFIL.logo;
    return img;
  }
  function cabecera() {
    const h = el('header', 'nav'), w = el('div', 'ancho');
    const m = el('a', 'marca'); m.href = 'index.html'; m.append(logo(), el('span', '', PERFIL.nombre));
    const nav = el('nav'); nav.setAttribute('aria-label', 'Principal');
    [['inicio', 'Inicio', 'index.html'], ['catalogo', 'Catálogo', 'catalogo.html'], ['directo', 'En directo', 'directo.html'], ['tienda', 'Tienda', 'tienda.html']].forEach(([id, txt, url]) => {
      const a = el('a', (pagina === id || (pagina === 'ficha' && id === 'catalogo')) ? 'aqui' : '', txt); a.href = url; nav.appendChild(a);
    });
    const v = el('a', 'vivo'); v.href = 'directo.html'; v.id = 'vivo'; v.append(el('i'), el('span', '', 'KICK'));
    w.append(m, nav, v); h.appendChild(w);
    document.body.prepend(h);
    const s = el('a', 'saltar', 'Ir al contenido'); s.href = '#contenido'; document.body.prepend(s);
    const f = el('div', 'fondo');
    // fondo de manga: páginas en blanco y negro que suben despacio, con pétalos de sakura por encima
    const MANGAS = [['hxh', 'jpg'], ['fma', 'png'], ['vinland', 'jpg'], ['onepiece', 'jpg'], ['shingeki', 'jpg'], ['jojo', 'png'], ['blackclover', 'png'], ['gachiakuta', 'jpg'], ['mushoku', 'jpg'], ['rezero', 'jpg'], ['quintillizas', 'jpg']];
    const manga = el('div', 'manga'), N = MANGAS.length, COLS = innerWidth < 700 ? 4 : 6;
    manga.style.setProperty('--cols', COLS);
    const vineta = (clase, src) => { const d = el('div', 'vineta ' + clase), i = new Image(); i.alt = ''; i.decoding = 'async'; i.onerror = () => d.remove(); i.src = src; d.appendChild(i); return d; };
    // columnas que se cruzan: todas suben, cada una a su ritmo, y lleva dos tramos iguales para que el bucle no se note
    for (let c = 0; c < COLS; c++) {
      const col = el('div', 'rollo sube');
      col.style.animationDuration = (560 + (c * 37) % 60 * 3) + 's'; col.style.animationDelay = -(c * 97) + 's';
      for (let copia = 0; copia < 2; copia++) {
        const tramo = el('div', 'tramo');
        for (let k = 0; k < N; k++) {
          const m = MANGAS[(k + c * 4) % N], t = MANGAS[(k + c * 4 + 5) % N];
          tramo.append(vineta('tomo', 'img/manga/' + m[0] + '_tomo.' + m[1]), vineta('tira t' + (k + c) % 3, 'img/manga/' + t[0] + '_tira.jpg'));
        }
        col.appendChild(tramo);
      }
      manga.appendChild(col);
    }
    const man = el('div'); man.innerHTML = '<div class="mancha m1"></div><div class="mancha m2"></div><div class="mancha m3"></div><div class="velo"></div>';
    const sakura = el('div', 'sakura'), al = (a, b) => a + Math.random() * (b - a);
    for (let k = 0; k < (innerWidth < 700 ? 16 : 30); k++) {
      const pt = el('span', 'petalo'), h = el('i');
      pt.style.left = al(-5, 100) + '%'; pt.style.animationDuration = al(11, 22) + 's'; pt.style.animationDelay = -al(0, 22) + 's';
      const t = al(10, 22); h.style.width = t + 'px'; h.style.height = t * .82 + 'px'; h.style.opacity = al(.55, .95);
      h.style.animationDuration = al(3, 6.5) + 's'; h.style.animationDelay = -al(0, 6) + 's';
      pt.appendChild(h); sakura.appendChild(pt);
    }
    f.append(manga, ...man.children, sakura);
    document.body.prepend(f);
    estadoKick(v);
  }
  // intenta saber si el canal está en directo; si Kick no deja consultarlo, se queda neutro
  const miles = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
  function estadoKick(v) {
    let aviso = null;
    const mira = () => fetch('https://kick.com/api/v2/channels/' + PERFIL.kick).then(r => r.ok ? r.json() : null).then(d => {
      if (!d) return;
      const ls = d.livestream, on = !!ls;
      v.classList.toggle('on', on);
      v.querySelector('span').textContent = on ? 'EN DIRECTO' : 'OFFLINE';
      if (aviso) { aviso.remove(); aviso = null; }
      if (!on || pagina === 'directo') return;
      aviso = el('a', 'aviso-directo'); aviso.href = 'directo.html';
      const w = el('span', 'ancho'), et = el('b'); et.append(el('i'), 'En directo ahora');
      const cat = ls.categories && ls.categories[0] && ls.categories[0].name, n = Number(ls.viewer_count ?? ls.viewers);
      w.append(et, el('span', 'aviso-t', ls.session_title || 'Estoy en directo en Kick'),
        el('span', 'aviso-d', [cat, n >= 0 ? miles(n) + ' viendo' : ''].filter(Boolean).join(' · ')), el('span', 'aviso-b', 'Verlo ›'));
      aviso.appendChild(w); document.querySelector('header.nav').after(aviso);
    }).catch(() => {});
    mira(); setInterval(() => { if (!document.hidden) mira(); }, 90000);
  }
  // formulario de contacto: envía el mensaje al correo de PERFIL.formulario mediante FormSubmit
  let dlg = null;
  function contacto(asunto) {
    if (!dlg) {
      dlg = el('dialog', 'contacto'); dlg.setAttribute('aria-labelledby', 'ct-tit');
      const f = el('form'); f.noValidate = false;
      const cierra = el('button', 'cierra', '×'); cierra.type = 'button'; cierra.setAttribute('aria-label', 'Cerrar'); cierra.onclick = () => dlg.close();
      const h = el('h2', '', 'Contacto'); h.id = 'ct-tit';
      const campo = (txt, nodo, nombre, max) => { const l = el('label', 'campo'); nodo.name = nombre; nodo.required = true; nodo.maxLength = max; l.append(el('span', '', txt), nodo); return l; };
      const mail = el('input'); mail.type = 'email'; mail.autocomplete = 'email'; mail.placeholder = 'tu@correo.com';
      const tit = el('input'); tit.type = 'text'; tit.placeholder = 'De qué va tu mensaje';
      const msg = el('textarea'); msg.rows = 6; msg.placeholder = 'Escribe aquí tu mensaje';
      const miel = el('input'); miel.type = 'text'; miel.name = '_honey'; miel.tabIndex = -1; miel.autocomplete = 'off'; miel.className = 'miel'; miel.setAttribute('aria-hidden', 'true');
      const est = el('p', 'estado'); est.setAttribute('role', 'status');
      const env = el('button', 'boton', 'Enviar mensaje'); env.type = 'submit';
      f.append(cierra, h, el('p', 'sub', 'Escríbeme para colaboraciones, dudas o lo que necesites.'),
        campo('Tu correo', mail, 'email', 120), campo('Título', tit, 'titulo', 120), campo('Mensaje', msg, 'mensaje', 4000), miel, est, env);
      f.onsubmit = ev => {
        ev.preventDefault();
        if (miel.value) return;                       // trampa para robots
        env.disabled = true; est.className = 'estado'; est.textContent = 'Enviando…';
        fetch('https://formsubmit.co/ajax/' + encodeURIComponent(PERFIL.formulario), {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email: mail.value, _replyto: mail.value, _subject: '[Web MegaMax] ' + tit.value, Título: tit.value, Mensaje: msg.value, _template: 'table', _captcha: 'false' })
        }).then(r => r.json().then(d => ({ ok: r.ok && String(d.success) === 'true', activar: /activation/i.test(d.message || '') }))).catch(() => ({ ok: false })).then(r => {
          env.disabled = false;
          if (r.ok) { est.className = 'estado bien'; est.textContent = '¡Mensaje enviado! Te responderé en cuanto pueda.'; f.reset(); }
          else { est.className = 'estado mal'; est.textContent = r.activar ? 'El formulario todavía no está activado. Vuelve a intentarlo más tarde.' : 'No se ha podido enviar. Inténtalo de nuevo dentro de un momento.'; }
        });
      };
      dlg.appendChild(f); dlg.onclick = ev => { if (ev.target === dlg) dlg.close(); };
      document.body.appendChild(dlg);
    }
    dlg.querySelector('.estado').textContent = '';
    if (typeof asunto === 'string') dlg.querySelector('[name=titulo]').value = asunto;
    dlg.showModal();
  }
  // franja de la tienda de LootBar (juegos y recargas)
  function lootbar() {
    if (!enlaceOk(PERFIL.lootbar)) return null;
    const s = el('section', 'ancho'), a = externo(el('a', 'loot cristal'), PERFIL.lootbar), t = el('div', 'loot-t'), b = el('span', 'boton', 'Ir a la tienda ↗');
    const ic = el('span', 'loot-i'); ic.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01M7 6h10a5 5 0 0 1 5 5l-1 6a2.500 2.500 0 0 1-4.500 1L15 16H9l-1.500 2A2.500 2.500 0 0 1 3 17l-1-6a5 5 0 0 1 5-5z" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    t.append(el('span', 'etq', 'Mi tienda en LootBar'), el('b', '', 'Juegos y recargas al mejor precio'), el('span', 'loot-s', 'Top ups y juegos con descuento comprando desde mi tienda.'));
    a.append(ic, t, b); s.appendChild(a); return s;
  }

  // reproductor de un clip de TikTok en una ventana, con enlace para abrirlo allí
  function verClip(c, t) {
    let d = $('dialog.visor'); if (d) d.remove();
    d = el('dialog', 'visor'); const caja = el('div', 'visor-c');
    const fr = el('iframe'); fr.src = 'https://www.tiktok.com/player/v1/' + c.i + '?autoplay=1&rel=0&description=0&music_info=0'; fr.allow = 'autoplay; fullscreen; encrypted-media'; fr.title = c.t;
    const pie2 = el('div', 'visor-p'); pie2.append(el('b', '', c.t), el('small', '', t.titulo));
    const ab = externo(el('a', 'mini tk', 'Abrir en TikTok'), 'https://www.tiktok.com/@megamax/video/' + c.i);
    const x = el('button', 'visor-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Cerrar'); x.onclick = () => d.close();
    pie2.appendChild(ab); caja.append(x, fr, pie2); d.appendChild(caja);
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => d.remove());
    document.body.appendChild(d); d.showModal();
  }

  function pie() {
    const f = el('footer'), w = el('div', 'ancho');
    const a = el('div'); a.append(el('h3', '', PERFIL.nombre), el('div', '', PERFIL.frase));
    const b = el('div'); b.appendChild(el('h3', '', 'Sígueme'));
    PERFIL.redes.filter(r => enlaceOk(r.url)).forEach(r => b.appendChild(externo(el('a', '', r.nombre + ' · ' + r.usuario), r.url)));
    const c = el('div'); c.appendChild(el('h3', '', 'Web'));
    [['Inicio', 'index.html'], ['Catálogo', 'catalogo.html'], ['En directo', 'directo.html'], ['Tienda', 'tienda.html']].forEach(([t, u]) => { const x = el('a', '', t); x.href = u; c.appendChild(x); });
    if (enlaceOk(PERFIL.lootbar)) c.appendChild(externo(el('a', '', 'Tienda LootBar ↗'), PERFIL.lootbar));
    if (PERFIL.contacto) { const m = el('a', '', PERFIL.contacto); m.href = 'mailto:' + PERFIL.contacto; c.appendChild(m); }
    if (PERFIL.formulario) { const bc = el('button', 'boton contacto-b', 'Contacto'); bc.type = 'button'; bc.onclick = () => contacto(); c.appendChild(bc); }
    w.append(a, b, c, el('div', 'copi', '© ' + new Date().getFullYear() + ' ' + PERFIL.nombre + ' · Las carátulas y los títulos pertenecen a sus respectivos dueños.'));
    f.appendChild(w); document.body.appendChild(f);
  }
  function tarjeta(t, i) {
    const [nombre, color] = TIPO[t.tipo] || ['Título', '#FF5CAA'];
    const a = el('a', 'titulo'); a.href = 'ficha.html?t=' + encodeURIComponent(t.id);
    a.style.setProperty('--k', color); a.style.animationDelay = Math.min(i || 0, 12) * 40 + 'ms';
    a.setAttribute('aria-label', t.titulo + ', ' + nombre + ' de ' + t.anio + (t.nota == null ? '' : ', nota ' + nota(t.nota) + ' de 5'));
    a.appendChild(caratula(t));
    const p = el('div', 'pie-t'); p.append(el('b', '', t.titulo), el('span', '', t.anio + (resumen(t) ? ' · ' + resumen(t) : ''))); a.appendChild(p);
    return a;
  }
  function caratula(t) {
    const [nombre, color] = TIPO[t.tipo] || ['Título', '#FF5CAA'];
    const c = el('div', 'caratula'); c.style.setProperty('--h', tono(t.titulo)); c.style.setProperty('--k', color);
    c.append(el('span', 'letra', t.titulo.charAt(0)), el('span', 'nom', t.titulo));
    if (t.poster) { const img = new Image(); img.alt = ''; img.loading = 'lazy'; img.onerror = () => img.remove(); img.src = t.poster; c.appendChild(img); }
    c.appendChild(el('span', 'tipo', nombre));
    if (t.soloClips) c.appendChild(el('span', 'solo-clips', 'Clips'));
    if (t.nota != null) { const n = el('span', 'nota'); n.innerHTML = svg(I.estrella); n.append(nota(t.nota)); c.appendChild(n); }
    if (t.favorito) { const f = el('span', 'fav'); f.innerHTML = svg(I.corazon); f.title = 'Favorito'; c.appendChild(f); }
    return c;
  }
  const azar = () => { const t = CATALOGO[Math.floor(Math.random() * CATALOGO.length)]; location.href = 'ficha.html?t=' + encodeURIComponent(t.id); };
  const botonAzar = clase => { const b = el('button', clase, 'Sorpréndeme'); b.type = 'button'; b.title = 'Abre un título al azar'; b.onclick = azar; return b; };
  const recientes = () => CATALOGO.slice().sort((a, b) => (a.orden || 999) - (b.orden || 999));

  // ───────── páginas ─────────
  const PAGINAS = {
    inicio() {
      const m = $('#contenido');
      const p = el('section', 'portada ancho'), izq = el('div');
      izq.appendChild(logo('logo'));
      const h1 = el('h1', 'grad', PERFIL.nombre);
      const acc = el('div', 'acciones');
      const b1 = el('a', 'boton'); b1.href = 'catalogo.html'; b1.innerHTML = svg(I.play); b1.append('Ver el catálogo');
      const b2 = externo(el('a', 'boton hueco'), PERFIL.patreon); b2.style.setProperty('--c', '#FF7A59'); b2.textContent = 'Capítulos completos en Patreon';
      acc.append(b1, b2, botonAzar('boton hueco azar'));
      const lugar = el('div', 'lugar'); lugar.append(el('i'), PERFIL.lugar || '');
      izq.append(h1, el('div', 'lema', PERFIL.lema), PERFIL.lugar ? lugar : '', el('p', '', PERFIL.frase), acc);
      const der = el('div', 'redes cristal'); der.appendChild(el('span', 'etq', 'Sígueme'));
      PERFIL.redes.forEach(r => {
        const ok = enlaceOk(r.url), a = ok ? externo(el('a', 'red'), r.url) : el('div', 'red sin');
        a.style.setProperty('--c', r.color);
        const txt = el('div'); txt.append(el('b', '', r.nombre), el('small', '', r.usuario + (r.nota ? ' · ' + r.nota : '')));
        const ico = el('span', 'ico'), traz = MARCAS[r.nombre.toLowerCase()];
        if (traz) { ico.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="' + traz + '"/></svg>'; ico.classList.add('marca-' + r.nombre.toLowerCase()); }
        else ico.textContent = r.nombre.slice(0, 2).toUpperCase();
        a.append(ico, txt);
        if (ok) a.appendChild(el('span', 'fl', '↗'));
        der.appendChild(a);
      });
      p.append(izq, der); m.appendChild(p);
      const lb = lootbar(); if (lb) m.appendChild(lb);

      if (typeof VIDEOS !== 'undefined' && VIDEOS.lista && VIDEOS.lista.length) {
        const sv = el('section', 'seccion ancho'), tv = el('div', 'tit'), zv = el('div');
        zv.append(el('span', 'etq', 'YouTube · ' + VIDEOS.canal), el('h2', '', 'Últimos vídeos'));
        const can = externo(el('a', 'boton hueco'), VIDEOS.url); can.style.setProperty('--c', '#FF4040'); can.textContent = 'Ver el canal';
        tv.append(zv, can);
        const gv = el('div', 'videos');
        VIDEOS.lista.slice(0, 6).forEach((v, i) => {
          if (!/^[\w-]{11}$/.test(v.id)) return;
          const a = externo(el('a', 'video'), 'https://www.youtube.com/' + (v.corto ? 'shorts/' : 'watch?v=') + v.id); a.style.animationDelay = i * 50 + 'ms';
          const mini = el('div', 'mini'), img = new Image(); img.alt = ''; img.loading = 'lazy';
          img.src = 'https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg'; img.onerror = () => img.remove();
          const pl = el('span', 'pl'); pl.innerHTML = svg(I.play); mini.append(img, pl);
          const f = new Date(v.fecha + 'T12:00:00');
          a.append(mini, el('b', '', v.titulo), el('small', '', (v.corto ? 'Short · ' : '') + (isNaN(f) ? '' : f.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }))));
          gv.appendChild(a);
        });
        sv.append(tv, gv); m.appendChild(sv);
      }

      // imprescindibles: los títulos con la nota más alta
      const conNota = CATALOGO.filter(t => t.nota != null), tope = Math.max(...conNota.map(t => t.nota));
      const maximos = conNota.filter(t => t.nota === tope), impr = maximos.filter(t => !t.sinImpr);   // sinImpr: nota máxima pero fuera de «Mis imprescindibles»
      if (impr.length) {
        const si = el('section', 'seccion ancho'), ti = el('div', 'tit'), zi = el('div');
        zi.append(el('span', 'etq', 'Nota ' + nota(tope) + ' de 5'), el('h2', '', 'Mis imprescindibles'));
        ti.appendChild(zi);
        const gi = el('div', 'impr');
        impr.forEach((t, i) => {
          const a = el('a', 'impr-t cristal'); a.href = 'ficha.html?t=' + encodeURIComponent(t.id); a.style.animationDelay = i * 60 + 'ms';
          const tx = el('div'); tx.append(el('span', 'etq', (TIPO[t.tipo] || ['Título'])[0] + ' · ' + t.anio), el('b', '', t.titulo));
          if (t.resena) tx.appendChild(el('p', '', '«' + t.resena + '»'));
          a.append(caratula(t), tx); gi.appendChild(a);
        });
        si.append(ti, gi); m.appendChild(si);
      }

      // estadísticas del catálogo
      const s1 = el('section', 'seccion ancho'), t1 = el('div', 'tit'), z1 = el('div'), cif = el('div', 'cifras');
      z1.append(el('span', 'etq', 'El catálogo en números'), el('h2', '', 'Estadísticas')); t1.appendChild(z1);
      const cuenta = tipo => CATALOGO.filter(t => t.tipo === tipo).length;
      const media = conNota.reduce((a, t) => a + t.nota, 0) / (conNota.length || 1);
      const capsTotal = CATALOGO.reduce((a, t) => a + (t.capitulos || 0), 0);
      const clipsTotal = CATALOGO.reduce((a, t) => a + nClips(t), 0);
      [[CATALOGO.length, 'Títulos vistos'], [media.toFixed(1).replace('.', ','), 'Nota media'], [capsTotal, 'Capítulos reaccionados'], [miles(clipsTotal), 'Clips de reacciones'], [maximos.length, 'Con la nota máxima']].forEach(([n, t]) => {
        const c = el('div', 'cifra cristal'); c.append(el('b', 'grad', String(n)), el('span', '', t)); cif.appendChild(c);
      });
      if (PERFIL.goatcounter) {   // visitas: total público de GoatCounter más las de antes de instalarlo
        const c = el('div', 'cifra cristal'), b = el('b', 'grad', '…'); c.append(b, el('span', '', 'Visitas en la web')); cif.appendChild(c);
        fetch('https://' + PERFIL.goatcounter + '.goatcounter.com/counter/TOTAL.json').then(r => r.ok ? r.json() : null).then(d => {
          const v = d ? Number(String(d.count).replace(/\D/g, '')) : NaN;
          if (isNaN(v)) c.remove(); else b.textContent = miles(v + (PERFIL.visitasBase || 0));
        }).catch(() => c.remove());
      }
      const graf = el('div', 'graficos');
      const g1 = el('div', 'grafico cristal'); g1.appendChild(el('h3', '', 'Reparto por tipo'));
      const barra = el('div', 'reparto'), ley = el('div', 'leyenda');
      Object.keys(TIPO).forEach(k => {
        const n = cuenta(k); if (!n) return;
        const tr = el('span', '', String(n)); tr.style.flex = String(n); tr.style.background = TIPO[k][1]; barra.appendChild(tr);
        const l = el('span'); const p = el('i'); p.style.background = TIPO[k][1];
        l.append(p, TIPO[k][0] + ' · ' + n + ' (' + Math.round(n * 100 / CATALOGO.length) + ' %)'); ley.appendChild(l);
      });
      barra.setAttribute('role', 'img'); barra.setAttribute('aria-label', 'Reparto del catálogo por tipo');
      g1.append(barra, ley);
      const largo = CATALOGO.slice().sort((a, b) => (b.capitulos || 0) - (a.capitulos || 0))[0];
      if (largo && largo.capitulos) g1.appendChild(el('p', 'dato', 'La colección más larga es ' + largo.titulo + ', con ' + largo.capitulos + ' capítulos.'));
      const g2 = el('div', 'grafico cristal'); g2.appendChild(el('h3', '', 'Cómo reparto las notas'));
      const tramos = [[5, 5, '5'], [4.5, 4.99, '4,5 a 4,9'], [4, 4.49, '4 a 4,4'], [3.5, 3.99, '3,5 a 3,9'], [0, 3.49, 'Menos de 3,5']];
      const cu = tramos.map(([a, b]) => conNota.filter(t => t.nota >= a && t.nota <= b).length), mx = Math.max(...cu, 1);
      const bs = el('div', 'barras');
      tramos.forEach(([, , txt], i) => {
        const f = el('div', 'fila-b'), b = el('div', 'b'), r = el('i'); r.style.width = (cu[i] * 100 / mx) + '%'; b.appendChild(r);
        f.append(el('span', 'eti', txt), b, el('span', 'num', String(cu[i]))); bs.appendChild(f);
      });
      g2.appendChild(bs);
      graf.append(g1, g2);
      s1.append(t1, cif, graf); m.appendChild(s1);

      const s2 = el('section', 'seccion ancho'), tit = el('div', 'tit'), tz = el('div');
      tz.append(el('span', 'etq', 'Recién visto'), el('h2', '', 'Lo último del catálogo'));
      const todo = el('a', 'boton hueco', 'Ver todo'); todo.href = 'catalogo.html';
      tit.append(tz, todo);
      const fila = el('div', 'fila'); recientes().slice(0, 8).forEach((t, i) => fila.appendChild(tarjeta(t, i)));
      s2.append(tit, fila); m.appendChild(s2);

      const s3 = el('section', 'seccion ancho'), t3 = el('div', 'tit'), z3 = el('div');
      z3.append(el('span', 'etq', 'Directos en Kick'), el('h2', '', 'Horarios'));
      const ir = el('a', 'boton', 'Ir al directo'); ir.href = 'directo.html'; ir.style.setProperty('--c', '#53FC18');
      t3.append(z3, ir);
      const hs = el('div', 'horarios');
      PERFIL.horarios.forEach(([b, h]) => { const d = el('div', 'hora'); d.append(el('i', '', b), h); hs.appendChild(d); });
      s3.append(t3, hs); m.appendChild(s3);
    },

    perdida() {
      const m = $('#contenido'), c = el('section', 'cab-pag ancho');
      c.append(el('span', 'etq', 'Error 404'), el('h1', 'grad', 'Aquí no hay nada'), el('p', '', 'Esa página no existe o ha cambiado de sitio.'));
      const acc = el('div', 'acciones'), b = el('a', 'boton', 'Volver al inicio'); b.href = 'index.html';
      const b2 = el('a', 'boton hueco', 'Ver el catálogo'); b2.href = 'catalogo.html';
      acc.append(b, b2); c.appendChild(acc); m.appendChild(c);
    },

    tienda() {
      const m = $('#contenido'), c = el('section', 'tienda ancho');
      const sello = el('div', 'sello'); sello.append(el('span', '', 'Próximamente'));
      const hecho = el('div', 'lugar'); hecho.append(el('i'), 'Diseñado en Tokyo');
      c.append(el('span', 'etq', 'Tienda oficial'), el('h1', 'grad', 'Tienda'), hecho, sello,
        el('p', 'sub', 'Camisetas, sudaderas y más cosas de MegaMax están en camino. Todavía no hay nada a la venta.'));
      const acc = el('div', 'acciones');
      if (PERFIL.formulario) { const b = el('button', 'boton', 'Avísame cuando abra'); b.type = 'button'; b.onclick = () => contacto('Avísame cuando abra la tienda'); acc.appendChild(b); }
      const v = el('a', 'boton hueco', 'Volver al inicio'); v.href = 'index.html'; acc.appendChild(v);
      c.appendChild(acc);
      const lbt = lootbar(); if (lbt) { lbt.className = 'loot-en-tienda'; c.appendChild(lbt); }
      const g = el('div', 'escaparate');
      [['Camisetas', 'M5 6l5-3a2 2 0 0 0 4 0l5 3 3 5-4 2v9H6v-9l-4-2z'], ['Sudaderas', 'M8 3c1 2 7 2 8 0l5 3 2 9-3 1-1-4v9H5v-9l-1 4-3-1 2-9zM9.5 4.5 12 9l2.5-4.5'], ['Gorras', 'M3 15a9 9 0 0 1 18 0zM3 15c2 2 6 3 10 3 4 0 8 1 9 3M12 6V4'], ['Y más', 'M12 5v14M5 12h14']].forEach(([txt, d], i) => {
        const t = el('div', 'prod cristal'); t.style.animationDelay = i * 80 + 'ms';
        t.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/></svg>';
        t.append(el('b', '', txt), el('span', '', 'Próximamente'));
        g.appendChild(t);
      });
      c.appendChild(g); m.appendChild(c);
    },

    catalogo() {
      const m = $('#contenido'), cab = el('section', 'cab-pag ancho');
      cab.append(el('span', 'etq', 'Lo que he visto y puntuado'), el('h1', 'grad', 'Catálogo'), el('p', '', 'Todo lo que ha pasado por el canal, con mi nota y dónde ver la reacción.'));
      if (typeof EJEMPLO !== 'undefined' && EJEMPLO) cab.appendChild(el('div', 'aviso-ej', 'Catálogo de ejemplo: los títulos, notas y reseñas de esta página son de muestra.'));
      const emi = CATALOGO.find(t => t.id === PERFIL.enEmision);
      if (emi) {
        cab.classList.add('con-emision');
        const a = el('a', 'emision cristal'); a.href = 'ficha.html?t=' + encodeURIComponent(emi.id);
        if (emi.poster) { const im = new Image(); im.alt = ''; im.src = emi.poster; a.appendChild(im); }
        const tx = el('span', 'emision-t'), et = el('span', 'emision-e'); et.append(el('i'), 'En emisión');
        tx.append(et, el('b', '', emi.titulo), el('small', '', 'Lo estoy viendo ahora en directo')); a.appendChild(tx); cab.appendChild(a);
      }
      m.appendChild(cab);

      // carrusel de carátulas
      const lista = recientes();
      if (lista.length >= 5) {
        const car = el('section', 'carrusel ancho'), pista = el('div', 'pista'), info = el('a', 'car-info');
        car.setAttribute('aria-label', 'Carrusel de títulos'); info.setAttribute('aria-live', 'polite');
        let act = 0, reloj = null;
        const items = lista.map((t, i) => {
          const b = el('button', 'car-item'); b.type = 'button'; b.setAttribute('aria-label', t.titulo);
          b.appendChild(caratula(t)); b.querySelectorAll('img').forEach(x => x.loading = 'eager');
          b.onclick = () => { if (i === act) location.href = 'ficha.html?t=' + encodeURIComponent(t.id); else ir(i); };
          pista.appendChild(b); return b;
        });
        function ir(n) {
          const N = items.length; act = (n % N + N) % N;
          items.forEach((b, i) => {
            let d = i - act; if (d > N / 2) d -= N; if (d < -N / 2) d += N;
            const a = Math.abs(d), s = Math.sign(d);
            b.style.transform = 'translate(-50%,-50%) translateX(' + (s * (a ? 58 + (a - 1) * 34 : 0)) + '%) scale(' + Math.max(.5, 1 - a * .16) + ') rotateY(' + (-s * Math.min(a, 1) * 32) + 'deg)';
            b.style.zIndex = String(20 - a); b.style.opacity = a > 3 ? '0' : String(1 - a * .18);
            b.style.pointerEvents = a > 3 ? 'none' : ''; b.tabIndex = a > 3 ? -1 : 0;
            b.classList.toggle('activo', a === 0);
          });
          const t = lista[act]; info.href = 'ficha.html?t=' + encodeURIComponent(t.id);
          info.replaceChildren(el('b', '', t.titulo), el('span', '', (TIPO[t.tipo] || ['Título'])[0] + ' · ' + t.anio + (t.nota == null ? '' : ' · ' + nota(t.nota) + ' / 5')));
        }
        const fl = (txt, paso, nombre) => { const b = el('button', 'car-fl', txt); b.type = 'button'; b.setAttribute('aria-label', nombre); b.onclick = () => { ir(act + paso); arranca(); }; return b; };
        const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
        function arranca() { clearInterval(reloj); if (!quieto) reloj = setInterval(() => ir(act + 1), 3800); }
        car.onmouseenter = car.onfocusin = () => clearInterval(reloj); car.onmouseleave = car.onfocusout = arranca;
        // deslizar con el dedo (o arrastrando con el ratón)
        let x0 = null, y0 = 0, hecho = 0, arrastre = false;
        pista.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button) return; x0 = e.clientX; y0 = e.clientY; hecho = 0; arrastre = false; clearInterval(reloj); });
        addEventListener('pointermove', e => {
          if (x0 === null) return;
          const dx = e.clientX - x0;
          if (!arrastre && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(e.clientY - y0)) arrastre = true;
          if (!arrastre) return;
          const pasos = Math.trunc(dx / 70);
          if (pasos !== hecho) { ir(act - (pasos - hecho)); hecho = pasos; }
        });
        const suelta = () => { if (x0 === null) return; x0 = null; arranca(); setTimeout(() => { arrastre = false; }, 0); };
        addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);
        pista.addEventListener('click', e => { if (arrastre) { e.stopPropagation(); e.preventDefault(); } }, true);
        pista.addEventListener('dragstart', e => e.preventDefault());
        // deslizar con dos dedos en el trackpad
        let acum = 0, calma = null;
        car.addEventListener('wheel', e => {
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          e.preventDefault(); clearInterval(reloj); acum += e.deltaX;
          while (Math.abs(acum) >= 90) { const s = Math.sign(acum); ir(act + s); acum -= s * 90; }
          clearTimeout(calma); calma = setTimeout(() => { acum = 0; if (!car.matches(':hover')) arranca(); }, 250);
        }, { passive: false });
        car.append(fl('‹', -1, 'Anterior'), pista, fl('›', 1, 'Siguiente'), info);
        m.appendChild(car); ir(0); arranca();
      }

      const estado = { q: '', tipo: 'todo', orden: 'visto' };
      const f = el('section', 'filtros cristal ancho');
      const bus = el('label', 'buscar'); bus.innerHTML = svg(I.lupa);
      const inp = el('input'); inp.type = 'search'; inp.placeholder = 'Buscar por título'; inp.setAttribute('aria-label', 'Buscar por título'); bus.appendChild(inp);
      const grupo = (lista, clave) => {
        const g = el('div', 'chips'); g.setAttribute('role', 'group');
        lista.forEach(([id, txt]) => {
          const b = el('button', 'chip', txt); b.type = 'button'; b.setAttribute('aria-pressed', String(estado[clave] === id));
          b.onclick = () => { estado[clave] = id; g.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', String(x === b))); pintar(); };
          g.appendChild(b);
        });
        return g;
      };
      const cuenta = el('span', 'cuenta'); cuenta.setAttribute('aria-live', 'polite');
      f.append(bus, grupo([['todo', 'Todo'], ['anime', 'Anime'], ['serie', 'Series'], ['pelicula', 'Películas'], ['clips', 'Clips'], ['fav', 'Favoritos']], 'tipo'),
        grupo([['visto', 'Lo último'], ['nota', 'Mejor nota'], ['az', 'A · Z']], 'orden'), botonAzar('chip azar'), cuenta);
      m.appendChild(f);
      const rej = el('section', 'rejilla ancho'); m.appendChild(rej);
      function pintar() {
        const q = sinTildes(estado.q.trim());
        let l = CATALOGO.filter(t => (estado.tipo === 'todo' || (estado.tipo === 'fav' ? t.favorito : estado.tipo === 'clips' ? nClips(t) > 0 : t.tipo === estado.tipo)) && (!q || sinTildes(t.titulo).includes(q)));
        if (estado.orden === 'nota') l.sort((a, b) => (b.nota ?? -1) - (a.nota ?? -1) || a.titulo.localeCompare(b.titulo));
        else if (estado.orden === 'az') l.sort((a, b) => a.titulo.localeCompare(b.titulo));
        else l.sort((a, b) => (a.orden || 999) - (b.orden || 999));
        rej.replaceChildren();
        l.forEach((t, i) => rej.appendChild(tarjeta(t, i)));
        if (!l.length) rej.appendChild(el('div', 'vacio', 'No hay ningún título que coincida.'));
        cuenta.textContent = l.length + (l.length === 1 ? ' título' : ' títulos');
      }
      inp.oninput = () => { estado.q = inp.value; pintar(); };
      pintar();
    },

    ficha() {
      const m = $('#contenido'), id = new URLSearchParams(location.search).get('t');
      const t = CATALOGO.find(x => x.id === id);
      if (!t) {
        const s = el('section', 'cab-pag ancho'); s.append(el('h1', '', 'No encuentro ese título'));
        const v = el('a', 'volver', '← Volver al catálogo'); v.href = 'catalogo.html'; s.appendChild(v); m.appendChild(s); return;
      }
      document.title = t.titulo + ' · ' + PERFIL.nombre;
      const [nombre, color] = TIPO[t.tipo] || ['Título', '#FF5CAA'];
      const s = el('section', 'ficha ancho'); s.style.setProperty('--k', color);
      const panel = el('div', 'panel cristal');
      const et = el('span', 'etq', nombre + ' · ' + t.anio); et.style.color = color;
      const nz = el('div', 'notaza');
      if (t.nota == null) nz.appendChild(el('span', '', 'Sin nota todavía')); else nz.append(el('b', '', nota(t.nota)), el('span', '', '/ 5 · mi nota'));
      const es = el('div', 'estrellas'); es.setAttribute('aria-hidden', 'true');
      for (let i = 1; i <= 5; i++) { const x = el('span'); x.innerHTML = svg(I.estrella); x.firstChild.style.fill = t.nota >= i - .25 ? '#FFD23F' : t.nota >= i - .75 ? 'rgba(255,210,63,.55)' : 'rgba(255,255,255,.18)'; es.appendChild(x.firstChild); }
      if (t.nota != null) nz.appendChild(es);
      panel.append(et, el('h1', '', t.titulo), nz);
      if (t.resena) panel.appendChild(el('p', 'resena', t.resena));

      const ver = el('div', 'ver'); ver.appendChild(el('span', 'etq', 'La reacción puedes verla aquí'));
      const acc = el('div', 'acciones');
      if (enlaceOk(t.patreon)) { const b = externo(el('a', 'boton'), t.patreon); b.style.setProperty('--c', '#FF7A59'); b.innerHTML = svg(I.play); b.append(caps(t) ? 'Ver en Patreon · ' + caps(t) : 'Ver en Patreon'); acc.appendChild(b); }
      if (enlaceOk(t.youtube)) { const b = externo(el('a', 'boton'), t.youtube); b.style.setProperty('--c', '#FF4040'); b.innerHTML = svg(I.play); b.append('Ver en YouTube'); acc.appendChild(b); }
      if (acc.children.length) { ver.appendChild(acc); panel.appendChild(ver); }
      if (nClips(t)) {
        const vc = el('div', 'ver'); vc.appendChild(el('span', 'etq', t.soloClips ? 'De este no hay reacción completa, solo los mejores momentos' : 'Y los mejores momentos, en clips'));
        const ac = el('div', 'acciones'), bc = el('a', 'boton'); bc.href = '#clips'; bc.style.setProperty('--c', '#2EE6D6'); bc.innerHTML = svg(MARCAS.tiktok); bc.append('Ver los ' + nClips(t) + ' clips');
        ac.appendChild(bc); vc.appendChild(ac); panel.appendChild(vc);
      }

      if (Array.isArray(t.partes) && t.partes.length) {
        const ps = el('div', 'partes'); ps.appendChild(el('span', 'etq', t.tipo === 'anime' ? 'Arcos y temporadas' : t.tipo === 'pelicula' ? 'Películas' : 'Temporadas'));
        t.partes.forEach(p => {
          const d = el('div', 'parte'); d.appendChild(el('b', '', p.nombre));
          if (p.nota != null) d.appendChild(el('span', 'n', nota(p.nota) + ' / 5'));
          if (enlaceOk(p.patreon)) d.appendChild(externo(el('a', '', 'VER ↗'), p.patreon));
          ps.appendChild(d);
        });
        ps.children[1].style.marginTop = '10px';
        panel.appendChild(ps);
      }
      const v = el('a', 'volver', '← Volver al catálogo'); v.href = 'catalogo.html'; panel.appendChild(v);
      s.append(caratula(t), panel); m.appendChild(s);

      // capítulos: uno por fila, con YouTube si el vídeo existe y Patreon siempre
      const bloques = (typeof CAPITULOS !== 'undefined' && CAPITULOS[t.id]) || [];
      if (bloques.length) {
        const sc = el('section', 'seccion ancho capitulos'), tit = el('div', 'tit'), z = el('div');
        z.append(el('span', 'etq', 'Capítulo a capítulo'), el('h2', '', 'Capítulos')); tit.appendChild(z); sc.appendChild(tit);
        sc.appendChild(el('p', 'aviso-caps', '«Ver en Patreon» abre la reacción completa de ese capítulo. «Ver en YouTube» abre el vídeo del canal que lo incluye.'));
        const boton = (clase, texto, url) => { const a = externo(el('a', 'mini ' + clase), url); a.innerHTML = svg(clase === 'yt' ? MARCAS.youtube : MARCAS.patreon); a.append(texto); return a; };
        const fila = f => {
          const d = el('div', 'cap'); d.appendChild(el('b', '', f.t));
          const bs = el('span', 'bs');
          (f.y || []).forEach(y => bs.appendChild(boton('yt', y[1] ? 'YouTube · ' + y[1] : 'Ver en YouTube', 'https://www.youtube.com/watch?v=' + y[0])));
          if (enlaceOk(f.p)) bs.appendChild(boton('pt', 'Ver en Patreon', f.p));
          d.appendChild(bs); return d;
        };
        // los bloques largos se parten en tramos de 25 para que no haya listas eternas
        const tramos = [];
        bloques.forEach(b => {
          const fs = b.filas || [];
          if (fs.length <= 30) { tramos.push(b); return; }
          for (let a = 0; a < fs.length; a += 25) {
            const tr = fs.slice(a, a + 25), num = tr.filter(f => f.n), ini = num.length ? num[0].n[0] : '', fin = num.length ? num[num.length - 1].n[1] : '';
            tramos.push({ nombre: (b.nombre === 'Capítulos' ? '' : b.nombre + ' · ') + 'Capítulos ' + ini + '-' + fin, filas: tr });
          }
        });
        tramos.forEach((b, i) => {
          const d = el('details', 'bloque cristal'), su = el('summary'), lista = el('div', 'caps'), n = b.filas.length;
          if (i === 0) d.open = true;
          b.filas.forEach(f => lista.appendChild(fila(f)));
          su.append(el('span', 'nb', b.nombre), el('span', 'nc', n + (n === 1 ? ' vídeo' : ' vídeos')));
          d.append(su, lista); sc.appendChild(d);
        });
        m.appendChild(sc);
      }

      // clips de TikTok: tarjetas en otro color, de 24 en 24, que se abren en un reproductor
      const clips = (typeof CLIPS !== 'undefined' && CLIPS[t.id]) || [];
      if (clips.length) {
        const sc = el('section', 'seccion ancho clips'); sc.id = 'clips';
        const tit = el('div', 'tit'), z = el('div');
        z.append(el('span', 'etq', 'TikTok · @' + (PERFIL.redes.find(r => /tiktok/i.test(r.nombre)) || { usuario: '@megamax' }).usuario.replace('@', '')), el('h2', '', 'Mejores momentos')); tit.appendChild(z);
        const bus = el('label', 'busca-clips'); bus.innerHTML = svg(I.lupa || I.play); const inp = el('input'); inp.type = 'search'; inp.placeholder = 'Buscar un clip…'; inp.setAttribute('aria-label', 'Buscar un clip'); bus.appendChild(inp);
        tit.appendChild(bus); sc.appendChild(tit);
        const grupos = []; clips.forEach(c => { let g = grupos.find(x => x.n === c.b); if (!g) grupos.push(g = { n: c.b, cs: [] }); g.cs.push(c); });
        const aviso = el('p', 'aviso-caps', clips.length + (clips.length === 1 ? ' clip' : ' clips') + ' de mi TikTok' + (grupos.length > 1 ? ', separados por ' + (grupos.every(g => /^Clips de \d{4}$/.test(g.n)) ? 'años' : 'temporadas y arcos') : '') + '. Pulsa uno para verlo sin salir de la web.');
        sc.appendChild(aviso);
        const fechaTxt = f => { const [a, m2, d] = f.split('-'); return +d + ' ' + ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'][m2 - 1] + ' ' + a; };
        const tarj = c => {
          const b = el('button', 'clip cristal'); b.type = 'button';
          const ic = el('span', 'clip-i'); ic.innerHTML = svg(I.play);
          const tx = el('span', 'clip-t'); tx.append(el('b', '', c.t), el('small', '', fechaTxt(c.f)));
          b.append(ic, tx); b.onclick = () => verClip(c, t); if (c.i === new URLSearchParams(location.search).get('clip')) setTimeout(() => verClip(c, t), 300); return b;
        };
        const cajas = grupos.map((g, i) => {
          const d = el('details', 'bloque cristal bloque-clips'), su = el('summary'), rej = el('div', 'rej-clips'), nc = el('span', 'nc');
          su.append(el('span', 'nb', g.n), nc); d.append(su, rej);
          let hecho = false; const llena = () => { if (!hecho) { hecho = true; g.cs.forEach(c => rej.appendChild(tarj(c))); } };
          d.addEventListener('toggle', () => { if (d.open) llena(); });
          if (i === 0 && grupos.length < 2 || i === 0) { d.open = true; llena(); }
          sc.appendChild(d); return { g, d, rej, nc, llena };
        });
        const vacio = el('p', 'aviso-caps', 'Ningún clip con ese texto.'); vacio.hidden = true; sc.appendChild(vacio);
        const filtra = () => {
          const q = sinTildes(inp.value.trim()); let total = 0;
          cajas.forEach(({ g, d, rej, nc, llena }, i) => {
            let n = g.cs.length;
            if (q) { llena(); n = 0; [...rej.children].forEach((b, k) => { const ok = sinTildes(g.cs[k].t).includes(q); b.hidden = !ok; if (ok) n++; }); d.open = n > 0; }
            else { [...rej.children].forEach(b => { b.hidden = false; }); d.open = i === 0; }
            d.hidden = !n; nc.textContent = n + (n === 1 ? ' clip' : ' clips'); total += n;
          });
          vacio.hidden = total > 0;
        };
        inp.addEventListener('input', filtra); filtra();
        m.appendChild(sc);
      }

      // sugerencias: misma saga primero, luego mismo tipo con mejor nota
      const otros = CATALOGO.filter(x => x.id !== t.id);
      const sug = otros.filter(x => t.saga && x.saga === t.saga).concat(otros.filter(x => !(t.saga && x.saga === t.saga) && x.tipo === t.tipo).sort((a, b) => (b.nota ?? -1) - (a.nota ?? -1))).slice(0, 6);
      if (sug.length) {
        const s2 = el('section', 'seccion ancho'), tit = el('div', 'tit'), z = el('div');
        z.append(el('span', 'etq', 'Sugerencias'), el('h2', '', 'También te puede gustar')); tit.appendChild(z);
        const fila = el('div', 'fila'); sug.forEach((x, i) => fila.appendChild(tarjeta(x, i)));
        s2.append(tit, fila); m.appendChild(s2);
      }
    },

    directo() {
      const m = $('#contenido'), cab = el('section', 'cab-pag ancho');
      cab.append(el('span', 'etq', 'Kick · @' + PERFIL.kick), el('h1', 'grad', 'En directo'));
      m.appendChild(cab);
      const d = el('section', 'directo ancho');
      const rep = el('div', 'repro'), fr = el('iframe');
      fr.src = 'https://player.kick.com/' + PERFIL.kick; fr.title = 'Directo de ' + PERFIL.nombre + ' en Kick'; fr.allow = 'autoplay; fullscreen'; fr.allowFullscreen = true; rep.appendChild(fr);
      const chat = el('div', 'chat'), fc = el('iframe'); fc.src = 'https://kick.com/popout/' + PERFIL.kick + '/chat'; fc.title = 'Chat de Kick'; fc.loading = 'lazy'; chat.appendChild(fc);
      d.append(rep, chat); m.appendChild(d);
      const s = el('section', 'seccion ancho'), acc = el('div', 'acciones'); acc.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;margin-bottom:26px';
      const b1 = externo(el('a', 'boton'), 'https://kick.com/' + PERFIL.kick); b1.style.setProperty('--c', '#53FC18'); b1.innerHTML = svg(I.play); b1.append('Ver en Kick');
      const b2 = externo(el('a', 'boton hueco'), 'https://kick.com/' + PERFIL.kick + '/chatroom'); b2.style.setProperty('--c', '#53FC18'); b2.textContent = 'Abrir el chat ↗';
      acc.append(b1, b2);
      const hs = el('div', 'horarios');
      PERFIL.horarios.forEach(([b, h]) => { const x = el('div', 'hora'); x.append(el('i', '', b), h); hs.appendChild(x); });
      s.append(acc, el('span', 'etq', 'Horarios'), el('div', '', ''), hs);
      s.children[2].style.height = '10px';
      m.appendChild(s);
    }
  };

  cabecera();
  if (PAGINAS[pagina]) PAGINAS[pagina]();
  pie();
})();
