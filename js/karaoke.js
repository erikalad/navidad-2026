// ===================================================
//  LA VOZ ARGENTINA — KARAOKE EN VIVO (EDICIÓN ESTUDIO)
//  Escenario 3D, luces, tiras LED, 4 sillones realistas,
//  YouTube + análisis real de tonos (Web Audio) + letra
// ===================================================

const JURADOS_VOZ = [
  {
    id: 'lali',
    nombre: 'LALI',
    sub: 'TEAM LALI',
    umbral: 42,
    pelo: '#2b1b17',
    ropa: '#d946ef',
    accesorio: 'mic',
    frasesBien: ['¡Me volaste la peluca!', '¡Qué actitud, por favor!', '¡Te quiero en mi team YA!'],
    frasesMal: ['Mmm… ojo con el aire ahí', 'Te faltó un poquito de fuego'],
  },
  {
    id: 'sole',
    nombre: 'LA SOLE',
    sub: 'TEAM SOLE',
    umbral: 58,
    pelo: '#4a2511',
    ropa: '#b91c1c',
    accesorio: 'sombrero',
    frasesBien: ['¡Revoleá el poncho!', '¡Qué potencia en esa voz!', '¡Piel de gallina!'],
    frasesMal: ['Cuidá la afinación en los agudos', 'Le faltó garra, che'],
  },
  {
    id: 'miranda',
    nombre: 'MIRANDA!',
    sub: 'TEAM MIRANDA',
    umbral: 72,
    pelo: '#111827',
    ropa: '#06b6d4',
    accesorio: 'lentes',
    frasesBien: ['¡Es un melodrama perfecto!', '¡Puro brillo pop!', '¡Sos una estrella!'],
    frasesMal: ['Un poco corrido el tono, amor', 'Más afinación, menos drama'],
  },
  {
    id: 'luckra',
    nombre: 'LUCK RA',
    sub: 'TEAM LUCK RA',
    umbral: 85,
    pelo: '#1e3a8a',
    ropa: '#f59e0b',
    accesorio: 'gorra',
    frasesBien: ['¡Fuaaa, terrible voz!', '¡Ganador de la noche!', '¡Un diez redondo!'],
    frasesMal: ['Casi casi, metele un poco más', 'Ahí patinó un poquito'],
  },
];

const DIFICULTAD_VOZ = {
  facil: {
    nombre: 'Fácil',
    desc: 'Jurados buena onda',
    umbrales: [32, 46, 58, 70],
    centsBien: 36,
    centsOk: 50,
    sube: 0.36,
    baja: 0.10,
    silencioBaja: 0.04,
  },
  medio: {
    nombre: 'Medio',
    desc: 'Nivel TV',
    umbrales: [42, 58, 72, 85],
    centsBien: 28,
    centsOk: 42,
    sube: 0.28,
    baja: 0.18,
    silencioBaja: 0.08,
  },
  dificil: {
    nombre: 'Difícil',
    desc: 'Súper exigentes',
    umbrales: [55, 70, 82, 92],
    centsBien: 18,
    centsOk: 30,
    sube: 0.22,
    baja: 0.30,
    silencioBaja: 0.14,
  },
};

const JUGADORES_KARAOKE = (typeof ELENCO !== 'undefined' && ELENCO.length)
  ? ELENCO.map(p => p.nombre)
  : ['Dylan', 'Erika', 'Angie', 'Gatu', 'Seba', 'Cami', 'Sofi', 'Luchi'];

const NOTAS_ES = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];

function svgSillonEspalda(j) {
  return `
    <svg class="sillon-svg" viewBox="0 0 180 210" aria-hidden="true">
      <defs>
        <linearGradient id="cueroBack-${j.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#dc2626"/>
          <stop offset="50%" stop-color="#991b1b"/>
          <stop offset="100%" stop-color="#450a0a"/>
        </linearGradient>
        <linearGradient id="cromo-${j.id}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#9ca3af"/>
          <stop offset="45%" stop-color="#f9fafb"/>
          <stop offset="100%" stop-color="#6b7280"/>
        </linearGradient>
      </defs>
      <!-- Base giratoria metálica -->
      <ellipse cx="90" cy="195" rx="52" ry="10" fill="#111" opacity="0.7"/>
      <rect x="78" y="164" width="24" height="30" rx="4" fill="url(#cromo-${j.id})"/>
      <ellipse cx="90" cy="192" rx="42" ry="7" fill="url(#cromo-${j.id})"/>
      <!-- Marco cromado curvo del respaldo -->
      <path d="M32 162 L24 44 Q24 14 90 14 Q156 14 156 44 L148 162 Z" fill="url(#cromo-${j.id})"/>
      <!-- Respaldo rojo cuero -->
      <path d="M38 158 L32 46 Q32 22 90 22 Q148 22 148 46 L142 158 Z" fill="url(#cueroBack-${j.id})"/>
      <!-- Costuras / paneles del respaldo -->
      <path d="M58 26 L56 154 M122 26 L124 154" stroke="#450a0a" stroke-width="2" opacity="0.5"/>
      <path d="M36 90 Q90 98 144 90" stroke="#450a0a" stroke-width="2" fill="none" opacity="0.45"/>
      <!-- Logo discreto La Voz atrás -->
      <circle cx="90" cy="64" r="22" fill="#000" opacity="0.28"/>
      <text x="90" y="61" text-anchor="middle" fill="#fca5a5" font-size="9" font-weight="900" letter-spacing="1.5">LA VOZ</text>
      <text x="90" y="73" text-anchor="middle" fill="#ffffff" font-size="8" font-weight="800" opacity="0.85">${j.nombre}</text>
      <!-- Apoyabrazos laterales vistos de atrás -->
      <rect x="14" y="102" width="18" height="58" rx="9" fill="url(#cueroBack-${j.id})" stroke="#fca5a5" stroke-opacity="0.25"/>
      <rect x="148" y="102" width="18" height="58" rx="9" fill="url(#cueroBack-${j.id})" stroke="#fca5a5" stroke-opacity="0.25"/>
    </svg>`;
}

function svgSillonFrente(j) {
  let extra = '';
  if (j.accesorio === 'sombrero') {
    extra = `<ellipse cx="90" cy="54" rx="28" ry="6" fill="#292524"/><path d="M72 54 Q90 32 108 54 Z" fill="#44403c"/>`;
  } else if (j.accesorio === 'lentes') {
    extra = `<rect x="74" y="66" width="13" height="7" rx="3" fill="#06b6d4" stroke="#fff" stroke-width="1.2"/><rect x="93" y="66" width="13" height="7" rx="3" fill="#06b6d4" stroke="#fff" stroke-width="1.2"/><line x1="87" y1="69" x2="93" y2="69" stroke="#fff" stroke-width="1.2"/>`;
  } else if (j.accesorio === 'gorra') {
    extra = `<path d="M70 60 Q90 42 110 60 Z" fill="#1d4ed8"/><rect x="82" y="57" width="32" height="5" rx="2.5" fill="#1e40af"/>`;
  } else {
    extra = `<circle cx="114" cy="70" r="4" fill="#fbbf24"/>`;
  }

  return `
    <svg class="sillon-svg" viewBox="0 0 180 210" aria-hidden="true">
      <defs>
        <linearGradient id="cueroFront-${j.id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ef4444"/>
          <stop offset="60%" stop-color="#b91c1c"/>
          <stop offset="100%" stop-color="#7f1d1d"/>
        </linearGradient>
        <linearGradient id="cromoF-${j.id}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#9ca3af"/>
          <stop offset="50%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#6b7280"/>
        </linearGradient>
      </defs>
      <!-- Base cromada -->
      <ellipse cx="90" cy="195" rx="52" ry="10" fill="#000" opacity="0.65"/>
      <rect x="78" y="164" width="24" height="30" rx="4" fill="url(#cromoF-${j.id})"/>
      <ellipse cx="90" cy="192" rx="42" ry="7" fill="url(#cromoF-${j.id})"/>
      <!-- Respaldo alto acolchado -->
      <path d="M32 158 L26 42 Q26 14 90 14 Q154 14 154 42 L148 158 Z" fill="url(#cromoF-${j.id})"/>
      <path d="M38 154 L33 44 Q33 22 90 22 Q147 22 147 44 L142 154 Z" fill="url(#cueroFront-${j.id})"/>
      <!-- Coach sentado -->
      <ellipse cx="90" cy="70" rx="18" ry="20" fill="#f5cba7"/>
      <path d="M72 68 Q72 48 90 48 Q108 48 108 68 Q100 56 90 56 Q80 56 72 68 Z" fill="${j.pelo}"/>
      <!-- Sonrisa -->
      <path d="M83 77 Q90 84 97 77" stroke="#7c2d12" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <circle cx="83" cy="69" r="2" fill="#1f2937"/>
      <circle cx="97" cy="69" r="2" fill="#1f2937"/>
      ${extra}
      <!-- Torso del coach -->
      <path d="M58 140 Q60 96 90 96 Q120 96 122 140 Z" fill="${j.ropa}"/>
      <!-- Asiento -->
      <rect x="34" y="132" width="112" height="32" rx="12" fill="url(#cueroFront-${j.id})" stroke="#fca5a5" stroke-opacity="0.35"/>
      <!-- Apoyabrazos + botón rojo -->
      <rect x="14" y="104" width="26" height="58" rx="12" fill="url(#cueroFront-${j.id})" stroke="#fde68a" stroke-opacity="0.4"/>
      <rect x="140" y="104" width="26" height="58" rx="12" fill="url(#cueroFront-${j.id})" stroke="#fde68a" stroke-opacity="0.4"/>
      <!-- Botón iluminado en el apoyabrazos -->
      <circle cx="90" cy="148" r="11" fill="#ffffff" opacity="0.9"/>
      <circle cx="90" cy="148" r="8" fill="#ef4444"/>
    </svg>`;
}

function extraerIdYoutube(entrada) {
  const s = String(entrada || '').trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : '';
}

let _corrPitch = new Float32Array(0);

function detectarPitch(buf, sampleRate) {
  const SIZE = buf.length;
  let rms = 0;
  for (let i = 0; i < SIZE; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / SIZE);
  if (rms < 0.005) return { hz: -1, rms, claridad: 0 };

  let r1 = 0, r2 = SIZE - 1;
  const thres = 0.2;
  for (let i = 0; i < SIZE / 2; i++) {
    if (Math.abs(buf[i]) < thres) { r1 = i; break; }
  }
  for (let i = 1; i < SIZE / 2; i++) {
    if (Math.abs(buf[SIZE - i]) < thres) { r2 = SIZE - i; break; }
  }
  // subarray no copia el audio (slice creaba un array nuevo en cada cuadro)
  const slice = buf.subarray(r1, r2);
  const len = slice.length;
  if (len < 32) return { hz: -1, rms, claridad: 0 };

  // Solo calculamos los desfasajes útiles: más allá de sampleRate/75 el tono
  // daría menos de 75 Hz y se descarta igual. Esto corta el cálculo a la mitad
  // y el buffer se reutiliza para no generar basura 60 veces por segundo.
  const maxLag = Math.min(len, Math.ceil(sampleRate / 75) + 2);
  if (_corrPitch.length < maxLag) _corrPitch = new Float32Array(maxLag);
  const c = _corrPitch;
  for (let i = 0; i < maxLag; i++) {
    let sum = 0;
    const lim = len - i;
    for (let j = 0; j < lim; j++) sum += slice[j] * slice[j + i];
    c[i] = sum;
  }

  let d = 0;
  while (d < maxLag - 1 && c[d] > c[d + 1]) d++;
  let maxval = -1, maxpos = -1;
  for (let i = d; i < maxLag; i++) {
    if (c[i] > maxval) { maxval = c[i]; maxpos = i; }
  }
  if (maxpos <= 0) return { hz: -1, rms, claridad: 0 };

  const hz = sampleRate / maxpos;
  // claridad 0..1: qué tan periódica es la señal (voz sostenida = alta; ruido/música compleja = baja)
  const claridad = c[0] > 0 ? maxval / c[0] : 0;
  if (hz < 75 || hz > 1100) return { hz: -1, rms, claridad: 0 };
  return { hz, rms, claridad };
}

function hzANota(hz) {
  const midi = 69 + 12 * Math.log2(hz / 440);
  const redondeado = Math.round(midi);
  const cents = Math.round((midi - redondeado) * 100);
  const nombre = NOTAS_ES[((redondeado % 12) + 12) % 12];
  const octava = Math.floor(redondeado / 12) - 1;
  return { nota: `${nombre}${octava}`, cents };
}

function sonarGiroSilla() {
  try {
    // Un solo contexto de audio compartido: crear uno nuevo por cada silla traba el audio
    const ctx = audioCompartido();
    if (!ctx) return;
    const ahora = ctx.currentTime;
    // Golpe grave de botón + acorde brillante de estudio
    [130.81, 261.63, 329.63, 392.0, 523.25].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, ahora + idx * 0.035);
      gain.gain.setValueAtTime(0.001, ahora + idx * 0.035);
      gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.18 : 0.12, ahora + idx * 0.035 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ahora + idx * 0.035 + 0.7);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ahora + idx * 0.035);
      osc.stop(ahora + idx * 0.035 + 0.75);
    });
  } catch {}
}

function juegoKaraoke(cont) {
  let ytUrl = '';
  let ytId = '';
  let letraRef = '';
  let palabrasRef = new Set();
  let frasesRef = [];      // [{ palabras: Set, acertadas: Set }]
  let fraseCursor = 0;     // por qué frase de la letra va el cantante
  let difKey = 'medio';

  // --- Estado del Torneo Individual 1 vs 1 ---
  let fase = 'setup'; // 'setup' | 'llave' | 'duelo' | 'campeon'
  let participantes = JUGADORES_KARAOKE.map(n => ({ nombre: n, activo: true }));
  let puntajesIndiv = {}; // { nombre: { total, mejor, rondas, sillas } }
  let rondas = [];        // [ [ { a, b, resA, resB, ganador } ] ]
  let rondaIdx = 0;
  let dueloIdx = 0;
  let turnoEnDuelo = 0;   // 0 = canta A, 1 = canta B, 2 = resultado del duelo
  let campeon = null;
  let listaTorneo = [];    // participantes del torneo
  let cantanteSolo = null; // en audiciones: quién canta solo ahora
  let auditionados = {};   // { nombre: resultado } de las audiciones

  function nombreRonda(cantDuelos) {
    if (cantDuelos === 1) return 'Gran final';
    if (cantDuelos === 2) return 'Semifinales';
    if (cantDuelos === 4) return 'Cuartos de final';
    return `Ronda de ${cantDuelos * 2}`;
  }

  function armarRonda(lista) {
    const mezclados = mezclar(lista);
    const duelos = [];
    for (let k = 0; k < mezclados.length; k += 2) {
      const a = mezclados[k];
      const b = mezclados[k + 1] || null;
      duelos.push({
        a,
        b,
        resA: null,
        resB: null,
        ganador: b ? null : a, // Si queda impar, pasa directo (BYE)
      });
    }
    return duelos;
  }

  function iniciarTorneo() {
    const elegidos = participantes.filter(p => p.activo).map(p => p.nombre);
    if (elegidos.length < 2) {
      avisar('Elegí al menos 2 participantes para armar el torneo');
      return;
    }
    if (Object.keys(auditionados).length > 0 && !confirm('¿Empezar un torneo nuevo? Se borran las audiciones ya cantadas.')) return;
    puntajesIndiv = {};
    elegidos.forEach(n => {
      puntajesIndiv[n] = { total: 0, mejor: 0, rondas: 0, sillas: 0 };
    });
    listaTorneo = elegidos;
    auditionados = {};
    cantanteSolo = null;
    rondas = [];
    rondaIdx = 0;
    dueloIdx = 0;
    turnoEnDuelo = 0;
    campeon = null;
    fase = 'audicion';
    render();
  }

  function armarLlaveDesdeAudiciones() {
    rondas = [armarRonda(listaTorneo)];
    rondaIdx = 0;
    dueloIdx = 0;
    turnoEnDuelo = 0;
    campeon = null;
    fase = 'llave';
    comentarioGlobal = '¡Llave armada por sorteo! Que empiecen los duelos.';
    render();
  }

  function abrirAudicion(nombre) {
    cantanteSolo = nombre;
    resetearEscenario();
    comentarioGlobal = `Turno de ${nombre} para cantar solo. Cargá su karaoke y tocá "Empezar a cantar".`;
    render();
  }

  function cantanteActual() {
    if (fase === 'audicion') return cantanteSolo || '';
    return jugadorActual();
  }

  function buscarProximoDueloPendiente() {
    const duelos = rondas[rondaIdx];
    const next = duelos.findIndex(d => !d.ganador);
    if (next >= 0) {
      dueloIdx = next;
      return true;
    }
    // Todos los duelos de esta ronda terminaron -> armar siguiente ronda o campeón
    const ganadores = duelos.map(d => d.ganador);
    if (ganadores.length === 1) {
      campeon = ganadores[0];
      fase = 'campeon';
      return false;
    }
    rondas.push(armarRonda(ganadores));
    rondaIdx++;
    dueloIdx = rondas[rondaIdx].findIndex(d => !d.ganador);
    return true;
  }

  function resetearEscenario() {
    limpiarAudio();
    cantando = false;
    finalizado = false;
    puntaje = 0;
    puntajeTono = 0;
    puntajeLetra = 0;
    notaActual = '—';
    centsActual = 0;
    centsSuave = 0;
    estadoTono = 'neutro';
    nivelVoz = 0;
    ultimoCantado = '';
    palabrasCantadas = 0;
    palabrasAcertadas = 0;
    palabrasUnicasAcertadas = new Set();
    girados.fill(false);
    comentarios.fill('');
    notasJurado.fill(null);
    resultadoFinal = null;
    primerGirado = -1;
    devolucionFinal = null;
    coachElegido = -1;
    hitosConfeti.clear();
  }

  function abrirDueloActual() {
    if (!buscarProximoDueloPendiente()) {
      render();
      return;
    }
    turnoEnDuelo = 0;
    resetearEscenario();
    const d = rondas[rondaIdx][dueloIdx];
    comentarioGlobal = `Turno de ${d.a}. Cargá su karaoke de YouTube y tocá "Empezar a cantar".`;
    fase = 'duelo';
    render();
  }

  function jugadorActual() {
    if (fase !== 'duelo') return '';
    const d = rondas[rondaIdx][dueloIdx];
    return turnoEnDuelo === 0 ? d.a : d.b;
  }

  let cantando = false;
  let enPausaInstrumental = false;
  let finalizado = false;
  let puntaje = 0;
  let puntajeTono = 0;
  let puntajeLetra = 0;
  let notaActual = '—';
  let centsActual = 0;
  let centsSuave = 0;
  let estadoTono = 'neutro'; // neutro | ok | bajo | alto
  let nivelVoz = 0;
  let ultimoCantado = '';
  let oidoParcial = '';    // lo que el micrófono va escuchando en este momento (en vivo)
  let palabrasSegmento = 0; // palabras ya contadas del fragmento de reconocimiento en curso
  let ultimaHzVoz = 0;      // última frecuencia aceptada como voz (para filtrar armónicos)
  let rechazosArmonicos = 0;

  // ---------- Registro de diagnóstico: qué escuchó el micrófono y cómo lo interpretó ----------
  let diag = null;
  function nuevoDiagnostico() {
    return {
      fecha: new Date().toISOString(),
      cancion: ytId || '',
      dificultad: difKey,
      duracionCancionSeg: duracionYt.seg || 0,
      t0: null,
      ultimaMuestra: 0,
      prevHzVoz: 0,
      cuadros: 0,
      cuadrosVoz: 0,
      cuadrosRmsBajo: 0,
      cuadrosSinTono: 0,
      cuadrosClaridadBaja: 0,
      saltosOctava: 0,
      saltosArmonicos: 0,
      parcialesRecibidos: 0,
      textosFinalesRecibidos: 0,
      textosDescartados: 0,
      textosUsados: [],
      muestras: []
    };
  }
  function segDiag(ts) {
    return diag && diag.t0 !== null ? Math.round((ts - diag.t0) / 1000) : 0;
  }
  function registrarCuadroDiag(ts, hz, rms, claridad, esVoz, umbral) {
    if (diag.t0 === null) diag.t0 = ts;
    diag.cuadros++;
    if (esVoz) {
      diag.cuadrosVoz++;
      if (diag.prevHzVoz > 0) {
        const r = hz / diag.prevHzVoz;
        if (Math.abs(r - 2) < 0.08 || Math.abs(r - 0.5) < 0.04) diag.saltosOctava++;
      }
      diag.prevHzVoz = hz;
    } else if (rms <= umbral) {
      diag.cuadrosRmsBajo++;
    } else if (hz <= 0) {
      diag.cuadrosSinTono++;
    } else {
      diag.cuadrosClaridadBaja++;
    }
    if (ts - diag.ultimaMuestra >= 1000) {
      diag.ultimaMuestra = ts;
      const datos = esVoz ? hzANota(hz) : null;
      diag.muestras.push({
        seg: segDiag(ts),
        voz: esVoz,
        hz: hz > 0 ? Math.round(hz) : null,
        nota: datos ? datos.nota : null,
        centavos: datos ? datos.cents : null,
        volumen: +rms.toFixed(3),
        umbral: +umbral.toFixed(3),
        claridad: +claridad.toFixed(2),
        tono: puntajeTono,
        letra: puntajeLetra,
        puntaje: Math.round(puntaje)
      });
    }
  }
  function cerrarDiagnostico() {
    if (!diag) return;
    const d = diag;
    const pct = n => (d.cuadros ? Math.round((n / d.cuadros) * 100) : 0);
    const m = evaluarMetricaReal();
    d.resumen = {
      'Voz detectada (% del tiempo)': pct(d.cuadrosVoz),
      'Silencio o volumen bajo (%)': pct(d.cuadrosRmsBajo),
      'Ruido sin tono claro (%)': pct(d.cuadrosSinTono),
      'Tono poco claro, descartado (%)': pct(d.cuadrosClaridadBaja),
      'Posibles saltos de octava': d.saltosOctava,
      'Armónicos descartados (salto 3x)': d.saltosArmonicos,
      'Desvío promedio de afinación (centavos, + = agudo)': Math.round(m.promCents),
      'Notas afinadas sobre voz detectada (%)': d.cuadrosVoz ? Math.round((samplesAfinados / Math.max(1, samplesTotales)) * 100) : 0,
      'Rango cantado (semitonos)': m.semitonos,
      'Volumen promedio': +m.promRms.toFixed(3),
      'Textos reconocidos y usados': d.textosUsados.length,
      'Textos descartados (fuera de ventana)': d.textosDescartados,
      'Puntaje final mostrado': Math.round(puntaje)
    };
    const lecturas = [];
    if (pct(d.cuadrosVoz) < 30) lecturas.push('Poca voz detectada: el micrófono capta poco volumen o hay mucho ruido o música. Acercate al micro o bajá la música.');
    if (d.saltosOctava > 15) lecturas.push('Muchos saltos de octava: el detector de tono se confunde y marca notas falsas.');
    if (Math.abs(m.promCents) > 20) lecturas.push(`Desvío promedio de ${Math.round(m.promCents)} centavos: puede ser que el tono esté sistemáticamente ${m.promCents > 0 ? 'alto' : 'bajo'} para la escala.`);
    if (m.palabrasCantadas < 10) lecturas.push('Casi no se reconoció texto: revisá el permiso del micrófono o escribí la letra en el karaoke.');
    d.lectura = lecturas.length ? lecturas : ['Sin alertas evidentes: revisá las muestras por segundo.'];
    window.__diagnosticoKaraoke = d;
    console.log('📋 Diagnóstico karaoke', d.resumen, d.lectura);
    try { console.table(d.muestras); } catch (_) { /* consola sin tabla */ }
  }
  function copiarDiagnostico() {
    if (!window.__diagnosticoKaraoke) { avisar('Todavía no hay diagnóstico. Cantá una canción primero.'); return; }
    const texto = JSON.stringify(window.__diagnosticoKaraoke, null, 2);
    const ok = () => avisar('Diagnóstico copiado. Pegalo en el chat.');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(ok, () => avisar('No se pudo copiar. Revisá la consola (F12)'));
    } else {
      console.log(texto);
      avisar('Copiar no disponible. El diagnóstico está en la consola (F12).');
    }
  }
  let palabrasCantadas = 0;
  let palabrasAcertadas = 0;
  let palabrasUnicasAcertadas = new Set();
  let segsActivosCanto = 0;
  let inicioCantoTs = 0;
  let ultimoTickTs = 0;
  let noiseFloor = 0.01;   // nivel de ruido/música de fondo que se va aprendiendo
  let ultimaVozTs = 0;     // último momento en que se detectó voz real
  let comentarioGlobal = 'Estás en el escenario. Cargá un karaoke de YouTube, tocá "Empezar a cantar" y hacé girar las 4 sillas.';

  const girados = JURADOS_VOZ.map(() => false);
  const comentarios = JURADOS_VOZ.map(() => '');
  const notasJurado = JURADOS_VOZ.map(() => null); // 1..10 al terminar actuación
  let resultadoFinal = null; // puntaje total de la actuación (se muestra al terminar)
  let primerGirado = -1;     // índice del jurado que se dio vuelta primero
  let devolucionFinal = null; // { juradoIdx, texto, giroPrimero }
  let coachElegido = -1;      // como en el programa: si giran varias sillas, el que cantó elige su coach
  const hitosConfeti = new Set(); // hitos (50, 75, 90) que ya tiraron confeti

  // Barra de la derecha: puntaje combinado, como el tablero del programa.
  // Afinación hasta 40 pts, letra hasta 20 pts y cada silla que se da vuelta suma 10 (4 sillas = 40).
  const PESO_AFIN = 0.4;
  const PESO_LETRA = 0.2;
  const PTS_SILLA = 10;
  function partesBarra() {
    const afin = Math.max(0, Math.min(100, puntaje)) * PESO_AFIN;
    const letra = Math.max(0, Math.min(100, puntajeLetra)) * PESO_LETRA;
    const sillas = girados.filter(Boolean).length * PTS_SILLA;
    return { afin, letra, sillas, total: Math.min(100, Math.round(afin + letra + sillas)) };
  }
  function leyendaBarra() {
    const n = girados.filter(Boolean).length;
    return `<span class="voz-leyenda-fila"><i class="voz-dot d-afin"></i>Afinación <b>${Math.round(puntaje)}%</b></span>`
      + `<span class="voz-leyenda-fila"><i class="voz-dot d-letra"></i>Letra <b>${puntajeLetra}%</b></span>`
      + `<span class="voz-leyenda-fila"><i class="voz-dot d-sillas"></i>Sillas <b>${n}/4</b></span>`;
  }
  let _leyendaActual = '';
  function actualizarBarraDOM() {
    const b = partesBarra();
    const elScore = cont.querySelector('#voz-score-num');
    const barra = cont.querySelector('.voz-barra-pro');
    fijarTexto(elScore, `${b.total}%`);
    if (elScore) fijarClase(elScore, `voz-score-grande ${nivelBarra(b.total)}`);
    if (barra) {
      const lista = barra.classList;
      ['nivel-1', 'nivel-2', 'nivel-3', 'nivel-4'].forEach(c => lista.toggle(c, c === nivelBarra(b.total)));
    }
    const seg = (id, bottom, h) => {
      const el = cont.querySelector(id);
      if (!el) return;
      fijarEstilo(el, 'bottom', `${Math.round(bottom * 10) / 10}%`);
      fijarEstilo(el, 'height', `${Math.round(h * 10) / 10}%`);
    };
    seg('#voz-seg-afin', 0, b.afin);
    seg('#voz-seg-letra', b.afin, b.letra);
    seg('#voz-seg-sillas', b.afin + b.letra, b.sillas);
    const elMini = cont.querySelector('#voz-mini-resumen');
    const ley = leyendaBarra();
    if (elMini && ley !== _leyendaActual) { _leyendaActual = ley; elMini.innerHTML = ley; }
    [50, 75, 90].forEach(hito => {
      if (b.total >= hito && !hitosConfeti.has(hito)) {
        hitosConfeti.add(hito);
        lanzarConfeti(hito === 90 ? 60 : 34);
      }
    });
    return b;
  }

  // Cuando se da vuelta una silla: la barra se ilumina con el color del coach,
  // aparece "+10" y salen estrellitas alrededor de la barra.
  function festejoSillaEnBarra(idx) {
    const panel = cont.querySelector('.voz-panel-externo');
    const barra = cont.querySelector('.voz-barra-pro');
    if (!panel || !barra) return;
    const j = JURADOS_VOZ[idx];
    panel.style.setProperty('--coach', j.ropa);
    barra.classList.remove('sumo');
    void barra.offsetWidth;
    barra.classList.add('sumo');
    setTimeout(() => barra.classList.remove('sumo'), 1400);
    const rp = panel.getBoundingClientRect();
    const rb = barra.getBoundingClientRect();
    const total = partesBarra().total;
    const cx = rb.left - rp.left + rb.width / 2;
    const cy = rb.bottom - rp.top - rb.height * (total / 100);
    const suma = document.createElement('span');
    suma.className = 'voz-suma-silla';
    suma.textContent = `+${PTS_SILLA} ${j.nombre}`;
    suma.style.left = `${cx}px`;
    suma.style.top = `${cy}px`;
    panel.appendChild(suma);
    setTimeout(() => suma.remove(), 1800);
    const colores = ['#fde047', '#fbbf24', '#ffffff', j.ropa];
    for (let k = 0; k < 18; k++) {
      const e = document.createElement('span');
      e.className = 'voz-estrellita';
      e.textContent = '★';
      e.style.left = `${cx + (Math.random() - 0.5) * rb.width}px`;
      e.style.top = `${cy + (Math.random() - 0.5) * 40}px`;
      e.style.color = colores[k % colores.length];
      e.style.fontSize = `${0.7 + Math.random() * 0.9}rem`;
      e.style.setProperty('--dx', `${(Math.random() - 0.5) * 160}px`);
      e.style.setProperty('--dy', `${-30 - Math.random() * 110}px`);
      e.style.animationDelay = `${Math.random() * 0.25}s`;
      panel.appendChild(e);
      setTimeout(() => e.remove(), 1700);
    }
  }

  function nivelBarra(pct) {
    if (pct >= 90) return 'nivel-4';
    if (pct >= 70) return 'nivel-3';
    if (pct >= 40) return 'nivel-2';
    return 'nivel-1';
  }

  function lanzarConfeti(cantidad = 36) {
    const colores = ['#fbbf24', '#22c55e', '#38bdf8', '#f43f5e', '#a855f7', '#ffffff'];
    for (let k = 0; k < cantidad; k++) {
      const p = document.createElement('span');
      p.className = 'voz-confeti';
      p.style.left = (15 + Math.random() * 70) + 'vw';
      p.style.background = colores[k % colores.length];
      p.style.animationDuration = (1.2 + Math.random() * 1.1) + 's';
      p.style.animationDelay = (Math.random() * 0.25) + 's';
      p.style.setProperty('--dx', ((Math.random() - 0.5) * 180) + 'px');
      p.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 2600);
    }
  }

  let audioCtx = null;
  let mediaStream = null;
  let analyser = null;
  let rafId = null;
  let samplesAfinados = 0;
  let samplesTotales = 0;
  let ticksSilencio = 0;
  let totalTicks = 0;
  let totalTicksSilencio = 0;
  let sumaCents = 0;
  let sumaRms = 0;
  let picoRms = 0;
  let minHz = Infinity;
  let maxHz = 0;
  let notaMasAguda = '';
  let notasUnicas = new Set();
  let ultimoComentarioVivo = 0;
  let ultimoGiroTs = 0;
  let ultimoUi = 0;

  function limpiarAudio() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    if (mediaStream) { mediaStream.getTracks().forEach(t => t.stop()); mediaStream = null; }
    if (audioCtx) { try { audioCtx.close(); } catch {} audioCtx = null; }
    analyser = null;
    Microfono.detener();
  }

  // Al salir del karaoke (menú, otro juego, "Terminamos") se apaga TODO:
  // micrófono, análisis de tono y reproductor de YouTube. Antes esto apuntaba a una
  // lista que no existe (timersActivos), así que el micrófono y el análisis seguían
  // corriendo en segundo plano y se acumulaban cada vez que se volvía a entrar.
  // Pantalla completa del estudio: el contenedor del juego (no cambia con cada render)
  // tapa toda la ventana con una clase y además se pide la pantalla completa real.
  // Si el navegador no la deja, igual queda ocupando toda la ventana.
  let modoFs = false;
  function enPantallaCompleta() { return modoFs; }
  function fsReal() {
    const fs = document.fullscreenElement || document.webkitFullscreenElement;
    return Boolean(fs && fs === cont);
  }
  function pintarBotonFs() {
    cont.classList.toggle('voz-fs-activo', modoFs);
    const btn = cont.querySelector('#voz-fs-todo');
    if (btn) btn.innerHTML = `${icono(modoFs ? 'minimize' : 'maximize')}${modoFs ? 'Salir de pantalla completa' : 'Pantalla completa'}`;
  }
  function salirPantallaCompleta() {
    modoFs = false;
    if (fsReal()) {
      const salir = document.exitFullscreen || document.webkitExitFullscreen;
      if (salir) { try { const r = salir.call(document); if (r && r.catch) r.catch(() => {}); } catch { /* nada */ } }
    }
    pintarBotonFs();
  }
  function alternarPantallaCompleta() {
    if (modoFs) { salirPantallaCompleta(); return; }
    modoFs = true;
    pintarBotonFs();
    const pedir = cont.requestFullscreen || cont.webkitRequestFullscreen;
    if (pedir) {
      try { const r = pedir.call(cont); if (r && r.catch) r.catch(() => {}); } catch { /* queda ocupando la ventana */ }
    }
  }
  function alCambiarPantallaCompleta() {
    if (!cont.isConnected) { quitarEscuchasFs(); return; }
    // Si salieron de la pantalla completa real (Esc del navegador), salimos también del modo.
    if (modoFs && !document.fullscreenElement && !document.webkitFullscreenElement && cont.dataset.fsReal === '1') {
      cont.dataset.fsReal = '';
      salirPantallaCompleta();
      return;
    }
    if (fsReal()) cont.dataset.fsReal = '1';
  }
  function alTeclaFs(e) {
    if (!cont.isConnected) { quitarEscuchasFs(); return; }
    if (e.key === 'Escape' && modoFs && !fsReal()) salirPantallaCompleta();
  }
  function quitarEscuchasFs() {
    document.removeEventListener('fullscreenchange', alCambiarPantallaCompleta);
    document.removeEventListener('webkitfullscreenchange', alCambiarPantallaCompleta);
    document.removeEventListener('keydown', alTeclaFs);
  }
  document.addEventListener('fullscreenchange', alCambiarPantallaCompleta);
  document.addEventListener('webkitfullscreenchange', alCambiarPantallaCompleta);
  document.addEventListener('keydown', alTeclaFs);

  function salirDelKaraoke() {
    if (modoFs) { salirPantallaCompleta(); cont.classList.remove('voz-fs-activo'); }
    cantando = false;
    limpiarAudio();
    soltarReproductorYt();
  }
  if (typeof _temporizadores !== 'undefined') {
    // Sin corriendo(): la Pausa de la noche no lo toca, solo detenerTodos al salir
    _temporizadores.push({ pausar: salirDelKaraoke });
  }

  // Lo que reconoce el micrófono a veces difiere un poco de la letra (plural, una letra mal):
  // se lleva a la palabra de la letra más parecida, si hay una clara.
  let _equivalentes = new Map();
  function palabraDeLaLetra(w) {
    if (palabrasRef.has(w)) return w;
    if (_equivalentes.has(w)) return _equivalentes.get(w);
    let hallada = null;
    if (w.length >= 4 && typeof palabraCoincide100 === 'function') {
      for (const ref of palabrasRef) {
        if (palabraCoincide100(w, ref)) { hallada = ref; break; }
      }
    }
    _equivalentes.set(w, hallada);
    return hallada;
  }

  function prepararLetraRef(txt) {
    _equivalentes = new Map();
    letraRef = txt || '';
    const norm = typeof normalizar100 === 'function' ? normalizar100(letraRef) : letraRef.toLowerCase();
    palabrasRef = new Set(norm.split(/\s+/).filter(w => w.length >= 3));
    frasesRef = letraRef
      .split(/\r?\n/)
      .map(linea => {
        const ln = typeof normalizar100 === 'function' ? normalizar100(linea) : linea.toLowerCase();
        let pals = ln.split(/\s+/).filter(w => w.length >= 3);
        if (!pals.length) pals = ln.split(/\s+/).filter(w => w.length >= 2);
        return pals.length ? { palabras: new Set(pals), acertadas: new Set() } : null;
      })
      .filter(Boolean);
    fraseCursor = 0;
  }

  function resetearProgresoFrases() {
    frasesRef.forEach(f => f.acertadas.clear());
    fraseCursor = 0;
  }

  function evaluarMetricaReal() {
    const promCents = samplesTotales ? sumaCents / samplesTotales : 0;
    const promRms = samplesTotales ? sumaRms / samplesTotales : 0;
    const ratioSilencio = totalTicks ? totalTicksSilencio / totalTicks : 0;
    const semitonos = (maxHz > 0 && minHz < Infinity && maxHz > minHz)
      ? Math.round(12 * Math.log2(maxHz / minHz))
      : 0;
    return {
      tono: puntajeTono,
      letra: puntajeLetra,
      promCents,
      promRms,
      picoRms,
      ratioSilencio,
      semitonos,
      notasDistintas: notasUnicas.size,
      notaMasAguda,
      tieneRef: palabrasRef.size > 0,
      palabrasCantadas,
    };
  }

  // Comentario real según el perfil de cada jurado y las métricas medidas
  function comentarioRealJurado(idx, momento) {
    const m = evaluarMetricaReal();

    // 0: LALI -> Potencia, volumen, presencia y aire
    if (idx === 0) {
      if (momento === 'vivo' && enPausaInstrumental) return 'Disfrutando el instrumental…';
      if (momento === 'vivo' && ticksSilencio > 600) return 'Esperando que entre tu voz…';
      if (m.promRms > 0.11) return '¡Tremenda potencia vocal! Llenaste el estudio';
      if (m.promRms > 0.055) return `Buena proyección de voz (${m.tono}% afinado)`;
      if (samplesTotales < 15) return '¡Cuando entre la letra, cantá con todo!';
      return 'Cantaste un poco bajito, ¡soltá más volumen!';
    }

    // 1: LA SOLE -> Afinación real, si estuvo calado/alto y agudos
    if (idx === 1) {
      if (m.tono >= 78 && m.notaMasAguda) return `¡Afinadísimo (${m.tono}%)! Gran agudo en ${m.notaMasAguda}`;
      if (m.tono >= 72) return `¡Muy buena afinación! Clavaste el ${m.tono}%`;
      if (m.promCents < -14) return `Te quedaste un toque bajo de tono (${m.tono}%)`;
      if (m.promCents > 14) return `Te pasaste un poco arriba en el tono (${m.tono}%)`;
      if (m.tono < 50) return `Costó la afinación (${m.tono}%), ojo las notas`;
      return `Afinación pareja (${m.tono}%), ¡seguí empujando!`;
    }

    // 2: MIRANDA! -> Rango melódico, variedad de notas y dinámica
    if (idx === 2) {
      if (m.semitonos >= 10 && m.notasDistintas >= 7) {
        return `¡Qué rango! Recorriste ${m.notasDistintas} notas (${m.semitonos} semitonos)`;
      }
      if (m.notasDistintas >= 5) return `Lindos cambios de tono (${m.notasDistintas} notas distintas)`;
      if (samplesTotales > 25 && m.notasDistintas <= 3) return 'Quedó un poco plano, ¡jugá más con graves y agudos!';
      if (m.tono >= 75) return `¡Muy estable! Sostuviste bien la melodía (${m.tono}%)`;
      return 'Faltó un poco más de recorrido melódico';
    }

    // 3: LUCK RA -> Letra, fluidez y veredicto general
    if (m.tieneRef) {
      if (m.letra >= 75) return `¡Clavaste la letra (${m.letra}%) y ${m.tono}% de tono!`;
      if (m.letra >= 50) return `Seguiste bien la letra (${m.letra}%), algún detalle`;
      return `Te perdiste un poco con la letra (${m.letra}%)`;
    }
    if (m.palabrasCantadas >= 12 && m.tono >= 70) return `¡Cantaste de corrido y afinado (${m.tono}%)!`;
    if (m.palabrasCantadas < 4 && totalTicks > 120) return 'Escuché poca letra, ¡pronunciá más fuerte!';
    if (puntaje >= 80) return `¡Actuación redonda! ${Math.round(puntaje)}% general`;
    return `Bien metido (${Math.round(puntaje)}%), ¡un poco más de tono!`;
  }

  function girarJurado(idx) {
    if (girados[idx]) return;
    girados[idx] = true;
    if (primerGirado < 0) primerGirado = idx;
    const j = JURADOS_VOZ[idx];
    comentarios[idx] = comentarioRealJurado(idx, 'giro');
    sonarGiroSilla();
    if (girados.every(Boolean)) avisar('¡Se dieron vuelta las cuatro sillas! Ahora te toca elegir coach.');
    else avisar(`¡${j.nombre} se dio vuelta! "${comentarios[idx]}"`);
    actualizarSillasDOM();
    actualizarBarraDOM();
    festejoSillaEnBarra(idx);
  }

  function chequearJurados(ts) {
    // Las sillas solo pueden darse vuelta después de la mitad de la canción
    const durTotal = (duracionYt.id === ytId && duracionYt.seg > 0) ? duracionYt.seg : 90;
    const mitadCancion = durTotal * 0.5;
    let segsTranscurridos = inicioCantoTs ? (ts - inicioCantoTs) / 1000 : 0;
    try {
      if (ytPlayer && typeof ytPlayer.getCurrentTime === 'function') {
        const tYt = ytPlayer.getCurrentTime();
        if (tYt > 0) segsTranscurridos = Math.max(segsTranscurridos, tYt);
      }
    } catch {}
    // Cada jurado decide según SU propia nota, pero giran de a UNO (con al menos 7s de suspenso entre sillas)
    const notaMinimaGiro = difKey === 'facil' ? 6 : (difKey === 'dificil' ? 8 : 7);
    const puedeGirarOtro = ultimoGiroTs === 0 || (ts - ultimoGiroTs >= 7000);
    if (segsTranscurridos >= mitadCancion && segsActivosCanto >= 6 && puedeGirarOtro && ts - ultimaVozTs < 2000) {
      let mejorIdx = -1;
      let mejorNota = notaMinimaGiro - 1;
      JURADOS_VOZ.forEach((j, idx) => {
        if (girados[idx]) return;
        const n = notaRealJurado(idx);
        if (n >= notaMinimaGiro && n > mejorNota) {
          mejorNota = n;
          mejorIdx = idx;
        }
      });
      if (mejorIdx >= 0) {
        ultimoGiroTs = ts;
        girarJurado(mejorIdx);
      }
    }

    // Cada ~4s, un jurado evalúa en vivo lo que está pasando
    // Solo comentan mientras hay voz real sostenida (no al arrancar ni en silencios)
    if (ts - ultimoComentarioVivo > 4000 && segsActivosCanto >= 4 && ts - ultimaVozTs < 3000) {
      ultimoComentarioVivo = ts;
      const idx = Math.floor((ts / 3500) % JURADOS_VOZ.length);
      comentarios[idx] = comentarioRealJurado(idx, 'vivo');
    }
  }

  function duracionObjetivoCanto() {
    // En un karaoke real (especialmente baladas con intro, puentes y final), cantar toda la canción da ~28-40% de voz sostenida
    if (duracionYt.id === ytId && duracionYt.seg > 0) {
      return Math.max(12, Math.round(duracionYt.seg * 0.28));
    }
    return 35;
  }

  function recalcularLetraReal() {
    const objSegs = duracionObjetivoCanto();
    if (frasesRef.length > 0) {
      if (palabrasCantadas === 0) { puntajeLetra = 0; return; }
      // Cada frase cuenta según cuántas de sus palabras se cantaron (40%+ = frase completa).
      // Si son 10 frases y cantaste 1, marca ~10%; si cantaste 5, ~50%; las 10, 100%.
      let sumaFrases = 0;
      frasesRef.forEach(f => {
        const meta = Math.max(1, Math.ceil(f.palabras.size * 0.4));
        sumaFrases += Math.min(1, f.acertadas.size / meta);
      });
      puntajeLetra = Math.min(100, Math.round((sumaFrases / frasesRef.length) * 100));
    } else {
      // Sin letra pegada: escala contra la duración real de la canción (~0.9 palabras por segundo)
      const esperadas = Math.max(18, objSegs * 0.9);
      puntajeLetra = Math.min(100, Math.round((palabrasCantadas / esperadas) * 100));
    }
  }

  // Chrome manda el texto FINAL con mucha demora mientras se canta, pero los PARCIALES llegan en vivo.
  // Por eso contamos las palabras nuevas de cada parcial y, al cerrar el fragmento, solo las que falten.
  function onVozLetra(texto) {
    if (diag && texto) diag.textosFinalesRecibidos++;
    contarPalabrasNuevas(texto, true);
  }

  function contarPalabrasNuevas(texto, esFinal) {
    if (!cantando || enPausaInstrumental || !texto) return;
    // Solo cuenta lo reconocido si hubo voz real hace poco (evita contar la letra de la música)
    if (performance.now() - ultimaVozTs > 6000) {
      if (diag && esFinal) diag.textosDescartados++;
      return;
    }
    const norm = typeof normalizar100 === 'function' ? normalizar100(texto) : texto.toLowerCase();
    const palabras = norm.split(/\s+/).filter(w => w.length >= 2);
    // Si el texto se achicó de golpe, Chrome empezó un fragmento nuevo
    if (palabras.length < palabrasSegmento - 2) palabrasSegmento = 0;
    const nuevas = palabras.slice(palabrasSegmento);
    palabrasSegmento = esFinal ? 0 : palabras.length;
    if (diag && esFinal) diag.textosUsados.push({ seg: segDiag(performance.now()), texto });
    if (!nuevas.length) return;

    ultimoCantado = texto;
    palabrasCantadas += nuevas.length;
    if (frasesRef.length > 0) {
      let hits = 0;
      nuevas.forEach(dicha => {
        const w = palabraDeLaLetra(dicha) || dicha;
        if (palabrasRef.has(w)) {
          hits++;
          palabrasUnicasAcertadas.add(w);
        }
        // Buscamos desde donde va el cantante hacia adelante (sin trabar el cursor si Chrome se saltea agudos)
        const desde = Math.max(0, fraseCursor - 1);
        for (let i = desde; i < frasesRef.length; i++) {
          const f = frasesRef[i];
          if (f.palabras.has(w) && !f.acertadas.has(w)) {
            f.acertadas.add(w);
            const meta = Math.max(1, Math.ceil(f.palabras.size * 0.4));
            if (f.acertadas.size >= meta && i >= fraseCursor) {
              fraseCursor = Math.min(frasesRef.length - 1, i + 1);
            }
            break;
          }
        }
      });
      palabrasAcertadas += hits;
    }
    recalcularLetraReal();
    actualizarMedidoresDOM();
  }

  let arrancando = false; // evita que un doble clic abra dos micrófonos a la vez

  async function iniciarCanto() {
    if (cantando || arrancando) return;
    arrancando = true;
    try {
      await arrancarCanto();
    } finally {
      arrancando = false;
    }
  }

  async function arrancarCanto() {
    finalizado = false;
    samplesAfinados = 0;
    samplesTotales = 0;
    ticksSilencio = 0;
    totalTicks = 0;
    totalTicksSilencio = 0;
    sumaCents = 0;
    sumaRms = 0;
    picoRms = 0;
    minHz = Infinity;
    maxHz = 0;
    notaMasAguda = '';
    notasUnicas = new Set();
    ultimoComentarioVivo = 0;
    ultimoGiroTs = 0;
    palabrasCantadas = 0;
    palabrasAcertadas = 0;
    palabrasUnicasAcertadas = new Set();
    resetearProgresoFrases();
    segsActivosCanto = 0;
    inicioCantoTs = performance.now();
    ultimoTickTs = inicioCantoTs;
    noiseFloor = 0.01;
    ultimaVozTs = 0;
    enPausaInstrumental = false;
    puntaje = 0;
    puntajeTono = 0;
    puntajeLetra = 0;
    centsActual = 0;
    centsSuave = 0;
    estadoTono = 'neutro';
    ultimoCantado = '';
    oidoParcial = '';
    palabrasSegmento = 0;
    ultimaHzVoz = 0;
    rechazosArmonicos = 0;
    diag = nuevoDiagnostico();
    girados.fill(false);
    comentarios.fill('');
    notasJurado.fill(null);
    resultadoFinal = null;
    primerGirado = -1;
    devolucionFinal = null;
    coachElegido = -1;
    hitosConfeti.clear();

    try {
      // Cancelación de eco y ruido: ayuda a que no capte tanto la música del karaoke
      mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(mediaStream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
    } catch {
      limpiarAudio();
      avisar('No se pudo acceder al micrófono. Habilitalo en el navegador.');
      return;
    }
    // Si mientras se pedía el permiso del micrófono salieron del juego, no arrancamos nada
    if (!cont.isConnected) {
      limpiarAudio();
      return;
    }

    cantando = true;
    comentarioGlobal = '¡EN VIVO! Cantá mirando a las sillas y hacé que se den vuelta.';
    Microfono.iniciar(onVozLetra, () => {}, {
      interim: true,
      onParcial: t => {
        oidoParcial = t;
        if (diag) diag.parcialesRecibidos++;
        contarPalabrasNuevas(t, false);
      }
    });
    // Antes se redibujaba toda la pantalla, y eso recargaba el video de YouTube
    // (se cortaba o volvía al principio justo al empezar a cantar). Ahora solo se
    // cambian los botones y carteles, y el video sigue sonando.
    pasarAModoEnVivo();

    const buf = new Float32Array(analyser.fftSize);
    const freq = new Uint8Array(analyser.frequencyBinCount);
    const loop = (ts) => {
      if (!cantando || !analyser) return;
      const dt = Math.min(0.25, Math.max(0, (ts - ultimoTickTs) / 1000));
      ultimoTickTs = ts;
      if (enPausaInstrumental) {
        notaActual = '🎸';
        estadoTono = 'neutro';
        if (ts - ultimoUi > 120) {
          ultimoUi = ts;
          actualizarMedidoresDOM();
        }
        rafId = requestAnimationFrame(loop);
        return;
      }
      totalTicks++;
      analyser.getFloatTimeDomainData(buf);
      analyser.getByteFrequencyData(freq);
      const { hz, rms, claridad } = detectarPitch(buf, audioCtx.sampleRate);
      nivelVoz = Math.min(100, Math.round(rms * 420));

      // Compuerta de voz: solo cuenta lo que suena como voz sostenida y por encima del ruido/música de fondo
      // Voz = tono claro y volumen mínimo. El piso de ruido adaptativo se quitó porque
      // subía con las frases bajas y descartaba voz real (ver diagnóstico).
      // Umbral 0.014: ignora silencio/intro (0.001-0.006) y capta bien voz suave y fuerte (0.02-0.30)
      const umbralVoz = 0.014;
      let esVoz = hz > 0 && rms > umbralVoz && claridad > 0.76;
      // Filtro de armónicos: un salto de casi exactamente 3x (o 1/3) suele ser un error del detector
      if (esVoz && ultimaHzVoz > 0) {
        const r = hz / ultimaHzVoz;
        const esArmonico = (r > 2.8 && r < 3.2) || (r > 0.31 && r < 0.36);
        if (esArmonico && rechazosArmonicos < 4) {
          esVoz = false;
          rechazosArmonicos++;
          if (diag) diag.saltosArmonicos++;
        } else if (esVoz) {
          rechazosArmonicos = 0;
        }
      }
      if (esVoz) ultimaHzVoz = hz;
      if (!esVoz) noiseFloor = noiseFloor * 0.97 + rms * 0.03;
      if (esVoz) ultimaVozTs = ts;
      if (diag) registrarCuadroDiag(ts, hz, rms, claridad, esVoz, umbralVoz);

      if (esVoz) {
        ticksSilencio = 0;
        segsActivosCanto += dt;
        const { nota, cents } = hzANota(hz);
        notaActual = nota;
        centsActual = cents;
        samplesTotales++;
        sumaCents += cents;
        sumaRms += rms;
        if (rms > picoRms) picoRms = rms;
        if (hz < minHz) minHz = hz;
        if (hz > maxHz) { maxHz = hz; notaMasAguda = nota; }
        notasUnicas.add(nota);

        const cfg = DIFICULTAD_VOZ[difKey];
        centsSuave = centsSuave * 0.55 + cents * 0.45;
        const absCents = Math.abs(cents);
        if (absCents <= cfg.centsBien) {
          estadoTono = 'ok';
          samplesAfinados++;
        } else if (absCents <= cfg.centsOk) {
          estadoTono = cents < 0 ? 'bajo' : 'alto';
          samplesAfinados += 0.5;
        } else {
          estadoTono = cents < 0 ? 'bajo' : 'alto';
        }
        const ratioTono = samplesAfinados / Math.max(1, samplesTotales);
        const arranque = Math.min(1, samplesTotales / 30);
        puntajeTono = Math.round(ratioTono * arranque * 100);
        // Progreso real de canto: si cargó letra, combina frases reconocidas y tiempo de voz;
        // si NO cargó letra, toma solo afinación + tiempo cantado (sin depender de la letra).
        const progVoz = segsActivosCanto >= 2
          ? Math.min(1, segsActivosCanto / Math.max(12, duracionObjetivoCanto() * 0.8))
          : 0;
        const progreso = frasesRef.length > 0
          ? Math.max(puntajeLetra / 100, progVoz)
          : progVoz;
        const objetivo = puntajeTono * progreso;
        puntaje += (objetivo - puntaje) * (1 - Math.exp(-0.9 * dt));
        puntaje = Math.max(0, Math.min(100, puntaje));
      } else {
        // Silencio, instrumental o ruido: no suma ni resta, solo queda neutro
        ticksSilencio++;
        totalTicksSilencio++;
        if (ticksSilencio > 20) {
          notaActual = '—';
          centsActual = 0;
          centsSuave = 0;
          estadoTono = 'neutro';
        }
      }

      chequearJurados(ts);
      if (ts - ultimoUi > 80) {
        ultimoUi = ts;
        actualizarMedidoresDOM(freq);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
  }

  // Cambia solo lo que se ve distinto al empezar a cantar, sin tocar el video
  function pasarAModoEnVivo() {
    const estudio = cont.querySelector('.voz-estudio');
    if (!estudio) { render(); return; }
    estudio.classList.add('en-vivo');
    const pill = cont.querySelector('.voz-live-pill');
    if (pill) {
      pill.classList.add('on');
      pill.innerHTML = `${icono('radio')}En vivo · Audiciones a ciegas`;
    }
    cont.querySelectorAll('#voz-volver-lista, #voz-ver-llave, [data-dif]').forEach(b => { b.disabled = true; });
    const btnStart = cont.querySelector('#voz-start');
    if (btnStart) {
      const btnStop = document.createElement('button');
      btnStop.className = 'btn btn-peligro';
      btnStop.id = 'voz-stop';
      btnStop.innerHTML = `${icono('square')}Terminar`;
      btnStop.onclick = terminarCanto;
      btnStart.replaceWith(btnStop);
    }
  }

  function notaRealJurado(idx) {
    const m = evaluarMetricaReal();
    let score = 0; // 0..100
    if (idx === 0) {
      // Lali: potencia vocal + afinación
      const pot = Math.min(100, Math.round((m.promRms / 0.12) * 100));
      score = pot * 0.55 + m.tono * 0.45;
    } else if (idx === 1) {
      // La Sole: afinación exacta + bonus por agudos
      const bonusAgudo = m.notaMasAguda ? 6 : 0;
      score = Math.min(100, m.tono * 0.92 + bonusAgudo);
    } else if (idx === 2) {
      // Miranda!: rango melódico + estabilidad
      const rango = Math.min(100, Math.round((m.notasDistintas / 10) * 100));
      score = rango * 0.5 + m.tono * 0.5;
    } else {
      // Luck Ra: letra + puntaje general
      score = m.letra * 0.5 + puntaje * 0.5;
    }
    if (samplesTotales < 10) score = Math.min(score, 25);
    return Math.max(1, Math.min(10, Math.round(score / 10)));
  }

  function generarDevolucionDetallada(nombre) {
    const m = evaluarMetricaReal();
    const giroPrimero = primerGirado >= 0;
    let idx = primerGirado;
    if (idx < 0) {
      // Si nadie giró, habla el jurado que puso la nota más alta
      idx = 0;
      notasJurado.forEach((n, k) => { if ((n || 0) > (notasJurado[idx] || 0)) idx = k; });
    }
    const j = JURADOS_VOZ[idx];
    const partes = [];

    // Apertura con personalidad del jurado
    if (giroPrimero) {
      if (idx === 0) partes.push(`¡${nombre}! Fui la primera en darme vuelta porque me compraste con tu presencia.`);
      else if (idx === 1) partes.push(`¡${nombre}, qué lindo! Me di vuelta primero porque sentí mucha verdad en tu voz.`);
      else if (idx === 2) partes.push(`¡${nombre}! Nos dimos vuelta primero porque lo que hiciste con la melodía nos voló la cabeza.`);
      else partes.push(`¡${nombre}, crack! Fui el primero en apretar el botón porque le pusiste toda la onda.`);
    } else {
      partes.push(`${nombre}, esta vez no llegamos a girar, pero te quiero dar una devolución sincera.`);
    }

    // Análisis de afinación y tendencia
    if (m.tono >= 75) {
      partes.push(`Estuviste muy firme en la afinación (${m.tono}%).`);
    } else if (m.tono >= 45) {
      const tend = m.tendencia > 8 ? 'un poquito alto en algunas notas' : (m.tendencia < -8 ? 'apenas calado en algunos pasajes' : 'parejo pero con margen para ajustar');
      partes.push(`La afinación estuvo en ${m.tono}%, ${tend}.`);
    } else {
      partes.push(`Costó sostener la afinación (${m.tono}%), conviene arrancar más tranquilo y buscar bien la nota.`);
    }

    // Análisis de rango y agudos
    if (m.notasDistintas >= 10) {
      partes.push(`Recorriste un gran rango de ${m.notasDistintas} notas${m.notaMasAguda ? ` llegando hasta ${m.notaMasAguda}` : ''}.`);
    } else if (m.notaMasAguda) {
      partes.push(`Metiste un lindo agudo en ${m.notaMasAguda}.`);
    }

    // Análisis de volumen y letra
    if (m.promRms < 0.04) {
      partes.push(`Para la próxima, soltá un poco más de volumen y proyectá sin miedo.`);
    } else if (m.promRms >= 0.09) {
      partes.push(`Tuviste muy buena potencia vocal.`);
    }

    if (m.letra >= 70) {
      partes.push(`Seguiste muy bien la letra (${m.letra}%${ultimoCantado ? `, me encantó cuando cantaste “${ultimoCantado.slice(0, 48)}”` : ''}).`);
    } else if (palabrasCantadas > 0) {
      partes.push(`De letra llegaste al ${m.letra}% (${palabrasCantadas} palabras), así que metele más seguridad a las frases.`);
    }

    return { juradoIdx: idx, nombreJurado: j.nombre, giroPrimero, texto: partes.join(' ') };
  }

  function terminarCanto() {
    cantando = false;
    finalizado = true;
    limpiarAudio();
    cerrarDiagnostico();
    // Devolución final real y nota del 1 al 10 de los 4 jurados
    JURADOS_VOZ.forEach((_, idx) => {
      comentarios[idx] = comentarioRealJurado(idx, 'final');
      notasJurado[idx] = notaRealJurado(idx);
    });
    devolucionFinal = generarDevolucionDetallada(cantanteActual());
    const promedioNota = (notasJurado.reduce((a, b) => a + b, 0) / JURADOS_VOZ.length).toFixed(1);
    const cantGirados = girados.filter(Boolean).length;
    // Con una sola silla girada, entra directo a ese equipo
    if (cantGirados === 1) coachElegido = girados.indexOf(true);
    // Puntaje de performance (0 a 100): el mismo número que se vio en la barra durante el canto
    const ptsPerformance = partesBarra().total; // afinación + letra + sillas, lo mismo que marcó la barra
    const res = {
      puntos: ptsPerformance,
      nota: promedioNota,
      tono: puntajeTono,
      letra: puntajeLetra,
      sillas: cantGirados,
    };
    resultadoFinal = { ...res };

    const nombre = cantanteActual();
    const reg = puntajesIndiv[nombre] || { total: 0, mejor: 0, rondas: 0, sillas: 0 };
    reg.total += ptsPerformance;
    reg.mejor = Math.max(reg.mejor, ptsPerformance);
    reg.rondas += 1;
    reg.sillas += cantGirados;
    puntajesIndiv[nombre] = reg;
    if (typeof puntosParaElenco === 'function') {
      puntosParaElenco(nombre, Math.max(1, Math.round(ptsPerformance / 25)));
    }

    if (fase === 'audicion') {
      auditionados[nombre] = res;
      comentarioGlobal = `${nombre} sacó un ${promedioNota}/10 (${ptsPerformance} pts · ${cantGirados} sillas · ${puntajeTono}% tono · ${puntajeLetra}% letra).`;
      render();
      leerDevolucion();
      return;
    }

    const duelo = rondas[rondaIdx][dueloIdx];
    if (turnoEnDuelo === 0) {
      duelo.resA = res;
      comentarioGlobal = `${nombre} sacó un ${promedioNota}/10 (${ptsPerformance} pts · ${cantGirados} sillas · ${puntajeTono}% tono · ${puntajeLetra}% letra).`;
    } else {
      duelo.resB = res;
      // Determinar ganador del duelo 1 vs 1
      const a = duelo.resA;
      const b = duelo.resB;
      if (a.puntos > b.puntos) duelo.ganador = duelo.a;
      else if (b.puntos > a.puntos) duelo.ganador = duelo.b;
      else if (a.sillas !== b.sillas) duelo.ganador = a.sillas > b.sillas ? duelo.a : duelo.b;
      else if (a.tono !== b.tono) duelo.ganador = a.tono > b.tono ? duelo.a : duelo.b;
      else duelo.ganador = Math.random() < 0.5 ? duelo.a : duelo.b;

      turnoEnDuelo = 2;
      comentarioGlobal = `¡Ganó ${duelo.ganador} el duelo y pasa a la siguiente ronda!`;
      if (typeof Sonido100 !== 'undefined') Sonido100.victoria();
    }
    render();
    leerDevolucion();
  }

  // La devolución del jurado se lee sola al terminar (el botón la repite)
  function leerDevolucion() {
    if (!devolucionFinal || !('speechSynthesis' in window) || typeof hablar !== 'function') return;
    setTimeout(() => {
      if (!cont.isConnected || !devolucionFinal) return;
      window.speechSynthesis.cancel();
      const u = hablar(devolucionFinal.texto, { rate: 1.03 });
      if (u) window.speechSynthesis.speak(u);
    }, 900);
  }

  function pasarATurnoB() {
    if (fase !== 'duelo' || turnoEnDuelo !== 0) return;
    const duelo = rondas[rondaIdx][dueloIdx];
    turnoEnDuelo = 1;
    resetearEscenario();
    comentarioGlobal = `Ahora le toca a ${duelo.b} (a superar: ${duelo.resA.puntos} pts).`;
    render();
  }

  function irALlaveKaraoke() {
    resetearEscenario();
    if (!buscarProximoDueloPendiente()) { render(); return; }
    fase = 'llave';
    render();
  }

  // ---------- Avance automático entre turnos ----------
  // Cuando no hay nadie cantando, cada pantalla sigue sola después de una cuenta
  // (la conductora puede tocar "Ya" o "Esperar"). No corre mientras se lee la devolución.
  let ultimaClaveAuto = '';
  let setupEnEspera = false;
  function claveAuto() {
    const activos = participantes.filter(p => p.activo).map(p => p.nombre).join(',');
    return [fase, cantanteSolo || '', rondaIdx, dueloIdx, turnoEnDuelo, finalizado ? 1 : 0, coachElegido,
      Object.keys(auditionados).length, fase === 'setup' ? activos : '', ytId ? 1 : 0].join('|');
  }
  function programarAutoKaraoke() {
    if (typeof AutoAvance === 'undefined' || cantando) return;
    const clave = claveAuto();
    if (clave === ultimaClaveAuto) return;
    ultimaClaveAuto = clave;
    const vivo = () => cont.isConnected && !cantando && claveAuto() === clave;
    const prog = (seg, txt, fn, extra) => AutoAvance.programar(seg, txt, fn, Object.assign({ vivo }, extra || {}));
    const proximoSinCantar = () => listaTorneo.find(n => !auditionados[n]);

    if (fase === 'setup') {
      const activos = participantes.filter(p => p.activo).length;
      if (setupEnEspera || activos < 2 || Object.keys(auditionados).length > 0) { AutoAvance.cancelar(); return; }
      prog(20, `Empiezan las audiciones · ${activos} participantes`, iniciarTorneo, { alEsperar: () => { setupEnEspera = true; } });
      return;
    }
    if (fase === 'audicion' && !cantanteSolo) {
      const sig = proximoSinCantar();
      if (sig) prog(8, `Le toca cantar a ${sig}`, () => abrirAudicion(sig));
      else prog(8, 'Se arma la llave 1 vs 1', armarLlaveDesdeAudiciones);
      return;
    }
    if (fase === 'audicion' && cantanteSolo && finalizado && resultadoFinal) {
      if (resultadoFinal.sillas >= 2 && coachElegido < 0) { AutoAvance.cancelar(); return; } // elige coach quien cantó
      const sig = proximoSinCantar();
      prog(12, sig ? `Le toca cantar a ${sig}` : 'Se arma la llave 1 vs 1', () => {
        cantanteSolo = null;
        resetearEscenario();
        if (sig) abrirAudicion(sig); else armarLlaveDesdeAudiciones();
      });
      return;
    }
    if (fase === 'duelo' && finalizado && turnoEnDuelo === 0) {
      if (resultadoFinal && resultadoFinal.sillas >= 2 && coachElegido < 0) { AutoAvance.cancelar(); return; }
      const d = rondas[rondaIdx][dueloIdx];
      prog(12, `Canta ${d.b}`, pasarATurnoB);
      return;
    }
    if (fase === 'duelo' && turnoEnDuelo === 2) {
      if (resultadoFinal && resultadoFinal.sillas >= 2 && coachElegido < 0) { AutoAvance.cancelar(); return; }
      prog(12, 'Sigue el torneo', irALlaveKaraoke);
      return;
    }
    if (fase === 'llave') {
      const pend = rondas[rondaIdx].find(d => !d.ganador);
      if (pend) prog(10, `Duelo: ${pend.a} vs ${pend.b}`, abrirDueloActual);
      else prog(6, 'Siguiente ronda', () => { buscarProximoDueloPendiente(); render(); });
      return;
    }
    if (fase === 'campeon') {
      if (typeof autoTerminarJuego === 'function') autoTerminarJuego(cont, 20);
      return;
    }
    AutoAvance.cancelar();
  }

  function actualizarSillasDOM() {
    JURADOS_VOZ.forEach((j, idx) => {
      const slot = cont.querySelector(`[data-silla="${idx}"]`);
      if (!slot) return;
      slot.classList.toggle('girada', girados[idx]);
      slot.classList.toggle('pleno', girados.every(Boolean));
      const globo = slot.querySelector('.voz-globo');
      if (globo) {
        fijarTexto(globo, comentarios[idx] || '');
        globo.classList.toggle('visible', Boolean(comentarios[idx]));
      }
      const placa = slot.querySelector('.voz-placa-txt');
      if (placa) fijarTexto(placa, girados[idx] ? '¡Quiero tu voz!' : j.nombre);
    });
  }

  // Solo escribe en la pantalla si el valor cambió: así el navegador no recalcula
  // estilos y posiciones del estudio 12 veces por segundo mientras se canta
  function fijarTexto(el, txt) { if (el && el.textContent !== txt) el.textContent = txt; }
  function fijarClase(el, clase) { if (el && el.className !== clase) el.className = clase; }
  function fijarEstilo(el, prop, valor) { if (el && el.style[prop] !== valor) el.style[prop] = valor; }

  function actualizarMedidoresDOM(freq) {
    if (finalizado) return; // al terminar, el marcador muestra el total fijo
    const elNota = cont.querySelector('#voz-nota');
    const elCents = cont.querySelector('#voz-cents-dot');
    const elTonoBadge = cont.querySelector('#voz-tono-estado');
    const elTono = cont.querySelector('#voz-tono');
    const elLetra = cont.querySelector('#voz-letra');
    const elLetraBar = cont.querySelector('#voz-letra-fill');
    const elLetraDetalle = cont.querySelector('#voz-letra-detalle');
    const elOido = cont.querySelector('#voz-oido');

    actualizarBarraDOM();
    if (elNota) {
      fijarTexto(elNota, notaActual);
      fijarClase(elNota, `voz-big tono-${estadoTono}`);
    }
    if (elCents) {
      const pos = estadoTono === 'ok'
        ? 50 + Math.max(-10, Math.min(10, centsSuave * 0.35))
        : 50 + Math.max(-46, Math.min(46, centsSuave));
      fijarEstilo(elCents, 'left', `${Math.round(pos * 10) / 10}%`);
      fijarClase(elCents, `voz-tuner-dot tono-${estadoTono}`);
    }
    if (elTonoBadge) {
      const c = Math.round(centsActual);
      fijarClase(elTonoBadge, `voz-tono-badge tono-${estadoTono}`);
      if (estadoTono === 'ok') fijarTexto(elTonoBadge, 'Afinado');
      else if (estadoTono === 'bajo') fijarTexto(elTonoBadge, `⬇ BAJO (${c}c)`);
      else if (estadoTono === 'alto') fijarTexto(elTonoBadge, `⬆ ALTO (+${c}c)`);
      else fijarTexto(elTonoBadge, 'Esperando voz…');
    }
    fijarTexto(elTono, `${puntajeTono}%`);
    fijarTexto(elLetra, `${puntajeLetra}%`);
    fijarEstilo(elLetraBar, 'width', `${puntajeLetra}%`);
    if (elLetraDetalle) {
      fijarTexto(elLetraDetalle, palabrasRef.size > 0
        ? `${palabrasAcertadas}/${palabrasCantadas} palabras de la letra`
        : `${palabrasCantadas} palabras cantadas`);
    }
    if (elOido && ultimoCantado) fijarTexto(elOido, `“${ultimoCantado}”`);

    if (freq) {
      const barras = cont.querySelectorAll('.voz-eq-bar');
      barras.forEach((b, idx) => {
        const v = freq[4 + idx * 3] || 0;
        const h = Math.max(8, Math.round((v / 255) * 100));
        fijarEstilo(b, 'height', `${h}%`);
      });
    }
    actualizarSillasDOM();
  }

  function htmlRankingIndiv() {
    const lista = Object.entries(puntajesIndiv)
      .sort((a, b) => b[1].total - a[1].total || b[1].mejor - a[1].mejor);
    if (!lista.length) return '';
    return `
      <div class="panel">
        <h3>${icono('medal')}Puntajes individuales</h3>
        <div class="voz-ranking">
          ${lista.map(([nombre, r], idx) => `
            <div class="voz-rank-fila ${nombre === campeon ? 'lider' : ''}">
              <span class="voz-rank-pos">${idx + 1}</span>
              <strong>${esc(nombre)}</strong>
              <span class="voz-rank-det">${r.rondas} ${r.rondas === 1 ? 'tema' : 'temas'} · ${icono('armchair')} ${r.sillas} sillas</span>
              <span class="voz-rank-pts">${r.total} pts</span>
            </div>`).join('')}
        </div>
      </div>`;
  }

  // Foto del elenco en círculo dorado (o la inicial si no está en el elenco)
  function caraVoz(nombre) {
    const p = typeof buscarParticipante === 'function' ? buscarParticipante(nombre) : null;
    return p && p.foto
      ? `<img src="${p.foto}" alt="" style="object-position:${p.foco || 'center 12%'}" decoding="async">`
      : `<span class="regalo-inicial">${esc(String(nombre).trim().charAt(0).toUpperCase())}</span>`;
  }

  function renderSetup() {
    const activos = participantes.filter(p => p.activo).length;
    if (modoFs) salirPantallaCompleta();
    cont.innerHTML = `
      <div class="tarjeta-grande">
        <div class="voz-setup-head"><span class="voz-logo-chico">${icono('mic-vocal')}La Voz Navideña</span></div>
        <h2 class="pregunta" style="margin-top:6px">Torneo individual</h2>
        <p class="meta">Elegí quiénes participan. Primero <strong>cada uno canta solo</strong> y recibe su puntaje; después se arma la llave <strong>1 vs 1</strong> al azar.</p>

        <div class="voz-chips-jug">
          ${participantes.map((p, idx) => `
            <button type="button" class="regalo-persona ${p.activo ? '' : 'fuera'}" data-jug="${idx}" aria-pressed="${p.activo}">
              ${caraVoz(p.nombre)}<span>${esc(p.nombre)}</span>
            </button>`).join('')}
        </div>

        <div class="voz-url-row" style="max-width:440px;margin:10px auto 0">
          <input type="text" id="voz-nuevo-jug" placeholder="Agregar otro participante…">
          <button type="button" class="btn btn-sec" id="voz-add-jug">${icono('user-plus')}Sumar</button>
        </div>

        <div class="acciones" style="margin-top:12px">
          <span class="etiqueta">${icono('sliders-horizontal')} Exigencia jurados:</span>
          ${Object.entries(DIFICULTAD_VOZ).map(([k, d]) => `
            <button type="button" class="btn ${k === difKey ? 'btn-oro' : 'btn-fantasma'}" data-dif="${k}">
              ${esc(d.nombre)} · ${esc(d.desc)}
            </button>`).join('')}
        </div>

        <div class="acciones" style="margin-top:14px">
          <button type="button" class="btn btn-oro" id="voz-sortear" ${activos < 2 ? 'disabled' : ''}>
            ${icono('mic-vocal')}Empezar audiciones (${activos} participantes)
          </button>
        </div>
      </div>`;

    cont.querySelectorAll('[data-jug]').forEach(b => {
      b.onclick = () => {
        const idx = Number(b.dataset.jug);
        participantes[idx].activo = !participantes[idx].activo;
        render();
      };
    });
    cont.querySelectorAll('[data-dif]').forEach(b => {
      b.onclick = () => { difKey = b.dataset.dif; render(); };
    });
    cont.querySelector('#voz-add-jug').onclick = () => {
      const inp = cont.querySelector('#voz-nuevo-jug');
      const nombre = inp.value.trim();
      if (!nombre) return;
      participantes.push({ nombre, activo: true });
      render();
    };
    cont.querySelector('#voz-sortear').onclick = iniciarTorneo;
  }

  function renderLlave() {
    const duelosActuales = rondas[rondaIdx];
    const pendIdx = duelosActuales.findIndex(d => !d.ganador);
    const proximo = pendIdx >= 0 ? duelosActuales[pendIdx] : null;
    if (modoFs) salirPantallaCompleta();
    cont.innerHTML = `
      <div class="tarjeta-grande" style="padding:24px 20px">
        <h2 class="pregunta" style="margin-top:0">${icono('swords')} ${nombreRonda(duelosActuales.length)}</h2>
        <p class="meta">Exigencia: <strong>${esc(DIFICULTAD_VOZ[difKey].nombre)}</strong> · Cada duelo se define por puntaje de performance (afinación + letra + sillas).</p>

        <div class="voz-llave-grid">
          ${duelosActuales.map((d, idx) => `
            <div class="voz-duelo-card ${idx === pendIdx ? 'proximo' : ''} ${d.ganador ? 'listo' : ''}">
              <div class="voz-duelo-titulo">Duelo ${idx + 1}</div>
              <div class="voz-duelo-lado ${d.ganador === d.a ? 'gana' : ''}">
                <span>${esc(d.a)}</span>
                <strong>${d.resA ? `${d.resA.puntos} pts` : (d.b ? '—' : 'Pasa directo')}</strong>
              </div>
              <div class="voz-duelo-vs">VS</div>
              <div class="voz-duelo-lado ${d.b && d.ganador === d.b ? 'gana' : ''}">
                <span>${d.b ? esc(d.b) : 'BYE'}</span>
                <strong>${d.resB ? `${d.resB.puntos} pts` : '—'}</strong>
              </div>
              ${d.ganador ? `<div class="voz-duelo-win">${icono('circle-check')}Pasa ${esc(d.ganador)}</div>` : ''}
            </div>`).join('')}
        </div>

        <div class="acciones" style="margin-top:20px">
          ${proximo
            ? `<button class="btn btn-oro" id="voz-ir-duelo">${icono('mic-vocal')}Empezar duelo: ${esc(proximo.a)} vs ${esc(proximo.b)}</button>`
            : `<button class="btn btn-oro" id="voz-avanzar-ronda">${icono('chevron-right')}Avanzar a la siguiente ronda</button>`}
          <button class="btn btn-fantasma" id="voz-nuevo-torneo">${icono('rotate-ccw')}Armar nuevo torneo</button>
        </div>
      </div>
      ${htmlRankingIndiv()}`;

    const btnIr = cont.querySelector('#voz-ir-duelo');
    if (btnIr) btnIr.onclick = abrirDueloActual;
    const btnAv = cont.querySelector('#voz-avanzar-ronda');
    if (btnAv) btnAv.onclick = () => {
      buscarProximoDueloPendiente();
      render();
    };
    cont.querySelector('#voz-nuevo-torneo').onclick = () => {
      resetearEscenario();
      fase = 'setup';
      render();
    };
  }

  function renderAudicionLista() {
    const todos = listaTorneo.length;
    const hechos = listaTorneo.filter(n => auditionados[n]).length;
    const faltan = todos - hechos;
    if (modoFs) salirPantallaCompleta();
    cont.innerHTML = `
      <div class="tarjeta-grande" style="padding:24px 20px">
        <h2 class="pregunta" style="margin-top:0">${icono('mic-vocal')} Audiciones en solitario</h2>
        <p class="meta">Cada participante canta <strong>solo</strong> y recibe su puntaje. Cuando canten todos, se arma la llave 1 vs 1.</p>
        <p class="meta"><strong>${hechos}</strong> de ${todos} cantaron</p>

        <div class="voz-aud-grid">
          ${listaTorneo.map(n => {
            const r = auditionados[n];
            return `
              <div class="voz-aud-card ${r ? 'hecho' : ''}">
                <strong>${esc(n)}</strong>
                ${r
                  ? `<span class="voz-aud-pts">${r.puntos} pts</span>
                     <span class="meta"><span class="voz-stat" title="Sillas">${icono('armchair')}${r.sillas}</span><span class="voz-stat" title="Tono">${icono('audio-lines')}${r.tono}%</span><span class="voz-stat" title="Letra">${icono('file-text')}${r.letra}%</span></span>
                     <button type="button" class="btn btn-fantasma c100-mini" data-borrar-aud="${esc(n)}" style="margin-top:6px">${icono('trash')}Borrar</button>`
                  : `<button type="button" class="btn btn-oro c100-mini" data-aud="${esc(n)}">${icono('mic-vocal')}Cantar</button>`}
              </div>`;
          }).join('')}
        </div>

        <div class="acciones" style="margin-top:20px">
          <button class="btn btn-oro" id="voz-armar-llave" ${faltan > 0 ? 'disabled' : ''}>${icono('dices')}Armar llave 1 vs 1</button>
          <button class="btn btn-fantasma" id="voz-cancelar-aud">${icono('users')}Cambiar participantes</button>
        </div>
        ${faltan > 0 ? `<p class="meta">Faltan ${faltan} por cantar.</p>` : ''}
      </div>
      ${htmlRankingIndiv()}`;

    cont.querySelectorAll('[data-aud]').forEach(b => {
      b.onclick = () => abrirAudicion(b.dataset.aud);
    });
    cont.querySelectorAll('[data-borrar-aud]').forEach(b => {
      b.onclick = () => {
        const nombre = b.dataset.borrarAud;
        if (!confirm(`¿Borrar la audición de ${nombre} para que vuelva a cantar?`)) return;
        delete auditionados[nombre];
        puntajesIndiv[nombre] = { total: 0, mejor: 0, rondas: 0, sillas: 0 };
        render();
      };
    });
    cont.querySelector('#voz-armar-llave').onclick = armarLlaveDesdeAudiciones;
    cont.querySelector('#voz-cancelar-aud').onclick = () => {
      const hayResultados = Object.keys(auditionados).length > 0;
      if (hayResultados && !confirm('¿Cambiar participantes? Se borran las audiciones ya cantadas.')) return;
      fase = 'setup';
      render();
    };
  }

  function renderCampeon() {
    const reg = puntajesIndiv[campeon] || { total: 0, mejor: 0, sillas: 0 };
    if (modoFs) salirPantallaCompleta();
    cont.innerHTML = `
      <div class="tarjeta-grande" style="padding:36px 20px">
        <div class="campeon-trofeo">${icono('trophy')}</div>
        <h2 class="pregunta">¡${esc(campeon)} es la Voz Navideña!</h2>
        <p class="grande">${reg.total} puntos individuales</p>
        <p class="meta">Mejor actuación: <strong>${reg.mejor} pts</strong> · Total de sillas giradas: <strong>${reg.sillas}</strong></p>
        <div class="acciones" style="margin-top:20px">
          <button class="btn btn-oro" id="voz-otro-torneo">${icono('mic-vocal')}Jugar otro torneo</button>
        </div>
      </div>
      ${htmlRankingIndiv()}`;
    cont.querySelector('#voz-otro-torneo').onclick = () => {
      resetearEscenario();
      fase = 'setup';
      render();
    };
  }

  // ---- Guardado del torneo: no se pierden audiciones al recargar o cambiar de juego ----
  const CLAVE_TORNEO_KARAOKE = 'navidad-karaoke-torneo';

  function guardarTorneo() {
    try {
      if (fase === 'setup') {
        localStorage.removeItem(CLAVE_TORNEO_KARAOKE);
        return;
      }
      localStorage.setItem(CLAVE_TORNEO_KARAOKE, JSON.stringify({
        fase, listaTorneo, auditionados, puntajesIndiv, rondas, rondaIdx, dueloIdx, turnoEnDuelo, campeon,
      }));
    } catch (e) { /* sin almacenamiento disponible: sigue funcionando en memoria */ }
  }

  function restaurarTorneo() {
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE_TORNEO_KARAOKE) || 'null');
      if (!d || !Array.isArray(d.listaTorneo) || d.listaTorneo.length === 0) return;
      fase = d.fase;
      listaTorneo = d.listaTorneo;
      auditionados = d.auditionados || {};
      puntajesIndiv = d.puntajesIndiv || {};
      rondas = d.rondas || [];
      rondaIdx = d.rondaIdx || 0;
      dueloIdx = d.dueloIdx || 0;
      turnoEnDuelo = d.turnoEnDuelo || 0;
      campeon = d.campeon || null;
      cantanteSolo = null;
      comentarioGlobal = 'Torneo recuperado: seguí desde donde quedaste.';
    } catch (e) { /* datos corruptos: arranca limpio */ }
  }

  // ---- Duración del karaoke (YouTube IFrame API) ----
  let ytPlayer = null;
  let ytPlayerIframe = null;
  let duracionYt = { id: '', seg: 0 };
  let ytErrorYt = { id: '', txt: '' }; // motivo por el que YouTube no deja medir

  const MOTIVOS_YT = {
    2: 'Link de YouTube inválido',
    5: 'El video no se puede reproducir acá',
    100: 'Video eliminado o privado',
    101: 'El dueño no permite reproducirlo embebido',
    150: 'El dueño no permite reproducirlo embebido',
  };

  function cargarYoutubeApi() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (!window.__ytApiPromise) {
      window.__ytApiPromise = new Promise((resolver) => {
        const previo = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (typeof previo === 'function') previo();
          resolver();
        };
        const s = document.createElement('script');
        s.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(s);
      });
    }
    return window.__ytApiPromise;
  }

  function formatearDuracion(seg) {
    const m = Math.floor(seg / 60);
    const s = String(seg % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function textoDuracion() {
    if (ytErrorYt.id === ytId && ytErrorYt.txt) return `${ytErrorYt.txt} · no se puede medir`;
    return duracionYt.id === ytId && duracionYt.seg > 0
      ? `Duración: ${formatearDuracion(duracionYt.seg)}`
      : 'Midiendo duración…';
  }

  function medirDuracion(intentos = 0) {
    if (ytErrorYt.id === ytId) return;
    if (!ytPlayer || typeof ytPlayer.getDuration !== 'function') return;
    const d = Math.round(ytPlayer.getDuration() || 0);
    if (d > 0) {
      duracionYt = { id: ytId, seg: d };
      const el = cont.querySelector('#voz-duracion');
      if (el) el.textContent = textoDuracion();
      return;
    }
    if (intentos < 30) setTimeout(() => medirDuracion(intentos + 1), 500);
  }

  // Libera el reproductor anterior para que no se acumulen reproductores huérfanos
  function soltarReproductorYt() {
    if (ytPlayer && typeof ytPlayer.destroy === 'function') {
      try { ytPlayer.destroy(); } catch (_) { /* el iframe ya no estaba */ }
    }
    ytPlayer = null;
    ytPlayerIframe = null;
  }

  function engancharYoutube() {
    const iframe = cont.querySelector('#voz-yt-iframe');
    if (!iframe) return;
    if (ytPlayerIframe === iframe) return; // mismo video en pantalla: no se toca
    cargarYoutubeApi().then(() => {
      if (!iframe.isConnected) return; // se re-renderizó mientras cargaba
      if (ytPlayerIframe === iframe) return;
      if (ytPlayer && ytPlayerIframe && !ytPlayerIframe.isConnected) soltarReproductorYt();
      ytPlayerIframe = iframe;
      ytPlayer = new YT.Player(iframe, {
        events: {
          onReady: () => medirDuracion(0),
          onError: (e) => {
            ytErrorYt = { id: ytId, txt: MOTIVOS_YT[e.data] || 'Error del reproductor de YouTube' };
            const el = cont.querySelector('#voz-duracion');
            if (el) el.textContent = textoDuracion();
          },
          onStateChange: (e) => {
            // Si le dan Play al video, la actuación arranca sola (no hace falta tocar Empezar)
            if (e.data === YT.PlayerState.PLAYING && !cantando && !finalizado && !arrancando && fase !== 'setup') {
              if (typeof AutoAvance !== 'undefined') AutoAvance.cancelar();
              iniciarCanto();
            }
            // Cuando termina el karaoke, cierra la actuación sola
            if (e.data === YT.PlayerState.ENDED && cantando) terminarCanto();
          },
        },
      });
    });
  }

  function render() {
    guardarTorneo();
    if (fase === 'setup') { renderSetup(); programarAutoKaraoke(); return; }
    if (fase === 'llave') { renderLlave(); programarAutoKaraoke(); return; }
    if (fase === 'campeon') { renderCampeon(); programarAutoKaraoke(); return; }
    if (fase === 'audicion' && !cantanteSolo) { renderAudicionLista(); programarAutoKaraoke(); return; }

    const esAud = fase === 'audicion';
    const duelo = esAud ? null : rondas[rondaIdx][dueloIdx];
    const actual = cantanteActual();
    const p = finalizado && resultadoFinal ? resultadoFinal.puntos : partesBarra().total;
    const pb = partesBarra();
    _leyendaActual = leyendaBarra();
    const esFinal = Boolean(finalizado && resultadoFinal);
    const sumaJurado = notasJurado.every(n => n !== null) ? notasJurado.reduce((a, b) => a + b, 0) : null;
    cont.innerHTML = `
      ${esAud ? `
      <div class="voz-duelo-banner">
        <span class="badge-ronda">${icono('mic-vocal')}Audición en solitario</span>
        <span class="voz-equipo-tag">${icono('star')}Cantando solo: <strong>${esc(actual)}</strong></span>
        <button class="btn btn-fantasma c100-mini" id="voz-volver-lista" ${cantando ? 'disabled' : ''}>${icono('arrow-left')}Lista de audiciones</button>
      </div>` : `
      <div class="voz-duelo-banner">
        <span class="badge-ronda">${icono('swords')}${nombreRonda(rondas[rondaIdx].length)} · Duelo ${dueloIdx + 1}</span>
        <div class="voz-duelo-vs-bar">
          <span class="voz-vs-chip ${turnoEnDuelo === 0 ? 'en-turno' : ''} ${duelo.ganador === duelo.a ? 'gana' : ''}">
            ${icono('mic-vocal')}${esc(duelo.a)} ${duelo.resA ? `· <strong>${duelo.resA.puntos} pts</strong>` : ''}
          </span>
          <span class="c100-vs-sep">VS</span>
          <span class="voz-vs-chip ${turnoEnDuelo === 1 ? 'en-turno' : ''} ${duelo.ganador === duelo.b ? 'gana' : ''}">
            ${icono('mic-vocal')}${esc(duelo.b)} ${duelo.resB ? `· <strong>${duelo.resB.puntos} pts</strong>` : ''}
          </span>
        </div>
        <button class="btn btn-fantasma c100-mini" id="voz-ver-llave" ${cantando ? 'disabled' : ''}>${icono('clipboard-list')}Ver llave</button>
      </div>`}

      ${turnoEnDuelo === 2 && !esAud ? `
        <div class="tarjeta-grande" style="padding:24px 18px;margin-bottom:16px">
          <h2 class="pregunta" style="margin-top:0">${icono('trophy')} ¡Ganó ${esc(duelo.ganador)}!</h2>
          <div class="voz-res-comparativa">
            <div class="voz-res-box ${duelo.ganador === duelo.a ? 'gana' : ''}">
              <strong>${esc(duelo.a)}</strong>
              <div class="grande" style="margin:6px 0">${duelo.resA.puntos} pts</div>
              <span class="meta"><span class="voz-stat">${icono('armchair')}${duelo.resA.sillas} sillas</span><span class="voz-stat">${icono('audio-lines')}${duelo.resA.tono}% tono</span><span class="voz-stat">${icono('file-text')}${duelo.resA.letra}% letra</span></span>
            </div>
            <div class="voz-res-box ${duelo.ganador === duelo.b ? 'gana' : ''}">
              <strong>${esc(duelo.b)}</strong>
              <div class="grande" style="margin:6px 0">${duelo.resB.puntos} pts</div>
              <span class="meta"><span class="voz-stat">${icono('armchair')}${duelo.resB.sillas} sillas</span><span class="voz-stat">${icono('audio-lines')}${duelo.resB.tono}% tono</span><span class="voz-stat">${icono('file-text')}${duelo.resB.letra}% letra</span></span>
            </div>
          </div>
          <div class="acciones">
            <button class="btn btn-oro" id="voz-seguir-llave">${icono('chevron-right')}Continuar torneo</button>
          </div>
        </div>` : `
        <div class="voz-setup panel" style="margin-top:0">
          <div class="acciones" style="margin-top:0;margin-bottom:10px">
            <span class="etiqueta">${icono('sliders-horizontal')} Exigencia:</span>
            ${Object.entries(DIFICULTAD_VOZ).map(([k, d]) => `
              <button type="button" class="btn c100-mini ${k === difKey ? 'btn-oro' : 'btn-fantasma'}" data-dif="${k}" ${cantando ? 'disabled' : ''}>
                ${esc(d.nombre)}
              </button>`).join('')}
          </div>
          <div class="voz-url-row">
            <input type="text" id="voz-url" placeholder="Pegá la URL de YouTube del karaoke para ${esc(actual)}…" value="${esc(ytUrl)}">
            <button class="btn btn-oro" id="voz-cargar">${icono('tv')}Cargar en pantalla</button>
          </div>
          <details class="voz-extra">
            <summary>${icono('file-text')}Pegar letra de la canción (opcional, mejora el análisis de letra)</summary>
            <textarea id="voz-letra-ref" placeholder="Pegá la letra acá (opcional)…">${esc(letraRef)}</textarea>
          </details>
        </div>`}

      <div class="voz-layout-tv">
        <section class="voz-estudio ${cantando ? 'en-vivo' : ''}">
          <!-- Luces de techo del estudio -->
          <div class="voz-truss">
            <span class="voz-foco"></span><span class="voz-foco"></span>
            <span class="voz-foco"></span><span class="voz-foco"></span>
            <span class="voz-foco"></span><span class="voz-foco"></span>
          </div>
          <div class="voz-beams">
            <div class="voz-beam b1"></div>
            <div class="voz-beam b2"></div>
            <div class="voz-beam b3"></div>
            <div class="voz-beam b4"></div>
          </div>
          <div class="voz-publico"></div>

          <!-- Cartel superior estilo TV -->
          <div class="voz-tv-header">
            <span class="voz-live-pill ${cantando ? 'on' : ''}">${icono('radio')}${cantando ? 'En vivo · Audiciones a ciegas' : 'Estudio La Voz Navideña'}</span>
            <span class="voz-tv-header-der">
              <span class="voz-equipo-tag">${icono('mic-vocal')}En el escenario: <strong>${esc(actual || duelo.ganador)}</strong></span>
              <button type="button" class="voz-fs-todo" id="voz-fs-todo" title="Sillas, pantalla y barra en toda la pantalla">${icono(enPantallaCompleta() ? 'minimize' : 'maximize')}${enPantallaCompleta() ? 'Salir de pantalla completa' : 'Pantalla completa'}</button>
            </span>
          </div>

          <!-- Pantalla gigante del estudio (YouTube karaoke) -->
          <div class="voz-pantalla-wrap">
            ${ytId ? `
              <div class="voz-video">
                <iframe id="voz-yt-iframe" src="https://www.youtube.com/embed/${ytId}?rel=0&enablejsapi=1" title="Karaoke YouTube" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                <span class="badge-ronda voz-dur-badge" id="voz-duracion">${textoDuracion()}</span>
                <button type="button" class="voz-fs-btn" id="voz-fs" title="Ver solo el video en pantalla completa">Solo el video</button>
              </div>` : `
              <div class="voz-pantalla-vacia">
                <div class="voz-logo-bg">${icono('mic-vocal')}La Voz</div>
                <p>Pegá un link de karaoke de YouTube arriba para proyectar la letra en la pantalla del estudio</p>
              </div>`}
          </div>

          <!-- 4 Sillas realistas sobre el escenario con luces individuales y tiras LED en el piso -->
          <div class="voz-piso-sillas">
            <div class="voz-sillas-3d">
              ${JURADOS_VOZ.map((j, idx) => `
                <div class="voz-slot ${girados[idx] ? 'girada' : ''} ${girados.every(Boolean) ? 'pleno' : ''}" data-silla="${idx}" title="Clic para girar esta silla manualmente">
                  <div class="voz-spot-ind"></div>
                  <div class="voz-nota-jurado ${notasJurado[idx] === null ? 'vacia' : (notasJurado[idx] >= 8 ? 'alta' : (notasJurado[idx] <= 4 ? 'baja' : ''))}">${notasJurado[idx] !== null ? `${notasJurado[idx]}<span>/10</span>` : '0<span>/10</span>'}</div>
                  <div class="voz-globo ${comentarios[idx] ? 'visible' : ''}">${esc(comentarios[idx] || '')}</div>
                  <div class="voz-silla-3d">
                    <div class="voz-silla-inner">
                      <div class="voz-lado voz-lado-espalda">${svgSillonEspalda(j)}</div>
                      <div class="voz-lado voz-lado-frente">${svgSillonFrente(j)}</div>
                    </div>
                  </div>
                  <div class="voz-placa-piso">
                    <span class="voz-placa-txt">${girados[idx] ? '¡Quiero tu voz!' : esc(j.nombre)}</span>
                  </div>
                  <div class="voz-led-piso"></div>
                </div>`).join('')}
            </div>
          </div>
        </section>

        <!-- Barra de energía ganadora POR FUERA del escenario -->
        <aside class="voz-panel-externo">
          <span class="voz-label">${esFinal ? 'Puntaje total' : 'Nivel en vivo'}</span>
          <strong class="voz-score-grande ${nivelBarra(p)}" id="voz-score-num">${p}%</strong>

          <div class="voz-barra-pro ${nivelBarra(p)}" aria-label="Puntaje: afinación, letra y sillas">
            <div class="voz-barra-hito" style="bottom:50%"><span>50</span></div>
            <div class="voz-barra-hito" style="bottom:75%"><span>75</span></div>
            <div class="voz-barra-hito" style="bottom:90%"><span>90</span></div>
            <div class="voz-seg s-afin" id="voz-seg-afin" style="bottom:0%;height:${pb.afin}%"></div>
            <div class="voz-seg s-letra" id="voz-seg-letra" style="bottom:${pb.afin}%;height:${pb.letra}%"></div>
            <div class="voz-seg s-sillas" id="voz-seg-sillas" style="bottom:${pb.afin + pb.letra}%;height:${pb.sillas}%"></div>
          </div>

          <span class="voz-mini-stat voz-leyenda" id="voz-mini-resumen">${_leyendaActual}</span>
          ${esFinal && sumaJurado !== null ? `<span class="voz-mini-stat">Jurado ${sumaJurado}/40</span>` : ''}


          <div class="voz-side-acciones">
            ${esAud
              ? (finalizado
                  ? `<button class="btn btn-oro" id="voz-volver-lista2">${icono('arrow-left')}Volver a audiciones</button>`
                  : (!cantando
                      ? `<button class="btn btn-oro" id="voz-start">${icono('mic-vocal')}Empezar (${esc(actual)})</button>`
                      : `<button class="btn btn-peligro" id="voz-stop">${icono('square')}Terminar</button>`))
              : (turnoEnDuelo === 2
                  ? `<button class="btn btn-oro" id="voz-seguir-llave-2">${icono('chevron-right')}Continuar torneo</button>`
                  : (finalizado && turnoEnDuelo === 0
                      ? `<button class="btn btn-oro" id="voz-turno-b">${icono('mic-vocal')}Canta ${esc(duelo.b)}</button>`
                      : (!cantando
                          ? `<button class="btn btn-oro" id="voz-start">${icono('mic-vocal')}Empezar (${esc(actual)})</button>`
                          : `<button class="btn btn-peligro" id="voz-stop">${icono('square')}Terminar</button>`)))}
          </div>
        </aside>
      </div>
      ${esFinal && devolucionFinal ? `
      <div class="voz-devolucion-card">
        <div class="voz-devolucion-head">
          <strong>${icono('messages-square')}Devolución de ${esc(devolucionFinal.nombreJurado)}</strong>
          <span class="badge-ronda">${icono(devolucionFinal.giroPrimero ? 'armchair' : 'star')}${devolucionFinal.giroPrimero ? 'Se dio vuelta primero' : 'Mejor nota del jurado'}</span>
          <button type="button" class="btn btn-fantasma c100-mini" id="voz-leer-dev">${icono('volume-2')}Escuchar devolución</button>
        </div>
        ${resultadoFinal.sillas >= 2 && coachElegido < 0 ? `
        <div class="voz-elegir-coach">
          <span class="voz-elegir-titulo">${icono('armchair')}${resultadoFinal.sillas === 4 ? '¡Cuatro sillas!' : `Giraron ${resultadoFinal.sillas} sillas.`} ${esc(actual)}, ¿con quién vas?</span>
          ${JURADOS_VOZ.map((j, idx) => girados[idx] ? `<button type="button" class="btn btn-oro c100-mini" data-coach="${idx}" style="--coach:${j.ropa}">${esc(j.sub)}</button>` : '').join('')}
        </div>` : ''}
        ${coachElegido >= 0 ? `
        <div class="voz-team-elegido" style="--coach:${JURADOS_VOZ[coachElegido].ropa}">${icono('star')}${esc(actual)} es <strong>${esc(JURADOS_VOZ[coachElegido].sub)}</strong></div>` : ''}
        ${resultadoFinal.sillas === 0 ? `<div class="voz-team-elegido sin-silla">${icono('armchair')}Esta vez no se dio vuelta ninguna silla</div>` : ''}
        <p class="voz-devolucion-txt">${esc(devolucionFinal.texto)}</p>
      </div>` : ''}
    `;

    engancharYoutube();
    const btnLeerDev = cont.querySelector('#voz-leer-dev');
    if (btnLeerDev && devolucionFinal) {
      btnLeerDev.onclick = () => {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const u = hablar(devolucionFinal.texto, { rate: 1.03 });
        if (u) window.speechSynthesis.speak(u);
      };
    }
    const volverLista = () => { if (typeof AutoAvance !== 'undefined') AutoAvance.cancelar(); cantanteSolo = null; resetearEscenario(); render(); };
    const btnVolverLista = cont.querySelector('#voz-volver-lista');
    if (btnVolverLista) btnVolverLista.onclick = () => { if (!cantando) volverLista(); };
    const btnVolverLista2 = cont.querySelector('#voz-volver-lista2');
    if (btnVolverLista2) btnVolverLista2.onclick = volverLista;

    const btnLlave = cont.querySelector('#voz-ver-llave');
    if (btnLlave) btnLlave.onclick = () => { if (!cantando) { fase = 'llave'; render(); } };

    const irALlave = () => { if (typeof AutoAvance !== 'undefined') AutoAvance.cancelar(); irALlaveKaraoke(); };
    const btnSeguir1 = cont.querySelector('#voz-seguir-llave');
    if (btnSeguir1) btnSeguir1.onclick = irALlave;
    const btnSeguir2 = cont.querySelector('#voz-seguir-llave-2');
    if (btnSeguir2) btnSeguir2.onclick = irALlave;

    const btnTurnoB = cont.querySelector('#voz-turno-b');
    if (btnTurnoB) btnTurnoB.onclick = () => { if (typeof AutoAvance !== 'undefined') AutoAvance.cancelar(); pasarATurnoB(); };

    cont.querySelectorAll('[data-dif]').forEach(b => {
      b.onclick = () => {
        if (cantando) return;
        difKey = b.dataset.dif;
        render();
      };
    });

    const btnCargar = cont.querySelector('#voz-cargar');
    if (btnCargar) btnCargar.onclick = () => {
      const val = cont.querySelector('#voz-url').value.trim();
      const id = extraerIdYoutube(val);
      if (!id) {
        avisar('Pegá un link válido de YouTube');
        return;
      }
      ytUrl = val;
      ytId = id;
      prepararLetraRef(cont.querySelector('#voz-letra-ref').value);
      render();
    };

    // Al pegar un link válido se carga solo en la pantalla
    const inpUrl = cont.querySelector('#voz-url');
    if (inpUrl) {
      let idCarga = null;
      inpUrl.oninput = () => {
        clearTimeout(idCarga);
        idCarga = setTimeout(() => {
          const val = inpUrl.value.trim();
          const id = extraerIdYoutube(val);
          if (!id || id === ytId || !inpUrl.isConnected) return;
          ytUrl = val;
          ytId = id;
          const ta2 = cont.querySelector('#voz-letra-ref');
          if (ta2) prepararLetraRef(ta2.value);
          render();
        }, 450);
      };
    }

    const ta = cont.querySelector('#voz-letra-ref');
    if (ta) ta.oninput = () => prepararLetraRef(ta.value);

    const btnStart = cont.querySelector('#voz-start');
    if (btnStart) btnStart.onclick = () => {
      iniciarCanto().then(() => {
        // "Empezar" también le da Play al karaoke
        if (cantando && ytPlayer && typeof ytPlayer.playVideo === 'function') {
          try {
            const st = typeof ytPlayer.getPlayerState === 'function' ? ytPlayer.getPlayerState() : -1;
            if (st !== 1) ytPlayer.playVideo();
          } catch (_) { /* el reproductor todavía no está listo */ }
        }
      });
    };

    const btnPausa = cont.querySelector('#voz-pausa');
    if (btnPausa) btnPausa.onclick = () => {
      enPausaInstrumental = !enPausaInstrumental;
      btnPausa.className = `btn ${enPausaInstrumental ? 'btn-sec' : 'btn-fantasma'}`;
      btnPausa.innerHTML = enPausaInstrumental ? `${icono('play')}Volver a evaluar voz` : `${icono('guitar')}Pausa instrumental`;
    };

    const btnStop = cont.querySelector('#voz-stop');
    if (btnStop) btnStop.onclick = terminarCanto;

    const btnFsTodo = cont.querySelector('#voz-fs-todo');
    if (btnFsTodo) btnFsTodo.onclick = alternarPantallaCompleta;

    const btnFs = cont.querySelector('#voz-fs');
    if (btnFs) btnFs.onclick = () => {
      const caja = cont.querySelector('.voz-video');
      if (!caja) return;
      const pedir = caja.requestFullscreen || caja.webkitRequestFullscreen;
      if (pedir) pedir.call(caja);
    };

    cont.querySelectorAll('[data-coach]').forEach(b => {
      b.onclick = () => {
        coachElegido = Number(b.dataset.coach);
        const j = JURADOS_VOZ[coachElegido];
        if (typeof Sonido100 !== 'undefined' && Sonido100.victoria) Sonido100.victoria();
        if (typeof decir === 'function') decir(`${actual} eligió el team de ${j.nombre.replace('!', '')}.`);
        render();
      };
    });
    programarAutoKaraoke();

    cont.querySelectorAll('[data-silla]').forEach(el => {
      el.onclick = () => {
        const idx = Number(el.dataset.silla);
        if (!girados[idx] && !finalizado) girarJurado(idx);
      };
    });
  }

  restaurarTorneo();
  render();
}
