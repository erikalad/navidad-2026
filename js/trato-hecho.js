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

// Sonidos de Trato Hecho: todos cortitos (menos de 1 segundo) y hechos con Web Audio,
// para que no cansen en muchas partidas ni tapen la voz de la conductora.
// vibra = el maletín tiembla, apertura = se destraba y abre la tapa,
// bueno / malo = salió un buen o un mal maletín, trato = trato hecho, telefono = llama La Banca.
let _ctxTrato = null;
let _ruidoTrato = null;

function audioTrato() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!_ctxTrato || _ctxTrato.state === 'closed') _ctxTrato = new AC();
  if (_ctxTrato.state === 'suspended') _ctxTrato.resume();
  return _ctxTrato;
}

function ruidoTrato(ctx) {
  if (_ruidoTrato && _ruidoTrato.sampleRate === ctx.sampleRate) return _ruidoTrato;
  const largo = Math.floor(ctx.sampleRate * 0.4);
  _ruidoTrato = ctx.createBuffer(1, largo, ctx.sampleRate);
  const d = _ruidoTrato.getChannelData(0);
  for (let i = 0; i < largo; i++) d[i] = Math.random() * 2 - 1;
  return _ruidoTrato;
}

// Una nota corta con subida instantánea y caída suave
function notaTrato(ctx, salida, { tipo = 'sine', f, f2 = null, t, dur, vol }) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = tipo;
  osc.frequency.setValueAtTime(f, t);
  if (f2) osc.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g); g.connect(salida);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

// Golpecito de ruido filtrado (traba, clic, golpe de tapa)
function clicTrato(ctx, salida, { t, dur, frec, q = 1, vol, tipoFiltro = 'bandpass' }) {
  const src = ctx.createBufferSource();
  src.buffer = ruidoTrato(ctx);
  const filtro = ctx.createBiquadFilter();
  filtro.type = tipoFiltro;
  filtro.frequency.setValueAtTime(frec, t);
  filtro.Q.setValueAtTime(q, t);
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filtro); filtro.connect(g); g.connect(salida);
  src.start(t, Math.random() * 0.2);
  src.stop(t + dur + 0.02);
}

function sonidoTrato(tipo) {
  try {
    const ctx = audioTrato();
    if (!ctx) return;
    const now = ctx.currentTime + 0.01;
    const salida = ctx.createGain();
    salida.gain.value = 1;
    salida.connect(ctx.destination);

    if (tipo === 'vibra') {
      // Zumbido grave tipo celular vibrando sobre la mesa: dos pulsos (bzz-bzz), ~0.45s
      [0, 0.24].forEach(off => {
        const t = now + off;
        const dur = 0.17;
        const osc = ctx.createOscillator();
        const trem = ctx.createOscillator();
        const tremG = ctx.createGain();
        const filtro = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(62, t);
        trem.type = 'square';
        trem.frequency.setValueAtTime(32, t);
        tremG.gain.setValueAtTime(0.06, t);
        filtro.type = 'lowpass';
        filtro.frequency.setValueAtTime(520, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.12, t + 0.015);
        g.gain.setValueAtTime(0.12, t + dur - 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        trem.connect(tremG); tremG.connect(g.gain);
        osc.connect(filtro); filtro.connect(g); g.connect(salida);
        osc.start(t); trem.start(t);
        osc.stop(t + dur + 0.02); trem.stop(t + dur + 0.02);
        // Traqueteo del maletín contra el piso
        clicTrato(ctx, salida, { t, dur: 0.05, frec: 900, q: 2, vol: 0.05 });
      });
      return;
    }

    if (tipo === 'apertura') {
      // Clac-clac de las dos trabas y la tapa que se levanta, ~0.3s
      clicTrato(ctx, salida, { t: now, dur: 0.035, frec: 2600, q: 3, vol: 0.32 });
      clicTrato(ctx, salida, { t: now + 0.08, dur: 0.035, frec: 2200, q: 3, vol: 0.30 });
      clicTrato(ctx, salida, { t: now + 0.14, dur: 0.16, frec: 700, q: 0.7, vol: 0.10, tipoFiltro: 'lowpass' });
      notaTrato(ctx, salida, { tipo: 'sine', f: 140, f2: 70, t: now + 0.14, dur: 0.12, vol: 0.16 });
      return;
    }

    if (tipo === 'bueno') {
      // Buen maletín: tres notas que suben, brillantes (~0.45s)
      [784, 988, 1319].forEach((f, i) => {
        notaTrato(ctx, salida, { tipo: 'triangle', f, t: now + i * 0.075, dur: i === 2 ? 0.3 : 0.16, vol: 0.14 });
      });
      notaTrato(ctx, salida, { tipo: 'sine', f: 2637, t: now + 0.15, dur: 0.22, vol: 0.035 });
      return;
    }

    if (tipo === 'malo') {
      // Mal maletín: "uh-uh" que baja (~0.5s)
      const filtro = ctx.createBiquadFilter();
      filtro.type = 'lowpass';
      filtro.frequency.setValueAtTime(1100, now);
      filtro.connect(salida);
      notaTrato(ctx, filtro, { tipo: 'sawtooth', f: 330, f2: 300, t: now, dur: 0.18, vol: 0.11 });
      notaTrato(ctx, filtro, { tipo: 'sawtooth', f: 262, f2: 196, t: now + 0.2, dur: 0.3, vol: 0.11 });
      return;
    }

    if (tipo === 'elegido') {
      // Eligió su maletín: dos notitas rápidas (~0.25s)
      notaTrato(ctx, salida, { tipo: 'sine', f: 659, t: now, dur: 0.12, vol: 0.12 });
      notaTrato(ctx, salida, { tipo: 'sine', f: 988, t: now + 0.07, dur: 0.18, vol: 0.12 });
      return;
    }

    if (tipo === 'trato') {
      // ¡Trato hecho!: fanfarria corta + caja registradora (~0.6s)
      [523, 659, 784, 1046].forEach((f, i) => {
        notaTrato(ctx, salida, { tipo: 'triangle', f, t: now + i * 0.065, dur: i === 3 ? 0.4 : 0.18, vol: 0.14 });
      });
      clicTrato(ctx, salida, { t: now + 0.26, dur: 0.05, frec: 3200, q: 4, vol: 0.12 });
      notaTrato(ctx, salida, { tipo: 'sine', f: 2093, t: now + 0.3, dur: 0.28, vol: 0.05 });
      return;
    }

    if (tipo === 'telefono') {
      // Llama La Banca: un solo timbrazo de teléfono de estudio (~0.6s)
      const dur = 0.6;
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const master = ctx.createGain();
      lfo.type = 'square';
      lfo.frequency.setValueAtTime(20, now);
      lfoGain.gain.setValueAtTime(0.1, now);
      master.gain.setValueAtTime(0.1, now);
      master.gain.setValueAtTime(0.1, now + dur - 0.04);
      master.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      lfo.connect(lfoGain); lfoGain.connect(master.gain);
      master.connect(salida);
      [440, 480].forEach(f => {
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, now);
        o.connect(master);
        o.start(now);
        o.stop(now + dur + 0.02);
      });
      lfo.start(now);
      lfo.stop(now + dur + 0.02);
    }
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
    sonidoTrato('vibra');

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

    // Otra vibración justo antes de abrir
    setTimeout(() => { if (overlay.isConnected) sonidoTrato('vibra'); }, 3300);

    // A los 4s se levanta la tapa: clac de las trabas y enseguida buen maletín (barato) o mal maletín (grande)
    // Si ya salieron del juego, el cartel ya no está y no tiene que sonar nada.
    setTimeout(() => {
      if (!overlay.isConnected) return;
      overlay.classList.add('abierta');
      sonidoTrato('apertura');
      setTimeout(() => { if (overlay.isConnected) sonidoTrato(esAlto ? 'malo' : 'bueno'); }, 260);
    }, 4000);

    // A los 7.8s se cierra el overlay y sigue el juego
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
      sonidoTrato('elegido');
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
    sonidoTrato('vibra');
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
    sonidoTrato('vibra');

    function revelarAhora() {
      if (abiertoYa) return;
      abiertoYa = true;
      if (timerId) { clearInterval(timerId); timerId = null; }
      timerFinalId = null;
      // En el final, si te llevás un premio grande es buen maletín; si te llevás algo chico, mal maletín
      const cuentaEl = overlay.querySelector('#th-final-cuenta');
      if (cuentaEl) cuentaEl.textContent = '¡Momento de la verdad!';
      const btnYa = overlay.querySelector('#th-abrir-ya');
      if (btnYa) btnYa.style.display = 'none';

      overlay.classList.add('abierta');
      sonidoTrato('apertura');
      setTimeout(() => { if (overlay.isConnected) sonidoTrato(esAlto ? 'bueno' : 'malo'); }, 260);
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
