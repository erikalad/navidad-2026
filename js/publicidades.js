// ===================================================
//  ESPACIOS PUBLICITARIOS (tanda comercial estilo tele)
//  En la portada, cada hora. También al salir de un juego y
//  entre un juego y el siguiente (Terminamos → tanda → presentación).
//  Nunca mientras hay un juego, la presentación o la bolsa abiertos.
//
//  Cada tanda es un pequeño bloque de tele:
//    1. cortina + placa "Tanda comercial" del programa
//    2. el aviso, en tres escenas (marca, beneficios, cierre)
//    3. cortina + placa "Ya volvemos" con el juego que sigue
//  Las medidas van en em (la letra crece con el alto de la
//  pantalla) y las animaciones usan transform y opacity.
//
//  Para revisar un aviso sin jugar: ?tanda=<id>&siguiente=<slug>
//  y, para dejarlo quieto en un momento, &congelar=<segundos>.
// ===================================================

const INTERVALO_TANDA_SEG = 60 * 60; // 1 hora entre tandas

// Tiempos de la tanda (ms)
const TANDA_INTRO_MS = 2800;   // placa "Tanda comercial"
const TANDA_SPOT_MS = 11600;   // el aviso
const TANDA_VUELTA_MS = 2600;  // placa "Ya volvemos"
const TANDA_ESCENA_2 = 4100;   // dentro del aviso: beneficios
const TANDA_ESCENA_3 = 8100;   // dentro del aviso: cierre de marca
const TANDA_CORTINA_MEDIO = 380; // cuando la cortina tapa toda la pantalla

const SPOTS_TV = [
  {
    id: 'mercadolibre',
    marca: 'Mercado Libre',
    badge: 'Envío gratis hoy',
    titular: 'Lo mejor de estas fiestas está llegando',
    subtitulo: 'Comprá hoy, recibilo antes de brindar. Cuotas sin interés en miles de productos.',
    puntos: ['Llega antes del brindis', 'Cuotas sin interés', 'Devolución gratis'],
    remate: 'Codo a codo con vos',
    cta: 'mercadolibre.com.ar',
    voz: 'Espacio publicitario. En estas fiestas, los mejores regalos llegan hoy mismo a tu puerta. Mercado Libre, codo a codo con vos.',
    visual: `
      <div class="ml-arte">
        <svg class="ml-ruta" viewBox="0 0 400 400" aria-hidden="true">
          <path d="M30 360 C 130 360, 90 220, 200 230 S 330 120, 360 50" />
        </svg>
        <span class="ml-pin"><i></i></span>
        <div class="ml-estelas" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="ml-caja">
          <span class="ml-tapa"></span>
          <span class="ml-frente"><b class="ml-cinta-v"></b><b class="ml-cinta-h"></b></span>
          <span class="ml-mono"><i></i><i></i></span>
        </div>
        <span class="ml-sello">Llega hoy</span>
      </div>`,
  },
  {
    id: 'cocacola',
    marca: 'Coca-Cola',
    badge: 'Edición Navidad',
    titular: 'Destapá la magia de compartir',
    subtitulo: 'Nada reúne a la familia como una mesa llena de risas y una Coca-Cola bien fría.',
    puntos: ['Bien fría', 'Para toda la mesa', 'Edición Navidad'],
    remate: 'Magia de verdad',
    cta: 'Destapá la magia',
    voz: 'Espacio publicitario. Cuando la familia se junta, pasa algo único. Destapá la magia de compartir. Coca-Cola, magia de verdad.',
    visual: `
      <div class="coca-arte">
        <svg class="coca-cinta" viewBox="0 0 400 400" aria-hidden="true">
          <path d="M-20 300 C 80 220, 160 360, 250 250 S 360 120, 430 150" />
        </svg>
        <div class="coca-lata" aria-hidden="true">
          <svg viewBox="0 0 80 150">
            <defs>
              <linearGradient id="coca-lata-rojo" x1="0" x2="1">
                <stop offset="0" stop-color="#8f000b" /><stop offset="0.22" stop-color="#e30613" /><stop offset="0.42" stop-color="#ff5a63" />
                <stop offset="0.6" stop-color="#e30613" /><stop offset="1" stop-color="#7a0009" />
              </linearGradient>
              <linearGradient id="coca-lata-metal" x1="0" x2="1">
                <stop offset="0" stop-color="#8d939b" /><stop offset="0.4" stop-color="#f4f6f8" /><stop offset="1" stop-color="#7b818a" />
              </linearGradient>
            </defs>
            <path d="M10 16 Q10 8 18 7 H62 Q70 8 70 16 Z" fill="url(#coca-lata-metal)" />
            <rect x="6" y="15" width="68" height="120" rx="7" fill="url(#coca-lata-rojo)" />
            <path d="M8 132 H72 Q72 144 62 145 H18 Q8 144 8 132 Z" fill="url(#coca-lata-metal)" />
            <path d="M6 96 C 26 82, 46 112, 74 92 V104 C 46 124, 26 94, 6 108 Z" fill="#fff" />
            <text x="40" y="74" text-anchor="middle" class="coca-logo coca-logo-lata" transform="rotate(-6 40 70)">Coca-Cola</text>
            <rect x="16" y="20" width="6" height="108" rx="3" fill="rgba(255,255,255,0.28)" />
          </svg>
        </div>
        <div class="coca-botella">
          <span class="coca-tapita"></span>
          <svg viewBox="0 0 120 300" aria-hidden="true">
            <defs>
              <clipPath id="coca-clip"><path d="M47 14 H73 V26 C73 50 76 60 82 76 C90 96 96 108 94 128 C92 146 84 152 84 166 C84 182 98 192 98 214 C98 236 88 244 88 256 C88 270 96 276 96 284 Q96 292 86 292 H34 Q24 292 24 284 C24 276 32 270 32 256 C32 244 22 236 22 214 C22 192 36 182 36 166 C36 152 28 146 26 128 C24 108 30 96 38 76 C44 60 47 50 47 26 Z" /></clipPath>
              <linearGradient id="coca-liq" x1="0" x2="1">
                <stop offset="0" stop-color="#120502" /><stop offset="0.35" stop-color="#3b1709" /><stop offset="0.55" stop-color="#5a2410" /><stop offset="1" stop-color="#0d0301" />
              </linearGradient>
            </defs>
            <path class="coca-vidrio" d="M47 14 H73 V26 C73 50 76 60 82 76 C90 96 96 108 94 128 C92 146 84 152 84 166 C84 182 98 192 98 214 C98 236 88 244 88 256 C88 270 96 276 96 284 Q96 292 86 292 H34 Q24 292 24 284 C24 276 32 270 32 256 C32 244 22 236 22 214 C22 192 36 182 36 166 C36 152 28 146 26 128 C24 108 30 96 38 76 C44 60 47 50 47 26 Z" />
            <g clip-path="url(#coca-clip)">
              <rect x="0" y="58" width="120" height="250" fill="url(#coca-liq)" />
              <rect x="0" y="52" width="120" height="8" fill="rgba(214,170,120,0.55)" />
              <circle class="coca-b" cx="40" cy="270" r="3" /><circle class="coca-b" cx="62" cy="280" r="2" />
              <circle class="coca-b" cx="80" cy="265" r="2.5" /><circle class="coca-b" cx="52" cy="285" r="1.8" />
              <circle class="coca-b" cx="70" cy="275" r="3.2" /><circle class="coca-b" cx="34" cy="282" r="2" />
              <rect x="0" y="188" width="120" height="54" fill="#e30613" />
              <path d="M0 230 C 30 218, 60 244, 120 224 V233 C 60 253, 30 226, 0 239 Z" fill="#fff" />
              <text x="60" y="219" text-anchor="middle" class="coca-logo coca-logo-botella" transform="rotate(-5 60 214)">Coca-Cola</text>
              <path class="coca-brillo" d="M33 92 C 28 110 30 124 34 140 L 38 140 C 35 124 33 110 37 92 Z" />
              <path class="coca-brillo" d="M33 150 C 31 160 32 170 36 182 L 40 182 C 36 170 35 160 37 150 Z" />
              <path class="coca-brillo" d="M33 246 C 31 256 33 266 36 276 L 40 276 C 37 266 35 256 37 246 Z" />
            </g>
          </svg>
        </div>
        <div class="coca-burbujas" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <div class="coca-destellos" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      </div>`,
  },
  {
    id: 'volkswagen',
    marca: 'Volkswagen',
    badge: 'Nueva generación',
    titular: 'El camino hacia cada abrazo',
    subtitulo: 'Diseño, potencia y tecnología alemana para disfrutar cada kilómetro en familia.',
    puntos: ['Tecnología alemana', 'Asistente de manejo', 'Lugar para toda la familia'],
    remate: 'Subite a tu próximo destino',
    cta: 'volkswagen.com.ar',
    voz: 'Espacio publicitario. Tecnología alemana pensada para llegar a cada abrazo. Subite a tu próximo destino. Volkswagen.',
    visual: `
      <div class="vw-arte">
        <div class="vw-luna"></div>
        <div class="vw-ciudad" aria-hidden="true"><i></i><i></i></div>
        <div class="vw-ruta"><i></i></div>
        <div class="vw-auto">
          <span class="vw-haz"></span>
          <svg viewBox="0 0 320 140" aria-hidden="true">
            <!-- Trompa larga y parabrisas inclinado a la derecha: el auto mira hacia donde avanza -->
            <g transform="translate(324 0) scale(-1 1)">
              <path class="vw-carro" d="M20 95 Q18 72 40 68 L95 62 Q120 32 150 28 L215 26 Q245 26 262 58 L292 66 Q305 70 304 92 L304 100 Q304 106 298 106 H26 Q20 106 20 100 Z" />
              <path class="vw-vidrio" d="M108 62 Q128 38 152 35 L200 34 L200 62 Z" />
              <path class="vw-vidrio" d="M208 34 L222 34 Q244 36 254 60 L208 62 Z" />
            </g>
            <path class="vw-linea" d="M28 84 H284" />
            <rect class="vw-faro" x="284" y="76" width="16" height="7" rx="3" />
            <rect class="vw-stop" x="20" y="74" width="8" height="9" rx="2" />
            <g class="vw-rueda" style="transform-origin:80px 106px"><circle cx="80" cy="106" r="22" /><circle class="vw-llanta" cx="80" cy="106" r="11" /><path class="vw-rayo" d="M80 95 V117 M69 106 H91" /></g>
            <g class="vw-rueda" style="transform-origin:250px 106px"><circle cx="250" cy="106" r="22" /><circle class="vw-llanta" cx="250" cy="106" r="11" /><path class="vw-rayo" d="M250 95 V117 M239 106 H261" /></g>
          </svg>
        </div>
        <div class="vw-nieve" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      </div>`,
  },
  {
    id: 'apple',
    marca: 'Apple',
    badge: 'Diseño en titanio',
    titular: 'Creado para momentos inolvidables.',
    subtitulo: 'Más potencia. Más brillo. Una nueva forma de capturar cada recuerdo.',
    puntos: ['Diseño en titanio', 'Cámara para cada recuerdo', 'Batería para toda la noche'],
    remate: 'Pensá diferente.',
    cta: 'apple.com/la',
    voz: 'Espacio publicitario. Diseñado con precisión extraordinaria para capturar cada recuerdo en familia. Apple. Pensá diferente.',
    visual: `
      <div class="ap-arte">
        <div class="ap-halo" aria-hidden="true"></div>
        <div class="ap-tel">
          <div class="ap-pantalla">
            <span class="ap-isla"></span>
            <span class="ap-fecha">miércoles 24 de diciembre</span>
            <span class="ap-hora">23:59</span>
            <span class="ap-aviso"><i></i>Familia · ¡Ya casi es Navidad!</span>
          </div>
          <span class="ap-reflejo"></span>
        </div>
      </div>`,
  },
  {
    id: 'gadnic',
    marca: 'Gadnic',
    badge: 'Tecnología para tu casa',
    titular: 'Innovación todos los días',
    subtitulo: 'Audio, hogar inteligente y gadgets pensados para hacer tu vida más simple.',
    puntos: ['Sonido envolvente', 'Hogar inteligente', 'Garantía oficial'],
    remate: 'Tecnología que te acompaña',
    cta: 'gadnic.com.ar',
    voz: 'Espacio publicitario. Innovación, sonido y tecnología inteligente para disfrutar en casa todos los días. Gadnic, tecnología que te acompaña.',
    visual: `
      <div class="gd-arte">
        <div class="gd-ondas" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <div class="gd-parlante">
          <span class="gd-aro"></span>
          <span class="gd-rejilla"></span>
          <span class="gd-logo">GADNIC</span>
        </div>
        <div class="gd-eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <div class="gd-notas" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></div>
      </div>`,
  },
];

const PublicidadesTV = (() => {
  let cola = [];
  let activa = false;
  let timerAuto = null;
  let faltanSegs = INTERVALO_TANDA_SEG;
  let tanda = null; // { overlay, timers, cuenta, teclas, audio, fin }

  const ICO = n => (typeof icono === 'function' ? icono(n) : '');
  const txt = s => (typeof esc === 'function' ? esc(s) : String(s));

  // Una palabra = un bloque que no se corta; cada letra entra por separado.
  function letras(texto, desde = 0) {
    let i = desde;
    return texto.split(' ').map(palabra =>
      `<span class="tl-palabra">${[...palabra].map(c => `<span class="tl" style="--i:${i++}">${txt(c)}</span>`).join('')}</span>`
    ).join(' ');
  }
  function palabras(texto) {
    return texto.split(' ').map((p, i) => `<span class="tp" style="--i:${i}">${txt(p)}</span>`).join(' ');
  }

  function actualizarContadorCab() {
    const el = document.getElementById('pub-prox-tiempo');
    if (!el) return;
    const m = Math.floor(faltanSegs / 60);
    const s = String(faltanSegs % 60).padStart(2, '0');
    el.textContent = `${m}:${s}`;
  }

  function siguienteSpot() {
    if (!cola.length) {
      cola = typeof mezclar === 'function' ? mezclar(SPOTS_TV) : [...SPOTS_TV];
    }
    return cola.shift();
  }

  // ---------- Sonido: un solo contexto por tanda ----------
  function crearAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      const ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.85, ctx.currentTime);
      master.connect(ctx.destination);
      return { ctx, master, musica: null, loop: null };
    } catch (_) { return null; }
  }

  function nota(a, freq, start, dur, type = 'triangle', vol = 0.25, destino) {
    const { ctx } = a;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, start);
    g.gain.setValueAtTime(0.0008, start);
    g.gain.exponentialRampToValueAtTime(vol, start + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0008, start + dur);
    o.connect(g);
    g.connect(destino || a.master);
    o.start(start);
    o.stop(start + dur + 0.02);
  }

  // Barrido de aire para cada cortina
  function whoosh(a) {
    if (!a) return;
    try {
      const { ctx } = a;
      const dur = 0.75;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.Q.value = 1.4;
      const t = ctx.currentTime;
      f.frequency.setValueAtTime(260, t);
      f.frequency.exponentialRampToValueAtTime(3200, t + dur * 0.5);
      f.frequency.exponentialRampToValueAtTime(500, t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.32, t + dur * 0.45);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(f); f.connect(g); g.connect(a.master);
      src.start(t);
      src.stop(t + dur + 0.05);
    } catch (_) {}
  }

  // Cortina musical del programa: campanas que suben
  function sting(a, notas, paso = 0.11) {
    if (!a) return;
    try {
      const t = a.ctx.currentTime + 0.05;
      notas.forEach((f, i) => {
        nota(a, f, t + i * paso, 0.9, 'sine', 0.2);
        nota(a, f * 2, t + i * paso, 0.5, 'triangle', 0.05);
      });
    } catch (_) {}
  }

  // Estilos musicales por marca (cada compás se repite mientras dura el aviso)
  const ESTILOS = {
    // Pop comercial ágil y alegre
    mercadolibre: {
      acordes: [[261.6, 329.6, 392], [349.2, 440, 523.2], [392, 493.9, 587.3], [261.6, 329.6, 392]],
      melodia: [523.2, 659.2, 784, 659.2, 880, 784, 659.2, 587.3],
      tipoPad: 'sine', tipoMel: 'triangle', pasoMs: 220,
    },
    // Campanas navideñas cálidas y mágicas
    cocacola: {
      acordes: [[261.6, 329.6, 392, 493.9], [220, 261.6, 329.6, 392], [174.6, 220, 261.6, 349.2], [196, 246.9, 293.7, 392]],
      melodia: [784, 987.8, 1046.5, 784, 880, 1046.5, 1174.7, 987.8],
      tipoPad: 'sine', tipoMel: 'sine', pasoMs: 280,
    },
    // Cinemática / moderna con pulso grave
    volkswagen: {
      acordes: [[130.8, 196, 261.6], [146.8, 220, 293.7], [164.8, 246.9, 329.6], [130.8, 196, 261.6]],
      melodia: [261.6, 329.6, 392, 329.6, 293.7, 392, 440, 392],
      tipoPad: 'sawtooth', tipoMel: 'triangle', pasoMs: 260,
    },
    // Minimalista / elegante estilo keynote
    apple: {
      acordes: [[220, 329.6, 440], [174.6, 261.6, 349.2], [261.6, 392, 523.2], [196, 293.7, 392]],
      melodia: [659.2, 0, 523.2, 0, 587.3, 0, 440, 0],
      tipoPad: 'sine', tipoMel: 'sine', pasoMs: 360,
    },
    // Tech / electrónica suave
    gadnic: {
      acordes: [[174.6, 261.6, 349.2], [196, 293.7, 392], [220, 329.6, 440], [196, 293.7, 392]],
      melodia: [440, 523.2, 659.2, 523.2, 587.3, 698.5, 880, 698.5],
      tipoPad: 'triangle', tipoMel: 'square', pasoMs: 200,
    },
  };

  function iniciarMusicaSpot(a, spot) {
    if (!a) return;
    detenerMusicaSpot(a);
    try {
      const { ctx } = a;
      const musica = ctx.createGain();
      musica.gain.setValueAtTime(0.001, ctx.currentTime);
      musica.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.65);
      musica.connect(a.master);
      a.musica = musica;
      const est = ESTILOS[spot.id] || ESTILOS.mercadolibre;
      let paso = 0;
      const tick = () => {
        if (a.musica !== musica) return;
        const t = ctx.currentTime;
        if (paso % 4 === 0) {
          const idx = Math.floor(paso / 4) % est.acordes.length;
          const padVol = est.tipoPad === 'sawtooth' ? 0.06 : 0.14;
          est.acordes[idx].forEach(f => nota(a, f, t, (est.pasoMs * 4) / 1000, est.tipoPad, padVol, musica));
        }
        const fMel = est.melodia[paso % est.melodia.length];
        if (fMel > 0) {
          const melVol = est.tipoMel === 'square' ? 0.07 : 0.18;
          nota(a, fMel, t, (est.pasoMs * 1.4) / 1000, est.tipoMel, melVol, musica);
        }
        paso++;
      };
      tick();
      a.loop = setInterval(tick, est.pasoMs);
    } catch (_) {}
  }

  function detenerMusicaSpot(a) {
    if (!a) return;
    if (a.loop) { clearInterval(a.loop); a.loop = null; }
    if (a.musica) {
      try {
        const now = a.ctx.currentTime;
        a.musica.gain.cancelScheduledValues(now);
        a.musica.gain.setValueAtTime(a.musica.gain.value || 1, now);
        a.musica.gain.linearRampToValueAtTime(0.0001, now + 0.5);
      } catch (_) {}
      a.musica = null;
    }
  }

  function cerrarAudio(a) {
    if (!a) return;
    detenerMusicaSpot(a);
    try {
      const now = a.ctx.currentTime;
      a.master.gain.cancelScheduledValues(now);
      a.master.gain.setValueAtTime(a.master.gain.value || 0.85, now);
      a.master.gain.linearRampToValueAtTime(0.0001, now + 0.45);
      setTimeout(() => { try { a.ctx.close(); } catch (_) {} }, 520);
    } catch (_) {}
  }

  function callarVoz() {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  // ---------- Armado de la tanda ----------
  function htmlVuelta(opciones) {
    const sig = opciones && opciones.siguiente;
    if (sig) {
      return `
        <span class="tv2-kicker">Sigue</span>
        <div class="tv2-juego" style="--acento:${txt(sig.acento || '#f7c948')}">
          <span class="tv2-ico">${ICO(sig.icono || 'sparkles')}</span>
          <strong>${txt(sig.titulo)}</strong>
        </div>`;
    }
    if (opciones && opciones.cierre) {
      return `
        <span class="tv2-kicker">Sigue</span>
        <div class="tv2-juego"><span class="tv2-ico">${ICO('trophy')}</span><strong>El gran cierre</strong></div>`;
    }
    return `
      <span class="tv2-kicker">De vuelta en</span>
      <div class="tv2-juego"><span class="tv2-ico">${ICO('tree-pine')}</span><strong>Juegos de Navidad</strong></div>`;
  }

  function armar(spot, opciones, totalMs) {
    const overlay = document.createElement('div');
    overlay.className = `tanda tema-${spot.id} fase-intro`;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', `Tanda publicitaria: ${spot.marca}`);
    overlay.style.setProperty('--tanda-total', `${totalMs}ms`);
    overlay.innerHTML = `
      <div class="tanda-fondo"><i></i><i></i></div>

      <section class="tanda-intro" aria-hidden="true">
        <span class="ti-logo">${ICO('tv')}</span>
        <span class="ti-kicker">Juegos de Navidad</span>
        <h2 class="ti-titulo">${letras('TANDA COMERCIAL')}</h2>
        <span class="ti-linea"></span>
        <p class="ti-sub">Ya volvemos con más juegos</p>
      </section>

      <section class="tanda-spot esc-0">
        <div class="sp-luces" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="sp-arte">${spot.visual}</div>
        <div class="sp-texto">
          <div class="sp-e1">
            <span class="sp-badge">${txt(spot.badge)}</span>
            <h2 class="sp-marca">${letras(spot.marca)}</h2>
            <p class="sp-titular">${palabras(spot.titular)}</p>
          </div>
          <div class="sp-e2">
            <span class="sp-eyebrow">${txt(spot.marca)}</span>
            <p class="sp-sub">${txt(spot.subtitulo)}</p>
            <ul class="sp-puntos">
              ${(spot.puntos || []).map((p, i) => `<li style="--i:${i}"><span class="sp-check">${ICO('check')}</span>${txt(p)}</li>`).join('')}
            </ul>
          </div>
        </div>
        <div class="sp-final">
          <h2 class="sp-final-marca"><span>${txt(spot.marca)}</span></h2>
          <p class="sp-remate">${txt(spot.remate || spot.titular)}</p>
          <span class="sp-cta">${txt(spot.cta)}</span>
        </div>
      </section>

      <section class="tanda-vuelta" aria-hidden="true">
        <h2 class="tv2-titulo">${letras('YA VOLVEMOS')}</h2>
        <span class="ti-linea"></span>
        ${htmlVuelta(opciones)}
      </section>

      <header class="tanda-top">
        <span class="tanda-chip"><i></i>Publicidad</span>
        <span class="tanda-quien">Tanda comercial · <b>${txt(spot.marca)}</b></span>
        <div class="tanda-der">
          <span class="tanda-vuelve">Volvemos en</span>
          <span class="tanda-anillo">
            <svg viewBox="0 0 36 36" aria-hidden="true"><circle class="ta-pista" cx="18" cy="18" r="16" /><circle class="ta-avance" cx="18" cy="18" r="16" /></svg>
            <strong id="pub-cuenta">${Math.ceil(totalMs / 1000)}</strong>
          </span>
          <button type="button" class="tanda-saltar" id="pub-saltar">Saltar ${ICO('skip-forward')}</button>
        </div>
      </header>

      <div class="tanda-mosca">${ICO('tree-pine')}<span>Juegos de Navidad</span></div>
      <div class="tanda-progreso"><span></span></div>
      <div class="tanda-cortina" data-tono="show"><i></i><i></i><i></i></div>`;
    return overlay;
  }

  function barrer(overlay, tono) {
    const c = overlay.querySelector('.tanda-cortina');
    if (!c) return;
    c.dataset.tono = tono;
    c.classList.remove('barre');
    void c.offsetWidth; // reinicia la animación
    c.classList.add('barre');
  }

  function cerrar() {
    if (!activa || !tanda) return;
    activa = false;
    const t = tanda;
    tanda = null;
    t.timers.forEach(clearTimeout);
    if (t.cuenta) clearInterval(t.cuenta);
    if (t.teclas) window.removeEventListener('keydown', t.teclas, true);
    cerrarAudio(t.audio);
    callarVoz();
    if (t.overlay) {
      t.overlay.classList.add('tanda-saliendo');
      setTimeout(() => t.overlay.remove(), 420);
    }
  }

  function enPortada() {
    return !document.querySelector('.bienvenida, .cine-root, .bolsa-root, .barra-juego, .noche-placa, .noche-pausa, .pj-root');
  }

  // spotElegido: un spot de SPOTS_TV o null (el que sigue en la ronda)
  // alCerrar: se llama al terminar o al saltar
  // opciones: { siguiente: juego de JUEGOS, cierre: true si después viene el final de la noche }
  function mostrar(spotElegido, alCerrar, opciones = {}) {
    if (activa || !enPortada()) {
      if (typeof alCerrar === 'function') alCerrar();
      return;
    }
    activa = true;
    const spot = spotElegido || siguienteSpot();
    const totalMs = TANDA_INTRO_MS + TANDA_SPOT_MS + TANDA_VUELTA_MS;
    const overlay = armar(spot, opciones || {}, totalMs);
    document.body.appendChild(overlay);

    const t = { overlay, timers: [], cuenta: null, teclas: null, audio: crearAudio() };
    tanda = t;
    const despues = (ms, fn) => t.timers.push(setTimeout(() => { if (tanda === t) fn(); }, ms));
    const spotEl = overlay.querySelector('.tanda-spot');
    const escena = n => { spotEl.className = `tanda-spot esc-${n}`; };

    let cerrado = false;
    const fin = () => {
      if (cerrado) return;
      cerrado = true;
      cerrar();
      if (typeof alCerrar === 'function') setTimeout(alCerrar, 440);
    };
    overlay.querySelector('#pub-saltar').onclick = fin;
    t.teclas = e => {
      if (e.key === 'Escape' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        e.stopPropagation();
        fin();
      }
    };
    window.addEventListener('keydown', t.teclas, true);

    // 1. Placa del programa
    barrer(overlay, 'show');
    whoosh(t.audio);
    despues(TANDA_CORTINA_MEDIO, () => {
      overlay.classList.add('arranco');
      sting(t.audio, [784, 1046.5, 1318.5, 1568]);
    });

    // 2. El aviso
    const inicioSpot = TANDA_INTRO_MS;
    despues(inicioSpot - TANDA_CORTINA_MEDIO, () => { barrer(overlay, 'marca'); whoosh(t.audio); });
    despues(inicioSpot, () => {
      overlay.classList.replace('fase-intro', 'fase-spot');
      escena(1);
      iniciarMusicaSpot(t.audio, spot);
      if ('speechSynthesis' in window && typeof hablar === 'function') {
        try {
          callarVoz();
          const u = hablar(spot.voz, { rate: 0.98 });
          if (u) despues(450, () => window.speechSynthesis.speak(u));
        } catch (_) {}
      }
    });
    despues(inicioSpot + TANDA_ESCENA_2, () => escena(2));
    despues(inicioSpot + TANDA_ESCENA_3, () => escena(3));

    // 3. Ya volvemos
    const inicioVuelta = inicioSpot + TANDA_SPOT_MS;
    despues(inicioVuelta - TANDA_CORTINA_MEDIO, () => { barrer(overlay, 'show'); whoosh(t.audio); detenerMusicaSpot(t.audio); });
    despues(inicioVuelta, () => {
      overlay.classList.replace('fase-spot', 'fase-vuelta');
      sting(t.audio, [1046.5, 784, 1046.5, 1568], 0.13);
    });
    despues(totalMs, fin);

    // Cuenta regresiva de toda la tanda
    let restantes = Math.ceil(totalMs / 1000);
    t.cuenta = setInterval(() => {
      restantes = Math.max(0, restantes - 1);
      const el = overlay.querySelector('#pub-cuenta');
      if (el) el.textContent = String(Math.max(1, restantes));
    }, 1000);
  }

  // Solo para revisar diseños: deja la tanda quieta en el momento pedido.
  function congelar() {
    if (!tanda) return;
    tanda.timers.forEach(clearTimeout);
    tanda.timers = [];
    if (tanda.cuenta) clearInterval(tanda.cuenta);
    detenerMusicaSpot(tanda.audio);
    callarVoz();
    try { document.getAnimations().forEach(a => a.pause()); } catch (_) {}
  }

  function modoRevision() {
    let q;
    try { q = new URLSearchParams(location.search); } catch (_) { return; }
    const id = q.get('tanda');
    if (!id) return;
    document.getElementById('bienvenida')?.remove();
    const spot = SPOTS_TV.find(s => s.id === id) || null;
    const slug = q.get('siguiente');
    const siguiente = slug && typeof JUEGOS !== 'undefined' ? JUEGOS.find(j => j.slug === slug) : null;
    setTimeout(() => mostrar(spot, null, { siguiente }), 300);
    const seg = parseFloat(q.get('congelar'));
    if (seg >= 0) setTimeout(congelar, 300 + seg * 1000);
  }

  function iniciar() {
    faltanSegs = INTERVALO_TANDA_SEG;

    // Contador regresivo: 1 tick por segundo. Se pausa mientras hay una tanda en pantalla.
    if (timerAuto) clearInterval(timerAuto);
    timerAuto = setInterval(() => {
      if (activa || !enPortada()) return;
      faltanSegs--;
      if (faltanSegs <= 0) {
        faltanSegs = INTERVALO_TANDA_SEG;
        mostrar();
      }
      actualizarContadorCab();
    }, 1000);

    const cab = document.querySelector('.cabecera');
    if (cab && !document.getElementById('pub-prox')) {
      const prox = document.createElement('div');
      prox.id = 'pub-prox';
      prox.className = 'pub-prox';
      prox.title = 'Tiempo para el próximo espacio publicitario';
      prox.innerHTML = `${ICO('tv')}<span>Próxima tanda</span><strong id="pub-prox-tiempo">--:--</strong>`;
      cab.insertBefore(prox, cab.querySelector('#marcador'));
    }
    actualizarContadorCab();
    modoRevision();
  }

  function alSalirDeJuego() {
    mostrar(null, null, {});
  }

  return { iniciar, mostrar, alSalirDeJuego, cerrar };
})();

window.addEventListener('DOMContentLoaded', () => PublicidadesTV.iniciar());
