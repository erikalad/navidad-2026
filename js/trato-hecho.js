// ===================================================
//  TRATO HECHO (estilo Telefe, 24 maletines y micrófono)
// ===================================================

const PREMIOS_TRATO = [
  // 12 premios bajos (incluye premios graciosos / básicos como en el programa)
  { id: 'pepino', label: 'Un pepino', valor: 1 },
  { id: 'media', label: 'Una media sola', valor: 2 },
  { id: 'carbon', label: 'Un carbón', valor: 5 },
  { id: 'turron', label: 'Un turrón duro', valor: 10 },
  { id: 'pan', label: 'Pan dulce c/ frutas', valor: 25 },
  { id: 'p50', label: '$50', valor: 50 },
  { id: 'p100', label: '$100', valor: 100 },
  { id: 'p250', label: '$250', valor: 250 },
  { id: 'p500', label: '$500', valor: 500 },
  { id: 'p1000', label: '$1.000', valor: 1000 },
  { id: 'p2500', label: '$2.500', valor: 2500 },
  { id: 'p5000', label: '$5.000', valor: 5000 },
  // 12 premios altos (como el Trato Hecho de Santi Maratea: el más grande es de $20.000.000)
  { id: 'p10000', label: '$10.000', valor: 10000 },
  { id: 'p50000', label: '$50.000', valor: 50000 },
  { id: 'p100000', label: '$100.000', valor: 100000 },
  { id: 'p250000', label: '$250.000', valor: 250000 },
  { id: 'p500000', label: '$500.000', valor: 500000 },
  { id: 'p750000', label: '$750.000', valor: 750000 },
  { id: 'p1000000', label: '$1.000.000', valor: 1000000 },
  { id: 'p2000000', label: '$2.000.000', valor: 2000000 },
  { id: 'p5000000', label: '$5.000.000', valor: 5000000 },
  { id: 'p7500000', label: '$7.500.000', valor: 7500000 },
  { id: 'p10000000', label: '$10.000.000', valor: 10000000 },
  { id: 'p20000000', label: '$20.000.000', valor: 20000000 },
];

// 24 maletines: 1 tuyo + 22 abiertos en rondas + 1 último para el final
const RONDAS_TRATO = [6, 5, 4, 3, 2, 1, 1];

const PALABRAS_NUM_TRATO = {
  'veinticuatro': 24, 'veinte y cuatro': 24,
  'veintitres': 23, 'veinte y tres': 23,
  'veintidos': 22, 'veinte y dos': 22,
  'veintiuno': 21, 'veintiun': 21, 'veinte y uno': 21,
  'veinte': 20,
  'diecinueve': 19, 'diez y nueve': 19,
  'dieciocho': 18, 'diez y ocho': 18,
  'diecisiete': 17, 'diez y siete': 17,
  'dieciseis': 16, 'diez y seis': 16,
  'quince': 15,
  'catorce': 14,
  'trece': 13,
  'doce': 12,
  'once': 11,
  'diez': 10, 'decimo': 10,
  'nueve': 9, 'noveno': 9,
  'ocho': 8, 'octavo': 8,
  'siete': 7, 'septimo': 7,
  'seis': 6, 'sexto': 6,
  'cinco': 5, 'quinto': 5,
  'cuatro': 4, 'cuarto': 4,
  'tres': 3, 'tercero': 3,
  'dos': 2, 'segundo': 2,
  'uno': 1, 'primero': 1,
};

function formatoPesosTrato(n) {
  return '$' + Number(n).toLocaleString('es-AR');
}

function normalizarVozTrato(txt) {
  return String(txt || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extraerNumeroMaletin(texto) {
  const limpio = normalizarVozTrato(texto);
  if (!limpio) return null;
  // Solo cuenta si es corto ("el 7", "doce") o nombra el maletín ("abro el maletín 7"):
  // así la charla de la mesa ("dame un segundo", "son las dos") no abre maletines.
  const corto = limpio.split(' ').length <= 3;
  const nombraMaletin = /\b(maletin|numero|abro|abri|elijo|quiero)\b/.test(limpio);
  if (!corto && !nombraMaletin) return null;
  if (!nombraMaletin && /\bun segundo\b/.test(limpio)) return null;

  // Buscar dígitos del 1 al 24
  const mDig = limpio.match(/\b(2[0-4]|1[0-9]|[1-9])\b/);
  if (mDig) return Number(mDig[1]);

  // Buscar palabras
  for (const [pal, num] of Object.entries(PALABRAS_NUM_TRATO)) {
    const re = new RegExp(`\\b${pal}\\b`);
    if (re.test(limpio)) return num;
  }
  return null;
}

// Videos de YouTube para música de Trato Hecho.
// Los 3 reproductores se precargan al abrir el juego (ocultos), así el audio arranca al instante.
const YT_TRATO = {
  suspenso: 'KZ5NJNrHsrs', // Game Show Suspense Music
  bajo: 'z6nc9IkQfcc',     // Música tranquila/alegre de alivio (maletín barato)
  alto: 'cphNpqKpKc4',     // Efecto dramático DUN DUN DUUUUN (premio grande)
};

const _ytTrato = { players: {}, timer: null, fadeId: null, activo: null, cargando: false };

function precargarYtTrato() {
  if (_ytTrato.cargando) return;
  _ytTrato.cargando = true;

  let host = document.getElementById('th-yt-host');
  if (!host) {
    host = document.createElement('div');
    host.id = 'th-yt-host';
    host.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;';
    document.body.appendChild(host);
  }

  cargarYoutubeApiJuegos().then(() => {
    Object.entries(YT_TRATO).forEach(([tipo, id]) => {
      if (_ytTrato.players[tipo]) return;
      const slot = document.createElement('div');
      slot.id = `th-yt-${tipo}`;
      host.appendChild(slot);
      const esLoop = tipo !== 'alto';
      _ytTrato.players[tipo] = new YT.Player(slot.id, {
        height: '1',
        width: '1',
        videoId: id,
        playerVars: {
          controls: 0,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          ...(esLoop ? { loop: 1, playlist: id } : {}),
        },
      });
    });
  }).catch(() => { _ytTrato.cargando = false; });
}

function fadeVolumenYt(p, desde, hasta, durMs, onFin) {
  if (_ytTrato.fadeId) { clearInterval(_ytTrato.fadeId); _ytTrato.fadeId = null; }
  const pasos = Math.max(1, Math.round(durMs / 50));
  let paso = 0;
  try { if (p && p.setVolume) p.setVolume(desde); } catch (_) {}
  _ytTrato.fadeId = setInterval(() => {
    paso++;
    const vol = Math.round(desde + (hasta - desde) * (paso / pasos));
    try { if (p && p.setVolume) p.setVolume(Math.max(0, Math.min(100, vol))); } catch (_) {}
    if (paso >= pasos) {
      clearInterval(_ytTrato.fadeId);
      _ytTrato.fadeId = null;
      if (onFin) onFin();
    }
  }, 50);
}

function detenerYtTrato(conFade = false) {
  if (_ytTrato.timer) { clearTimeout(_ytTrato.timer); _ytTrato.timer = null; }
  if (conFade && _ytTrato.activo && _ytTrato.activo.pauseVideo) {
    const p = _ytTrato.activo;
    let actual = 100;
    try { if (p.getVolume) actual = p.getVolume(); } catch (_) {}
    fadeVolumenYt(p, actual, 0, 800, () => {
      try { p.pauseVideo(); } catch (_) {}
      if (_ytTrato.activo === p) _ytTrato.activo = null;
    });
    return;
  }
  if (_ytTrato.fadeId) { clearInterval(_ytTrato.fadeId); _ytTrato.fadeId = null; }
  _ytTrato.activo = null;
  Object.values(_ytTrato.players).forEach(p => {
    try { if (p && p.pauseVideo) p.pauseVideo(); } catch (_) {}
  });
}

function reproducirYtTrato(tipo, duracionMs = 0) {
  detenerYtTrato(false);
  const p = _ytTrato.players[tipo];
  if (!p || !p.playVideo) return; // todavía no cargó: el juego sigue sin música
  _ytTrato.activo = p;
  try {
    if (p.setVolume) p.setVolume(0);
    p.seekTo(0, true);
    p.playVideo();
  } catch (_) {}
  // Fade-in suave de 0 a 100 en 700ms
  fadeVolumenYt(p, 0, 100, 700);
  if (duracionMs > 0) {
    const inicioFadeOut = Math.max(750, duracionMs - 800);
    _ytTrato.timer = setTimeout(() => detenerYtTrato(true), inicioFadeOut);
  }
}

function sonidoTrato(tipo) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;

    if (tipo === 'telefono') {
      // Ring realista de teléfono de estudio (2 timbrazos con trémolo 20Hz)
      [0, 0.85].forEach(offset => {
        const dur = 0.65;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const master = ctx.createGain();

        osc1.type = 'sine';
        osc2.type = 'sine';
        osc1.frequency.setValueAtTime(440, now + offset);
        osc2.frequency.setValueAtTime(480, now + offset);

        lfo.type = 'square';
        lfo.frequency.setValueAtTime(20, now + offset);
        lfoGain.gain.setValueAtTime(0.11, now + offset);

        master.gain.setValueAtTime(0.11, now + offset);
        master.gain.setValueAtTime(0.001, now + offset + dur);

        lfo.connect(lfoGain);
        lfoGain.connect(master.gain);
        osc1.connect(master);
        osc2.connect(master);
        master.connect(ctx.destination);

        osc1.start(now + offset);
        osc2.start(now + offset);
        lfo.start(now + offset);
        osc1.stop(now + offset + dur + 0.02);
        osc2.stop(now + offset + dur + 0.02);
        lfo.stop(now + offset + dur + 0.02);
      });
      setTimeout(() => { try { ctx.close(); } catch (_) {} }, 1800);
      return;
    }

    if (tipo === 'suspenso') {
      // Redoble / subida de tensión antes de abrir el maletín (~0.85s)
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.85);
      g.gain.setValueAtTime(0.02, now);
      g.gain.exponentialRampToValueAtTime(0.11, now + 0.8);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.92);

      // Latidos suaves de tensión
      [0, 0.25, 0.5, 0.7].forEach((t, i) => {
        const b = ctx.createOscillator();
        const bg = ctx.createGain();
        b.type = 'sine';
        b.frequency.setValueAtTime(85 + i * 12, now + t);
        b.frequency.exponentialRampToValueAtTime(45, now + t + 0.12);
        bg.gain.setValueAtTime(0.16, now + t);
        bg.gain.exponentialRampToValueAtTime(0.001, now + t + 0.14);
        b.connect(bg); bg.connect(ctx.destination);
        b.start(now + t);
        b.stop(now + t + 0.15);
      });
      setTimeout(() => { try { ctx.close(); } catch (_) {} }, 1100);
      return;
    }

    if (tipo === 'bajo') {
      [523, 659, 784].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + i * 0.07);
        g.gain.setValueAtTime(0.13, now + i * 0.07);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.22);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.24);
      });
    } else if (tipo === 'alto') {
      [260, 195].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, now + i * 0.14);
        g.gain.setValueAtTime(0.11, now + i * 0.14);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.3);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now + i * 0.14);
        osc.stop(now + i * 0.14 + 0.32);
      });
    } else if (tipo === 'trato') {
      // Fanfarria + sonido de caja registradora / festejo
      [523, 659, 784, 1046, 1318].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + i * 0.085);
        g.gain.setValueAtTime(0.15, now + i * 0.085);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.45);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now + i * 0.085);
        osc.stop(now + i * 0.085 + 0.48);
      });
    }
    setTimeout(() => { try { ctx.close(); } catch (_) {} }, 1200);
  } catch (_) {}
}

function lanzarLluviaPlata(cantidad = 46) {
  const capa = document.createElement('div');
  capa.className = 'th-lluvia-plata';
  const simbolos = ['$', '$$', '$1000', '$5000', '★'];
  for (let i = 0; i < cantidad; i++) {
    const billete = document.createElement('span');
    const esMoneda = i % 4 === 0;
    billete.className = esMoneda ? 'th-moneda' : 'th-billete';
    billete.textContent = esMoneda ? '$' : simbolos[i % simbolos.length];
    billete.style.left = `${Math.random() * 100}%`;
    billete.style.animationDelay = `${(Math.random() * 1.1).toFixed(2)}s`;
    billete.style.animationDuration = `${(2.1 + Math.random() * 1.4).toFixed(2)}s`;
    billete.style.setProperty('--giro', `${Math.round((Math.random() - 0.5) * 540)}deg`);
    billete.style.setProperty('--deriva', `${Math.round((Math.random() - 0.5) * 140)}px`);
    capa.appendChild(billete);
  }
  document.body.appendChild(capa);
  setTimeout(() => capa.remove(), 4200);
}

function juegoTratoHecho(cont) {
  precargarYtTrato();
  const arranque = typeof marcarArranque === 'function' ? marcarArranque('trato-hecho') : { persona: null, decirAhora: false };
  let maletines = [];       // [{ num, premio: {id, label, valor}, abierto, esPropio }]
  let fase = 'elegir';      // 'elegir' | 'abrir' | 'banca' | 'final' | 'fin'
  let rondaIdx = 0;
  let faltanAbrir = RONDAS_TRATO[0];
  let ultimoAbierto = null; // { num, premio }
  let ofertaActual = 0;
  let historialOfertas = [];
  let premioGanadoValor = 0;
  let premioGanadoLabel = '';
  let motivoFin = '';
  let puntosSumados = false;
  let micActivo = false;
  let textoEscuchado = '';
  let abriendo = false;
  let timerFinalId = null;

  // Al salir del juego (menú, Terminamos u otro juego) se corta la música de suspenso,
  // la cuenta regresiva del maletín final y se sacan los carteles que tapan la pantalla.
  function salirDeTrato() {
    if (timerFinalId) { clearInterval(timerFinalId); timerFinalId = null; }
    detenerYtTrato(false);
    document.querySelectorAll('.th-apertura-overlay').forEach(o => o.remove());
  }
  if (typeof _temporizadores !== 'undefined') _temporizadores.push({ pausar: salirDeTrato });

  function iniciarPartida() {
    const premiosMezclados = mezclar(PREMIOS_TRATO);
    maletines = premiosMezclados.map((premio, i) => ({
      num: i + 1,
      premio,
      abierto: false,
      esPropio: false,
    }));
    fase = 'elegir';
    rondaIdx = 0;
    faltanAbrir = RONDAS_TRATO[0];
    ultimoAbierto = null;
    ofertaActual = 0;
    historialOfertas = [];
    premioGanadoValor = 0;
    premioGanadoLabel = '';
    motivoFin = '';
    puntosSumados = false;
    textoEscuchado = '';
    render();
  }

  // El conductor habla después del timbre del teléfono. Mientras habla, el micrófono no toma
  // decisiones (así no se escucha a sí mismo).
  let vozConductorTimer = null;
  function hablarConductor(texto) {
    if (vozConductorTimer) clearTimeout(vozConductorTimer);
    vozConductorTimer = setTimeout(() => {
      vozConductorTimer = null;
      if (!cont.isConnected) return;
      if (typeof decir === 'function') decir(texto);
    }, 2200);
  }

  function montoHablado(n) {
    if (n >= 1000000) {
      const mill = n / 1000000;
      const txt = Number.isInteger(mill) ? String(mill) : mill.toLocaleString('es-AR', { maximumFractionDigits: 1 });
      return `${txt === '1' ? 'un millón' : `${txt} millones`} de pesos`;
    }
    return `${Number(n).toLocaleString('es-AR')} pesos`;
  }

  function calcularOferta() {
    const vivos = maletines.filter(m => !m.abierto);
    const prom = vivos.reduce((acc, m) => acc + m.premio.valor, 0) / Math.max(1, vivos.length);
    const factor = Math.min(0.95, 0.50 + rondaIdx * 0.075);
    const crudo = prom * factor;
    if (crudo >= 1000000) return Math.round(crudo / 100000) * 100000;
    if (crudo >= 100000) return Math.round(crudo / 10000) * 10000;
    if (crudo >= 10000) return Math.round(crudo / 1000) * 1000;
    if (crudo >= 1000) return Math.round(crudo / 100) * 100;
    return Math.max(10, Math.round(crudo / 10) * 10);
  }

  function calcularPuntosEquipo(monto) {
    if (monto >= 5000000) return 10;
    if (monto >= 1000000) return 8;
    if (monto >= 100000) return 6;
    if (monto >= 10000) return 4;
    if (monto >= 1000) return 2;
    return 1;
  }

  function mostrarAperturaMaletin(m, onDone) {
    abriendo = true;
    reproducirYtTrato('suspenso');

    const esAlto = m.premio.valor >= 10000;
    const overlay = document.createElement('div');
    overlay.className = 'th-apertura-overlay';
    overlay.innerHTML = `
      <div class="th-apertura-escena">
        <div class="th-apertura-caja">
          <div class="th-apertura-interior ${esAlto ? 'alto' : 'bajo'}">
            <span class="th-apertura-tag">Maletín #${m.num}</span>
            <strong class="th-apertura-valor">${esc(m.premio.label)}</strong>
          </div>
          <div class="th-apertura-tapa">
            <span class="th-apertura-asa"></span>
            <span class="th-apertura-num">${m.num}</span>
          </div>
        </div>
      </div>`;
    document.body.appendChild(overlay);

    // A los 4s se levanta la tapa y cambia a música de alivio (barato) o dramática (grande)
    // Si ya salieron del juego, el cartel ya no está y no tiene que sonar nada.
    setTimeout(() => {
      if (!overlay.isConnected) return;
      overlay.classList.add('abierta');
      reproducirYtTrato(esAlto ? 'alto' : 'bajo', 5500);
    }, 4000);

    // A los 7.8s se cierra el overlay y sigue el juego (la música termina suavemente o se corta al abrir otro)
    setTimeout(() => {
      if (!overlay.isConnected) return;
      overlay.classList.add('saliendo');
      setTimeout(() => {
        if (!overlay.isConnected) return;
        overlay.remove();
        abriendo = false;
        onDone();
      }, 240);
    }, 7800);
  }

  function elegirMaletin(num) {
    if (abriendo) return;
    const m = maletines.find(x => x.num === num);
    if (!m) return;

    if (fase === 'elegir') {
      m.esPropio = true;
      fase = 'abrir';
      faltanAbrir = RONDAS_TRATO[0];
      sonidoTrato('bajo');
      render();
      return;
    }

    if (fase === 'abrir') {
      if (m.abierto || m.esPropio) {
        avisar(`El maletín #${num} ya no está disponible`);
        return;
      }
      mostrarAperturaMaletin(m, () => {
        m.abierto = true;
        ultimoAbierto = { num: m.num, premio: m.premio };
        faltanAbrir--;

        const restantesNoPropios = maletines.filter(x => !x.abierto && !x.esPropio);
        if (restantesNoPropios.length === 1) {
          fase = 'final';
          sonidoTrato('telefono');
          hablarConductor('Quedan dos maletines. El tuyo, y el último. ¿Te quedás con el tuyo, o lo cambiás?');
        } else if (faltanAbrir <= 0) {
          ofertaActual = calcularOferta();
          historialOfertas.push(ofertaActual);
          fase = 'banca';
          sonidoTrato('telefono');
          hablarConductor(`Suena el teléfono. Llama La Banca. Te ofrece ${montoHablado(ofertaActual)}. ¿Qué hacés?`);
        }
        render();
      });
    }
  }

  function aceptarTrato() {
    if (fase !== 'banca') return;
    premioGanadoValor = ofertaActual;
    premioGanadoLabel = formatoPesosTrato(ofertaActual);
    motivoFin = '¡Trato hecho con La Banca!';
    fase = 'fin';
    sonidoTrato('trato');
    reproducirYtTrato('bajo', 8000);
    lanzarLluviaPlata(52);
    llegarAlFin();
  }

  // Al terminar: los puntos se suman solos y, si nadie toca nada, sigue la noche.
  function llegarAlFin() {
    if (!puntosSumados) {
      sumarPuntos(calcularPuntosEquipo(premioGanadoValor));
      puntosSumados = true;
    }
    render();
    if (typeof autoTerminarJuego === 'function') autoTerminarJuego(cont, 20);
  }

  function rechazarTrato() {
    if (fase !== 'banca') return;
    rondaIdx++;
    faltanAbrir = RONDAS_TRATO[rondaIdx] || 1;
    fase = 'abrir';
    reproducirYtTrato('suspenso', 3500);
    render();
  }

  function resolverFinal(cambiar) {
    if (fase !== 'final' || abriendo) return;
    abriendo = true;
    const propio = maletines.find(x => x.esPropio);
    const otro = maletines.find(x => !x.abierto && !x.esPropio);
    const elegido = cambiar ? otro : propio;
    const esAlto = elegido.premio.valor >= 10000;

    let restantes = 30;
    let abiertoYa = false;
    let timerId = null;

    const overlay = document.createElement('div');
    overlay.className = 'th-apertura-overlay th-apertura-final';
    overlay.innerHTML = `
      <div class="th-apertura-final-wrap">
        <div class="th-final-kicker">${cambiar ? `Cambiaste al maletín #${otro.num}` : `Te quedaste con tu maletín #${propio.num}`}</div>
        <div class="th-apertura-escena">
          <div class="th-apertura-caja th-vibra-final">
            <div class="th-apertura-interior ${esAlto ? 'alto' : 'bajo'}">
              <span class="th-apertura-tag">Maletín #${elegido.num}</span>
              <strong class="th-apertura-valor">${esc(elegido.premio.label)}</strong>
            </div>
            <div class="th-apertura-tapa th-tapa-oro">
              <span class="th-apertura-asa"></span>
              <span class="th-apertura-num">${elegido.num}</span>
            </div>
          </div>
        </div>
        <div class="th-final-cuenta" id="th-final-cuenta">Abriendo en <strong>${restantes}</strong>s…</div>
        <button type="button" class="btn btn-fantasma th-btn-saltar" id="th-abrir-ya">Abrir ahora</button>
      </div>`;
    document.body.appendChild(overlay);
    reproducirYtTrato('suspenso');

    function revelarAhora() {
      if (abiertoYa) return;
      abiertoYa = true;
      if (timerId) { clearInterval(timerId); timerId = null; }
      timerFinalId = null;
      detenerYtTrato();
      // En el final, si te llevás un premio grande suena festejo; si te llevás algo chico/pepino suena dramático
      reproducirYtTrato(esAlto ? 'bajo' : 'alto', 8000);
      const cuentaEl = overlay.querySelector('#th-final-cuenta');
      if (cuentaEl) cuentaEl.textContent = '¡Momento de la verdad!';
      const btnYa = overlay.querySelector('#th-abrir-ya');
      if (btnYa) btnYa.style.display = 'none';

      overlay.classList.add('abierta');
      sonidoTrato(esAlto ? 'trato' : 'alto');
      if (elegido.premio.valor >= 500) {
        lanzarLluviaPlata(esAlto ? 60 : 30);
      }

      setTimeout(() => {
        if (!overlay.isConnected) return;
        overlay.classList.add('saliendo');
        setTimeout(() => {
          if (!overlay.isConnected) return;
          overlay.remove();
          abriendo = false;
          premioGanadoValor = elegido.premio.valor;
          premioGanadoLabel = elegido.premio.label;
          motivoFin = cambiar
            ? `Cambiaste al maletín #${otro.num}`
            : `Te quedaste con tu maletín #${propio.num}`;
          fase = 'fin';
          llegarAlFin();
        }, 280);
      }, 2600);
    }

    const btnYa = overlay.querySelector('#th-abrir-ya');
    if (btnYa) btnYa.onclick = revelarAhora;

    timerFinalId = timerId = setInterval(() => {
      restantes--;
      const cuentaEl = overlay.querySelector('#th-final-cuenta');
      if (restantes <= 0) {
        revelarAhora();
      } else if (cuentaEl) {
        cuentaEl.innerHTML = `Abriendo en <strong>${restantes}</strong>s…`;
      }
    }, 1000);
  }

  function procesarVoz(texto) {
    const limpio = normalizarVozTrato(texto);
    if (!limpio) return;
    // Lo que se oye mientras habla el conductor es su propia voz: no cuenta como respuesta
    if (vozConductorTimer || ('speechSynthesis' in window && window.speechSynthesis.speaking)) return;
    textoEscuchado = texto;

    if (fase === 'banca') {
      if (/\bno hay trato\b|\bno trato\b|\bno acepto\b|\brechazo\b|\bsigo\b|\bseguimos\b|\bno gracias\b|\bnada de trato\b/.test(limpio)) {
        rechazarTrato();
        return;
      }
      // Un "no" en la frase nunca acepta ("no sé si trato…"); "trato" solo vale si es casi lo único que dijeron
      const conNo = /\bno\b/.test(limpio);
      if (!conNo && (/\btrato hecho\b|\bacepto\b|\bme planto\b/.test(limpio) || /^(trato|si trato|dale trato)$/.test(limpio))) {
        aceptarTrato();
        return;
      }
    }

    if (fase === 'final') {
      if (/\b(me quedo|quedarme|me lo quedo|el mio|mi maletin)\b/.test(limpio)) { resolverFinal(false); return; }
      if (/\b(cambio|cambiar|lo cambio|el otro)\b/.test(limpio)) { resolverFinal(true); return; }
    }

    if (fase === 'elegir' || fase === 'abrir') {
      const num = extraerNumeroMaletin(limpio);
      if (num !== null) {
        elegirMaletin(num);
        return;
      }
    }

    const el = cont.querySelector('#th-oido');
    if (el) el.textContent = `Escuché: "${texto}"`;
  }

  function toggleMic() {
    if (micActivo) {
      Microfono.detener();
      micActivo = false;
      if (typeof MicAuto !== 'undefined') MicAuto.guardar(false);
      render();
    } else {
      if (typeof MicAuto !== 'undefined') MicAuto.guardar(true);
      const ok = Microfono.iniciar(
        txt => procesarVoz(txt),
        estado => { micActivo = estado; render(); }
      );
      if (ok) { micActivo = true; render(); }
    }
  }

  function renderColumnaMontos(lista, tipo) {
    return `
      <div class="th-tablero-col th-col-${tipo}">
        ${lista.map(p => {
          const eliminado = maletines.some(m => m.premio.id === p.id && m.abierto);
          const recien = ultimoAbierto && ultimoAbierto.premio.id === p.id;
          return `<div class="th-monto ${eliminado ? 'eliminado' : ''} ${recien ? 'recien' : ''}">${esc(p.label)}</div>`;
        }).join('')}
      </div>`;
  }

  function renderCentro() {
    const propio = maletines.find(m => m.esPropio);

    if (fase === 'banca') {
      return `
        <div class="th-banca-card">
          <div class="th-banca-badge th-ring">${icono('phone')} Llamada de La Banca</div>
          <p class="th-banca-sub">Oferta de la ronda ${rondaIdx + 1}</p>
          <div class="th-banca-oferta">${formatoPesosTrato(ofertaActual)}</div>
          <p class="meta">Decí <strong>"Trato hecho"</strong> o <strong>"No hay trato"</strong>, o tocá un botón</p>
          <div class="acciones">
            <button class="btn btn-oro th-btn-grande" id="th-aceptar">${icono('handshake')} Trato hecho</button>
            <button class="btn btn-peligro th-btn-grande" id="th-rechazar">${icono('x')} No hay trato</button>
          </div>
          ${historialOfertas.length > 1 ? `
            <div class="th-historial">
              Ofertas anteriores: ${historialOfertas.slice(0, -1).map(formatoPesosTrato).join(' · ')}
            </div>` : ''}
        </div>`;
    }

    if (fase === 'final') {
      const otro = maletines.find(m => !m.abierto && !m.esPropio);
      return `
        <div class="th-banca-card">
          <div class="th-banca-badge">${icono('briefcase')} Decisión final</div>
          <p class="th-banca-sub">Quedan solo 2 maletines en juego</p>
          <div class="th-final-duelo">
            <div class="th-maletin-big propio"><span>Tu maletín</span><strong>#${propio.num}</strong></div>
            <div class="th-final-vs">VS</div>
            <div class="th-maletin-big"><span>Último maletín</span><strong>#${otro.num}</strong></div>
          </div>
          <div class="acciones">
            <button class="btn btn-oro th-btn-grande" id="th-quedar">Quedarme con el #${propio.num}</button>
            <button class="btn btn-sec th-btn-grande" id="th-cambiar">Cambiar por el #${otro.num}</button>
          </div>
        </div>`;
    }

    if (fase === 'fin') {
      const pts = calcularPuntosEquipo(premioGanadoValor);
      return `
        <div class="th-banca-card th-fin-card">
          <div class="th-banca-badge">${icono('trophy')} ${esc(motivoFin)}</div>
          <div class="th-banca-oferta">${esc(premioGanadoLabel)}</div>
          <p class="th-banca-sub">En tu maletín #${propio.num} había <strong>${esc(propio.premio.label)}</strong></p>
          <div class="acciones">
            <button class="btn ${puntosSumados ? 'btn-fantasma' : 'btn-oro'}" id="th-sumar">
              ${icono('check')} ${puntosSumados ? `+${pts} pts sumados a ` : `Sumar +${pts} pts a `}<strong class="etiqueta-activo"></strong>${puntosSumados ? ' · Deshacer' : ''}
            </button>
            <button class="btn btn-sec" id="th-nuevo">${icono('refresh-cw')} Jugar otra vez</button>
          </div>
        </div>`;
    }

    const instruccion = fase === 'elegir'
      ? 'Elegí <strong>tu maletín</strong> (tocá uno o decí el número del 1 al 24)'
      : `Ronda ${rondaIdx + 1} · Abrí <strong>${faltanAbrir}</strong> ${faltanAbrir === 1 ? 'maletín' : 'maletines'} más para recibir oferta de La Banca`;

    return `
      <div class="th-banner">
        ${arranque.persona ? `<div class="arranque-aviso">Empieza <strong>${esc(arranque.persona.nombre)}</strong></div>` : ''}
        <div class="th-instruccion">${instruccion}</div>
        ${ultimoAbierto ? `
          <div class="th-ultimo ${ultimoAbierto.premio.valor >= 10000 ? 'alto' : 'bajo'}">
            Maletín #${ultimoAbierto.num}: <strong>${esc(ultimoAbierto.premio.label)}</strong>
          </div>` : ''}
      </div>

      <div class="th-escena">
        <div class="th-podio ${propio ? 'con-maletin' : ''}">
          <span class="th-podio-titulo">Tu maletín</span>
          ${propio ? `
            <div class="th-maletin propio th-maletin-podio">
              <span class="th-asa"></span>
              <span class="th-num">#${propio.num}</span>
            </div>` : `
            <div class="th-podio-vacio">${icono('briefcase')}<span>Sin elegir</span></div>`}
        </div>

        <div class="th-grid-maletines">
          ${maletines.map(m => m.esPropio ? `
            <div class="th-maletin-hueco" aria-hidden="true"></div>` : `
            <button type="button"
              class="th-maletin ${m.abierto ? 'abierto' : ''}"
              data-num="${m.num}"
              ${m.abierto ? 'disabled' : ''}>
              <span class="th-asa"></span>
              <span class="th-num">${m.num}</span>
              ${m.abierto ? `<span class="th-revelado">${esc(m.premio.label)}</span>` : ''}
            </button>`).join('')}
        </div>
      </div>`;
  }

  function render() {
    const bajos = PREMIOS_TRATO.slice(0, 12);
    const altos = PREMIOS_TRATO.slice(12, 24);

    cont.innerHTML = `
      <div class="th-layout">
        ${renderColumnaMontos(bajos, 'bajo')}
        <div class="th-centro">
          ${renderCentro()}
          <div class="th-pie">
            <div class="th-mic-wrap">
              ${Microfono.soportado() ? `
                <button type="button" class="btn ${micActivo ? 'btn-peligro' : 'btn-sec'}" id="th-mic">
                  ${icono(micActivo ? 'mic' : 'mic-off')} ${micActivo ? 'Escuchando número…' : 'Activar micrófono'}
                </button>` : ''}
              <button type="button" class="btn btn-fantasma" id="th-reiniciar">${icono('rotate-ccw')} Nuevo</button>
            </div>
            <div class="th-oido" id="th-oido">${textoEscuchado ? `Escuché: "${esc(textoEscuchado)}"` : (micActivo ? 'Decí un número del 1 al 24…' : 'Tocá un maletín o activá el micrófono')}</div>
          </div>
        </div>
        ${renderColumnaMontos(altos, 'alto')}
      </div>`;

    cont.querySelectorAll('.th-maletin[data-num]').forEach(btn => {
      btn.onclick = () => elegirMaletin(Number(btn.dataset.num));
    });
    const bMic = cont.querySelector('#th-mic');
    if (bMic) bMic.onclick = toggleMic;
    const bRei = cont.querySelector('#th-reiniciar');
    if (bRei) bRei.onclick = () => { if (typeof AutoAvance !== 'undefined') AutoAvance.cancelar(); iniciarPartida(); };

    const bAce = cont.querySelector('#th-aceptar');
    if (bAce) bAce.onclick = aceptarTrato;
    const bRec = cont.querySelector('#th-rechazar');
    if (bRec) bRec.onclick = rechazarTrato;

    const bQue = cont.querySelector('#th-quedar');
    if (bQue) bQue.onclick = () => resolverFinal(false);
    const bCam = cont.querySelector('#th-cambiar');
    if (bCam) bCam.onclick = () => resolverFinal(true);

    const bSum = cont.querySelector('#th-sumar');
    if (bSum) bSum.onclick = () => {
      const pts = calcularPuntosEquipo(premioGanadoValor);
      sumarPuntos(puntosSumados ? -pts : pts);
      puntosSumados = !puntosSumados;
      render();
    };
    const bNue = cont.querySelector('#th-nuevo');
    if (bNue) bNue.onclick = () => { if (typeof AutoAvance !== 'undefined') AutoAvance.cancelar(); iniciarPartida(); };

    actualizarEtiquetas();
  }

  // El micrófono se prende solo (si no lo apagaron antes) para que digan los números
  function prenderMicSolo() {
    if (micActivo || typeof MicAuto === 'undefined' || !MicAuto.quiere() || !cont.isConnected) return;
    toggleMic();
  }

  iniciarPartida();
  if (arranque.decirAhora && arranque.persona && typeof decir === 'function') {
    decir(`Empieza ${arranque.persona.nombre}.`, () => setTimeout(prenderMicSolo, 300));
  } else if (typeof esperarLibre === 'function') {
    esperarLibre(() => cont.isConnected, prenderMicSolo);
  }
}
