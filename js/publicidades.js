// ===================================================
//  ESPACIOS PUBLICITARIOS (estilo tanda de TV Telefe)
//  Aparecen en pantalla completa cada 15 minutos con
//  animaciones, jingle musical y voz en off en español.
// ===================================================

const INTERVALO_TANDA_SEG = 60 * 60; // 1 hora entre tandas

const SPOTS_TV = [
  {
    id: 'mercadolibre',
    marca: 'Mercado Libre',
    clase: 'pub-ml',
    badge: 'Envío gratis hoy',
    titular: 'Lo mejor de estas fiestas está llegando',
    subtitulo: 'Comprá hoy, recibilo antes de brindar. Cuotas sin interés en miles de productos.',
    cta: 'mercadolibre.com.ar',
    voz: 'Espacio publicitario. En estas fiestas, los mejores regalos llegan hoy mismo a tu puerta. Mercado Libre, codo a codo con vos.',
    notas: [523, 659, 784, 1046],
    duracionMs: 11500,
    visual: `
      <div class="pub-ml-escena">
        <div class="pub-ml-circulo">
          <span class="pub-ml-manos">ML</span>
        </div>
        <div class="pub-ml-rayas"><span></span><span></span><span></span></div>
      </div>`,
  },
  {
    id: 'cocacola',
    marca: 'Coca-Cola',
    clase: 'pub-coca',
    badge: 'Edición Navidad',
    titular: 'Destapá la magia de compartir',
    subtitulo: 'Nada reúne a la familia como una mesa llena de risas y una Coca-Cola bien fría.',
    cta: 'Magia de verdad',
    voz: 'Espacio publicitario. Cuando la familia se junta, pasa algo único. Destapá la magia de compartir. Coca-Cola, magia de verdad.',
    notas: [392, 494, 587, 784, 988],
    duracionMs: 11500,
    visual: `
      <div class="pub-coca-burbujas" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
        <span></span><span></span><span></span><span></span>
      </div>
      <div class="pub-coca-ribbon"></div>`,
  },
  {
    id: 'volkswagen',
    marca: 'Volkswagen',
    clase: 'pub-vw',
    badge: 'Nueva generación',
    titular: 'El camino hacia cada abrazo',
    subtitulo: 'Diseño, potencia y tecnología alemana para disfrutar cada kilómetro en familia.',
    cta: 'volkswagen.com.ar',
    voz: 'Espacio publicitario. Tecnología alemana pensada para llegar a cada abrazo. Subite a tu próximo destino. Volkswagen.',
    notas: [262, 330, 392, 523],
    duracionMs: 11500,
    visual: `
      <div class="pub-vw-escena">
        <div class="pub-vw-logo">VW</div>
        <div class="pub-vw-faros"><span></span><span></span></div>
      </div>`,
  },
  {
    id: 'apple',
    marca: 'Apple',
    clase: 'pub-apple',
    badge: 'Diseño en titanio',
    titular: 'Creado para momentos inolvidables.',
    subtitulo: 'Más potencia. Más brillo. Una nueva forma de capturar cada recuerdo.',
    cta: 'apple.com/la',
    voz: 'Espacio publicitario. Diseñado con precisión extraordinaria para capturar cada recuerdo en familia. Apple. Pensá diferente.',
    notas: [440, 554, 659, 880],
    duracionMs: 11500,
    visual: `
      <div class="pub-apple-halo" aria-hidden="true"></div>
      <div class="pub-apple-anillo"></div>`,
  },
  {
    id: 'gadnic',
    marca: 'Gadnic',
    clase: 'pub-gadnic',
    badge: 'Tecnología para tu casa',
    titular: 'Innovación todos los días',
    subtitulo: 'Audio, hogar inteligente y gadgets pensados para hacer tu vida más simple.',
    cta: 'gadnic.com.ar',
    voz: 'Espacio publicitario. Innovación, sonido y tecnología inteligente para disfrutar en casa todos los días. Gadnic, tecnología que te acompaña.',
    notas: [349, 440, 523, 698],
    duracionMs: 11500,
    visual: `
      <div class="pub-gadnic-ondas" aria-hidden="true">
        <span></span><span></span><span></span>
      </div>
      <div class="pub-gadnic-chip">GADNIC</div>`,
  },
];

const PublicidadesTV = (() => {
  let cola = [];
  let activa = false;
  let timerAuto = null;
  let timerFin = null;
  let timerCuenta = null;
  let faltanSegs = INTERVALO_TANDA_SEG;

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

  let musicaCtx = null;
  let musicaMaster = null;
  let musicaLoopId = null;

  function detenerMusicaSpot() {
    if (musicaLoopId) { clearInterval(musicaLoopId); musicaLoopId = null; }
    if (musicaCtx && musicaMaster) {
      try {
        const now = musicaCtx.currentTime;
        musicaMaster.gain.cancelScheduledValues(now);
        musicaMaster.gain.setValueAtTime(musicaMaster.gain.value || 0.9, now);
        musicaMaster.gain.linearRampToValueAtTime(0.0001, now + 0.5);
        const ctxRef = musicaCtx;
        setTimeout(() => { try { ctxRef.close(); } catch (_) {} }, 560);
      } catch (_) {}
    }
    musicaCtx = null;
    musicaMaster = null;
  }

  function iniciarMusicaSpot(spot) {
    detenerMusicaSpot();
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 0.65);
      master.connect(ctx.destination);
      musicaCtx = ctx;
      musicaMaster = master;

      // Helper para tocar una nota suave
      const nota = (freq, start, dur, type = 'triangle', vol = 0.25) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.0008, start);
        g.gain.exponentialRampToValueAtTime(vol, start + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0008, start + dur);
        o.connect(g);
        g.connect(master);
        o.start(start);
        o.stop(start + dur + 0.02);
      };

      // Estilos musicales por marca (cada compás dura 1.6s y se repite mientras dura el aviso)
      const estilos = {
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

      const est = estilos[spot.id] || estilos.mercadolibre;
      let paso = 0;

      const tick = () => {
        if (!musicaCtx || musicaCtx !== ctx) return;
        const t = ctx.currentTime;
        const idxAcorde = Math.floor(paso / 4) % est.acordes.length;
        if (paso % 4 === 0) {
          const padVol = est.tipoPad === 'sawtooth' ? 0.06 : 0.14;
          est.acordes[idxAcorde].forEach(f => nota(f, t, (est.pasoMs * 4) / 1000, est.tipoPad, padVol));
        }
        const fMel = est.melodia[paso % est.melodia.length];
        if (fMel > 0) {
          const melVol = est.tipoMel === 'square' ? 0.07 : 0.18;
          nota(fMel, t, (est.pasoMs * 1.4) / 1000, est.tipoMel, melVol);
        }
        paso++;
      };

      tick();
      musicaLoopId = setInterval(tick, est.pasoMs);
    } catch (_) {}
  }

  function cerrar(overlay) {
    if (!activa) return;
    activa = false;
    detenerMusicaSpot();
    if (timerFin) { clearTimeout(timerFin); timerFin = null; }
    if (timerCuenta) { clearInterval(timerCuenta); timerCuenta = null; }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    if (overlay) {
      overlay.classList.add('pub-saliendo');
      setTimeout(() => overlay.remove(), 350);
    }
  }

  function mostrar(spotElegido) {
    if (activa) return;
    activa = true;
    const spot = spotElegido || siguienteSpot();
    const segsTotales = Math.round(spot.duracionMs / 1000);
    let restantes = segsTotales;

    const overlay = document.createElement('div');
    overlay.className = `pub-overlay ${spot.clase}`;
    overlay.innerHTML = `
      <div class="pub-barra-progreso"><span style="animation-duration:${spot.duracionMs}ms"></span></div>
      <div class="pub-top">
        <span class="pub-tag-tv"><span class="pub-punto"></span> Espacio publicitario</span>
        <div class="pub-top-der">
          <span class="pub-cuenta" id="pub-cuenta">Volvemos en ${restantes}s</span>
          <button type="button" class="pub-saltar" id="pub-saltar">Saltar</button>
        </div>
      </div>

      <div class="pub-escenario">
        <div class="pub-visual">${spot.visual}</div>
        <div class="pub-texto">
          <span class="pub-badge">${esc(spot.badge)}</span>
          <h2 class="pub-marca">${esc(spot.marca)}</h2>
          <p class="pub-titular">${esc(spot.titular)}</p>
          <p class="pub-sub">${esc(spot.subtitulo)}</p>
          <div class="pub-cta">${esc(spot.cta)}</div>
        </div>
      </div>

      <div class="pub-pie">
        <span>Transmisión en vivo · Juegos de Navidad</span>
      </div>`;

    document.body.appendChild(overlay);

    iniciarMusicaSpot(spot);

    // Voz en off en español (usa el helper hablar() de app.js)
    if ('speechSynthesis' in window && typeof hablar === 'function') {
      try {
        window.speechSynthesis.cancel();
        const u = hablar(spot.voz, { rate: 0.98, pitch: 1.02 });
        if (u) setTimeout(() => { if (activa) window.speechSynthesis.speak(u); }, 420);
      } catch (_) {}
    }

    overlay.querySelector('#pub-saltar').onclick = () => cerrar(overlay);

    timerCuenta = setInterval(() => {
      restantes--;
      const el = overlay.querySelector('#pub-cuenta');
      if (el && restantes > 0) el.textContent = `Volvemos en ${restantes}s`;
    }, 1000);

    timerFin = setTimeout(() => cerrar(overlay), spot.duracionMs);
  }

  function iniciar() {
    faltanSegs = INTERVALO_TANDA_SEG;

    // Contador regresivo: 1 tick por segundo. Se pausa mientras hay una tanda en pantalla.
    if (timerAuto) clearInterval(timerAuto);
    timerAuto = setInterval(() => {
      if (activa) return;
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
      prox.innerHTML = `${typeof icono === 'function' ? icono('tv') : ''}<span>Próxima tanda</span><strong id="pub-prox-tiempo">--:--</strong>`;
      cab.insertBefore(prox, cab.querySelector('#marcador'));
    }
    actualizarContadorCab();

    // Botón discreto en la cabecera para probar la tanda cuando quieran
    if (cab && !document.getElementById('btn-tanda-tv')) {
      const btn = document.createElement('button');
      btn.id = 'btn-tanda-tv';
      btn.type = 'button';
      btn.className = 'btn btn-fantasma pub-btn-cab';
      btn.title = 'Ver un espacio publicitario ahora';
      btn.innerHTML = `${typeof icono === 'function' ? icono('tv') : ''} Tanda`;
      btn.onclick = () => mostrar();
      const marcador = cab.querySelector('#marcador');
      if (marcador) cab.insertBefore(btn, marcador);
      else cab.appendChild(btn);
    }
  }

  return { iniciar, mostrar };
})();

window.addEventListener('DOMContentLoaded', () => PublicidadesTV.iniciar());
