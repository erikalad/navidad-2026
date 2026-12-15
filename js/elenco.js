// ===================================================
//  ELENCO, PRESENTACIÓN Y BOLSA DE EQUIPOS
// ===================================================

const ELENCO = [
  {
    id: 'camila', nombre: 'Camila', rol: 'Voz, cabeza y humor',
    frase: 'Entra con la sonrisa puesta.',
    detalle: 'Canta y piensa rápido. La timidez y el humor todavía le guardan una parte del talento. Esta noche el micrófono está para que se vea.',
    sellos: ['Canto', 'Cabeza', 'Humor'],
    voz: 'Camila. Entra con la sonrisa puesta. Canta, piensa rápido y tiene un humor que todavía no mostró entero. Esta noche el programa le abre el micrófono.',
    foto: 'img/participantes/estudio/camila.jpg?v=3', placa: 'img/participantes/estudio/camila.jpg?v=3', foco: 'center 14%',
  },
  {
    id: 'lucia', nombre: 'Lucía', rol: 'La benjamina',
    frase: 'La más chica de la noche, y no perdona una respuesta.',
    detalle: 'Actúa, canta y siente cada letra. El don ya asoma y todavía está creciendo: esta noche se lo ve en vivo.',
    sellos: ['Actuación', 'Canto', 'Emoción'],
    voz: 'Lucía, la benjamina. La más chica de la noche, y no perdona una respuesta. Actúa, canta y pone el corazón adelante. El don ya está, y esta noche se lo ve crecer.',
    foto: 'img/participantes/estudio/lucia.jpg', placa: 'img/participantes/estudio/lucia.jpg', foco: 'center 12%',
  },
  {
    id: 'sofia', nombre: 'Sofía', rol: 'La número uno',
    frase: 'Pulgar arriba, voz arriba. Lista para el escenario.',
    detalle: 'La voz más afinada, las manos en el instrumento y la cabeza más rápida de la casa. Lo que agarra, le sale. Cuando Sofía entra, el nivel del programa sube solo.',
    sellos: ['Mejor voz', 'Instrumentos', 'La más rápida'],
    voz: 'Sofía. Pulgar arriba, voz arriba, lista para el escenario. Canta mejor, toca mejor y resuelve antes que el resto. La número uno de la casa, en vivo.',
    foto: 'img/participantes/estudio/sofia.jpg', placa: 'img/participantes/estudio/sofia.jpg', foco: 'center 12%',
  },
  {
    id: 'dylan', nombre: 'Dylan', rol: 'El que se anima a todo',
    frase: 'Del banco de pesas al banquito del programa.',
    detalle: 'Le gusta todo y se quiere mandar con todo. La práctica y la emoción todavía están en camino, pero el lugar ya es de él. Esta noche participa, y eso cambia la partida.',
    sellos: ['Pasión', 'Se anima', 'En vivo'],
    voz: 'Dylan. Del banco de pesas al banquito del programa. Le apasiona todo y quiere probar todo. La práctica y la emoción vienen en camino, y hoy se sienta igual.',
    foto: 'img/participantes/estudio/dylan.jpg', placa: 'img/participantes/estudio/dylan.jpg', foco: 'center 12%',
  },
  {
    id: 'sebastian', nombre: 'Sebastián', rol: 'El que no falla',
    frase: 'Traje, sonrisa y ganas de llevarse la noche.',
    detalle: 'Le preguntan lo que sea y contesta. Le piden lo que sea y lo resuelve. Sabe todo y le sale todo: en este programa, Sebastián juega en otra categoría.',
    sellos: ['Genio', 'Le sale', 'Imparable'],
    voz: 'Sebastián. Traje, sonrisa y ganas de llevarse la noche. Sabe todo y le sale todo. En este programa, juega en otra categoría.',
    foto: 'img/participantes/estudio/sebastian.jpg?v=2', placa: 'img/participantes/estudio/sebastian.jpg?v=2', foco: 'center 12%',
  },
  {
    id: 'gaston', nombre: 'Gastón', rol: 'El de todas las canciones',
    frase: 'El de la experiencia. Cuando habla, el living se calla.',
    detalle: 'No hay estribillo que no tenga guardado. Profesional, de oído fino, y el que le pone clima a la fiesta. Gatu llega sabiendo.',
    sellos: ['Todas las canciones', 'Profesional', 'Alma de fiesta'],
    voz: 'Gastón, Gatu. El de la experiencia: cuando habla, el living se calla. No hay canción que no conozca. Profesional, y el alma de la fiesta.',
    foto: 'img/participantes/estudio/gaston.jpg?v=2', placa: 'img/participantes/estudio/gaston.jpg?v=2', foco: 'center 15%',
  },
  {
    id: 'angelica', nombre: 'Angélica', rol: 'La que sabe',
    frase: 'Angie. La risa que abre la noche y la cierra.',
    detalle: 'Trae años y conocimiento de sobra. Le falta animarse del todo, y ahí está lo mejor que todavía no se vio. Si esta noche se suelta, el programa cambia de aire.',
    sellos: ['Experiencia', 'Conocimiento', 'Potencial'],
    voz: 'Angélica, Angie. La risa que abre la noche y la cierra. Tiene la experiencia y el conocimiento. Si esta noche se anima, cambia el aire.',
    foto: 'img/participantes/estudio/angelica.jpg?v=3', placa: 'img/participantes/estudio/angelica.jpg?v=3', foco: 'center 16%',
  },
  {
    id: 'erika', nombre: 'Erika', rol: 'La conductora',
    frase: 'La anfitriona. Si hay juego, ella ya está adentro.',
    detalle: 'Alma de la fiesta, con ganas de cantar y de que todo salga bien. Conduce, sostiene el clima y no deja que la noche se enfríe.',
    sellos: ['Conduce', 'Actitud', 'Canta'],
    voz: 'Erika, la conductora. La anfitriona: si hay juego, ella ya está adentro. Canta, tiene actitud y esta noche quiere que todo salga bien.',
    foto: 'img/participantes/estudio/erika.jpg', placa: 'img/participantes/estudio/erika.jpg', foco: 'center 12%',
  },
];

const CLAVE_ASIGNACION = 'navidad-elenco-equipos-v2';
const CLAVE_CINE = 'navidad-cine-vista-v3';
const CLAVE_JUGADOR = 'navidad-jugador-en-juego';

const ALIAS_ELENCO = {
  cami: 'camila', camila: 'camila',
  erika: 'erika',
  luchi: 'lucia', lucia: 'lucia', lucía: 'lucia',
  sofi: 'sofia', sofia: 'sofia', sofía: 'sofia',
  dylan: 'dylan',
  seba: 'sebastian', sebastian: 'sebastian', sebastián: 'sebastian',
  gatu: 'gaston', gaston: 'gaston', gastón: 'gaston',
  angie: 'angelica', angelica: 'angelica', angélica: 'angelica',
};

let asignacion = cargarAsignacion();
let jugadorEnJuego = null;
try { jugadorEnJuego = sessionStorage.getItem(CLAVE_JUGADOR) || null; } catch (_) { /* modo privado */ }
let cineTimer = null;
let cinePaso = 0;
let bolsaOcupada = false;

function normalizarNombre(texto) {
  return String(texto || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function cargarAsignacion() {
  try {
    const data = JSON.parse(localStorage.getItem(CLAVE_ASIGNACION));
    if (data && typeof data === 'object') return data;
  } catch (_) { /* sigue vacía */ }
  return {};
}

function guardarAsignacion() {
  localStorage.setItem(CLAVE_ASIGNACION, JSON.stringify(asignacion));
}

function participantePorId(id) {
  return ELENCO.find(p => p.id === id) || null;
}

function buscarParticipante(nombre) {
  const clave = normalizarNombre(nombre);
  const id = ALIAS_ELENCO[clave];
  if (id) return participantePorId(id);
  return ELENCO.find(p => normalizarNombre(p.nombre) === clave) || null;
}

function equipoDe(id) {
  const v = asignacion[id];
  return v === 0 || v === 1 ? v : -1;
}

function equipoDelJugadorEnJuego() {
  if (!jugadorEnJuego) return -1;
  return equipoDe(jugadorEnJuego);
}

function participantesDe(equipo) {
  return ELENCO.filter(p => equipoDe(p.id) === equipo);
}

function enBolsa() {
  return ELENCO.filter(p => equipoDe(p.id) < 0);
}

function nombreEquipoElenco(idx) {
  return equipos?.[idx]?.nombre || (idx === 0 ? 'Equipo Rojo' : 'Equipo Verde');
}

function msLectura(texto) {
  const t = String(texto || '');
  const signos = (t.match(/[.,;:!?¡¿]/g) || []).length;
  return Math.min(45000, 1200 + t.length * 105 + signos * 320);
}

let vozCine = 0;

function decir(texto, alTerminar, rate) {
  const fin = typeof alTerminar === 'function' ? alTerminar : null;
  const marca = ++vozCine;
  if (typeof MusicaCine !== 'undefined') MusicaCine.bajar();
  const alFinal = () => {
    if (marca !== vozCine) return;
    if (typeof MusicaCine !== 'undefined') MusicaCine.subir();
    if (fin) fin();
  };
  if (!('speechSynthesis' in window) || typeof hablar !== 'function') {
    alFinal();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const u = hablar(texto, { rate: rate || 0.96, pitch: 1 });
    if (!u) {
      alFinal();
      return;
    }
    let listo = false;
    const inicio = Date.now();
    const tope = setTimeout(() => cerrar(true), msLectura(texto));
    function cerrar(forzado) {
      if (listo || marca !== vozCine) return;
      const sigue = window.speechSynthesis.speaking || Date.now() - inicio < 500;
      if (!forzado && sigue) return;
      listo = true;
      clearTimeout(tope);
      alFinal();
    }
    u.onend = () => cerrar(false);
    u.onerror = () => cerrar(false);
    window.speechSynthesis.speak(u);
  } catch (_) {
    alFinal();
  }
}

// Cortina de programa: acordes, pulso y melodía. Tiene que oírse de fondo, no solo existir.
const MusicaCine = (() => {
  let ctx = null;
  let master = null;
  let timer = null;
  let activo = false;
  let silenciada = false;
  let hablando = false;
  const NIVEL_FONDO = 0.2;
  const NIVEL_VOZ = 0.06;
  const BEAT = 60 / 108;
  const ACORDES = [
    [130.81, 261.63, 329.63, 392.00, 523.25],
    [110.00, 220.00, 261.63, 329.63, 440.00],
    [174.61, 220.00, 261.63, 349.23, 440.00],
    [196.00, 246.94, 293.66, 392.00, 493.88],
  ];
  const MELODIA = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 523.25, 493.88, 440.00,
    440.00, 523.25, 659.25, 587.33,
    523.25, 493.88, 440.00, 392.00,
  ];

  function asegurar() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.001;
      master.connect(ctx.destination);
    }
    return ctx;
  }

  function tono(freq, t, dur, tipo, vol) {
    if (!freq || !ctx || dur <= 0.04) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const pico = Math.max(0.002, vol);
    const ataque = Math.min(0.04, dur * 0.25);
    const suelta = Math.min(0.12, dur * 0.3);
    osc.type = tipo;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(pico, t + ataque);
    g.gain.setValueAtTime(pico, t + Math.max(ataque, dur - suelta));
    g.gain.linearRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function frase() {
    if (!activo || !ctx || ctx.state !== 'running') return;
    const t0 = ctx.currentTime + 0.06;
    ACORDES.forEach((acorde, i) => {
      const t = t0 + i * 4 * BEAT;
      tono(acorde[0], t, BEAT * 3.6, 'triangle', 0.22);
      acorde.slice(1).forEach(f => tono(f, t, BEAT * 3.5, 'triangle', 0.07));
      for (let b = 0; b < 4; b++) tono(660, t + b * BEAT, 0.05, 'sine', b % 2 === 0 ? 0.04 : 0.02);
    });
    MELODIA.forEach((f, i) => {
      tono(f, t0 + i * BEAT, BEAT * 0.92, 'triangle', 0.16);
    });
    timer = setTimeout(frase, Math.max(500, (16 * BEAT - 0.2) * 1000));
  }

  function llevarA(valor, seg) {
    if (!ctx || !master) return;
    const ahora = ctx.currentTime;
    const actual = Math.max(0.001, master.gain.value);
    master.gain.cancelScheduledValues(ahora);
    master.gain.setValueAtTime(actual, ahora);
    master.gain.linearRampToValueAtTime(valor, ahora + seg);
  }

  function arrancar(c) {
    activo = true;
    if (timer) { clearTimeout(timer); timer = null; }
    const ahora = c.currentTime;
    master.gain.cancelScheduledValues(ahora);
    master.gain.setValueAtTime(0.001, ahora);
    master.gain.linearRampToValueAtTime(hablando ? NIVEL_VOZ : NIVEL_FONDO, ahora + 0.4);
    frase();
  }

  return {
    iniciar() {
      if (silenciada) return false;
      const c = asegurar();
      if (!c) return false;
      const seguir = () => {
        if (silenciada || c.state !== 'running') return;
        if (!activo) arrancar(c);
        else if (!timer) frase();
      };
      if (c.state === 'suspended') {
        activo = false;
        const listo = c.resume();
        if (listo && typeof listo.then === 'function') listo.then(seguir);
        return false;
      }
      seguir();
      return true;
    },
    detener() {
      activo = false;
      if (timer) { clearTimeout(timer); timer = null; }
      if (ctx && master) {
        const ahora = ctx.currentTime;
        master.gain.cancelScheduledValues(ahora);
        master.gain.setValueAtTime(Math.max(0.001, master.gain.value), ahora);
        master.gain.exponentialRampToValueAtTime(0.001, ahora + 0.35);
      }
    },
    alternar() {
      silenciada = !silenciada;
      if (silenciada) this.detener();
      else this.iniciar();
      return !silenciada;
    },
    bajar() {
      hablando = true;
      if (activo) llevarA(NIVEL_VOZ, 0.18);
    },
    subir() {
      hablando = false;
      if (activo) llevarA(NIVEL_FONDO, 0.45);
    },
    sonando() { return !silenciada; },
  };
})();

function callar() {
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (_) { /* ya estaba quieto */ }
  }
}

function htmlCarasEquipo(idx) {
  return participantesDe(idx).map(p =>
    `<img class="chip-cara" src="${p.foto}" alt="${esc(p.nombre)}" title="${esc(p.nombre)}">`
  ).join('');
}

function elegirJugador(id) {
  const p = participantePorId(id);
  if (!p) return;
  const eq = equipoDe(id);
  if (eq < 0) {
    avisar(`${p.nombre} todavía está en la bolsa`);
    abrirBolsa();
    return;
  }
  jugadorEnJuego = id;
  sessionStorage.setItem(CLAVE_JUGADOR, id);
  if (typeof activo !== 'undefined') activo = eq;
  if (typeof renderMarcador === 'function') renderMarcador();
  const host = document.getElementById('tira-jugador');
  if (host) montarTiraJugadores(host);
}

let arranqueReservado = null;

function poolArranque() {
  const conEquipo = ELENCO.filter(p => equipoDe(p.id) >= 0);
  return conEquipo.length ? conEquipo : ELENCO;
}

function reservarArranque(slug) {
  const pool = poolArranque();
  const p = pool[Math.floor(Math.random() * pool.length)];
  arranqueReservado = { slug, id: p.id, dicho: false };
  return p;
}

// La presentación ya anunció en voz alta quién empieza: el juego no lo repite.
function marcarArranqueDicho(slug) {
  if (arranqueReservado && arranqueReservado.slug === slug) arranqueReservado.dicho = true;
}

function marcarArranque(slug) {
  let yaDicho = false;
  let p = null;
  if (arranqueReservado && arranqueReservado.slug === slug) {
    yaDicho = !!arranqueReservado.dicho;
    p = participantePorId(arranqueReservado.id);
  }
  arranqueReservado = null;
  if (!p) p = poolArranque()[Math.floor(Math.random() * poolArranque().length)];
  if (p && equipoDe(p.id) >= 0) elegirJugador(p.id);
  return { persona: p, decirAhora: !yaDicho };
}

function puntosParaElenco(nombre, cantidad) {
  const p = buscarParticipante(nombre);
  if (!p || typeof sumarPuntos !== 'function') return false;
  const eq = equipoDe(p.id);
  if (eq < 0) {
    avisar(`${p.nombre} todavía no tiene equipo`);
    return false;
  }
  jugadorEnJuego = p.id;
  sessionStorage.setItem(CLAVE_JUGADOR, p.id);
  if (typeof activo !== 'undefined') activo = eq;
  sumarPuntos(cantidad, eq);
  return true;
}

function montarTiraJugadores(host) {
  if (!host) return;
  const actual = participantePorId(jugadorEnJuego);
  host.innerHTML = `
    <div class="tira-jugador">
      <span class="tira-label">${icono('mic')}${actual ? `Juega <strong>${esc(actual.nombre)}</strong> · ${esc(nombreEquipoElenco(equipoDe(actual.id)))}` : 'Elegí quién juega: los puntos van a su equipo'}</span>
      <div class="tira-caras">
        ${ELENCO.map(p => {
          const eq = equipoDe(p.id);
          const sel = p.id === jugadorEnJuego ? ' sel' : '';
          const libre = eq < 0 ? ' libre' : '';
          return `<button type="button" class="tira-cara eq-${eq}${sel}${libre}" data-jug="${p.id}" title="${esc(p.nombre)}">
            <img src="${p.foto}" alt="" style="object-position:${p.foco}">
            <span>${esc(p.nombre.split(' ')[0])}</span>
          </button>`;
        }).join('')}
      </div>
    </div>`;
  host.querySelectorAll('[data-jug]').forEach(b => {
    b.onclick = () => elegirJugador(b.dataset.jug);
  });
}

// ---------- Presentación ----------
function diapositivasCine() {
  const slides = [
    { tipo: 'titulo', kicker: 'En vivo · desde el living', titulo: 'Esta noche', sub: 'Se apagan las luces. Empieza el especial.', voz: 'Esta noche, en vivo desde el living.' },
    { tipo: 'titulo', kicker: 'Especial en familia', titulo: 'Juegos de Navidad', sub: 'Ocho participantes. Dos equipos. Una sola noche.', voz: 'Juegos de Navidad. Ocho participantes, dos equipos, una sola noche.' },
  ];
  ELENCO.forEach((p, i) => {
    slides.push({
      tipo: 'persona',
      p,
      numero: String(i + 1).padStart(2, '0'),
      voz: p.voz,
    });
  });
  slides.push({
    tipo: 'cierre',
    kicker: 'Y ahora',
    titulo: 'La bolsa',
    sub: 'Cada nombre sale al azar y cae en un equipo.',
    voz: 'Ahora sí. La bolsa decide los equipos.',
  });
  return slides;
}

function cerrarCine() {
  cinePaso += 1;
  if (cineTimer) { clearTimeout(cineTimer); cineTimer = null; }
  callar();
  MusicaCine.detener();
  document.querySelector('.cine-root')?.remove();
}

function abrirPresentacion() {
  cerrarCine();
  document.querySelector('.bolsa-root')?.remove();
  const slides = diapositivasCine();
  let idx = 0;
  const root = document.createElement('div');
  root.className = 'cine-root';
  root.innerHTML = `
    <div class="cine-barras" aria-hidden="true"></div>
    <div class="cine-escena" id="cine-escena"></div>
    <div class="cine-controles">
      <button type="button" class="btn btn-fantasma" id="cine-saltar">Saltar</button>
      <button type="button" class="btn btn-fantasma" id="cine-musica"></button>
      <div class="cine-puntos" id="cine-puntos"></div>
      <button type="button" class="btn btn-oro" id="cine-siguiente">Siguiente</button>
    </div>`;
  document.body.appendChild(root);

  const puntos = root.querySelector('#cine-puntos');
  slides.forEach((_, i) => {
    const d = document.createElement('span');
    d.className = 'cine-punto';
    puntos.appendChild(d);
  });

  function marcarMusica() {
    const b = root.querySelector('#cine-musica');
    if (!b) return;
    const on = MusicaCine.sonando();
    b.innerHTML = `${icono(on ? 'volume-2' : 'volume-x')}${on ? 'Música' : 'Sin música'}`;
  }

  function pintar() {
    const paso = ++cinePaso;
    const s = slides[idx];
    const escena = root.querySelector('#cine-escena');
    puntos.querySelectorAll('.cine-punto').forEach((d, i) => d.classList.toggle('on', i === idx));
    const btn = root.querySelector('#cine-siguiente');
    btn.textContent = idx === slides.length - 1 ? 'Abrir la bolsa' : 'Siguiente';

    if (s.tipo === 'titulo' || s.tipo === 'cierre') {
      escena.innerHTML = `
        <article class="cine-placa cine-entra">
          <span class="cine-kicker">${esc(s.kicker)}</span>
          <h2>${esc(s.titulo)}</h2>
          <p>${esc(s.sub)}</p>
        </article>`;
    } else if (s.tipo === 'persona') {
      const p = s.p;
      escena.innerHTML = `
        <article class="cine-ficha cine-entra">
          <div class="cine-ficha-txt">
            <span class="cine-num">${s.numero} / 08 · Participante</span>
            <span class="cine-rol">${esc(p.rol)}</span>
            <h2>${esc(p.nombre)}</h2>
            <p class="cine-gancho">${esc(p.frase)}</p>
            <p class="cine-mas">${esc(p.detalle)}</p>
            <ul class="cine-sellos">${p.sellos.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          </div>
          <div class="cine-set">
            <img class="cine-cut" src="${p.placa}" alt="${esc(p.nombre)}">
          </div>
        </article>`;
    }
    MusicaCine.iniciar();
    marcarMusica();
    if (cineTimer) clearTimeout(cineTimer);
    const reserva = msLectura(s.voz) + 2200;
    cineTimer = setTimeout(() => { if (paso === cinePaso) avanzar(); }, reserva);
    decir(s.voz, () => {
      if (paso !== cinePaso) return;
      if (cineTimer) clearTimeout(cineTimer);
      cineTimer = setTimeout(() => { if (paso === cinePaso) avanzar(); }, 2000);
    }, 0.9);
  }

  function avanzar() {
    if (idx >= slides.length - 1) {
      localStorage.setItem(CLAVE_CINE, '1');
      cerrarCine();
      abrirBolsa(() => { if (typeof Noche !== 'undefined') Noche.empezar(); });
      return;
    }
    idx += 1;
    pintar();
  }

  root.querySelector('#cine-siguiente').onclick = (e) => {
    e.stopPropagation();
    avanzar();
  };
  root.querySelector('#cine-saltar').onclick = (e) => {
    e.stopPropagation();
    localStorage.setItem(CLAVE_CINE, '1');
    cerrarCine();
  };
  root.querySelector('#cine-musica').onclick = (e) => {
    e.stopPropagation();
    MusicaCine.alternar();
    marcarMusica();
  };
  root.addEventListener('pointerdown', () => MusicaCine.iniciar());
  root.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    avanzar();
  });
  root.tabIndex = 0;
  root.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); avanzar(); }
    if (e.key === 'Escape') { localStorage.setItem(CLAVE_CINE, '1'); cerrarCine(); }
  };
  pintar();
  root.focus();
}

// ---------- Bolsa ----------
function destinoEquilibrado() {
  const a = participantesDe(0).length;
  const b = participantesDe(1).length;
  if (a < b) return 0;
  if (b < a) return 1;
  return Math.random() < 0.5 ? 0 : 1;
}

let bolsaSiguiente = null;

function abrirBolsa(alTerminar) {
  bolsaSiguiente = typeof alTerminar === 'function' ? alTerminar : null;
  cerrarCine();
  bolsaOcupada = false;
  document.querySelector('.bolsa-root')?.remove();
  const root = document.createElement('div');
  root.className = 'bolsa-root';
  root.innerHTML = `
    <header class="bolsa-top">
      <div>
        <span class="cine-kicker">Sorteo en vivo</span>
        <h2>La bolsa de equipos</h2>
      </div>
      <div class="bolsa-top-acciones">
        <button type="button" class="btn btn-fantasma" id="bolsa-mezclar">${icono('refresh-cw')}Volver a mezclar</button>
        <button type="button" class="btn btn-fantasma" id="bolsa-cerrar">Cerrar</button>
      </div>
    </header>
    <div class="bolsa-tablero">
      <section class="bolsa-col eq-0" id="bolsa-col-0"></section>
      <section class="bolsa-centro">
        <div class="saco" id="saco">
          <div class="saco-boca"></div>
          <div class="saco-cuerpo" id="saco-cuerpo"></div>
        </div>
        <p class="saco-cuenta" id="saco-cuenta"></p>
        <button type="button" class="btn btn-oro bolsa-sacar" id="bolsa-sacar">${icono('gift')}Sacar un nombre</button>
        <p class="saco-ayuda">Tocá una persona para pasarla al otro equipo.</p>
      </section>
      <section class="bolsa-col eq-1" id="bolsa-col-1"></section>
    </div>
    <div class="revelado-capa" id="revelado-capa" hidden></div>`;
  document.body.appendChild(root);
  root.querySelector('#bolsa-cerrar').onclick = cerrarBolsa;
  root.querySelector('#bolsa-mezclar').onclick = () => {
    if (!confirm('¿Todos los nombres vuelven a la bolsa?')) return;
    asignacion = {};
    guardarAsignacion();
    pintarBolsa();
    if (typeof renderMarcador === 'function') renderMarcador();
  };
  root.querySelector('#bolsa-sacar').onclick = sacarUno;
  pintarBolsa();
}

function fichaHtml(p, equipo) {
  return `<button type="button" class="ficha-persona" data-id="${p.id}" data-eq="${equipo}">
    <img src="${p.foto}" alt="" style="object-position:${p.foco}">
    <span>${esc(p.nombre)}</span>
  </button>`;
}

function pintarBolsa() {
  const root = document.querySelector('.bolsa-root');
  if (!root) return;
  [0, 1].forEach(eq => {
    const col = root.querySelector(`#bolsa-col-${eq}`);
    const gente = participantesDe(eq);
    col.innerHTML = `
      <h3><i></i>${esc(nombreEquipoElenco(eq))}</h3>
      <div class="bolsa-fichas">
        ${gente.length ? gente.map(p => fichaHtml(p, eq)).join('') : '<p class="bolsa-vacio">Todavía no sale nadie</p>'}
      </div>`;
    col.querySelectorAll('.ficha-persona').forEach(b => {
      b.onclick = () => moverDeEquipo(b.dataset.id);
    });
  });
  const cuerpo = root.querySelector('#saco-cuerpo');
  const dentro = enBolsa();
  cuerpo.innerHTML = dentro.map(p => `<span class="papeleta">${esc(p.nombre)}</span>`).join('');
  const cuenta = root.querySelector('#saco-cuenta');
  cuenta.textContent = dentro.length ? `${dentro.length} en la bolsa` : 'La bolsa está vacía';
  const sacar = root.querySelector('#bolsa-sacar');
  if (dentro.length) {
    sacar.disabled = false;
    sacar.innerHTML = `${icono('gift')}Sacar un nombre`;
  } else {
    sacar.disabled = false;
    sacar.innerHTML = `${icono('play')}Equipos listos`;
  }
}

function cerrarBolsa() {
  document.querySelector('.bolsa-root')?.remove();
  callar();
  const seguir = bolsaSiguiente;
  bolsaSiguiente = null;
  if (typeof renderMarcador === 'function') renderMarcador();
  if (seguir) { seguir(); return; }
  if (document.querySelector('.menu-juegos') && typeof renderMenu === 'function') renderMenu();
  const tira = document.getElementById('tira-jugador');
  if (tira && typeof montarTiraJugadores === 'function') montarTiraJugadores(tira);
}

function moverDeEquipo(id) {
  if (bolsaOcupada) return;
  const actual = equipoDe(id);
  if (actual < 0) return;
  asignacion[id] = actual === 0 ? 1 : 0;
  guardarAsignacion();
  pintarBolsa();
  if (typeof renderMarcador === 'function') renderMarcador();
}

function sacarUno() {
  const root = document.querySelector('.bolsa-root');
  if (!root || bolsaOcupada) return;
  const dentro = enBolsa();
  if (!dentro.length) {
    cerrarBolsa();
    avisar('Equipos listos');
    return;
  }
  const p = dentro[Math.floor(Math.random() * dentro.length)];
  const eq = destinoEquilibrado();
  bolsaOcupada = true;
  asignacion[p.id] = eq;
  guardarAsignacion();

  const capa = root.querySelector('#revelado-capa');
  capa.hidden = false;
  capa.innerHTML = `
    <article class="revelado eq-${eq}">
      <img src="${p.foto}" alt="" style="object-position:${p.foco}">
      <div>
        <span>Sale de la bolsa</span>
        <strong>${esc(p.nombre)}</strong>
        <em>${esc(nombreEquipoElenco(eq))}</em>
      </div>
    </article>`;
  decir(`${p.nombre}, al ${nombreEquipoElenco(eq)}.`);
  setTimeout(() => {
    capa.hidden = true;
    capa.innerHTML = '';
    bolsaOcupada = false;
    pintarBolsa();
    if (typeof renderMarcador === 'function') renderMarcador();
  }, 1600);
}

function engancharElencoMenu() {
  const cabeza = document.querySelector('.panel-equipos .panel-cabeza');
  if (!cabeza || cabeza.querySelector('#abrir-bolsa')) return;
  const box = document.createElement('div');
  box.className = 'elenco-menu-acciones';
  box.innerHTML = `
    <button type="button" class="btn btn-oro" id="abrir-cine">${icono('sparkles')}Presentación</button>
    <button type="button" class="btn btn-sec" id="abrir-bolsa">${icono('gift')}Bolsa de equipos</button>`;
  cabeza.append(box);
  cabeza.querySelector('#abrir-cine').onclick = abrirPresentacion;
  cabeza.querySelector('#abrir-bolsa').onclick = abrirBolsa;

  const editor = document.querySelector('.editor-equipos');
  if (editor && !document.querySelector('.elenco-mini')) {
    const mini = document.createElement('div');
    mini.className = 'elenco-mini';
    mini.innerHTML = [0, 1].map(eq => `
      <div class="elenco-mini-eq eq-${eq}">
        <span>${esc(nombreEquipoElenco(eq))}</span>
        <div>${participantesDe(eq).map(p => `<img src="${p.foto}" alt="${esc(p.nombre)}" title="${esc(p.nombre)}">`).join('') || '<em>Sin gente</em>'}</div>
      </div>`).join('');
    editor.before(mini);
  }
}

// Precarga las fotos del elenco apenas abre la página, así en la presentación,
// la bolsa y el cartel de "Empieza…" aparecen enteras de una, sin cargarse a pedazos.
const _fotosPrecargadas = [];
function precargarFotosElenco() {
  const urls = new Set();
  ELENCO.forEach(p => { if (p.foto) urls.add(p.foto); if (p.placa) urls.add(p.placa); });
  urls.forEach(url => {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    if (img.decode) img.decode().catch(() => {});
    _fotosPrecargadas.push(img);
  });
}
window.addEventListener('load', () => setTimeout(precargarFotosElenco, 300));

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('bienvenida');
  if (!root) return;
  const pasar = () => {
    try { sessionStorage.setItem('navidad-bienvenida-ok', '1'); } catch (_) {}
    root.remove();
  };
  root.querySelector('#bienvenida-x').onclick = pasar;
  root.querySelector('#bienvenida-empezar').onclick = () => {
    pasar();
    abrirPresentacion();
  };
});
