// ===================================================
//  JUEGOS NAVIDEÑOS
//  Cada juego es una función iniciar(contenedor).
//  Usa sumarPuntos(), conectarPuntos() y crearTemporizador() de app.js
// ===================================================

// ---------- Registro de juegos (aparecen en el menú) ----------
const JUEGOS = [
  { icono: 'messages-square', acento: '#2f7bff', titulo: '100 argentinos dicen', descripcion: 'Adiviná las respuestas más votadas de la familia.', iniciar: juego100 },
  { icono: 'whole-word', acento: '#ff8a1f', titulo: 'Pasapalabra', descripcion: 'El rosco clásico con definiciones de Navidad, cronómetro y micrófono.', iniciar: juegoRosco },
  { icono: 'eighth-notes', acento: '#d946ef', titulo: 'Adiviná la canción', descripcion: 'Fiesta, cumbia, reggaetón, Disney, rock y salsa. ¿Qué canción es?', iniciar: juegoVillancicos },
  { icono: 'circle-question-mark', acento: '#8b5cf6', titulo: 'Trivia navideña', descripcion: '10 preguntas con tiempo límite.', iniciar: juegoTrivia },
  { icono: 'gift', acento: '#16c47f', titulo: 'Pasá el regalo', descripcion: 'Suena una canción navideña de YouTube y se corta sola en un momento random.', iniciar: juegoPasarRegalo },
  { icono: 'scan-search', acento: '#38d6ff', titulo: 'Adiviná la silueta', descripcion: 'Silueta en negro con opciones y micrófono: dice OK o NO OK.', iniciar: juegoSiluetas },
  { icono: 'mic-vocal', acento: '#e11d48', titulo: 'La Voz Karaoke', descripcion: 'Pegá un karaoke de YouTube, cantá y hacé girar las 4 sillas de los jurados.', iniciar: juegoKaraoke },
  { icono: 'briefcase', acento: '#f59e0b', titulo: 'Trato Hecho', descripcion: 'Elegí maletines por voz o clic y negociá las ofertas con La Banca.', iniciar: juegoTratoHecho },
];

// ===================================================
//  1. 100 ARGENTINOS DICEN -> ver js/cien-argentinos.js
// ===================================================

// ===================================================
//  2. ROSCO NAVIDEÑO (estilo Pasapalabra)
// ===================================================
// [letra, definición, respuesta, tipo]  tipo: 'empieza' | 'contiene'
const ROSCO = [
  ['A', 'Lo armamos y decoramos en diciembre', 'ÁRBOL', 'empieza'],
  ['B', 'Lo que hacemos chocando las copas a las 12', 'BRINDIS', 'empieza'],
  ['C', 'Suena en los villancicos y en las iglesias', 'CAMPANA', 'empieza'],
  ['D', 'El mes de la Navidad', 'DICIEMBRE', 'empieza'],
  ['E', 'Lo que va en la punta del arbolito', 'ESTRELLA', 'empieza'],
  ['F', 'Con quienes nos juntamos a pasar Nochebuena', 'FAMILIA', 'empieza'],
  ['G', 'Personaje verde que odia la Navidad', 'GRINCH', 'empieza'],
  ['H', 'Lo que siempre falta en la bebida el 24', 'HIELO', 'empieza'],
  ['I', 'Estación en la que cae Navidad en el hemisferio norte', 'INVIERNO', 'empieza'],
  ['J', 'Regalo clásico que piden los chicos', 'JUGUETE', 'empieza'],
  ['L', 'Se enroscan en el arbolito para que brille', 'LUCES', 'empieza'],
  ['M', 'Clásico dulce de maní de la mesa navideña argentina', 'MANTECOL', 'empieza'],
  ['N', 'La fiesta del 25 de diciembre', 'NAVIDAD', 'empieza'],
  ['Ñ', 'Adorno que se le pone arriba a los regalos', 'MOÑO', 'contiene'],
  ['O', 'Uno de los regalos de los Reyes Magos', 'ORO', 'empieza'],
  ['P', 'El señor de barba blanca y traje rojo', 'PAPÁ NOEL', 'empieza'],
  ['Q', 'Como vienen envueltos los regalos', 'PAQUETE', 'contiene'],
  ['R', 'Animal que tira del trineo de Papá Noel', 'RENO', 'empieza'],
  ['S', 'Bebida clásica para brindar a medianoche', 'SIDRA', 'empieza'],
  ['T', 'Dulce navideño de almendras o maní', 'TURRÓN', 'empieza'],
  ['U', 'Fruta que se come a las 12 para pedir deseos', 'UVAS', 'empieza'],
  ['V', 'Plato frío con carne y salsa que no falta en la mesa argentina', 'VITEL TONÉ', 'empieza'],
  ['Y', 'Melchor, Gaspar y Baltasar', 'REYES', 'contiene'],
  ['Z', 'Lo que se deja al lado del arbolito para los Reyes Magos', 'ZAPATOS', 'empieza'],
];

// Reconoce "pasapalabra" aunque el micrófono lo separe: "pasa palabra", "pasa la palabra", "pasar la palabra", etc.
function esPasapalabra(texto) {
  const norm = normalizar100(texto);
  if (!norm) return false;
  const junto = norm.replace(/\s+/g, '');
  if (/pas\w*palabr/.test(junto)) return true;
  return norm === 'paso' || norm === 'pasa' || norm === 'pasar';
}

function juegoRosco(cont) {
  const TIEMPO = 120;
  const estado = ROSCO.map(() => 'pendiente'); // pendiente | ok | mal | pasa
  let actual = 0;
  let terminado = false;
  let mostrarRta = false;
  let ultimoOido = '';
  let vozActiva = true;
  let finHablaTs = 0;
  let micPausadoPorVoz = false;
  let timerReanudarMic = null;
  let timerPausaVoz = null;

  function detenerVoz() {
    if (timerPausaVoz) { clearTimeout(timerPausaVoz); timerPausaVoz = null; }
    if (timerReanudarMic) { clearTimeout(timerReanudarMic); timerReanudarMic = null; }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  function crearUtterance(texto) {
    return hablar(texto, { rate: 1.05 });
  }

  function leerActual() {
    if (!vozActiva || actual < 0 || terminado || !('speechSynthesis' in window)) return;
    detenerVoz();
    // Pausa el micrófono mientras la compu lee la pista para que no se escuche a sí misma
    if (Microfono.activo) {
      micPausadoPorVoz = true;
      Microfono.detener();
    }
    const [letra, def, , tipo] = ROSCO[actual];
    const intro = `${tipo === 'contiene' ? 'Contiene la' : 'Empieza con'} ${letra}`;
    const alTerminar = () => {
      finHablaTs = performance.now();
      if (micPausadoPorVoz && !terminado && actual >= 0) {
        micPausadoPorVoz = false;
        timerReanudarMic = setTimeout(() => {
          timerReanudarMic = null;
          if (!terminado && actual >= 0) Microfono.iniciar(onVoz, () => render());
        }, 250);
      }
    };
    const uIntro = crearUtterance(intro);
    const uDef = crearUtterance(def);
    uDef.onend = alTerminar;
    uDef.onerror = alTerminar;
    uIntro.onend = () => {
      timerPausaVoz = setTimeout(() => {
        timerPausaVoz = null;
        if (!vozActiva || terminado || actual < 0) return;
        window.speechSynthesis.speak(uDef);
      }, 500);
    };
    uIntro.onerror = alTerminar;
    window.speechSynthesis.speak(uIntro);
  }

  _temporizadores.push({ pausar: detenerVoz });

  const timer = crearTemporizador(
    TIEMPO,
    t => { const el = document.getElementById('rosco-tiempo'); if (el) el.textContent = formatoTiempo(t); },
    () => { terminado = true; detenerVoz(); avisar('¡Se acabó el tiempo!'); render(); }
  );

  // Busca la próxima letra pendiente. Si no quedan, vuelve a las "pasapalabra".
  function buscarSiguiente(desde) {
    const n = ROSCO.length;
    for (let k = 1; k <= n; k++) {
      const idx = (desde + k) % n;
      if (estado[idx] === 'pendiente') return idx;
    }
    if (estado.includes('pasa')) {
      estado.forEach((s, i) => { if (s === 'pasa') estado[i] = 'pendiente'; });
      return buscarSiguiente(desde);
    }
    return -1;
  }

  function marcar(nuevoEstado) {
    if (actual < 0 || terminado) return;
    estado[actual] = nuevoEstado;
    mostrarRta = false;
    ultimoOido = '';
    actual = buscarSiguiente(actual);
    render();
    leerActual();
  }

  function onVoz(texto) {
    if (!texto || actual < 0 || terminado) return;
    // Ignora lo que se escucha mientras la voz del juego está leyendo la pista o si es eco de la definición
    if (('speechSynthesis' in window && window.speechSynthesis.speaking) || performance.now() - finHablaTs < 400) return;
    const norm = normalizar100(texto);
    if (norm.startsWith('empieza con') || norm.startsWith('contiene la')) return;
    ultimoOido = texto;
    if (esPasapalabra(texto)) {
      avisar('Pasapalabra');
      marcar('pasa');
      return;
    }
    const rta = ROSCO[actual][2];
    const ok = buscarRespuesta100(texto, [{ texto: rta, alias: [] }]) >= 0;
    if (ok) {
      if (typeof Sonido100 !== 'undefined') Sonido100.acierto();
      sumarPuntos(1);
      avisar(`¡Correcto! (${rta})`);
      marcar('ok');
    } else {
      if (typeof Sonido100 !== 'undefined') Sonido100.error();
      render();
    }
  }

  function alternarMicrofono() {
    if (Microfono.activo) Microfono.detener();
    else Microfono.iniciar(onVoz, () => render());
    render();
  }

  function render() {
    const fin = actual < 0;
    const bloqueado = fin || terminado;
    const aciertos = estado.filter(s => s === 'ok').length;
    const errores = estado.filter(s => s === 'mal').length;
    const pasadas = estado.filter(s => s === 'pasa').length;

    const letras = ROSCO.map(([l], i) => {
      const a = (i / ROSCO.length) * 2 * Math.PI;
      const x = 50 + 44 * Math.sin(a);
      const y = 50 - 44 * Math.cos(a);
      return `<div class="letra ${estado[i]} ${i === actual ? 'actual' : ''}" style="left:${x}%;top:${y}%">${l}</div>`;
    }).join('');

    let centro;
    if (fin || terminado) {
      centro = `<h2 class="letra-grande">${icono(terminado ? 'alarm-clock' : 'trophy')}</h2>
        <p class="definicion">${terminado ? '¡Se acabó el tiempo!' : '¡Terminó el rosco!'}</p>
        <p class="meta">Aciertos: <strong>${aciertos}</strong> de ${ROSCO.length}</p>`;
    } else {
      const [letra, def, rta, tipo] = ROSCO[actual];
      centro = `<p class="meta">${tipo === 'contiene' ? 'Contiene la' : 'Empieza con'}</p>
        <h2 class="letra-grande">${letra}</h2>
        <p class="definicion">${esc(def)}</p>
        ${ultimoOido ? `<p class="meta">Escuché: “${esc(ultimoOido)}”</p>` : ''}
        ${mostrarRta ? `<p class="respuesta-ok">Respuesta: <strong>${rta}</strong></p>` : ''}`;
    }

    cont.innerHTML = `
      <div class="rosco-marcador">
        <div class="rosco-contador ok"><span class="rosco-contador-num">${aciertos}</span><span class="rosco-contador-txt">Aciertos</span></div>
        <div class="rosco-reloj">
          <span class="rosco-reloj-txt">${icono('timer')}Tiempo</span>
          <span class="tiempo" id="rosco-tiempo">${formatoTiempo(timer.restante)}</span>
        </div>
        <div class="rosco-contador mal"><span class="rosco-contador-num">${errores}</span><span class="rosco-contador-txt">Errores</span></div>
        <div class="rosco-contador pasa"><span class="rosco-contador-num">${pasadas}</span><span class="rosco-contador-txt">Pasapalabra</span></div>
        <div class="rosco-equipo">${icono('users')}Responde <strong class="etiqueta-activo"></strong></div>
      </div>
      <div class="rosco">
        ${letras}
        <div class="rosco-centro"><div class="rosco-placa">${centro}</div></div>
      </div>
      <div class="acciones">
        <button class="btn btn-sec" id="r-iniciar" ${bloqueado ? 'disabled' : ''}>${icono(timer.corriendo() ? 'pause' : 'timer')}${timer.corriendo() ? 'Pausar' : 'Iniciar tiempo'}</button>
        <button class="btn ${Microfono.activo ? 'btn-sec' : 'btn-fantasma'}" id="r-mic" ${bloqueado ? 'disabled' : ''}>${icono(Microfono.activo ? 'mic' : 'mic-off')}Micrófono: ${Microfono.activo ? 'ON' : 'OFF'}</button>
        <button class="btn ${vozActiva ? 'btn-sec' : 'btn-fantasma'}" id="r-voz" ${bloqueado ? 'disabled' : ''}>${icono(vozActiva ? 'volume-2' : 'volume-x')}Voz: ${vozActiva ? 'ON' : 'OFF'}</button>
      </div>
      <div class="acciones">
        <button class="btn btn-verde" id="r-ok" ${bloqueado ? 'disabled' : ''}>${icono('check')}Acertó (+1)</button>
        <button class="btn btn-peligro" id="r-mal" ${bloqueado ? 'disabled' : ''}>${icono('x')}Mal</button>
        <button class="btn btn-ambar" id="r-pasa" ${bloqueado ? 'disabled' : ''}>${icono('skip-forward')}Pasapalabra</button>
        <button class="btn btn-fantasma" id="r-rta" ${fin ? 'disabled' : ''}>${icono(mostrarRta ? 'eye-off' : 'eye')}${mostrarRta ? 'Ocultar' : 'Ver'} respuesta</button>
        <button class="btn btn-fantasma" id="r-reiniciar">${icono('rotate-ccw')}Reiniciar</button>
      </div>`;

    cont.querySelector('#r-ok').onclick = () => { sumarPuntos(1); marcar('ok'); };
    cont.querySelector('#r-mal').onclick = () => marcar('mal');
    cont.querySelector('#r-pasa').onclick = () => marcar('pasa');
    cont.querySelector('#r-rta').onclick = () => { mostrarRta = !mostrarRta; render(); };
    cont.querySelector('#r-iniciar').onclick = () => {
      if (timer.corriendo()) {
        timer.pausar();
        detenerVoz();
      } else {
        timer.iniciar();
        leerActual();
      }
      render();
    };
    cont.querySelector('#r-mic').onclick = alternarMicrofono;
    cont.querySelector('#r-voz').onclick = () => {
      vozActiva = !vozActiva;
      if (vozActiva) leerActual(); else detenerVoz();
      render();
    };
    cont.querySelector('#r-reiniciar').onclick = () => {
      estado.fill('pendiente');
      actual = 0;
      terminado = false;
      mostrarRta = false;
      timer.reiniciar(TIEMPO);
      render();
      leerActual();
    };
    actualizarEtiquetas();
  }

  render();
}

// ===================================================
//  3. ADIVINÁ EL VILLANCICO
// ===================================================
// Canciones conocidas en español y clásicos de fiesta.
// yt = ID del video oficial de YouTube (se reproduce solo el fragmento, sin mostrar el video)
const CANCIONES = [
  { genero: 'Fiesta', titulo: 'La Macarena', yt: 'l9qzVqq_6-0' },
  { genero: 'Fiesta', titulo: 'Cumpleaños feliz', yt: 'tznBgIGSi98' },
  { genero: 'Cumbia', titulo: 'La pollera amarilla', yt: 'wxmUNe8PkgQ' },
  { genero: 'Reggaetón', titulo: 'Despacito', yt: 'kJQP7kiw5Fk' },
  { genero: 'Reggaetón', titulo: 'Mi gente', yt: 'wnJ6LuUFpMo' },
  { genero: 'Pop latino', titulo: 'Bailando', yt: 'NUsoVlDFqZg' },
  { genero: 'Pop latino', titulo: 'Caraluna', yt: '-zgDXIi1uYw' },
  { genero: 'Salsa', titulo: 'Oye cómo va', yt: 'BpAXzTpANNw' },
  { genero: 'Salsa', titulo: 'Vivir lo nuestro', yt: 'EGo6d8h2hFE' },
  { genero: 'Cuarteto', titulo: 'Soy cordobés', yt: 'YysyM1Xs52k' },
  { genero: 'Rock nacional', titulo: 'De música ligera', yt: 'T_FkEw27XJ0' },
  { genero: 'Disney', titulo: 'Hakuna Matata', yt: 'bwY3HTMpr3Y' },
  { genero: 'Disney', titulo: 'Bajo el mar', yt: 'JVfZAUw_Ezc' },
  { genero: 'Disney', titulo: 'Libre soy', yt: 'rVjI9YRc4pE' },
];

// Fragmento de la canción (se reproduce desde el video oficial de YouTube)
const INICIO_PISTA = 30;   // segundos desde donde empieza el fragmento
const DURACION_PISTA = 10; // cuántos segundos suena

// Pista que no es letra: cantidad de palabras y primera letra
function pistaTexto(titulo) {
  const palabras = titulo.split(' ');
  return `Pista: ${palabras.length} palabra${palabras.length > 1 ? 's' : ''} · empieza con "${titulo[0].toUpperCase()}"`;
}

function juegoVillancicos(cont) {
  const lista = mezclar(CANCIONES);
  let i = 0;
  let revelado = false;
  let audio = null;
  let audioTimeout = null;

  let barraTick = null;

  function detenerAudio() {
    if (audioTimeout) { clearTimeout(audioTimeout); audioTimeout = null; }
    if (barraTick) { clearInterval(barraTick); barraTick = null; }
    const f = document.getElementById('yt-pista');
    if (f) f.remove();
    const barra = cont.querySelector('#pista-barra');
    if (barra) barra.innerHTML = '';
  }

  // Se registra para que se corte al salir del juego
  _temporizadores.push({ pausar: detenerAudio });

  // Reproduce solo el fragmento del video oficial (el iframe queda invisible: solo se escucha)
  // y muestra una barra con el inicio, el final y el avance.
  function reproducirPista(v) {
    detenerAudio();
    const f = document.createElement('iframe');
    f.id = 'yt-pista';
    f.allow = 'autoplay; encrypted-media';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.src = `https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&controls=0&start=${INICIO_PISTA}&end=${INICIO_PISTA + DURACION_PISTA}`;
    f.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;border:0;left:0;top:0';
    document.body.appendChild(f);

    const barra = cont.querySelector('#pista-barra');
    barra.innerHTML = `
      <div class="pista-tiempos">
        <span>${formatoTiempo(INICIO_PISTA)}</span>
        <span id="pista-actual">${formatoTiempo(INICIO_PISTA)}</span>
        <span>${formatoTiempo(INICIO_PISTA + DURACION_PISTA)}</span>
      </div>
      <div class="pista-track"><div class="pista-fill"></div></div>`;
    const fill = barra.querySelector('.pista-fill');
    const actual = barra.querySelector('#pista-actual');
    const inicio = Date.now();
    barraTick = setInterval(() => {
      const t = Math.min(DURACION_PISTA, (Date.now() - inicio) / 1000);
      fill.style.width = `${(t / DURACION_PISTA) * 100}%`;
      actual.textContent = formatoTiempo(Math.floor(INICIO_PISTA + t));
    }, 200);

    audioTimeout = setTimeout(() => {
      clearInterval(barraTick);
      barraTick = null;
      fill.style.width = '100%';
      actual.textContent = 'Fin';
      const ff = document.getElementById('yt-pista');
      if (ff) ff.remove();
      audioTimeout = null;
    }, (DURACION_PISTA + 1.5) * 1000);
  }

  function render() {
    const v = lista[i];
    cont.innerHTML = `
      <p class="meta">Canción ${i + 1} de ${lista.length} · Género: <strong>${esc(v.genero)}</strong></p>
      <div class="tarjeta-grande">
        <div class="tarjeta-icono">${icono('eighth-notes')}</div>
        <p class="frase">${esc(pistaTexto(v.titulo))}</p>
        <h2 class="pregunta">${revelado ? esc(v.titulo) : '¿Qué canción es?'}</h2>
      </div>
      <div id="pista-barra" class="pista-barra"></div>
      <div class="acciones">
        <button class="btn btn-oro" id="v-audio">${icono('volume-2')}Escuchar pista</button>
        <button class="btn btn-fantasma" id="v-revelar">${icono(revelado ? 'eye-off' : 'eye')}${revelado ? 'Ocultar' : 'Revelar'}</button>
        <button class="btn btn-sec" id="v-siguiente">Siguiente${icono('skip-forward')}</button>
      </div>
      <div class="acciones">${htmlPuntos([1, 2, 3])}</div>`;

    cont.querySelector('#v-audio').onclick = () => reproducirPista(v);
    cont.querySelector('#v-revelar').onclick = () => { revelado = !revelado; render(); };
    cont.querySelector('#v-siguiente').onclick = () => {
      detenerAudio();
      i = (i + 1) % lista.length;
      revelado = false;
      render();
    };
    conectarPuntos(cont);
  }

  render();
}

// ===================================================
//  4. BINGO DE NOCHEBUENA (Solo bolillero + link a imprimibles)
// ===================================================
const BINGO_PALABRAS = [
  'Papá Noel', 'Reno', 'Trineo', 'Chimenea', 'Muérdago', 'Campana', 'Pesebre', 'Estrella',
  'Regalo', 'Turrón', 'Sidra', 'Pan dulce', 'Ángel', 'Villancico', 'Vela', 'Galletas',
  'Calcetín', 'Copos de nieve', 'Duende', 'Cascabel', 'Moño', 'Guirnalda', 'Arbolito',
  'Pavo', 'Vitel toné', 'Champán', 'Bolas', 'Reyes Magos', 'Zanahoria', 'Mantecol',
];

function juegoBingo(cont) {
  let mazo = [];
  let sacadas = [];

  function nuevaPartida() {
    mazo = mezclar(BINGO_PALABRAS);
    sacadas = [];
  }

  function sacar() {
    if (mazo.length === 0) return;
    sacadas.push(mazo.shift());
    render();
  }

  function render() {
    const ultima = sacadas[sacadas.length - 1];
    cont.innerHTML = `
      <div class="bolilla panel">
        <span class="meta">Bolilla actual</span>
        <div class="bola-escena">
          <div class="bola-deco">${icono('star')}</div>
          <h2 class="grande-bola">${ultima ? esc(ultima) : '¡Listos para cantar!'}</h2>
        </div>
        <span class="meta">${sacadas.length} de ${BINGO_PALABRAS.length} sacadas</span>
        <div class="acciones">
          <button class="btn btn-oro" id="b-sacar" ${mazo.length === 0 ? 'disabled' : ''}>${icono('dices')}Sacar bolilla</button>
          <button class="btn btn-fantasma" id="b-nueva">${icono('rotate-ccw')}Nueva partida</button>
          <a class="btn btn-sec" href="bingo-imprimible.html" target="_blank" rel="noopener">${icono('printer')}Imprimir 8 cartones</a>
        </div>
      </div>
      <div class="panel">
        <h3>${icono('list-music')}Ya salieron (${sacadas.length})</h3>
        <div class="bingo-historial">
          ${sacadas.length
            ? [...sacadas].reverse().map((p, i) => `<span class="chip-bola ${i === 0 ? 'ultima' : ''}">${esc(p)}</span>`).join('')
            : '<p class="meta">Todavía no salió ninguna bolilla.</p>'}
        </div>
      </div>
      <div class="acciones">${htmlPuntos([3])}</div>`;

    cont.querySelector('#b-sacar').onclick = sacar;
    cont.querySelector('#b-nueva').onclick = () => { nuevaPartida(); render(); };
    conectarPuntos(cont);
  }

  nuevaPartida();
  render();
}

// ===================================================
//  7. TRIVIA NAVIDEÑA
// ===================================================
const TRIVIA = [
  { p: '¿Cómo se llama el reno más famoso de Papá Noel, el de nariz roja?', op: ['Rodolfo', 'Cometa', 'Cupido', 'Dasher'], correcta: 'Rodolfo' },
  { p: '¿Qué postre con frutas confitadas es típico de la Navidad argentina?', op: ['Pan dulce', 'Flan', 'Tiramisú', 'Cheesecake'], correcta: 'Pan dulce' },
  { p: '¿Qué personaje de Dr. Seuss intenta robarse la Navidad?', op: ['El Grinch', 'Sam', 'Horton', 'El Lorax'], correcta: 'El Grinch' },
  { p: '¿Cómo se llama el dulce de almendras y miel que se come en Navidad?', op: ['Turrón', 'Alfajor', 'Mantecol', 'Garrapiñada'], correcta: 'Turrón' },
  { p: '¿Qué planta se cuelga en la puerta y da permiso para besarse?', op: ['Muérdago', 'Hiedra', 'Acebo', 'Helecho'], correcta: 'Muérdago' },
  { p: '¿En qué país tiene su origen la costumbre del arbolito decorado?', op: ['Alemania', 'Francia', 'Italia', 'Portugal'], correcta: 'Alemania' },
  { p: '¿Qué día se celebra la Nochebuena?', op: ['24 de diciembre', '25 de diciembre', '31 de diciembre', '6 de enero'], correcta: '24 de diciembre' },
  { p: '¿Cómo se llama el villancico más famoso, compuesto en Austria en 1818?', op: ['Noche de paz', 'Jingle Bells', 'Feliz Navidad', 'Blanca Navidad'], correcta: 'Noche de paz' },
  { p: '¿Qué cantante lanzó "All I Want for Christmas Is You"?', op: ['Mariah Carey', 'Madonna', 'Whitney Houston', 'Céline Dion'], correcta: 'Mariah Carey' },
  { p: '¿Cuántos Reyes Magos se mencionan en la tradición más difundida?', op: ['Tres', 'Dos', 'Cuatro', 'Doce'], correcta: 'Tres' },
];

function juegoTrivia(cont) {
  const TIEMPO = 20;
  const preguntas = mezclar(TRIVIA);
  let i = 0;
  let opciones = [];
  let revelada = false;
  let oido = -1; // índice de la opción elegida (clic o micrófono)
  let timerAvance = null;

  function cancelarAvance() {
    if (timerAvance) { clearTimeout(timerAvance); timerAvance = null; }
  }
  _temporizadores.push({ pausar: cancelarAvance });

  function responder(idx) {
    if (revelada || idx < 0 || idx >= opciones.length) return;
    timer.pausar();
    oido = idx;
    revelada = true;
    const correcta = preguntas[i].correcta;
    if (opciones[idx] === correcta) {
      if (typeof Sonido100 !== 'undefined') Sonido100.acierto();
      sumarPuntos(2);
      avisar('¡Correcto! (+2)');
    } else {
      if (typeof Sonido100 !== 'undefined') Sonido100.error();
      avisar(`Era: ${correcta}`);
    }
    render();
    cancelarAvance();
    timerAvance = setTimeout(() => {
      timerAvance = null;
      i++;
      if (i < preguntas.length) cargarPregunta();
      render();
    }, 1500);
  }

  // Recibe lo que dijo alguien: "Muérdago", "Tres", o "opción B" / "letra B"
  function onVoz(texto) {
    if (!texto || revelada) return;
    const norm = normalizar100(texto);
    const letra = norm.match(/(?:opcion|letra)\s+([abcd])\b/);
    let idx = -1;
    if (letra) {
      idx = 'abcd'.indexOf(letra[1]);
    } else {
      // Primero chequeo exacto (sirve para opciones cortas como "Dos" o "Tres")
      idx = opciones.findIndex(o => {
        const no = normalizar100(o);
        return norm === no || norm.split(' ').includes(no);
      });
      if (idx < 0) idx = buscarRespuesta100(texto, opciones.map(o => ({ texto: o, alias: [] })));
    }
    if (idx >= 0 && idx < opciones.length) responder(idx);
  }

  function alternarMicrofono() {
    if (Microfono.activo) Microfono.detener();
    else Microfono.iniciar(onVoz, () => render());
    render();
  }

  const timer = crearTemporizador(
    TIEMPO,
    t => { const el = document.getElementById('t-tiempo'); if (el) el.textContent = t; },
    () => { revelada = true; render(); }
  );

  function cargarPregunta() {
    opciones = mezclar(preguntas[i].op);
    oido = -1;
    revelada = false;
    timer.reiniciar(TIEMPO);
  }

  function render() {
    if (i >= preguntas.length) {
      cont.innerHTML = `
        <div class="tarjeta-grande">
          <div class="tarjeta-icono">${icono('trophy')}</div>
          <h2 class="pregunta">¡Fin de la trivia!</h2>
          <p class="meta">Revisá el marcador de arriba.</p>
          <div class="acciones"><button class="btn btn-oro" id="t-otra">${icono('rotate-ccw')}Jugar de nuevo</button></div>
        </div>`;
      cont.querySelector('#t-otra').onclick = () => { preguntas.splice(0, preguntas.length, ...mezclar(TRIVIA)); i = 0; cargarPregunta(); render(); };
      return;
    }

    const correcta = preguntas[i].correcta;
    cont.innerHTML = `
      <div class="trivia-top">
        <span class="badge-ronda">${icono('circle-question-mark')}Pregunta ${i + 1} de ${preguntas.length}</span>
        <span class="tiempo" id="t-tiempo">${timer.restante}</span>
        <span class="badge-mult">${icono('star')}Vale 2 puntos</span>
      </div>
      <h2 class="pregunta placa-pregunta">${esc(preguntas[i].p)}</h2>
      <div class="respuestas">
        ${opciones.map((o, k) => {
          let clase = '';
          if (revelada) clase = o === correcta ? 'correcta' : 'incorrecta';
          else if (k === oido) clase = 'escuchada';
          return `<div class="respuesta trivia ${clase}" data-op="${k}" style="cursor:pointer"><span class="num">${'ABCD'[k]}</span>${esc(o)}</div>`;
        }).join('')}
      </div>
      <div class="acciones">
        <button class="btn btn-fantasma" id="t-revelar" ${revelada ? 'disabled' : ''}>${icono('eye')}Revelar respuesta</button>
        <button class="btn btn-sec" id="t-start">${icono(timer.corriendo() ? 'pause' : 'timer')}${timer.corriendo() ? 'Pausar' : 'Iniciar ' + TIEMPO + ' s'}</button>
        <button class="btn btn-sec" id="t-sig">Siguiente${icono('skip-forward')}</button>
        <button class="btn ${Microfono.activo ? 'btn-sec' : 'btn-fantasma'}" id="t-mic">${icono(Microfono.activo ? 'mic' : 'mic-off')}Micrófono: ${Microfono.activo ? 'ON' : 'OFF'}</button>
      </div>
      <div class="acciones">${htmlPuntos([2])}</div>`;

    cont.querySelectorAll('[data-op]').forEach(el => {
      el.onclick = () => responder(Number(el.dataset.op));
    });
    cont.querySelector('#t-revelar').onclick = () => {
      cancelarAvance();
      timer.pausar();
      revelada = true;
      render();
    };
    cont.querySelector('#t-start').onclick = () => {
      if (timer.corriendo()) timer.pausar(); else timer.iniciar();
      render();
    };
    cont.querySelector('#t-mic').onclick = alternarMicrofono;
    cont.querySelector('#t-sig').onclick = () => {
      cancelarAvance();
      i++;
      if (i < preguntas.length) cargarPregunta();
      render();
    };
    conectarPuntos(cont);
  }

  cargarPregunta();
  render();
}

// ===================================================
//  8. PASÁ EL REGALO (con música navideña y corte random)
// ===================================================
const PRENDAS = [
  'Cantá un villancico con voz de Papá Noel',
  'Hacé 10 sentadillas',
  'Imitá a un reno',
  'Contá un chiste navideño',
  'Bailá 15 segundos sin música',
  'Dale un abrazo al de tu derecha',
  'Hablá como un elfo durante una ronda',
  'Decí tres cosas que agradecés de este año',
  'Imitá a alguien de la familia',
  'Poné la mejor cara de Grinch hasta la próxima ronda',
  'Tomá un trago sin usar las manos',
  'Mandale un audio navideño dramático a alguien de la mesa',
];

function crearMusicaNavidad() {
  // Melodía de Jingle Bells: [frecuencia Hz, duración en beats]
  const NOTAS = [
    [659.25, 1], [659.25, 1], [659.25, 2],
    [659.25, 1], [659.25, 1], [659.25, 2],
    [659.25, 1], [783.99, 1], [523.25, 1.5], [587.33, 0.5], [659.25, 4],
    [698.46, 1], [698.46, 1], [698.46, 1.5], [698.46, 0.5],
    [698.46, 1], [659.25, 1], [659.25, 1], [659.25, 0.5], [659.25, 0.5],
    [659.25, 1], [587.33, 1], [587.33, 1], [659.25, 1], [587.33, 2], [783.99, 2],
  ];
  const BEAT_MS = 210;
  let ctx = null;
  let timeoutId = null;
  let tocando = false;
  let paso = 0;

  function obtenerCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tocarNota(freq, durSeg) {
    const c = obtenerCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, c.currentTime);
    gain.gain.setValueAtTime(0.22, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + durSeg);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + durSeg);
  }

  function siguienteNota() {
    if (!tocando) return;
    const [freq, beats] = NOTAS[paso % NOTAS.length];
    paso++;
    tocarNota(freq, (beats * BEAT_MS) / 1000 * 0.9);
    timeoutId = setTimeout(siguienteNota, beats * BEAT_MS);
  }

  const controlador = {
    iniciar() {
      if (tocando) return;
      tocando = true;
      paso = 0;
      siguienteNota();
    },
    pausar() {
      tocando = false;
      if (timeoutId !== null) { clearTimeout(timeoutId); timeoutId = null; }
    },
    freno() {
      controlador.pausar();
      const c = obtenerCtx();
      if (!c) return;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, c.currentTime);
      osc.frequency.exponentialRampToValueAtTime(95, c.currentTime + 0.45);
      gain.gain.setValueAtTime(0.25, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + 0.45);
    },
  };

  _temporizadores.push(controlador);
  return controlador;
}

// ===================================================
//  Música de YouTube para "Pasá el regalo"
// ===================================================
const YT_MUSICA_REGALO = 'TFsZy9t-qDc'; // Brenda Lee - Rockin' Around the Christmas Tree

function cargarYoutubeApiJuegos() {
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

function crearMusicaYoutube(contenedor, videoId) {
  let player = null;
  let listo = false;
  let sonando = false;
  let ctx = null;

  function obtenerCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function sonarFreno() {
    const c = obtenerCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(420, c.currentTime);
    osc.frequency.exponentialRampToValueAtTime(95, c.currentTime + 0.45);
    gain.gain.setValueAtTime(0.28, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + 0.45);
  }

  cargarYoutubeApiJuegos().then(() => {
    if (!contenedor.isConnected) return;
    player = new YT.Player(contenedor, {
      width: '200',
      height: '200',
      videoId,
      playerVars: { rel: 0, playsinline: 1 },
      events: {
        onReady: () => {
          listo = true;
          if (sonando) player.playVideo();
        },
        onStateChange: (e) => {
          // Si la canción termina antes del corte, vuelve a arrancar
          if (e.data === YT.PlayerState.ENDED && sonando) {
            player.seekTo(0, true);
            player.playVideo();
          }
        },
      },
    });
  });

  const controlador = {
    iniciar() {
      obtenerCtx(); // desbloquea audio con el clic del usuario
      sonando = true;
      if (listo) player.playVideo();
    },
    pausar() {
      sonando = false;
      if (listo && player && typeof player.pauseVideo === 'function') player.pauseVideo();
    },
    freno() {
      controlador.pausar();
      sonarFreno();
    },
  };

  _temporizadores.push(controlador);
  return controlador;
}

function juegoPasarRegalo(contExterior) {
  // El reproductor de YouTube queda oculto fuera de pantalla para que solo se escuche la música
  contExterior.innerHTML = `
    <div id="p-yt-box" style="position:fixed;left:-9999px;top:0;width:200px;height:200px;opacity:0;pointer-events:none" aria-hidden="true"></div>
    <div id="p-ui"></div>`;
  const ytBox = contExterior.querySelector('#p-yt-box');
  const cont = contExterior.querySelector('#p-ui');

  let fase = 'listo'; // listo | jugando | parado
  let prenda = '';
  let poolPrendas = mezclar(PRENDAS);
  let nombres = [];
  let quienEmpieza = '';
  let elegido = null;

  const musica = crearMusicaYoutube(ytBox, YT_MUSICA_REGALO);
  const timer = crearTemporizador(1, null, () => parar());

  function sacarPrenda() {
    if (poolPrendas.length === 0) poolPrendas = mezclar(PRENDAS);
    return poolPrendas.shift();
  }

  function elegirAlAzar() {
    return nombres[Math.floor(Math.random() * nombres.length)];
  }

  function arrancarMusica(siguiente) {
    fase = 'jugando';
    quienEmpieza = siguiente || elegirAlAzar();
    elegido = null;
    // Corte random entre 6 y 18 segundos
    const segundos = 6 + Math.floor(Math.random() * 13);
    timer.reiniciar(segundos);
    timer.iniciar();
    musica.iniciar();
    render();
  }

  function parar() {
    timer.pausar();
    musica.freno();
    fase = 'parado';
    elegido = null;
    prenda = sacarPrenda();
    render();
  }

  function render() {
    if (fase === 'listo') {
      cont.innerHTML = `
        <div class="ronda panel">
          <div class="regalo">${icono('gift')}</div>
          <h2 class="pregunta">¡Pasá el regalo!</h2>
          <p class="meta">¿Quiénes juegan? (uno por línea)</p>
          <textarea id="p-nombres">Dylan\nErika\nAngie\nGatu\nSeba\nCami\nSofi\nLuchi</textarea>
          <div class="acciones">
            <button class="btn btn-oro" id="p-empezar">${icono('play')}Empezar música</button>
          </div>
        </div>`;
      cont.querySelector('#p-empezar').onclick = () => {
        nombres = cont.querySelector('#p-nombres').value.split('\n').map(s => s.trim()).filter(Boolean);
        if (nombres.length < 2) { avisar('Necesitás al menos 2 personas'); return; }
        arrancarMusica();
      };
      return;
    }

    if (fase === 'jugando') {
      cont.innerHTML = `
        <div class="ronda panel">
          <p class="meta meta-destacada">${icono('eighth-notes')}¡Suena la música! Pásense el regalo rápido…</p>
          <h2 class="pregunta">Empieza: <span style="color:var(--oro)">${esc(quienEmpieza)}</span></h2>
          <div class="regalo bailando">${icono('gift')}</div>
        </div>`;
      return;
    }

    cont.innerHTML = `
      <div class="ronda panel">
        <p class="meta meta-destacada alerta">${icono('square')}¡Paró la música!</p>
        <h2 class="pregunta">Quien tiene el regalo debe:</h2>
        <p class="prenda">${esc(prenda)}</p>
        <p class="meta" style="margin-top:14px">¿A quién le quedó el regalo?</p>
        <div class="circulo">
          ${nombres.map((n, i) => `
            <button type="button" class="persona ${elegido === n ? 'tiene' : ''}" data-persona="${i}" style="cursor:pointer;font:inherit">${esc(n)}</button>
          `).join('')}
        </div>
        <div class="acciones" style="margin-top:14px">
          <button class="btn btn-oro" id="p-cumplio" ${!elegido ? 'disabled' : ''}>${icono('check')}Cumplió (+2)</button>
          <button class="btn btn-peligro" id="p-no-cumplio" ${!elegido ? 'disabled' : ''}>${icono('x')}No cumplió</button>
          <button class="btn btn-fantasma" id="p-otra-prenda">${icono('dices')}Otra prenda</button>
        </div>
      </div>`;

    cont.querySelectorAll('[data-persona]').forEach(btn => {
      btn.onclick = () => {
        elegido = nombres[Number(btn.dataset.persona)];
        render();
      };
    });
    cont.querySelector('#p-cumplio').onclick = () => {
      if (!elegido) return;
      const persona = elegido;
      sumarPuntos(2);
      avisar(`¡${persona} cumplió! +2 puntos`);
      arrancarMusica(persona);
    };
    cont.querySelector('#p-no-cumplio').onclick = () => {
      if (!elegido) return;
      const persona = elegido;
      avisar(`${persona} no cumplió (0 puntos)`);
      arrancarMusica(persona);
    };
    cont.querySelector('#p-otra-prenda').onclick = () => {
      prenda = sacarPrenda();
      render();
    };
  }

  render();
}

// ===================================================
//  9. ¿QUIÉN SOY?
// ===================================================
const PERSONAJES = [
  'Papá Noel', 'El Grinch', 'Rodolfo', 'Frosty, el muñeco de nieve', 'Un elfo', 'Un trineo',
  'Una chimenea', 'Un pavo', 'Turrón', 'Pan dulce', 'Muérdago', 'Una vela', 'Un calcetín',
  'Una campana', 'El pesebre', 'Los Reyes Magos', 'El arbolito de Navidad', 'Las luces de Navidad',
  'La sidra', 'Un ángel',
];

function juegoQuienSoy(cont) {
  const MAX_PREGUNTAS = 20;
  let pool = mezclar(PERSONAJES);
  let idx = 0;
  let visible = false;
  let preguntas = 0;

  function siguientePersonaje() {
    idx++;
    if (idx >= pool.length) { pool = mezclar(PERSONAJES); idx = 0; }
    visible = false;
    preguntas = 0;
    render();
  }

  function render() {
    const personaje = pool[idx];
    const agotadas = preguntas >= MAX_PREGUNTAS;
    cont.innerHTML = `
      <div class="tarjeta-grande">
        <p class="meta">Pregunta ${preguntas} de ${MAX_PREGUNTAS}</p>
        <h2 class="pregunta">${visible ? esc(personaje) : 'Pensá en el personaje'}</h2>
        <p class="meta">Solo quien piensa debe mirar la pantalla.</p>
      </div>
      <div class="acciones">
        <button class="btn btn-fantasma" id="q-ver">${visible ? 'Ocultar' : 'Ver personaje'}</button>
        <button class="btn btn-sec" id="q-mas" ${agotadas ? 'disabled' : ''}>+1 pregunta</button>
      </div>
      <div class="acciones">
        <button class="btn btn-oro" id="q-ok">¡Adivinó! +3 para <strong class="etiqueta-activo"></strong></button>
        <button class="btn btn-peligro" id="q-rinden">Se rinden</button>
      </div>
      ${agotadas ? '<p class="meta">¡Se acabaron las preguntas!</p>' : ''}`;

    cont.querySelector('#q-ver').onclick = () => { visible = !visible; render(); };
    cont.querySelector('#q-mas').onclick = () => { preguntas++; render(); };
    cont.querySelector('#q-ok').onclick = () => { sumarPuntos(3); siguientePersonaje(); };
    cont.querySelector('#q-rinden').onclick = () => {
      avisar(`Era: ${personaje}`);
      siguientePersonaje();
    };
    actualizarEtiquetas();
  }

  render();
}

// ===================================================
//  10. ADIVINÁ LA SILUETA (en negro, 3 niveles + micrófono)
// ===================================================
const SILUETAS_NIVELES = {
  muy_facil: {
    nombre: 'Muy fácil',
    puntos: 1,
    rotar: false,
    items: [
      { icono: '🦌', correcta: 'Reno', op: ['Reno', 'Caballo', 'Perro', 'Alce'] },
      { icono: '⛄', correcta: 'Muñeco de nieve', op: ['Muñeco de nieve', 'Papá Noel', 'Pingüino', 'Oso polar'] },
      { icono: '🔔', correcta: 'Campana', op: ['Campana', 'Copa', 'Lámpara', 'Gorro'] },
      { icono: '🛷', correcta: 'Trineo', op: ['Trineo', 'Barco', 'Auto', 'Patín'] },
      { icono: '🧦', correcta: 'Media navideña', op: ['Media navideña', 'Bota', 'Guante', 'Gorro'] },
      { icono: '🕯️', correcta: 'Vela', op: ['Vela', 'Antorcha', 'Botella', 'Chimenea'] },
      { icono: '🎁', correcta: 'Regalo', op: ['Regalo', 'Caja fuerte', 'Torta', 'Valija'] },
      { icono: '🎄', correcta: 'Árbol de Navidad', op: ['Árbol de Navidad', 'Pino sin adornos', 'Cactus', 'Montaña'] },
      { icono: '🎅', correcta: 'Papá Noel', op: ['Papá Noel', 'Duende', 'Mago', 'Chef'] },
      { icono: '⭐', correcta: 'Estrella', op: ['Estrella', 'Sol', 'Flor', 'Copo de nieve'] },
      { icono: '🍾', correcta: 'Botella de sidra', op: ['Botella de sidra', 'Cohete', 'Vela', 'Copa'] },
      { icono: '🐧', correcta: 'Pingüino', op: ['Pingüino', 'Búho', 'Pato', 'Oso'] },
      { icono: '❄️', correcta: 'Copo de nieve', op: ['Copo de nieve', 'Estrella', 'Flor', 'Telaraña'] },
      { icono: '👼', correcta: 'Ángel', op: ['Ángel', 'Hada', 'Bebé', 'Duende'] },
    ],
  },
  facil: {
    nombre: 'Fácil',
    puntos: 2,
    rotar: false,
    items: [
      { icono: '🍪', correcta: 'Galletita', op: ['Galletita', 'Moneda', 'Reloj', 'Luna llena'] },
      { icono: '🧣', correcta: 'Bufanda', op: ['Bufanda', 'Serpiente', 'Cinturón', 'Lazo'] },
      { icono: '🧤', correcta: 'Guantes', op: ['Guantes', 'Medias', 'Hojas', 'Manoplas'] },
      { icono: '🦉', correcta: 'Búho', op: ['Búho', 'Pingüino', 'Gato', 'Murciélago'] },
      { icono: '🍰', correcta: 'Porción de torta', op: ['Porción de torta', 'Porción de pizza', 'Queso', 'Sándwich'] },
      { icono: '🥂', correcta: 'Copas brindando', op: ['Copas brindando', 'Campanas', 'Velas', 'Flores'] },
      { icono: '🧸', correcta: 'Oso de peluche', op: ['Oso de peluche', 'Conejo', 'Perro', 'Muñeco'] },
      { icono: '🎻', correcta: 'Violín', op: ['Violín', 'Guitarra', 'Ukelele', 'Remo'] },
      { icono: '👑', correcta: 'Corona', op: ['Corona', 'Flor', 'Sombrero', 'Estrella'] },
      { icono: '🎺', correcta: 'Trompeta', op: ['Trompeta', 'Megáfono', 'Linterna', 'Flauta'] },
      { icono: '🧁', correcta: 'Cupcake', op: ['Cupcake', 'Helado', 'Hongo', 'Vela'] },
      { icono: '🏠', correcta: 'Casa', op: ['Casa', 'Iglesia', 'Granero', 'Castillo'] },
    ],
  },
  dificil: {
    nombre: 'Difícil',
    puntos: 3,
    rotar: true,
    items: [
      { icono: '🥨', correcta: 'Pretzel', op: ['Pretzel', 'Moño', 'Nudo', 'Corazón'] },
      { icono: '🥐', correcta: 'Medialuna', op: ['Medialuna', 'Luna', 'Banana', 'Bumerán'] },
      { icono: '🫖', correcta: 'Tetera', op: ['Tetera', 'Lámpara mágica', 'Regadera', 'Jarra'] },
      { icono: '🎀', correcta: 'Moño', op: ['Moño', 'Mariposa', 'Caramelo', 'Corbata'] },
      { icono: '🌰', correcta: 'Castaña', op: ['Castaña', 'Bellota', 'Cebolla', 'Higo'] },
      { icono: '🦊', correcta: 'Zorro', op: ['Zorro', 'Lobo', 'Perro', 'Gato'] },
      { icono: '🪅', correcta: 'Piñata', op: ['Piñata', 'Caballo', 'Unicornio', 'Reno'] },
      { icono: '🪘', correcta: 'Tambor', op: ['Tambor', 'Balde', 'Maceta', 'Taza'] },
      { icono: '🦪', correcta: 'Ostra', op: ['Ostra', 'Almeja', 'Nuez', 'Piedra'] },
      { icono: '🫙', correcta: 'Frasco', op: ['Frasco', 'Botella', 'Vela en vaso', 'Farol'] },
      { icono: '🥥', correcta: 'Coco', op: ['Coco', 'Bola navideña', 'Nuez', 'Pelota'] },
      { icono: '🦡', correcta: 'Tejón', op: ['Tejón', 'Mapache', 'Zorro', 'Oso hormiguero'] },
    ],
  },
};

function juegoSiluetas(cont) {
  const TIEMPO = 5;
  let nivelKey = 'muy_facil';
  let pool = [];
  let i = 0;
  let opciones = [];
  let elegida = -1; // índice elegido (por clic o micrófono)
  let resultado = ''; // '' | 'ok' | 'no' | 'tiempo'
  let ultimoOido = '';
  let angulo = 0;
  let audioCtx = null;

  function sonarPip(urgente, largo) {
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(largo ? 440 : (urgente ? 1100 : 880), audioCtx.currentTime);
      const dur = largo ? 0.38 : 0.09;
      gain.gain.setValueAtTime(0.22, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (_) { /* sin audio */ }
  }

  const timer = crearTemporizador(
    TIEMPO,
    t => {
      const el = document.getElementById('s-tiempo');
      if (el) {
        el.textContent = `${t}s`;
        el.style.color = t <= 2 ? 'var(--rojo)' : '';
      }
      if (t > 0) sonarPip(t <= 2, false);
    },
    () => {
      if (resultado) return;
      resultado = 'tiempo';
      sonarPip(true, true);
      render();
    }
  );

  function iniciarNivel(clave) {
    nivelKey = clave;
    pool = mezclar(SILUETAS_NIVELES[nivelKey].items);
    i = 0;
    cargar();
    render();
  }

  function cargar() {
    opciones = mezclar(pool[i].op);
    elegida = -1;
    resultado = '';
    ultimoOido = '';
    const angulos = [-135, -90, -45, 45, 90, 135, 180];
    angulo = SILUETAS_NIVELES[nivelKey].rotar
      ? angulos[Math.floor(Math.random() * angulos.length)]
      : 0;
    timer.reiniciar(TIEMPO);
    timer.iniciar();
    sonarPip(false, false);
  }

  function responder(idx) {
    if (resultado || idx < 0 || idx >= opciones.length) return;
    timer.pausar();
    elegida = idx;
    const ok = opciones[idx] === pool[i].correcta;
    resultado = ok ? 'ok' : 'no';
    if (ok) {
      if (typeof Sonido100 !== 'undefined') Sonido100.acierto();
      sumarPuntos(SILUETAS_NIVELES[nivelKey].puntos);
    } else {
      if (typeof Sonido100 !== 'undefined') Sonido100.error();
    }
    render();
  }

  function onVoz(texto) {
    if (!texto || resultado) return;
    ultimoOido = texto;
    const norm = normalizar100(texto);
    const letra = norm.match(/(?:opcion|letra)\s+([abcd])\b/);
    let idx = -1;
    if (letra) {
      idx = 'abcd'.indexOf(letra[1]);
    } else {
      idx = buscarRespuesta100(texto, opciones.map(o => ({ texto: o, alias: [] })));
    }
    if (idx >= 0) responder(idx);
    else render();
  }

  function alternarMicrofono() {
    if (Microfono.activo) Microfono.detener();
    else Microfono.iniciar(onVoz, () => render());
    render();
  }

  function selectorNivelesHTML() {
    return `<div class="acciones" style="margin-top:0;margin-bottom:14px">
      ${Object.entries(SILUETAS_NIVELES).map(([k, nv]) => `
        <button type="button" class="btn ${k === nivelKey ? 'btn-oro' : 'btn-fantasma'}" data-nivel="${k}">
          ${esc(nv.nombre)} (+${nv.puntos})
        </button>`).join('')}
    </div>`;
  }

  function conectarNiveles() {
    cont.querySelectorAll('[data-nivel]').forEach(b => {
      b.onclick = () => { if (b.dataset.nivel !== nivelKey) iniciarNivel(b.dataset.nivel); };
    });
  }

  function render() {
    const nv = SILUETAS_NIVELES[nivelKey];
    if (i >= pool.length) {
      cont.innerHTML = `
        ${selectorNivelesHTML()}
        <div class="tarjeta-grande">
          <div class="tarjeta-icono">${icono('trophy')}</div>
          <h2 class="pregunta">¡Fin del nivel ${esc(nv.nombre)}!</h2>
          <p class="meta">Revisá el marcador de arriba o probá otro nivel.</p>
          <div class="acciones"><button class="btn btn-oro" id="s-otra">${icono('rotate-ccw')}Jugar este nivel de nuevo</button></div>
        </div>`;
      conectarNiveles();
      cont.querySelector('#s-otra').onclick = () => iniciarNivel(nivelKey);
      return;
    }

    const s = pool[i];
    const revelada = resultado !== '';
    const estiloRot = !revelada && angulo ? `style="transform:rotate(${angulo}deg)"` : '';
    cont.innerHTML = `
      ${selectorNivelesHTML()}
      <div class="trivia-top">
        <span class="badge-ronda">${icono('scan-search')}Silueta ${i + 1} de ${pool.length} · ${esc(nv.nombre)}</span>
        <span class="tiempo" id="s-tiempo" style="${timer.restante <= 2 ? 'color:var(--rojo)' : ''}">${timer.restante}s</span>
        <span class="badge-ronda">${icono('users')}<strong class="etiqueta-activo"></strong></span>
      </div>
      <div class="silueta-caja">
        <div class="silueta-icono ${revelada ? 'revelada' : ''}" ${estiloRot}>${s.icono}</div>
        ${resultado === 'ok' ? `<div class="silueta-badge ok">${icono('check')}¡OK! +${nv.puntos} ${nv.puntos === 1 ? 'punto' : 'puntos'}</div>` : ''}
        ${resultado === 'no' ? `<div class="silueta-badge no">${icono('x')}NO OK · Era ${esc(s.correcta)}</div>` : ''}
        ${resultado === 'tiempo' ? `<div class="silueta-badge no">${icono('alarm-clock')}¡Se acabó el tiempo! · Era ${esc(s.correcta)}</div>` : ''}
        ${!revelada && ultimoOido ? `<p class="meta">Escuché: “${esc(ultimoOido)}”</p>` : ''}
      </div>
      <div class="respuestas">
        ${opciones.map((o, k) => {
          let clase = '';
          if (revelada) {
            if (o === s.correcta) clase = 'correcta';
            else if (k === elegida) clase = 'incorrecta';
          }
          return `<button type="button" class="respuesta ${clase}" data-k="${k}" ${revelada ? 'disabled' : ''}>
            <span class="num">${'ABCD'[k]}</span>${esc(o)}
          </button>`;
        }).join('')}
      </div>
      <div class="acciones">
        <button class="btn ${Microfono.activo ? 'btn-sec' : 'btn-fantasma'}" id="s-mic">${icono(Microfono.activo ? 'mic' : 'mic-off')}Micrófono: ${Microfono.activo ? 'ON' : 'OFF'}</button>
        <button class="btn btn-oro" id="s-sig">Siguiente${icono('skip-forward')}</button>
      </div>`;

    conectarNiveles();
    cont.querySelectorAll('.respuesta').forEach(b => {
      b.onclick = () => responder(Number(b.dataset.k));
    });
    cont.querySelector('#s-mic').onclick = alternarMicrofono;
    cont.querySelector('#s-sig').onclick = () => {
      i++;
      if (i < pool.length) cargar();
      render();
    };
    actualizarEtiquetas();
  }

  iniciarNivel('muy_facil');
}
