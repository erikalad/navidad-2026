// ===================================================
//  CRÉDITOS DE CIERRE (como al final de una película)
//  Se abren solos cuando termina la noche, o en #/creditos.
// ===================================================

const Creditos = (() => {
  // Foto del historial del repositorio (16/12/2026). Si hay internet, se actualiza en vivo.
  const HISTORIA_BASE = {
    desde: '2026-12-03T19:45:23Z',
    hasta: '2026-12-16T13:08:53Z',
    cambios: 50,
    sesiones: 8,
    horas: 11,
  };
  const REPO_API = 'https://api.github.com/repos/erikalad/navidad-2026/commits?per_page=100';
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  let estado = null;

  const e = (t) => String(t ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const titulo = (t) => String(t || '').toLowerCase().replace(/(^|\s)(\p{L})/gu, (m, s, l) => s + l.toUpperCase());

  function fechaCorta(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return '';
    return `${d.getDate()} de ${MESES[d.getMonth()]}`;
  }

  function rango(desde, hasta) {
    const a = new Date(desde);
    const b = new Date(hasta);
    if (isNaN(a) || isNaN(b)) return '';
    if (a.getMonth() === b.getMonth()) return `del ${a.getDate()} al ${b.getDate()} de ${MESES[b.getMonth()]}`;
    return `del ${fechaCorta(desde)} al ${fechaCorta(hasta)}`;
  }

  function lista(nombres) {
    const l = nombres.filter(Boolean);
    if (l.length <= 1) return l[0] || '';
    return `${l.slice(0, -1).join(', ')} y ${l[l.length - 1]}`;
  }

  // ---------- Horas de trabajo, sacadas del historial real ----------
  function calcularHistoria(fechas) {
    const ts = fechas.map(f => new Date(f).getTime()).filter(n => !isNaN(n)).sort((a, b) => a - b);
    if (!ts.length) return null;
    const CORTE = 2 * 3600e3;   // más de dos horas sin guardar = otra sesión
    const EXTRA = 30 * 60e3;    // media hora antes del primer guardado de cada sesión
    let total = 0;
    let sesiones = 1;
    let ini = ts[0];
    let prev = ts[0];
    for (const t of ts.slice(1)) {
      if (t - prev > CORTE) {
        total += prev - ini + EXTRA;
        sesiones += 1;
        ini = t;
      }
      prev = t;
    }
    total += prev - ini + EXTRA;
    return {
      desde: new Date(ts[0]).toISOString(),
      hasta: new Date(ts[ts.length - 1]).toISOString(),
      cambios: ts.length,
      sesiones,
      horas: Math.max(1, Math.round(total / 3600e3)),
    };
  }

  async function historiaEnVivo() {
    if (!window.fetch) return null;
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const corte = setTimeout(() => ctrl?.abort(), 3500);
    try {
      const fechas = [];
      for (let pag = 1; pag <= 4; pag++) {
        const r = await fetch(`${REPO_API}&page=${pag}`, { signal: ctrl?.signal, headers: { Accept: 'application/vnd.github+json' } });
        if (!r.ok) break;
        const lote = await r.json();
        if (!Array.isArray(lote) || !lote.length) break;
        lote.forEach(c => fechas.push(c?.commit?.author?.date));
        if (lote.length < 100) break;
      }
      const h = calcularHistoria(fechas);
      return h && h.cambios >= HISTORIA_BASE.cambios ? h : null;
    } catch (_) {
      return null;
    } finally {
      clearTimeout(corte);
    }
  }

  // ---------- Contenido ----------
  const LISTAS = {
    CANCIONES_LUCIA: () => typeof CANCIONES_LUCIA !== 'undefined' ? CANCIONES_LUCIA : null,
    CANCIONES_ANGIE: () => typeof CANCIONES_ANGIE !== 'undefined' ? CANCIONES_ANGIE : null,
    CANCIONES_GENERAL: () => typeof CANCIONES_GENERAL !== 'undefined' ? CANCIONES_GENERAL : null,
    ROSCO: () => typeof ROSCO !== 'undefined' ? ROSCO : null,
    PERSONAJES: () => typeof PERSONAJES !== 'undefined' ? PERSONAJES : null,
    PRENDAS: () => typeof PRENDAS !== 'undefined' ? PRENDAS : null,
    PREMIOS_TRATO: () => typeof PREMIOS_TRATO !== 'undefined' ? PREMIOS_TRATO : null,
    TRIVIA_LUCIA: () => typeof TRIVIA_LUCIA !== 'undefined' ? TRIVIA_LUCIA : null,
    TRIVIA_ANGIE: () => typeof TRIVIA_ANGIE !== 'undefined' ? TRIVIA_ANGIE : null,
    TRIVIA_CAMILA: () => typeof TRIVIA_CAMILA !== 'undefined' ? TRIVIA_CAMILA : null,
    TRIVIA_SOFIA: () => typeof TRIVIA_SOFIA !== 'undefined' ? TRIVIA_SOFIA : null,
    TRIVIA_DYLAN: () => typeof TRIVIA_DYLAN !== 'undefined' ? TRIVIA_DYLAN : null,
    TRIVIA_SEBASTIAN: () => typeof TRIVIA_SEBASTIAN !== 'undefined' ? TRIVIA_SEBASTIAN : null,
    TRIVIA_GASTON: () => typeof TRIVIA_GASTON !== 'undefined' ? TRIVIA_GASTON : null,
    TRIVIA_ERIKA: () => typeof TRIVIA_ERIKA !== 'undefined' ? TRIVIA_ERIKA : null,
  };

  function contar(nombre) {
    try {
      const v = LISTAS[nombre] ? LISTAS[nombre]() : null;
      return Array.isArray(v) ? v.length : 0;
    } catch (_) { return 0; }
  }

  function nombreVoz() {
    try {
      const v = typeof vozPreferida === 'function' ? vozPreferida() : null;
      if (v && v.name) return v.name.replace(/\s*\(.*?\)\s*/g, ' ').replace(/^(Microsoft|Google)\s+/i, '').trim();
    } catch (_) { /* sin voz */ }
    return '';
  }

  function fila(rol, nombre, nota) {
    return `<div class="cr-fila"><span class="cr-rol">${e(rol)}</span><span class="cr-nombre">${nombre}${nota ? `<small>${e(nota)}</small>` : ''}</span></div>`;
  }

  function bloque(tituloBloque, contenido, clase = '') {
    return `<section class="cr-bloque ${clase}">${tituloBloque ? `<h3>${e(tituloBloque)}</h3>` : ''}${contenido}</section>`;
  }

  function tarjetaJugador(p) {
    return `
      <figure class="cr-jugador">
        <img src="${e(p.foto)}" alt="" style="object-position:${e(p.foco || 'center 15%')}">
        <figcaption><strong>${e(p.nombre)}</strong><span>${e(p.rol || '')}</span></figcaption>
      </figure>`;
  }

  function seccionJugadores() {
    const elenco = typeof ELENCO !== 'undefined' ? ELENCO : [];
    if (!elenco.length) return '';
    const eqs = typeof equipos !== 'undefined' && Array.isArray(equipos) ? equipos : [];
    const conEquipo = typeof equipoDe === 'function' && elenco.some(p => equipoDe(p.id) >= 0);
    let html = '';
    if (conEquipo) {
      [0, 1].forEach(i => {
        const del = elenco.filter(p => equipoDe(p.id) === i);
        if (!del.length) return;
        const eq = eqs[i];
        const nombreEq = eq?.nombre || (typeof nombreEquipoElenco === 'function' ? nombreEquipoElenco(i) : `Equipo ${i + 1}`);
        html += `<div class="cr-equipo"><h4>${e(nombreEq)}</h4><div class="cr-jugadores">${del.map(tarjetaJugador).join('')}</div></div>`;
      });
      const sueltos = elenco.filter(p => equipoDe(p.id) < 0);
      if (sueltos.length) html += `<div class="cr-equipo"><h4>Jugaron por la libre</h4><div class="cr-jugadores">${sueltos.map(tarjetaJugador).join('')}</div></div>`;
    } else {
      html = `<div class="cr-jugadores">${elenco.map(tarjetaJugador).join('')}</div>`;
    }
    return bloque('Jugadores', html, 'cr-elenco');
  }

  function seccionMarcador() {
    const eqs = typeof equipos !== 'undefined' && Array.isArray(equipos) ? equipos : [];
    if (!eqs.length || eqs.every(q => !q.puntos)) return '';
    const max = Math.max(...eqs.map(q => q.puntos || 0));
    const ganadores = eqs.filter(q => (q.puntos || 0) === max);
    const filas = eqs.map(q => fila(q.nombre, `<b>${e(q.puntos || 0)}</b> puntos`)).join('');
    const titular = ganadores.length > 1
      ? '<p class="cr-destacado">Empate. Hubo que repartir el pan dulce en partes iguales.</p>'
      : `<p class="cr-destacado">Ganó <b>${e(ganadores[0].nombre)}</b></p>`;
    return bloque('Marcador final', titular + filas);
  }

  function seccionHoras(h) {
    const dias = Math.max(1, Math.round((new Date(h.hasta) - new Date(h.desde)) / 86400e3));
    return bloque('Horas de trabajo', [
      fila('Días de producción', `${dias} días`, rango(h.desde, h.hasta)),
      fila('Cambios publicados', `${h.cambios} cambios`),
      fila('Horas con las manos en el código', `unas ${h.horas} horas`, `en ${h.sesiones} sesiones, según el historial del repositorio`),
      fila('Líneas de código', 'más de 17.000'),
      fila('Horas de sueño perdidas', 'no se contaron', 'por las dudas'),
      fila('Tazas de café', 'información confidencial'),
    ].join(''));
  }

  function construir(h) {
    const juegos = typeof JUEGOS !== 'undefined' ? JUEGOS : [];
    const voz = nombreVoz();
    const canciones = contar('CANCIONES_LUCIA') + contar('CANCIONES_ANGIE') + contar('CANCIONES_GENERAL');
    const trivia = ['LUCIA', 'ANGIE', 'CAMILA', 'SOFIA', 'DYLAN', 'SEBASTIAN', 'GASTON', 'ERIKA']
      .reduce((s, n) => s + contar(`TRIVIA_${n}`), 0);
    const coaches = typeof JURADOS_VOZ !== 'undefined' ? JURADOS_VOZ.map(j => titulo(j.nombre)) : [];
    const marcas = typeof SPOTS_TV !== 'undefined' ? [...new Set(SPOTS_TV.map(s => s.marca).filter(Boolean))] : [];
    const contenido = [
      canciones && fila('Canciones para adivinar', `${canciones} temas`, 'todos en español'),
      contar('ROSCO') && fila('Rosco de Pasapalabra', `${contar('ROSCO')} definiciones`),
      trivia && fila('Preguntas de trivia', `${trivia} preguntas`, 'una tanda para cada jugador'),
      contar('PERSONAJES') && fila('Siluetas', `${contar('PERSONAJES')} personajes`),
      contar('PRENDAS') && fila('Prendas de Pasá el regalo', `${contar('PRENDAS')} prendas`),
      contar('PREMIOS_TRATO') && fila('Maletines de Trato Hecho', `${contar('PREMIOS_TRATO')} maletines`),
    ].filter(Boolean).join('');

    return `
      <div class="cr-espacio"></div>
      <header class="cr-portada">
        <span class="cine-kicker">Especial en familia · Navidad 2026</span>
        <h2>Juegos de Navidad</h2>
      </header>

      ${bloque('', `<p class="cr-presenta">Una idea original de</p><p class="cr-estrella">Erika</p>`, 'cr-grande')}

      ${bloque('', [
        fila('Dirección general', 'Erika'),
        fila('Conducción', 'Erika'),
        fila('Producción ejecutiva', 'Erika'),
        fila('Idea original', 'Erika'),
      ].join(''))}

      ${bloque('Colaborador', [
        fila('Programación, guiones y diseño', 'Claude', 'inteligencia artificial de Anthropic'),
        fila('Turnos de madrugada', 'Claude', 'no pidió horas extra'),
        fila('Primer borrador del código', 'Erika con Cursor'),
      ].join(''))}

      ${seccionJugadores()}
      ${seccionMarcador()}

      ${bloque('Voces', [
        fila('Voz del programa', voz ? e(voz) : 'La voz de la compu', voz ? 'la voz de la compu, que leyó todo sin pedir agua' : 'leyó todo sin pedir agua'),
        fila('Coros, gritos y desafinadas', 'Toda la familia'),
        coaches.length ? fila('Coaches de La Voz', e(lista(coaches)), 'versión dibujada') : '',
        fila('Aplausos', 'El living entero'),
      ].join(''))}

      ${bloque('Ideas creativas', [
        fila('Ideas, pedidos y "¿y si le agregamos…?"', 'Erika'),
        fila('Más ideas y alguna que otra locura', 'Claude'),
        fila('Toque de tele argentina', 'Erika y Claude'),
      ].join(''))}

      ${juegos.length ? bloque('Los juegos de la noche', `<ol class="cr-juegos">${juegos.map(j => `<li>${e(j.titulo)}</li>`).join('')}</ol>`) : ''}

      ${contenido ? bloque('Contenido', contenido) : ''}

      ${seccionHoras(h)}

      ${bloque('Música', [
        fila('Cortina del programa', 'Tocada en vivo por la compu'),
        fila('Canciones', 'Los artistas de siempre', 'por YouTube, con todo el respeto'),
      ].join(''))}

      ${marcas.length ? bloque('Tanda comercial', `${fila('Auspiciantes', e(lista(marcas)))}<p class="cr-nota">Ninguna marca pagó nada. Ninguna se enteró.</p>`) : ''}

      ${bloque('Homenaje a la tele argentina', `<p class="cr-lista">Pasapalabra · Trato Hecho · ¿Quién quiere ser millonario? · Ahora caigo · 100 argentinos dicen · La Voz Argentina</p><p class="cr-nota">Ningún conductor fue reemplazado durante la grabación. Bueno, casi.</p>`)}

      ${bloque('Equipo técnico', [
        fila('Escenografía', 'El living de casa'),
        fila('Vestuario', 'Lo que había en el placard'),
        fila('Catering', 'La mesa de Nochebuena'),
        fila('Efectos especiales', 'Nieve que no moja'),
        fila('Iluminación', 'Las luces del arbolito'),
      ].join(''))}

      <p class="cr-aviso">Ningún pan dulce fue lastimado durante la grabación de este programa.</p>

      <div class="cr-espacio-final"></div>`;
  }

  // ---------- Pantalla ----------
  function velocidad() {
    // Un alto de pantalla cada ~15 s, como en el cine.
    return Math.max(40, window.innerHeight / 15);
  }

  function paso(t) {
    const s = estado;
    if (!s || s.fin) return;
    if (s.ultimo == null) s.ultimo = t;
    const dt = Math.min(1, Math.max(0, (t - s.ultimo) / 1000));
    s.ultimo = t;
    if (!s.pausado) {
      s.y -= velocidad() * dt * s.ritmo;
      const limite = -(s.rodillo.scrollHeight - window.innerHeight * 0.35);
      if (s.y <= limite) {
        s.y = limite;
        terminarRodillo();
        return;
      }
      s.rodillo.style.transform = `translate3d(0, ${s.y}px, 0)`;
    }
    s.raf = requestAnimationFrame(paso);
  }

  function arrancarRodillo() {
    const s = estado;
    if (!s || s.rodando || s.fin) return;
    s.rodando = true;
    s.root.classList.add('cr-rodando');
    s.y = window.innerHeight;
    s.rodillo.style.transform = `translate3d(0, ${s.y}px, 0)`;
    s.raf = requestAnimationFrame(paso);
  }

  function terminarRodillo() {
    const s = estado;
    if (!s || s.fin) return;
    s.fin = true;
    cancelAnimationFrame(s.raf);
    s.root.classList.add('cr-terminado');
    s.root.querySelector('#cr-saltar')?.setAttribute('hidden', '');
    s.root.querySelector('#cr-pausa')?.setAttribute('hidden', '');
    const final = s.root.querySelector('.cr-final');
    final.hidden = false;
    final.querySelector('#cr-menu')?.focus({ preventScroll: true });
    if (typeof decir === 'function') decir('Gracias por jugar. Feliz Navidad.');
    clearTimeout(s.musicaFin);
    s.musicaFin = setTimeout(() => { if (estado === s && typeof MusicaCine !== 'undefined') MusicaCine.detener(); }, 25000);
  }

  function alternarPausa() {
    const s = estado;
    if (!s || s.fin) return;
    s.pausado = !s.pausado;
    const b = s.root.querySelector('#cr-pausa');
    if (b) b.textContent = s.pausado ? 'Seguir' : 'Pausa';
  }

  function cerrar() {
    const s = estado;
    if (!s) return;
    estado = null;
    s.fin = true;
    cancelAnimationFrame(s.raf);
    clearTimeout(s.apertura);
    clearTimeout(s.musicaFin);
    window.removeEventListener('keydown', s.teclas, true);
    window.removeEventListener('hashchange', s.alNavegar);
    if (typeof callar === 'function') callar();
    if (typeof MusicaCine !== 'undefined') MusicaCine.detener();
    s.root.remove();
  }

  function abrir(opciones = {}) {
    cerrar();
    if (typeof callar === 'function') callar();
    if (typeof AutoAvance !== 'undefined') AutoAvance.cancelar();
    document.querySelector('.noche-pausa')?.remove();

    const root = document.createElement('div');
    root.className = 'cr-root';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Créditos de la noche');
    root.innerHTML = `
      <div class="cr-luz"></div>
      <div class="cr-apertura">
        <span class="cine-kicker">Fin de la noche</span>
        <h2>Se terminó la noche</h2>
        <p>Gracias por jugar</p>
      </div>
      <div class="cr-ventana"><div class="cr-rodillo"></div></div>
      <div class="cr-final" hidden>
        <span class="cine-kicker">Juegos de Navidad · 2026</span>
        <h2>¡Feliz Navidad!</h2>
        <p>Gracias por jugar. Nos vemos el año que viene.</p>
        <div class="acciones">
          <button type="button" class="btn btn-oro" id="cr-menu">Ver todos los juegos</button>
          <button type="button" class="btn btn-fantasma" id="cr-otra">Ver los créditos otra vez</button>
        </div>
      </div>
      <div class="cr-controles">
        <button type="button" class="btn btn-fantasma" id="cr-pausa">Pausa</button>
        <button type="button" class="btn btn-fantasma" id="cr-saltar">Saltar créditos</button>
      </div>`;
    document.body.appendChild(root);

    const s = {
      root,
      rodillo: root.querySelector('.cr-rodillo'),
      y: 0, ritmo: 1, raf: 0, ultimo: null,
      pausado: false, rodando: false, fin: false,
      hash: location.hash,
    };
    estado = s;
    s.rodillo.innerHTML = construir(HISTORIA_BASE);

    s.teclas = (ev) => {
      if (estado !== s) return;
      if (ev.key === 'Escape') {
        ev.preventDefault(); ev.stopPropagation();
        if (s.fin) irAlMenu(); else saltar();
      } else if (ev.key === ' ' && !s.fin) {
        ev.preventDefault(); ev.stopPropagation();
        if (!s.rodando) arrancarRodillo(); else alternarPausa();
      } else if (ev.key === 'ArrowDown' && s.rodando && !s.fin) {
        ev.preventDefault(); s.ritmo = Math.min(4, s.ritmo * 1.6);
      } else if (ev.key === 'ArrowUp' && s.rodando && !s.fin) {
        ev.preventDefault(); s.ritmo = Math.max(0.5, s.ritmo / 1.6);
      }
    };
    s.alNavegar = () => { if (estado === s && location.hash !== s.hash) cerrar(); };
    window.addEventListener('keydown', s.teclas, true);
    window.addEventListener('hashchange', s.alNavegar);

    const saltar = () => {
      if (!s.rodando) { clearTimeout(s.apertura); root.classList.add('cr-rodando'); s.rodando = true; }
      if (typeof callar === 'function') callar();
      terminarRodillo();
    };
    const irAlMenu = () => {
      const enMenu = !location.hash || location.hash === '#/' || location.hash === '#';
      cerrar();
      if (typeof ir === 'function') {
        if (enMenu) ir(''); else location.hash = '#/';
      }
    };
    root.querySelector('#cr-saltar').onclick = saltar;
    root.querySelector('#cr-pausa').onclick = alternarPausa;
    root.querySelector('#cr-menu').onclick = irAlMenu;
    root.querySelector('#cr-otra').onclick = () => abrir({ ...opciones, sinApertura: true });
    root.addEventListener('pointerdown', () => {
      if (typeof MusicaCine !== 'undefined' && estado === s && !s.fin) MusicaCine.iniciar();
    });

    if (typeof MusicaCine !== 'undefined') MusicaCine.iniciar();

    historiaEnVivo().then(h => {
      if (!h || estado !== s) return;
      const horas = s.rodillo.querySelector('.cr-bloque-horas');
      if (horas) horas.outerHTML = seccionHoras(h).replace('cr-bloque ', 'cr-bloque cr-bloque-horas ');
    });
    // Marca el bloque de horas para poder actualizarlo con el dato en vivo.
    const bloques = s.rodillo.querySelectorAll('.cr-bloque');
    bloques.forEach(b => { if (b.querySelector('h3')?.textContent === 'Horas de trabajo') b.classList.add('cr-bloque-horas'); });

    if (opciones.sinApertura) {
      root.classList.add('cr-sin-apertura');
      arrancarRodillo();
      return;
    }
    let listo = false;
    const empezar = () => {
      if (listo || estado !== s) return;
      listo = true;
      clearTimeout(s.apertura);
      s.apertura = setTimeout(arrancarRodillo, 1200);
    };
    s.apertura = setTimeout(empezar, 6500);
    if (typeof decir === 'function') decir('Se terminó la noche. Gracias por jugar.', empezar);
    else empezar();
  }

  return { abrir, cerrar, abierto: () => !!estado };
})();
