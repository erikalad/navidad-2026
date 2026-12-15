// ===================================================
//  ELENCO, PRESENTACIÓN Y BOLSA DE EQUIPOS
// ===================================================

const ELENCO = [
  {
    id: 'camila', nombre: 'Camila', rol: 'Voz, cabeza y humor',
    frase: 'Llega con la sonrisa puesta y una respuesta lista.',
    detalle: 'Canta, piensa rápido y tiene un humor de esos que aparecen cuando menos lo esperás. Si la timidez le da permiso, esta noche el micrófono es todo suyo.',
    sellos: ['Canto', 'Cabeza rápida', 'Humor'],
    voz: 'Camila. Llega con la sonrisa puesta y una respuesta lista. Canta, piensa rápido y tiene un humor que aparece cuando menos lo esperás. Esta noche, el micrófono es suyo.',
    foto: 'img/participantes/estudio/camila.jpg?v=3', placa: 'img/participantes/estudio/camila.jpg?v=3', foco: 'center 14%',
  },
  {
    id: 'lucia', nombre: 'Lucía', rol: 'La artista',
    frase: 'Actúa, canta y no perdona una respuesta.',
    detalle: 'Siente cada letra y pone el corazón adelante en todo lo que hace. El talento ya se nota, y esta noche se lo ve crecer en vivo.',
    sellos: ['Actuación', 'Canto', 'Corazón'],
    voz: 'Lucía. Actúa, canta y no perdona una respuesta. Siente cada letra y pone el corazón adelante. El talento ya está, y esta noche se lo ve crecer en vivo.',
    foto: 'img/participantes/estudio/lucia.jpg', placa: 'img/participantes/estudio/lucia.jpg', foco: 'center 12%',
  },
  {
    id: 'sofia', nombre: 'Sofía', rol: 'La número uno',
    frase: 'Pulgar arriba, voz afinada y lista para el escenario.',
    detalle: 'Canta, toca instrumentos y resuelve antes de que termine la pregunta. Todo lo que agarra le sale, y cuando Sofía entra, el nivel del programa sube solo.',
    sellos: ['Gran voz', 'Instrumentos', 'La más rápida'],
    voz: 'Sofía. Pulgar arriba, voz afinada y lista para el escenario. Canta, toca y resuelve antes de que termine la pregunta. Cuando ella entra, el nivel sube solo.',
    foto: 'img/participantes/estudio/sofia.jpg', placa: 'img/participantes/estudio/sofia.jpg', foco: 'center 12%',
  },
  {
    id: 'dylan', nombre: 'Dylan', rol: 'El que se anima a todo',
    frase: 'Del banco de pesas al banquito del programa.',
    detalle: 'Le apasiona todo y se tira de cabeza a probarlo. Viene con ganas de todo, y cuando Dylan se suma, la partida cambia.',
    sellos: ['Pasión', 'Se anima', 'Ganas'],
    voz: 'Dylan. Del banco de pesas al banquito del programa. Le apasiona todo y se anima a todo. Cuando Dylan se suma, la partida cambia.',
    foto: 'img/participantes/estudio/dylan.jpg', placa: 'img/participantes/estudio/dylan.jpg', foco: 'center 12%',
  },
  {
    id: 'sebastian', nombre: 'Sebastián', rol: 'El que no falla',
    frase: 'Traje, sonrisa y ganas de llevarse la noche.',
    detalle: 'Le preguntan lo que sea y contesta; le piden lo que sea y lo resuelve. Sabe todo y le sale todo: en este programa, Sebastián juega en otra categoría.',
    sellos: ['Sabe todo', 'Le sale todo', 'Imparable'],
    voz: 'Sebastián. Traje, sonrisa y ganas de llevarse la noche. Sabe todo y le sale todo. En este programa, juega en otra categoría.',
    foto: 'img/participantes/estudio/sebastian.jpg?v=2', placa: 'img/participantes/estudio/sebastian.jpg?v=2', foco: 'center 12%',
  },
  {
    id: 'gaston', nombre: 'Gastón', rol: 'El de todas las canciones',
    frase: 'Gatu. Cuando habla, el living hace silencio.',
    detalle: 'No hay estribillo que no tenga guardado. Oído fino, oficio de profesional y el que le pone clima a la fiesta. Gatu llega sabiendo.',
    sellos: ['Todas las canciones', 'Oído fino', 'Alma de fiesta'],
    voz: 'Gastón, Gatu. El de la experiencia: cuando habla, el living hace silencio. No hay canción que no conozca. Oído fino, y el alma de la fiesta.',
    foto: 'img/participantes/estudio/gaston.jpg?v=2', placa: 'img/participantes/estudio/gaston.jpg?v=2', foco: 'center 15%',
  },
  {
    id: 'angelica', nombre: 'Angélica', rol: 'La que sabe',
    frase: 'Angie. La risa que abre la noche y la cierra.',
    detalle: 'Tiene experiencia y conocimiento de sobra. Si esta noche se anima del todo, vamos a ver lo mejor que todavía guarda, y el programa cambia de aire.',
    sellos: ['Experiencia', 'Conocimiento', 'Potencial'],
    voz: 'Angélica, Angie. La risa que abre la noche y la cierra. Tiene experiencia y conocimiento de sobra. Si esta noche se anima, el programa cambia de aire.',
    foto: 'img/participantes/estudio/angelica.jpg?v=3', placa: 'img/participantes/estudio/angelica.jpg?v=3', foco: 'center 16%',
  },
  {
    id: 'erika', nombre: 'Erika', rol: 'La conductora',
    frase: 'La anfitriona. Si hay juego, ella ya está adentro.',
    detalle: 'Alma de la fiesta, con ganas de cantar y de que todo salga perfecto. Conduce, sostiene el clima y no deja que la noche se enfríe ni un minuto.',
    sellos: ['Conduce', 'Actitud', 'Canta'],
    voz: 'Erika, la conductora. Si hay juego, ella ya está adentro. Canta, tiene actitud y esta noche se encarga de que todo salga perfecto.',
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

// ---------- Presentación del elenco ----------
// Apertura de programa + el elenco completo + una ficha animada por persona
// + "La bolsa". Mismo marco que la presentación de cada juego: barra con
// "En vivo", progreso, y controles para avanzar, volver, pausar o saltar.
// Las animaciones usan transform, opacity y clip-path: livianas para la tele.

const CINE_MIN = { apertura: 4200, elenco: 5400, persona: 7600, cierre: 4600 };

let cine = null; // estado de la presentación abierta (null si no hay)

function diapositivasCine() {
  const total = String(ELENCO.length).padStart(2, '0');
  const slides = [
    { tipo: 'apertura', voz: 'Esta noche, en vivo desde el living: Juegos de Navidad.' },
    { tipo: 'elenco', voz: `${ELENCO.length === 8 ? 'Ocho' : ELENCO.length} participantes, dos equipos y una sola noche. Con ustedes, el elenco.` },
  ];
  ELENCO.forEach((p, i) => {
    slides.push({ tipo: 'persona', p, i, numero: String(i + 1).padStart(2, '0'), total, voz: p.voz });
  });
  slides.push({ tipo: 'cierre', voz: 'Ahora sí. La bolsa decide los equipos.' });
  return slides;
}

function cineLetras(texto, desde = 0) {
  return Array.from(texto).map((ch, i) =>
    ch === ' ' ? '<span class="pj-esp"> </span>' : `<span class="pj-letra" style="--i:${i + desde}">${esc(ch)}</span>`
  ).join('');
}

function cineCara(p, extra = '', estilo = '') {
  return `<span class="pe-cara ${extra}" style="${estilo}">
    <img src="${p.foto}" alt="" style="object-position:${p.foco}" decoding="async">
    <b>${esc(p.nombre)}</b>
  </span>`;
}

function htmlCineApertura() {
  return `
    <section class="pj-apertura pe-apertura">
      <div class="pj-medalla">
        <span class="pj-medalla-aro"></span>
        <span class="pj-medalla-ico">${icono('tv')}</span>
      </div>
      <span class="pj-kicker a-fade" style="--d:0.4s">Esta noche · En vivo desde el living</span>
      <h2 class="pj-titulo pe-titulo">${cineLetras('Juegos de Navidad')}</h2>
      <p class="pj-lema a-fade" style="--d:1.3s">Especial en familia</p>
    </section>`;
}

function htmlCineElenco() {
  return `
    <section class="pe-elenco">
      <span class="pj-kicker a-fade" style="--d:0.1s">Con ustedes</span>
      <h2 class="pe-elenco-titulo a-sube-txt" style="--d:0.2s">El elenco</h2>
      <div class="pe-grilla">
        ${ELENCO.map((p, i) => cineCara(p, 'a-pop', `--d:${(0.55 + i * 0.16).toFixed(2)}s`)).join('')}
      </div>
      <p class="pe-elenco-lema a-fade" style="--d:${(0.8 + ELENCO.length * 0.16).toFixed(2)}s">
        <span>${ELENCO.length} participantes</span><i></i><span>2 equipos</span><i></i><span>Una sola noche</span>
      </p>
    </section>`;
}

function htmlCinePersona(s) {
  const p = s.p;
  const espejo = s.i % 2 === 1;
  return `
    <section class="pe-persona${espejo ? ' pe-espejo' : ''}">
      <span class="pe-numero" aria-hidden="true">${s.numero}</span>
      <div class="pe-txt">
        <span class="pe-cuenta a-fade" style="--d:0.15s"><b>${s.numero}</b> de ${s.total} · Participante</span>
        <span class="pe-rol a-pop" style="--d:0.35s">${esc(p.rol)}</span>
        <h2 class="pe-nombre">${cineLetras(p.nombre)}</h2>
        <span class="pe-raya" style="--d:${(0.5 + p.nombre.length * 0.045).toFixed(2)}s"></span>
        <p class="pe-frase a-sube-txt" style="--d:1.15s">${esc(p.frase)}</p>
        <p class="pe-detalle a-sube-txt" style="--d:1.6s">${esc(p.detalle)}</p>
        <ul class="pe-sellos">${p.sellos.map((t, k) => `<li class="a-pop" style="--d:${(2.1 + k * 0.18).toFixed(2)}s">${icono('star')}${esc(t)}</li>`).join('')}</ul>
      </div>
      <div class="pe-set">
        <span class="pe-foco" aria-hidden="true"></span>
        <figure class="pe-foto">
          <img src="${p.placa}" alt="${esc(p.nombre)}" style="object-position:${p.foco}" decoding="async">
          <span class="pe-destello" aria-hidden="true"></span>
        </figure>
        <span class="pe-zocalo a-entra-abajo" style="--d:0.9s">${esc(p.nombre)}</span>
      </div>
    </section>`;
}

function htmlCineCierre() {
  const n = ELENCO.length;
  return `
    <section class="pe-cierre">
      <div class="pe-ronda">
        ${ELENCO.map((p, i) => {
          const a = (i / n) * 2 * Math.PI;
          const x = (Math.sin(a) * 34).toFixed(1);
          const y = (-Math.cos(a) * 34).toFixed(1);
          return cineCara(p, 'pe-cae', `--x:${x}vmin;--y:${y}vmin;--d:${(0.2 + i * 0.12).toFixed(2)}s`);
        }).join('')}
        <span class="pe-bolsa" style="--d:${(0.4 + n * 0.12).toFixed(2)}s">${icono('gift')}</span>
      </div>
      <span class="pj-kicker a-fade" style="--d:0.2s">Y ahora</span>
      <h2 class="pe-cierre-titulo a-sube-txt" style="--d:0.3s">La bolsa decide</h2>
      <p class="pe-cierre-sub a-fade" style="--d:0.7s">Cada nombre sale al azar y cae en un equipo.</p>
    </section>`;
}

function cineSfx(tipo) {
  if (typeof MusicaCine !== 'undefined' && !MusicaCine.sonando()) return;
  const ctx = typeof audioCompartido === 'function' ? audioCompartido() : null;
  if (!ctx || ctx.state !== 'running') return;
  const t0 = ctx.currentTime + 0.02;
  const nota = (f, t, dur, vol, forma = 'triangle', hasta) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = forma;
    o.frequency.setValueAtTime(f, t);
    if (hasta) o.frequency.exponentialRampToValueAtTime(hasta, t + dur);
    g.gain.setValueAtTime(0.0008, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.03);
  };
  try {
    if (tipo === 'apertura') {
      nota(180, t0, 0.55, 0.06, 'sawtooth', 900);
      [523.25, 659.25, 783.99, 1046.5].forEach(f => nota(f, t0 + 0.5, 0.9, 0.07));
    } else if (tipo === 'persona') {
      nota(220, t0, 0.35, 0.05, 'sawtooth', 880);
      [659.25, 987.77].forEach((f, k) => nota(f, t0 + 0.32 + k * 0.1, 0.5, 0.06));
    } else if (tipo === 'paso') {
      nota(660, t0, 0.12, 0.05, 'sine', 990);
    }
  } catch (_) { /* sin audio */ }
}

// Cierra la presentación sin dejar voz, música, timers ni teclas colgadas.
function cerrarCine() {
  if (!cine) {
    document.querySelectorAll('.cine-root').forEach(r => r.remove());
    return;
  }
  const c = cine;
  cine = null;
  c.token++;
  c.timers.forEach(clearTimeout);
  c.timers = [];
  if (c.teclas) window.removeEventListener('keydown', c.teclas, true);
  callar();
  MusicaCine.detener();
  c.root.classList.add('pe-saliendo');
  setTimeout(() => c.root.remove(), 260);
}

function abrirPresentacion() {
  cerrarCine();
  document.querySelector('.bolsa-root')?.remove();
  const slides = diapositivasCine();
  const c = { root: null, slides, idx: 0, token: 0, timers: [], pausado: false, teclas: null };
  cine = c;

  const espera = (fn, ms) => { const id = setTimeout(fn, ms); c.timers.push(id); return id; };
  const limpiar = () => { c.timers.forEach(clearTimeout); c.timers = []; };
  const vivo = () => cine === c;

  const root = document.createElement('div');
  c.root = root;
  root.className = 'cine-root pe-root';
  root.style.setProperty('--acento', '#f7c948');
  root.tabIndex = 0;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', 'Presentación del elenco');
  root.innerHTML = `
    <div class="pj-fondo" aria-hidden="true">
      <span class="pj-haz pj-haz-1"></span><span class="pj-haz pj-haz-2"></span>
      <span class="pj-brillo"></span>
    </div>
    <header class="pj-top">
      <span class="pj-envivo"><i></i>En vivo</span>
      <span class="pj-top-titulo">${icono('sparkles')}El elenco</span>
      <div class="pj-segs">${slides.map(() => '<span class="pj-seg"><i></i></span>').join('')}</div>
      <button type="button" class="pj-cerrar" id="pe-cerrar" title="Salir al menú" aria-label="Salir al menú">${icono('x')}</button>
    </header>
    <main class="pj-escena pe-escena" id="pe-escena" aria-live="polite"></main>
    <footer class="pj-controles">
      <button type="button" class="btn btn-fantasma pj-btn" id="pe-ant">${icono('chevron-left')}Anterior</button>
      <button type="button" class="btn btn-fantasma pj-btn" id="pe-pausa"></button>
      <button type="button" class="btn btn-fantasma pj-btn" id="pe-musica"></button>
      <span class="pj-ayuda">← → para moverte · P pausa · Esc para salir</span>
      <button type="button" class="btn btn-sec pj-btn" id="pe-sig">Siguiente${icono('chevron-right')}</button>
      <button type="button" class="btn btn-oro pj-btn pj-btn-jugar" id="pe-saltar"></button>
    </footer>`;
  document.body.appendChild(root);

  function pintarBotones() {
    if (!vivo()) return;
    const ultimo = c.idx >= slides.length - 1;
    root.querySelector('#pe-pausa').innerHTML = c.pausado ? `${icono('play')}Seguir` : `${icono('pause')}Pausa`;
    const on = MusicaCine.sonando();
    root.querySelector('#pe-musica').innerHTML = `${icono(on ? 'volume-2' : 'volume-x')}${on ? 'Música' : 'Sin música'}`;
    root.querySelector('#pe-ant').disabled = c.idx === 0;
    root.querySelector('#pe-sig').hidden = ultimo;
    root.querySelector('#pe-saltar').innerHTML = ultimo ? `${icono('gift')}Abrir la bolsa` : `${icono('skip-forward')}Ir a la bolsa`;
    root.classList.toggle('pausado', c.pausado);
  }

  function pintarSegmentos(dur) {
    const segs = root.querySelectorAll('.pj-seg');
    segs.forEach((seg, i) => {
      seg.classList.toggle('hecho', i < c.idx);
      seg.classList.remove('activo');
    });
    const actual = segs[c.idx];
    if (actual) {
      void actual.offsetWidth; // reinicia la barrita
      actual.querySelector('i').style.animationDuration = `${Math.max(1200, dur)}ms`;
      actual.classList.add('activo');
    }
  }

  function mostrar(i) {
    if (!vivo()) return;
    c.idx = Math.max(0, Math.min(slides.length - 1, i));
    const t = ++c.token;
    limpiar();
    callar();
    c.pausado = false;
    const s = slides[c.idx];
    root.dataset.tipo = s.tipo;
    let html = '';
    if (s.tipo === 'apertura') html = htmlCineApertura();
    else if (s.tipo === 'elenco') html = htmlCineElenco();
    else if (s.tipo === 'persona') html = htmlCinePersona(s);
    else html = htmlCineCierre();
    root.querySelector('#pe-escena').innerHTML = `<div class="pj-cuadro">${html}</div>`;
    const min = CINE_MIN[s.tipo] || 5000;
    pintarSegmentos(Math.max(min, 900 + s.voz.length * 68));
    pintarBotones();
    MusicaCine.iniciar();
    cineSfx(s.tipo === 'apertura' ? 'apertura' : s.tipo === 'persona' ? 'persona' : 'paso');

    // Avanza cuando terminó la voz y pasó el mínimo para ver la animación.
    let vozLista = false;
    let minListo = false;
    const quizas = () => {
      if (t !== c.token || c.pausado || !vozLista || !minListo) return;
      espera(() => { if (t === c.token && !c.pausado) siguiente(); }, 1100);
    };
    espera(() => { minListo = true; quizas(); }, min);
    espera(() => {
      if (t !== c.token) return;
      decir(s.voz, () => { if (t !== c.token) return; vozLista = true; quizas(); }, 0.92);
    }, s.tipo === 'apertura' ? 900 : s.tipo === 'persona' ? 650 : 300);
    // Tope por si la voz del navegador nunca avisa que terminó.
    espera(() => { vozLista = true; quizas(); }, msLectura(s.voz) + 4000);
  }

  function irALaBolsa() {
    localStorage.setItem(CLAVE_CINE, '1');
    cerrarCine();
    abrirBolsa(() => { if (typeof Noche !== 'undefined') Noche.empezar(); });
  }

  function siguiente() {
    if (!vivo()) return;
    if (c.idx >= slides.length - 1) { irALaBolsa(); return; }
    mostrar(c.idx + 1);
  }

  function anterior() {
    if (!vivo() || c.idx === 0) return;
    mostrar(c.idx - 1);
  }

  // Botón dorado: salta a "La bolsa decide"; ahí mismo, abre la bolsa.
  function saltar() {
    if (!vivo()) return;
    if (c.idx >= slides.length - 1) irALaBolsa();
    else mostrar(slides.length - 1);
  }

  function alternarPausa() {
    if (!vivo()) return;
    if (c.pausado) { mostrar(c.idx); return; } // retoma esta ficha desde el principio
    c.pausado = true;
    c.token++;
    limpiar();
    callar();
    MusicaCine.subir();
    pintarBotones();
  }

  function salir() {
    if (!vivo()) return;
    localStorage.setItem(CLAVE_CINE, '1');
    cerrarCine();
  }

  root.querySelector('#pe-ant').onclick = (e) => { e.stopPropagation(); anterior(); };
  root.querySelector('#pe-sig').onclick = (e) => { e.stopPropagation(); siguiente(); };
  root.querySelector('#pe-pausa').onclick = (e) => { e.stopPropagation(); alternarPausa(); };
  root.querySelector('#pe-saltar').onclick = (e) => { e.stopPropagation(); saltar(); };
  root.querySelector('#pe-cerrar').onclick = (e) => { e.stopPropagation(); salir(); };
  root.querySelector('#pe-musica').onclick = (e) => {
    e.stopPropagation();
    MusicaCine.alternar();
    pintarBotones();
  };
  root.querySelector('#pe-escena').addEventListener('click', () => siguiente());
  root.addEventListener('pointerdown', () => { if (vivo()) MusicaCine.iniciar(); });

  c.teclas = (e) => {
    if (!vivo()) return;
    const k = e.key;
    let hecho = true;
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown') siguiente();
    else if (k === 'ArrowLeft' || k === 'PageUp') anterior();
    else if (k === 'Escape') salir();
    else if (k === 'Enter') saltar();
    else if (k === 'p' || k === 'P' || k === 'MediaPlayPause') alternarPausa();
    else hecho = false;
    if (hecho) e.preventDefault();
    // Mientras está la presentación, lo de abajo no recibe teclas.
    e.stopImmediatePropagation();
  };
  window.addEventListener('keydown', c.teclas, true);

  mostrar(0);
  root.focus({ preventScroll: true });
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
