// ===================================================
//  NÚCLEO: equipos, marcador, menú, utilidades
// ===================================================

const CLAVE_EQUIPOS = 'navidad-equipos-v1';
const COLORES = ['#e63946', '#2a9d8f', '#f4a261', '#8ecae6'];
const MAX_EQUIPOS = 4;

let equipos = cargarEquipos();
let activo = 0;

// ---------- Utilidades ----------
const _temporizadores = [];

function esc(texto) {
  return String(texto).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function mezclar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatoTiempo(segundos) {
  const s = Math.max(0, segundos);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function crearTemporizador(segundos, onTick, onFin) {
  let restante = segundos;
  let id = null;
  const t = {
    get restante() { return restante; },
    corriendo() { return id !== null; },
    iniciar() {
      if (id !== null || restante <= 0) return;
      id = setInterval(() => {
        restante--;
        if (onTick) onTick(restante);
        if (restante <= 0) {
          t.pausar();
          if (onFin) onFin();
        }
      }, 1000);
    },
    pausar() {
      if (id !== null) { clearInterval(id); id = null; }
    },
    reiniciar(s = segundos) {
      t.pausar();
      restante = s;
      if (onTick) onTick(restante);
    },
  };
  _temporizadores.push(t);
  return t;
}

// ---------- Audio compartido ----------
// Un único contexto de audio para los efectos de sonido de todos los juegos.
// Antes cada juego abría el suyo y nunca lo cerraba: a lo largo de la noche se
// acumulaban y el audio (y la música de YouTube) empezaba a entrecortarse.
let _audioCompartido = null;
function audioCompartido() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!_audioCompartido || _audioCompartido.state === 'closed') {
    try { _audioCompartido = new AC(); } catch (_) { return null; }
  }
  if (_audioCompartido.state === 'suspended') {
    try { _audioCompartido.resume(); } catch (_) { /* se reanuda con el próximo clic */ }
  }
  return _audioCompartido;
}

// ---------- Micrófono (reconocimiento de voz del navegador: Chrome / Edge) ----------
const Microfono = (() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null;
  let activo = false;
  let cambio = null;

  // opts.interim: si es true, también llega el texto parcial (onParcial) mientras se habla
  function iniciar(onFinal, onCambio, opts = {}) {
    if (!SR) {
      avisar('Este navegador no tiene reconocimiento de voz. Usá Chrome o Edge.');
      return false;
    }
    rec = new SR();
    rec.lang = 'es-AR';
    rec.continuous = true;
    rec.interimResults = !!opts.interim;
    rec.maxAlternatives = 1;
    rec.onresult = e => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const txt = e.results[i][0].transcript.trim();
        if (e.results[i].isFinal) onFinal(txt);
        else if (opts.onParcial) opts.onParcial(txt);
      }
    };
    rec.onerror = e => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        activo = false;
        const c = cambio;
        cambio = null;
        // Si el navegador no deja, no lo volvemos a pedir solo hasta recargar.
        if (typeof MicAuto !== 'undefined') MicAuto.negado = true;
        avisar('Permití el micrófono en el navegador (candado de la barra de dirección)');
        if (c) c(false);
      } else if (e.error === 'network') {
        avisar('El reconocimiento de voz necesita conexión a internet');
      }
    };
    rec.onend = () => {
      // Chrome corta solo cada tanto: lo reiniciamos mientras siga encendido
      if (activo) { try { rec.start(); } catch (_) { /* ya estaba corriendo */ } }
    };
    cambio = onCambio || null;
    activo = true;
    try { rec.start(); } catch (_) { /* ya estaba corriendo */ }
    if (cambio) cambio(true);
    return true;
  }

  function detener() {
    activo = false;
    cambio = null;
    if (rec) { try { rec.stop(); } catch (_) { /* ya estaba detenido */ } }
  }

  return {
    soportado: () => !!SR,
    iniciar,
    detener,
    get activo() { return activo; },
  };
})();

// Micrófono automático: los juegos lo prenden solos. Si la conductora lo apaga
// con su botón, queda apagado en todos los juegos hasta que lo vuelva a prender.
const CLAVE_MIC_AUTO = 'navidad-mic-auto';
const MicAuto = {
  negado: false,
  quiere() {
    if (!Microfono.soportado() || this.negado) return false;
    try { return localStorage.getItem(CLAVE_MIC_AUTO) !== '0'; } catch (_) { return true; }
  },
  guardar(on) {
    if (on) this.negado = false;
    try { localStorage.setItem(CLAVE_MIC_AUTO, on ? '1' : '0'); } catch (_) { /* sin almacenamiento */ }
  },
};

// ---------- Avance automático ----------
// Cuenta regresiva chica abajo a la derecha ("Sigue solo en 5") con dos botones:
// "Ya" (avanza ahora) y "Esperar" (cancela y deja todo a mano).
// No corre mientras la compu habla, mientras está la Pausa de la tele o "Cómo se juega",
// y se corta sola al salir del juego (detenerTodos saca los .overlay).
const AutoAvance = (() => {
  let actual = null;

  function cancelar() {
    if (!actual) return;
    clearInterval(actual.id);
    if (actual.el) actual.el.remove();
    actual = null;
    document.body.classList.remove('hay-auto-avance');
  }

  function enEspera(a) {
    if (document.querySelector('.noche-pausa, .pj-root, .th-apertura-overlay')) return true;
    if (a.esperarVoz && window.speechSynthesis?.speaking) {
      // Si la voz del navegador queda trabada, no frena el juego para siempre.
      if (!a.vozDesde) a.vozDesde = Date.now();
      return Date.now() - a.vozDesde < 15000;
    }
    a.vozDesde = 0;
    return false;
  }

  function disparar() {
    if (!actual) return;
    const fn = actual.accion;
    cancelar();
    try { fn(); } catch (e) { console.error(e); }
  }

  function programar(segundos, texto, accion, opts = {}) {
    cancelar();
    const total = Math.max(1, segundos) * 1000;
    const el = document.createElement('div');
    el.className = 'overlay auto-avance';
    el.setAttribute('role', 'status');
    el.innerHTML = `
      <span class="aa-anillo" style="--p:1"><b>${Math.ceil(total / 1000)}</b></span>
      <span class="aa-txt"><small>Sigue solo</small>${esc(texto)}</span>
      <button type="button" class="aa-ya">Ya${icono('skip-forward')}</button>
      <button type="button" class="aa-esperar" title="Cancelar el avance automático">${icono('pause')}Esperar</button>`;
    document.body.appendChild(el);
    document.body.classList.add('hay-auto-avance');
    const a = {
      el, accion, total, resta: total, ultimo: Date.now(), id: null,
      vivo: opts.vivo || null,
      esperarVoz: opts.esperarVoz !== false,
    };
    actual = a;
    el.querySelector('.aa-ya').onclick = disparar;
    el.querySelector('.aa-esperar').onclick = () => {
      cancelar();
      if (typeof opts.alEsperar === 'function') opts.alEsperar();
      avisar('En espera: seguí con los botones');
    };
    const anillo = el.querySelector('.aa-anillo');
    const num = anillo.querySelector('b');
    a.id = setInterval(() => {
      if (actual !== a) return;
      if (!el.isConnected || (a.vivo && !a.vivo())) { cancelar(); return; }
      const ahora = Date.now();
      const dt = ahora - a.ultimo;
      a.ultimo = ahora;
      const pausado = enEspera(a);
      el.classList.toggle('en-pausa', pausado);
      if (pausado) return;
      a.resta -= dt;
      anillo.style.setProperty('--p', String(Math.max(0, a.resta / a.total)));
      num.textContent = String(Math.max(0, Math.ceil(a.resta / 1000)));
      if (a.resta <= 0) disparar();
    }, 200);
    return a;
  }

  return {
    programar,
    cancelar,
    get activo() { return !!actual; },
  };
})();

// Corre fn cuando no hay Pausa de la tele, "Cómo se juega" ni la compu hablando.
// vivo() en false (salieron del juego) la cancela.
function esperarLibre(vivo, fn, conVoz = true) {
  const tapado = () => !!document.querySelector('.noche-pausa, .pj-root, .th-apertura-overlay')
    || (conVoz && !!window.speechSynthesis?.speaking);
  const mirar = () => {
    if (!vivo()) return;
    if (tapado()) { setTimeout(mirar, 300); return; }
    fn();
  };
  mirar();
}

// Al final de cada juego: cuenta y pasa sola a la tanda y al juego que sigue.
function autoTerminarJuego(cont, segundos = 15) {
  if (typeof Noche === 'undefined' || typeof slugActual !== 'function') return;
  const slug = slugActual();
  const i = typeof JUEGOS !== 'undefined' ? JUEGOS.findIndex(j => j.slug === slug) : -1;
  if (i < 0) return;
  const sig = JUEGOS[i + 1];
  AutoAvance.programar(segundos, sig ? `Tanda y después ${sig.titulo}` : 'Cierre de la noche', () => Noche.terminar(), {
    vivo: () => cont.isConnected && slugActual() === slug,
  });
}

function detenerTodos() {
  AutoAvance.cancelar();
  if (typeof PresentacionJuego !== 'undefined') PresentacionJuego.cortar();
  if (typeof cerrarCine === 'function' && document.querySelector('.cine-root')) cerrarCine();
  Microfono.detener();
  _temporizadores.forEach(t => t.pausar());
  _temporizadores.length = 0;
  document.querySelectorAll('.overlay').forEach(o => o.remove());
}

let _relojesEnPausa = [];

function pausarRelojes() {
  _relojesEnPausa = _temporizadores.filter(t => typeof t.corriendo === 'function' && t.corriendo());
  _relojesEnPausa.forEach(t => t.pausar());
  if (window.speechSynthesis?.speaking) {
    try { window.speechSynthesis.pause(); } catch (_) {}
  }
}

function reanudarRelojes() {
  const lista = _relojesEnPausa;
  _relojesEnPausa = [];
  lista.forEach(t => { if (typeof t.iniciar === 'function') t.iniciar(); });
  try { window.speechSynthesis?.resume(); } catch (_) {}
}

function avisar(texto) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = texto;
  t.classList.add('visible');
  clearTimeout(avisar._id);
  avisar._id = setTimeout(() => t.classList.remove('visible'), 1800);
}

function boton(texto, clase, onclick, nombreIcono) {
  const b = document.createElement('button');
  b.className = 'btn ' + clase;
  b.textContent = texto;
  if (nombreIcono) b.insertAdjacentHTML('afterbegin', icono(nombreIcono));
  b.onclick = onclick;
  return b;
}

// ---------- Voz de la compu (síntesis de voz en español) ----------
const CLAVE_VOZ_TTS = 'navidad-voz-tts';

function vozesEspanol() {
  if (!('speechSynthesis' in window)) return [];
  return window.speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang));
}

function vozPreferida() {
  if (!('speechSynthesis' in window)) return null;
  const lista = window.speechSynthesis.getVoices();
  // Ya no hay selector de voz en el menú: se ignora cualquier voz guardada de antes
  return lista.find(v => /siri/i.test(v.name) && /^es/i.test(v.lang))
    || lista.find(v => /isabela/i.test(v.name) && /^es/i.test(v.lang))
    || lista.find(v => /diego/i.test(v.name) && /^es/i.test(v.lang))
    || lista.find(v => /es[-_]AR/i.test(v.lang))
    || lista.find(v => /^es/i.test(v.lang))
    || null;
}

// Crea una lectura con la voz elegida en el menú (o la mejor disponible)
function hablar(texto, opts = {}) {
  if (!('speechSynthesis' in window)) return null;
  const u = new SpeechSynthesisUtterance(texto);
  u.lang = 'es-AR';
  u.rate = opts.rate || 1;
  const v = vozPreferida();
  if (v) u.voice = v;
  return u;
}

// ---------- Equipos y marcador ----------
function cargarEquipos() {
  try {
    const guardados = JSON.parse(localStorage.getItem(CLAVE_EQUIPOS));
    if (Array.isArray(guardados) && guardados.length) return guardados;
  } catch (e) { /* si está corrupto, usamos los default */ }
  return [
    { nombre: 'Equipo Rojo', puntos: 0 },
    { nombre: 'Equipo Verde', puntos: 0 },
  ];
}

function guardarEquipos() {
  localStorage.setItem(CLAVE_EQUIPOS, JSON.stringify(equipos));
}

function equipoRival() {
  return (activo + 1) % equipos.length;
}

function sumarPuntos(cantidad, idx) {
  if (idx === undefined && typeof equipoDelJugadorEnJuego === 'function') {
    const porJugador = equipoDelJugadorEnJuego();
    if (porJugador >= 0) idx = porJugador;
  }
  if (idx === undefined) idx = activo;
  const eq = equipos[idx];
  if (!eq) return;
  eq.puntos += cantidad;
  guardarEquipos();
  renderMarcador();
  avisar(`${cantidad >= 0 ? '+' : ''}${cantidad} para ${eq.nombre}`);
}

function actualizarEtiquetas() {
  document.querySelectorAll('.etiqueta-activo').forEach(e => {
    e.textContent = equipos[activo]?.nombre ?? '';
  });
  document.querySelectorAll('.etiqueta-rival').forEach(e => {
    e.textContent = equipos[equipoRival()]?.nombre ?? '';
  });
}

function renderMarcador() {
  if (activo >= equipos.length) activo = 0;
  // El marcador vive en la cabecera; dentro de un juego también se dibuja en la barra de tele.
  ['marcador', 'tv-marcador'].forEach(id => {
    const cont = document.getElementById(id);
    if (cont) pintarMarcadorEn(cont);
  });
  actualizarEtiquetas();
}

function pintarMarcadorEn(cont) {
  cont.innerHTML = '';
  equipos.forEach((eq, i) => {
    const chip = document.createElement('button');
    chip.className = 'chip' + (i === activo ? ' activo' : '');
    chip.style.setProperty('--color', COLORES[i % COLORES.length]);
    chip.title = 'Tocá para elegir este equipo';
    const nombre = document.createElement('span');
    nombre.className = 'chip-nombre';
    nombre.textContent = eq.nombre;
    const pts = document.createElement('span');
    pts.className = 'chip-puntos';
    pts.textContent = eq.puntos;
    chip.append(nombre, pts);
    if (typeof htmlCarasEquipo === 'function') {
      const caras = document.createElement('span');
      caras.className = 'chip-caras';
      caras.innerHTML = htmlCarasEquipo(i);
      if (caras.childElementCount) chip.append(caras);
    }
    chip.onclick = () => { activo = i; renderMarcador(); };
    cont.appendChild(chip);
  });
}

function htmlPuntos(valores = [1, 2, 3]) {
  return `<span class="etiqueta">Sumar a <strong class="etiqueta-activo"></strong>:</span>` +
    valores.map(v => `<button class="btn btn-oro" data-pts="${v}">+${v}</button>`).join('') +
    `<button class="btn btn-fantasma" data-pts="${-valores[0]}">${icono('rotate-ccw')}−${valores[0]}</button>`;
}

function conectarPuntos(cont) {
  cont.querySelectorAll('[data-pts]').forEach(b => {
    b.onclick = () => sumarPuntos(Number(b.dataset.pts));
  });
  actualizarEtiquetas();
}

// ---------- Editor de equipos (en el menú) ----------
function renderEditorEquipos(cont) {
  cont.innerHTML = '';
  equipos.forEach((eq, i) => {
    const fila = document.createElement('div');
    fila.className = 'fila-equipo';
    fila.style.setProperty('--color', COLORES[i % COLORES.length]);

    const input = document.createElement('input');
    input.value = eq.nombre;
    input.maxLength = 20;
    input.oninput = () => {
      eq.nombre = input.value.trim() || `Equipo ${i + 1}`;
      guardarEquipos();
      renderMarcador();
    };

    fila.append(input, boton('Puntos a 0', 'btn-fantasma', () => {
      eq.puntos = 0;
      guardarEquipos();
      renderMarcador();
      renderEditorEquipos(cont);
    }, 'rotate-ccw'));

    if (equipos.length > 1) {
      const quitar = boton('', 'btn-fantasma btn-icono', () => {
        equipos.splice(i, 1);
        if (activo >= equipos.length) activo = 0;
        guardarEquipos();
        renderMarcador();
        renderEditorEquipos(cont);
      }, 'x');
      quitar.title = 'Quitar equipo';
      fila.append(quitar);
    }
    cont.appendChild(fila);
  });

  const acciones = document.createElement('div');
  acciones.className = 'acciones';
  if (equipos.length < MAX_EQUIPOS) {
    acciones.append(boton('Agregar equipo', 'btn-sec', () => {
      equipos.push({ nombre: `Equipo ${equipos.length + 1}`, puntos: 0 });
      guardarEquipos();
      renderMarcador();
      renderEditorEquipos(cont);
    }, 'user-plus'));
  }
  acciones.append(boton('Reiniciar todos los puntos', 'btn-fantasma', () => {
    equipos.forEach(e => { e.puntos = 0; });
    guardarEquipos();
    renderMarcador();
    renderEditorEquipos(cont);
  }, 'refresh-cw'));
  cont.appendChild(acciones);
}

// ---------- Navegación ----------
function renderMenu() {
  detenerTodos();
  const main = document.getElementById('app');
  main.innerHTML = `
    <section class="menu-juegos">
      <div class="menu-cabeza">
        <div>
          <span class="menu-kicker">${icono('sparkles')} Esta noche, en vivo desde el living</span>
          <h2 class="subtitulo"><span class="subtitulo-txt">Elegí un juego</span></h2>
        </div>
        <span class="menu-bajada">En los juegos individuales, los puntos van al equipo de quien juega</span>
      </div>
      <div class="grid-juegos"></div>
    </section>
    <section class="panel panel-equipos">
      <div class="panel-cabeza">
        <h2 class="subtitulo">${icono('users')}<span class="subtitulo-txt">Equipos</span></h2>
        <button class="btn btn-fantasma c100-mini" id="limpiar-valores">${icono('eraser')}Limpiar valores</button>
      </div>
      <div class="editor-equipos"></div>
    </section>`;

  const grid = main.querySelector('.grid-juegos');
  JUEGOS.forEach((j, n) => {
    const b = document.createElement('a');
    b.className = 'card-juego';
    b.href = `#/${j.slug}`;
    b.style.setProperty('--acento', j.acento);
    b.innerHTML = `
      <span class="card-num">${String(n + 1).padStart(2, '0')}</span>
      <span class="card-icono">${icono(j.icono)}</span>
      <h3>${esc(j.titulo)}</h3>
      <p>${esc(j.descripcion)}</p>
      <span class="card-cta">Jugar ${icono('chevron-right')}</span>`;
    // Desde el menú también entra con su presentación (Esc o "Saltar a jugar" la saltea).
    b.addEventListener('click', (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (typeof Noche === 'undefined' || typeof PresentacionJuego === 'undefined') return;
      e.preventDefault();
      Noche.presentar(j);
    });
    grid.appendChild(b);
  });

  renderEditorEquipos(main.querySelector('.editor-equipos'));
  if (typeof engancharElencoMenu === 'function') engancharElencoMenu();

  main.querySelector('#limpiar-valores').onclick = () => {
    if (!confirm('¿Limpiar valores? Se ponen en 0 los puntos de los equipos y se borra el torneo del karaoke (audiciones y puntajes).')) return;
    equipos.forEach(eq => { eq.puntos = 0; });
    guardarEquipos();
    localStorage.removeItem('navidad-karaoke-torneo');
    renderMarcador();
    renderMenu();
    avisar('Valores limpiados');
  };

  window.scrollTo(0, 0);
}

function abrirJuego(juego) {
  detenerTodos();
  const main = document.getElementById('app');
  main.innerHTML = `
    <div class="barra-juego" style="--acento:${juego.acento}">
      <span class="tv-envivo"><i></i>En vivo</span>
      <h2 class="subtitulo tv-titulo">${icono(juego.icono)}<span class="subtitulo-txt">${esc(juego.titulo)}</span></h2>
      <div class="tv-marcador marcador" id="tv-marcador"></div>
      <div class="tv-acciones">
        ${typeof PresentacionJuego !== 'undefined' && PresentacionJuego.tiene(juego.slug) ? `<button class="btn btn-fantasma" id="como-se-juega" title="Ver de nuevo cómo se juega">${icono('circle-question-mark')}Cómo se juega</button>` : ''}
        <button class="btn btn-fantasma" id="pausa">${icono('pause')}Pausa</button>
        <button class="btn btn-oro" id="terminar">Terminamos${icono('skip-forward')}</button>
        <button class="tv-cerrar" id="volver" title="Volver al menú" aria-label="Volver al menú">${icono('x')}</button>
      </div>
    </div>
    ${juego.individual ? '<div id="tira-jugador"></div>' : ''}
    <div class="juego" id="juego"></div>`;
  document.getElementById('volver').onclick = () => ir('');
  document.getElementById('pausa').onclick = () => { if (typeof Noche !== 'undefined') Noche.pausar(); };
  document.getElementById('terminar').onclick = () => { if (typeof Noche !== 'undefined') Noche.terminar(); };
  const comoSeJuega = document.getElementById('como-se-juega');
  if (comoSeJuega) comoSeJuega.onclick = () => PresentacionJuego.repaso(juego);
  juego.iniciar(document.getElementById('juego'));
  if (juego.individual && typeof montarTiraJugadores === 'function') {
    montarTiraJugadores(document.getElementById('tira-jugador'));
  }
  renderMarcador();
  window.scrollTo(0, 0);
}

// ---------- Decoración ----------
function crearNieve() {
  for (let i = 0; i < 35; i++) {
    const c = document.createElement('div');
    c.className = 'nieve';
    c.innerHTML = icono('snowflake');
    c.style.left = Math.random() * 100 + 'vw';
    c.style.fontSize = (8 + Math.random() * 14) + 'px';
    c.style.animationDuration = (8 + Math.random() * 12) + 's';
    c.style.animationDelay = (-Math.random() * 20) + 's';
    document.body.appendChild(c);
  }
}

function slugActual() {
  return decodeURIComponent((location.hash || '').replace(/^#\/?/, '').split(/[?#]/)[0]);
}

function ir(slug) {
  const dest = slug ? `#/${slug}` : '#/';
  const actual = location.hash || '#/';
  if (actual === dest || (!slug && (actual === '#' || actual === ''))) {
    navegar();
    return;
  }
  location.hash = dest;
}

function navegar() {
  const slug = slugActual();
  const juego = slug && typeof JUEGOS !== 'undefined' ? JUEGOS.find(j => j.slug === slug) : null;
  const estabaEnJuego = !!document.querySelector('.barra-juego');
  if (!juego) {
    if (slug === 'creditos' && typeof Creditos !== 'undefined') {
      renderMenu();
      document.title = 'Créditos · Juegos de Navidad';
      if (!Creditos.abierto()) Creditos.abrir();
      return;
    }
    if (slug) {
      location.replace('#/');
      return;
    }
    renderMenu();
    document.title = 'Juegos de Navidad';
    if (estabaEnJuego && typeof PublicidadesTV !== 'undefined') PublicidadesTV.alSalirDeJuego();
    return;
  }
  abrirJuego(juego);
  document.title = `${juego.titulo} · Juegos de Navidad`;
}

// Modo tele: mientras hay un juego en pantalla, la página entera se vuelve un estudio
// (sin la cabecera del sitio, todo a la medida de la tele y sin scroll).
function vigilarModoJuego() {
  const app = document.getElementById('app');
  if (!app) return;
  const actualizar = () => {
    document.documentElement.classList.toggle('modo-juego', !!app.querySelector(':scope > .barra-juego'));
  };
  new MutationObserver(actualizar).observe(app, { childList: true });
  actualizar();
}

document.addEventListener('DOMContentLoaded', () => {
  vigilarModoJuego();
  document.getElementById('titulo-principal').onclick = () => ir('');
  document.querySelector('.titulo-logo').innerHTML = icono('tree-pine');
  window.addEventListener('hashchange', navegar);
  renderMarcador();
  if (!location.hash || location.hash === '#') history.replaceState(null, '', '#/');
  navegar();
  crearNieve();
});
