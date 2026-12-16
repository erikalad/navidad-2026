// ===================================================
//  JUEGOS NAVIDEÑOS
//  Cada juego es una función iniciar(contenedor).
//  Usa sumarPuntos(), conectarPuntos() y crearTemporizador() de app.js
// ===================================================

// ---------- Registro de juegos (aparecen en el menú) ----------
const JUEGOS = [
  { slug: 'pasa-el-regalo', icono: 'gift', acento: '#16c47f', nivel: 'Fácil', titulo: 'Pasá el regalo', descripcion: 'Suena la música y se corta sola. Al que le toca, cumple la prenda.', voz: 'Arrancamos fácil. Pasá el regalo. Suena la música y se corta sola. Al que le toca, cumple la prenda.', iniciar: juegoPasarRegalo, individual: true },
  { slug: 'trato-hecho', icono: 'briefcase', acento: '#f59e0b', nivel: 'Maletines', titulo: 'Trato Hecho', descripcion: 'Maletines, ofertas y La Banca.', voz: 'Trato Hecho. Maletines, ofertas y La Banca.', iniciar: juegoTratoHecho, individual: true },
  { slug: 'pasapalabra', icono: 'whole-word', acento: '#ff8a1f', nivel: 'El rosco', titulo: 'Pasapalabra', descripcion: 'Un rosco para cada uno, cuatro minutos. Pasan todos.', voz: 'Pasapalabra. Un rosco para cada uno, con cuatro minutos. Pasamos todos, alternando equipos.', iniciar: juegoRosco, individual: true },
  { slug: 'silueta', icono: 'scan-search', acento: '#38d6ff', nivel: 'Fácil', titulo: 'Adiviná la silueta', descripcion: 'Siluetas para cada uno: una sombra, cuatro opciones y cinco segundos.', voz: 'Ahora más fácil. Adiviná la silueta. Una sombra, cuatro opciones, y cinco segundos para decir cuál es.', iniciar: juegoSiluetas, individual: true },
  { slug: 'adivina-la-cancion', icono: 'eighth-notes', acento: '#d946ef', nivel: 'Para cantar', titulo: 'Adiviná la canción', descripcion: 'Una canción para cada uno, por turno. Diez segundos y decís el nombre.', voz: 'Adiviná la canción. Una canción para cada uno, por turno. Suenan diez segundos, y decís el nombre del tema.', iniciar: juegoVillancicos, individual: true },
  { slug: 'trivia', icono: 'circle-question-mark', acento: '#8b5cf6', nivel: 'Preguntas', titulo: 'Trivia navideña', descripcion: 'Como en Ahora caigo: letras de ayuda, reloj y trampilla. La difícil vale el doble.', voz: 'Trivia navideña, al estilo Ahora caigo. Si no la sacás, se abre la trampilla. La difícil vale el doble.', iniciar: juegoTrivia, individual: true },
  { slug: 'karaoke', icono: 'mic-vocal', acento: '#e11d48', nivel: 'Show', titulo: 'La Voz Karaoke', descripcion: 'Cantá y hacé girar las cuatro sillas.', voz: 'La Voz. Karaoke. Se canta, y se hacen girar las sillas.', iniciar: juegoKaraoke },
  { slug: '100-argentinos', icono: 'messages-square', acento: '#2f7bff', nivel: 'En familia', titulo: '100 argentinos dicen', descripcion: 'Adiviná las respuestas más votadas de la familia.', voz: 'Cien argentinos dicen. Hay que adivinar lo que más contestó la familia.', iniciar: juego100 },
];

// ===================================================
//  1. 100 ARGENTINOS DICEN -> ver js/cien-argentinos.js
// ===================================================

// ===================================================
//  2. ROSCO NAVIDEÑO (estilo Pasapalabra)
// ===================================================
// [letra, definición, respuesta, tipo]  tipo: 'empieza' | 'contiene'
const ROSCO = [
  ['A', 'Lo armamos y decoramos en diciembre', 'ÁRBOL', 'empieza', ['arbolito', 'arbol de navidad', 'pino']],
  ['B', 'Lo que hacemos chocando las copas a las 12', 'BRINDIS', 'empieza', ['brindar', 'brindamos']],
  ['C', 'Suena en los villancicos y en las iglesias', 'CAMPANA', 'empieza', ['campanas', 'campanita', 'campanitas']],
  ['D', 'El mes de la Navidad', 'DICIEMBRE', 'empieza', []],
  ['E', 'Lo que va en la punta del arbolito', 'ESTRELLA', 'empieza', ['estrellita', 'la estrella']],
  ['F', 'Con quienes nos juntamos a pasar Nochebuena', 'FAMILIA', 'empieza', ['la familia', 'familiares', 'flia']],
  ['G', 'Personaje verde que odia la Navidad', 'GRINCH', 'empieza', ['el grinch']],
  ['H', 'Lo que siempre falta en la bebida el 24', 'HIELO', 'empieza', ['hielito', 'cubitos de hielo']],
  ['I', 'Estación en la que cae Navidad en el hemisferio norte', 'INVIERNO', 'empieza', []],
  ['J', 'Regalo clásico que piden los chicos', 'JUGUETE', 'empieza', ['juguetes', 'juguetito']],
  ['L', 'Se enroscan en el arbolito para que brille', 'LUCES', 'empieza', ['luz', 'lucecitas', 'las luces']],
  ['M', 'Clásico dulce de maní de la mesa navideña argentina', 'MANTECOL', 'empieza', ['mantecol']],
  ['N', 'La fiesta del 25 de diciembre', 'NAVIDAD', 'empieza', []],
  ['Ñ', 'Adorno que se le pone arriba a los regalos', 'MOÑO', 'contiene', ['monos', 'moñito', 'monito']],
  ['O', 'Uno de los regalos de los Reyes Magos', 'ORO', 'empieza', []],
  ['P', 'El señor de barba blanca y traje rojo', 'PAPÁ NOEL', 'empieza', ['papa noel', 'papa noe']],
  ['Q', 'Como vienen envueltos los regalos', 'PAQUETE', 'contiene', ['paquetes', 'paquetito']],
  ['R', 'Animal que tira del trineo de Papá Noel', 'RENO', 'empieza', ['renos', 'rodolfo']],
  ['S', 'Bebida clásica para brindar a medianoche', 'SIDRA', 'empieza', ['sidrita']],
  ['T', 'Dulce navideño de almendras o maní', 'TURRÓN', 'empieza', ['turrones']],
  ['U', 'Fruta que se come a las 12 para pedir deseos', 'UVAS', 'empieza', ['uva']],
  ['V', 'Plato frío con carne y salsa que no falta en la mesa argentina', 'VITEL TONÉ', 'empieza', ['vitel', 'vitel tone', 'vitel thone']],
  ['Y', 'Melchor, Gaspar y Baltasar', 'REYES', 'contiene', ['reyes magos', 'los reyes', 'tres reyes']],
  ['Z', 'Lo que se deja al lado del arbolito para los Reyes Magos', 'ZAPATOS', 'empieza', ['zapato', 'zapatitos', 'zapatillas', 'zapatilla']],
];

// Reconoce "pasapalabra" aunque el micrófono lo separe: "pasa palabra", "pasa la palabra", "pasar la palabra", etc.
function esPasapalabra(texto) {
  const norm = normalizar100(texto);
  if (!norm) return false;
  const junto = norm.replace(/\s+/g, '');
  if (/pas\w*palabr/.test(junto)) return true;
  return norm === 'paso' || norm === 'pasa' || norm === 'pasar';
}

// Cada uno juega su propio rosco, con 4 minutos. Los turnos alternan equipos
// (uno de un equipo, después uno del otro) hasta que pasan todos.
// Puntos para el equipo de quien juega:
//   +1 por cada letra acertada, en el momento.
//   Rosco completo: +3 de premio, más 1 por cada minuto entero que sobró.
//   Se acabó el tiempo con letras sin contestar: se resta en proporción a las que
//   faltaron, hasta 3 (hasta un tercio del rosco: −1; hasta dos tercios: −2; más: −3).
const TIEMPO_ROSCO = 240;

function premioRosco(total, faltan, restanteSeg) {
  if (faltan <= 0) {
    const minutos = Math.max(0, Math.floor(restanteSeg / 60));
    return { completo: true, minutos, faltan: 0, puntos: 3 + minutos };
  }
  return { completo: false, minutos: 0, faltan, puntos: -Math.min(3, Math.ceil((3 * faltan) / total)) };
}

function juegoRosco(cont) {
  const arranque = typeof marcarArranque === 'function' ? marcarArranque('pasapalabra') : { persona: null, decirAhora: false };
  const orden = typeof ordenPorEquipos === 'function' ? ordenPorEquipos(arranque.persona && arranque.persona.id) : [];
  if (!orden.length) orden.push(null);
  const resultados = [];
  let turnoIdx = 0;
  let quien = null;
  let rosco = [];
  let estado = []; // pendiente | ok | mal | pasa
  let actual = 0;
  let fase = 'juega'; // juega | resultado | resumen
  let terminado = false; // el turno de esta persona ya cerró
  let mostrarRta = false;
  let ultimoOido = '';
  let vozActiva = true;
  let finHablaTs = 0;
  let micPausadoPorVoz = false;
  let timerReanudarMic = null;
  let timerPausaVoz = null;
  let eraLaCorrecta = null; // { letra, rta } de la última que se marcó mal
  let puntosTurno = 0;
  let token = 0;

  const nombreDe = id => (id && typeof nombrePersona === 'function' ? nombrePersona(id) : '');
  const equipoDeId = id => (id && typeof equipoDe === 'function' ? equipoDe(id) : -1);
  const nombreEquipo = eq => (eq >= 0 && equipos[eq] ? equipos[eq].nombre : '');
  const nivelDe = id => (typeof NIVEL_PERSONA !== 'undefined' && NIVEL_PERSONA[id]) || '';

  // Los puntos van siempre al equipo de quien está jugando su rosco
  function sumarTurno(n) {
    const eq = equipoDeId(quien);
    if (eq >= 0) sumarPuntos(n, eq);
    else sumarPuntos(n);
  }

  function detenerVoz() {
    if (timerPausaVoz) { clearTimeout(timerPausaVoz); timerPausaVoz = null; }
    if (timerReanudarMic) { clearTimeout(timerReanudarMic); timerReanudarMic = null; }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  function crearUtterance(texto) {
    return hablar(texto, { rate: 1.05 });
  }

  // Como Iván de Pineda: "Con la A…" / "Contiene la Ñ…". Si la anterior estuvo mal, primero dice cuál era.
  function leerActual(prefijo) {
    if (!vozActiva || actual < 0 || terminado || !('speechSynthesis' in window)) return;
    detenerVoz();
    // Pausa el micrófono mientras la compu lee la pista para que no se escuche a sí misma
    if (Microfono.activo) {
      micPausadoPorVoz = true;
      Microfono.detener();
    }
    const [letra, def, , tipo] = rosco[actual];
    const intro = `${prefijo ? `${prefijo} ` : ''}${tipo === 'contiene' ? 'Contiene la' : 'Con la'} ${letra}.`;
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
    TIEMPO_ROSCO,
    t => {
      const el = document.getElementById('rosco-tiempo');
      if (el) {
        el.textContent = formatoTiempo(t);
        el.classList.toggle('urgente', t > 0 && t <= 10);
      }
    },
    () => cerrarTurno()
  );

  // Busca la próxima letra pendiente. Si no quedan, vuelve a las "pasapalabra".
  function buscarSiguiente(desde) {
    const n = rosco.length;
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
    const anterior = rosco[actual];
    estado[actual] = nuevoEstado;
    mostrarRta = false;
    ultimoOido = '';
    // En el programa, cuando le erran, el conductor dice la respuesta correcta
    eraLaCorrecta = nuevoEstado === 'mal' ? { letra: anterior[0], rta: anterior[2] } : null;
    if (nuevoEstado === 'mal' && typeof Sonido100 !== 'undefined') Sonido100.error();
    actual = buscarSiguiente(actual);
    if (actual < 0) { cerrarTurno(); return; }
    render();
    leerActual(eraLaCorrecta ? `No. Era ${eraLaCorrecta.rta.toLowerCase()}.` : '');
  }

  function acertar() {
    if (actual < 0 || terminado) return;
    puntosTurno += 1;
    sumarTurno(1);
    marcar('ok');
  }

  // Termina el turno: por rosco completo o porque se acabó el tiempo.
  function cerrarTurno() {
    if (terminado || fase !== 'juega') return;
    terminado = true;
    fase = 'resultado';
    timer.pausar();
    detenerVoz();
    Microfono.detener();
    const faltan = estado.filter(s => s === 'pendiente' || s === 'pasa').length;
    const aciertos = estado.filter(s => s === 'ok').length;
    const premio = premioRosco(rosco.length, faltan, timer.restante);
    const eq = equipoDeId(quien);
    sumarTurno(premio.puntos);
    resultados.push({
      id: quien, nombre: nombreDe(quien), eq, aciertos, total: rosco.length,
      premio, totalTurno: aciertos + premio.puntos,
    });
    if (premio.completo && typeof lanzarLluviaPlata === 'function') lanzarLluviaPlata(60);
    if (typeof Sonido100 !== 'undefined') (premio.completo ? Sonido100.acierto() : Sonido100.error());
    const equipo = nombreEquipo(eq) || 'el equipo';
    const texto = premio.completo
      ? `¡Rosco completo! Tres puntos de premio${premio.minutos ? `, y ${premio.minutos} más por ${premio.minutos === 1 ? 'el minuto que sobró' : 'los minutos que sobraron'}` : ''}, para ${equipo}.`
      : `¡Tiempo! Faltaron ${faltan} ${faltan === 1 ? 'letra' : 'letras'}. Se le ${Math.abs(premio.puntos) === 1 ? 'resta un punto' : `restan ${Math.abs(premio.puntos)} puntos`} a ${equipo}.`;
    if (typeof decir === 'function') decir(texto);
    render();
    const sig = orden[turnoIdx + 1];
    const t = token;
    const vivo = () => cont.isConnected && t === token && fase === 'resultado';
    if (sig !== undefined) {
      AutoAvance.programar(12, `Rosco de ${nombreDe(sig)}`, () => empezarTurno(turnoIdx + 1), { vivo });
    } else {
      AutoAvance.programar(10, 'Resultados del rosco', mostrarResumen, { vivo });
    }
  }

  function quitarJugadorMarcado() {
    if (typeof jugadorEnJuego !== 'undefined' && jugadorEnJuego) {
      jugadorEnJuego = null;
      try { sessionStorage.removeItem(CLAVE_JUGADOR); } catch (_) { /* modo privado */ }
    }
  }

  function empezarTurno(k) {
    AutoAvance.cancelar();
    token += 1;
    turnoIdx = k;
    quien = orden[k];
    rosco = quien && typeof roscoDe === 'function' ? roscoDe(quien) : ROSCO;
    estado = rosco.map(() => 'pendiente');
    actual = 0;
    fase = 'juega';
    terminado = false;
    mostrarRta = false;
    ultimoOido = '';
    eraLaCorrecta = null;
    puntosTurno = 0;
    micPausadoPorVoz = false;
    detenerVoz();
    Microfono.detener();
    timer.reiniciar(TIEMPO_ROSCO);
    if (equipoDeId(quien) >= 0 && typeof elegirJugador === 'function') elegirJugador(quien);
    else quitarJugadorMarcado();
    render();
    const t = token;
    const vivoTurno = () => cont.isConnected && t === token && !terminado && actual >= 0;
    const nombre = nombreDe(quien);
    const equipo = nombreEquipo(equipoDeId(quien));
    let texto = '¡Arranca el rosco!';
    if (k === 0) {
      if (arranque.decirAhora && nombre) texto = `Empieza ${nombre}. ¡Arranca el rosco!`;
    } else if (nombre) {
      texto = `Le toca a ${nombre}${equipo ? `, de ${equipo}` : ''}. ¡Arranca el rosco!`;
    }
    esperarLibre(vivoTurno, () => {
      if (typeof decir === 'function') {
        decir(texto, () => setTimeout(() => esperarLibre(vivoTurno, arrancarSolo), 300));
      } else arrancarSolo();
    });
  }

  function onVoz(texto) {
    if (!texto || actual < 0 || terminado) return;
    // Ignora lo que se escucha mientras la voz del juego está leyendo la pista o si es eco de la definición
    if (('speechSynthesis' in window && window.speechSynthesis.speaking) || performance.now() - finHablaTs < 400) return;
    const norm = normalizar100(texto);
    if (norm.startsWith('empieza con') || norm.startsWith('contiene la') || /^(no era .*)?con la \w$/.test(norm)) return;
    ultimoOido = texto;
    if (esPasapalabra(texto)) {
      avisar('Pasapalabra');
      marcar('pasa');
      return;
    }
    const [, def, rta, , alias] = rosco[actual];
    const ev = typeof evaluarUnica100 === 'function'
      ? evaluarUnica100(texto, rta, alias || [], def)
      : { tipo: buscarRespuesta100(texto, [{ texto: rta, alias: alias || [] }]) >= 0 ? 'ok' : 'no' };
    if (ev.tipo === 'pista') {
      // Dijeron algo general: se repregunta sin sonido de error
      avisar(ev.texto);
      render();
      return;
    }
    if (ev.tipo === 'ok') {
      if (typeof Sonido100 !== 'undefined') Sonido100.acierto();
      avisar(`¡Correcto! (${rta})`);
      acertar();
    } else {
      if (typeof Sonido100 !== 'undefined') Sonido100.error();
      render();
    }
  }

  function alternarMicrofono() {
    if (Microfono.activo) Microfono.detener();
    else Microfono.iniciar(onVoz, () => render());
    MicAuto.guardar(Microfono.activo);
    render();
  }

  // Arranca solo: larga el reloj, lee la primera letra y después prende el micrófono
  // (si no lo apagaron antes).
  function arrancarSolo() {
    if (timer.corriendo() || terminado || actual < 0) return;
    timer.iniciar();
    if (MicAuto.quiere()) {
      if (vozActiva && 'speechSynthesis' in window) micPausadoPorVoz = true;
      else Microfono.iniciar(onVoz, () => render());
    }
    render();
    leerActual();
  }

  function htmlResultadoTurno() {
    const r = resultados[resultados.length - 1];
    const sig = orden[turnoIdx + 1];
    const equipo = esc(nombreEquipo(r.eq) || 'el equipo');
    const p = r.premio;
    const lineaPremio = p.completo
      ? `+3 de premio${p.minutos ? ` y +${p.minutos} por ${p.minutos === 1 ? 'el minuto que sobró' : `los ${p.minutos} minutos que sobraron`}` : ''}`
      : `Faltaron ${p.faltan} ${p.faltan === 1 ? 'letra' : 'letras'}: ${p.puntos} para ${equipo}`;
    return `<h2 class="letra-grande">${icono(p.completo ? 'trophy' : 'alarm-clock')}</h2>
      <p class="definicion">${p.completo ? '¡Rosco completo!' : '¡Se acabó el tiempo!'}</p>
      <p class="meta">${lineaPremio}</p>
      <p class="meta">Aciertos: <strong>${r.aciertos}</strong> de ${r.total} · Turno: <strong>${r.totalTurno >= 0 ? '+' : ''}${r.totalTurno}</strong> para ${equipo}</p>
      ${sig !== undefined ? `<p class="meta rosco-sigue">Sigue <strong>${esc(nombreDe(sig))}</strong></p>` : '<p class="meta rosco-sigue">¡Pasaron todos!</p>'}`;
  }

  function render() {
    if (fase === 'resumen') return;
    const bloqueado = terminado || actual < 0;
    const aciertos = estado.filter(s => s === 'ok').length;
    const errores = estado.filter(s => s === 'mal').length;
    const pasadas = estado.filter(s => s === 'pasa').length;

    const letras = rosco.map(([l], i) => {
      const a = (i / rosco.length) * 2 * Math.PI;
      const x = 50 + 44 * Math.sin(a);
      const y = 50 - 44 * Math.cos(a);
      return `<div class="letra ${estado[i]} ${!terminado && i === actual ? 'actual' : ''}" style="left:${x}%;top:${y}%">${l}</div>`;
    }).join('');

    let centro;
    if (terminado) {
      centro = htmlResultadoTurno();
    } else {
      const [letra, def, rta, tipo] = rosco[actual];
      centro = `${eraLaCorrecta ? `<p class="rosco-era">${icono('x')}Con la ${esc(eraLaCorrecta.letra)} era <strong>${esc(eraLaCorrecta.rta)}</strong></p>` : ''}
        <p class="meta">${tipo === 'contiene' ? 'Contiene la' : 'Con la'}</p>
        <h2 class="letra-grande">${letra}</h2>
        <p class="definicion">${esc(def)}</p>
        ${ultimoOido ? `<p class="meta">Escuché: “${esc(ultimoOido)}”</p>` : ''}
        ${mostrarRta ? `<p class="respuesta-ok">Respuesta: <strong>${rta}</strong></p>` : ''}`;
    }

    const nombre = nombreDe(quien);
    const nivel = nivelDe(quien);
    const sig = orden[turnoIdx + 1];
    const equipo = nombreEquipo(equipoDeId(quien));
    cont.innerHTML = `
      <div class="arranque-aviso rosco-turno">
        <span class="rosco-turno-num">Turno ${turnoIdx + 1} de ${orden.length}</span>
        ${nombre ? `<span>Rosco de <strong>${esc(nombre)}</strong>${equipo ? ` · ${esc(equipo)}` : ''}</span>` : ''}
        ${nivel || sig !== undefined ? `<span class="rosco-turno-sig">${nivel ? esc(nivel) : ''}${nivel && sig !== undefined ? ' · ' : ''}${sig !== undefined ? `Después: ${esc(nombreDe(sig))}` : ''}</span>` : ''}
      </div>
      <div class="rosco-marcador">
        <div class="rosco-contador ok"><span class="rosco-contador-num">${aciertos}</span><span class="rosco-contador-txt">Aciertos</span></div>
        <div class="rosco-reloj">
          <span class="rosco-reloj-txt">${icono('timer')}Tiempo</span>
          <span class="tiempo${timer.restante > 0 && timer.restante <= 10 ? ' urgente' : ''}" id="rosco-tiempo">${formatoTiempo(timer.restante)}</span>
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
        <button class="btn btn-fantasma" id="r-rta" ${bloqueado ? 'disabled' : ''}>${icono(mostrarRta ? 'eye-off' : 'eye')}${mostrarRta ? 'Ocultar' : 'Ver'} respuesta</button>
        <button class="btn btn-fantasma" id="r-reiniciar" ${bloqueado ? 'disabled' : ''} title="Vuelve a empezar el rosco de esta persona y descuenta lo que sumó">${icono('rotate-ccw')}Reiniciar</button>
      </div>`;

    cont.querySelector('#r-ok').onclick = acertar;
    cont.querySelector('#r-mal').onclick = () => marcar('mal');
    cont.querySelector('#r-pasa').onclick = () => marcar('pasa');
    cont.querySelector('#r-rta').onclick = () => { mostrarRta = !mostrarRta; render(); };
    cont.querySelector('#r-iniciar').onclick = () => {
      if (timer.corriendo()) {
        timer.pausar();
        detenerVoz();
      } else {
        arrancarSolo();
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
      if (terminado) return;
      if (puntosTurno) sumarTurno(-puntosTurno);
      empezarTurno(turnoIdx);
    };
    actualizarEtiquetas();
  }

  // Cuando pasaron todos: tabla con lo que sumó cada uno, y el juego termina.
  function mostrarResumen() {
    AutoAvance.cancelar();
    fase = 'resumen';
    token += 1;
    const filas = resultados.map(r => {
      const p = r.premio;
      const detalle = p.completo
        ? `Completo · +3${p.minutos ? ` +${p.minutos} min` : ''}`
        : `Faltaron ${p.faltan} · ${p.puntos}`;
      return `<tr>
        <td>${esc(r.nombre || '—')}</td>
        <td>${esc(nombreEquipo(r.eq) || '—')}</td>
        <td>${r.aciertos} de ${r.total}</td>
        <td>${detalle}</td>
        <td><strong>${r.totalTurno >= 0 ? '+' : ''}${r.totalTurno}</strong></td>
      </tr>`;
    }).join('');
    cont.innerHTML = `
      <div class="tarjeta-grande rosco-resumen">
        <div class="tarjeta-icono">${icono('trophy')}</div>
        <h2 class="pregunta">¡Pasaron todos por el rosco!</h2>
        <table class="rosco-tabla">
          <thead><tr><th>Quién</th><th>Equipo</th><th>Aciertos</th><th>Premio</th><th>Total</th></tr></thead>
          <tbody>${filas}</tbody>
        </table>
        <p class="meta">Los puntos ya están en el marcador de arriba.</p>
      </div>`;
    if (typeof decir === 'function') decir('¡Pasaron todos por el rosco! Miren el marcador.');
    autoTerminarJuego(cont);
  }

  empezarTurno(0);
}

// ===================================================
//  3. ADIVINÁ LA CANCIÓN
// ===================================================
// yt = video de YouTube. inicio = segundo donde entra la parte reconocible.
// Todas en español. Lucía y Angie tienen temas que se reconocen al toque. El resto se reparte al azar.
const CANCIONES_LUCIA = [
  { genero: 'Infantil', titulo: 'Tiburón bebé', yt: 'UyeJmdmHkkM', inicio: 10 },
  { genero: 'Infantil', titulo: 'Un elefante se balanceaba', yt: 'udvXVnUii5c', inicio: 6 },
  { genero: 'Infantil', titulo: 'Cumpleaños feliz', yt: 'tznBgIGSi98', inicio: 8 },
  { genero: 'Infantil', titulo: 'Manuelita', yt: 'boXNDEiPX0M', inicio: 8 },
  { genero: 'Infantil', titulo: 'El pollito pío', yt: 'm5Dnr6y3pFk', inicio: 10 },
  { genero: 'Disney', titulo: 'Libre soy', yt: 'rVjI9YRc4pE', inicio: 48 },
  { genero: 'Disney', titulo: 'Y si hacemos un muñeco', yt: 'O3pi4Ne0FPI', inicio: 10 },
  { genero: 'Disney', titulo: 'No se habla de Bruno', yt: 'yjz99AKCJq4', inicio: 10 },
  { genero: 'Disney', titulo: 'Recuérdame', yt: '-LYHLbgOPgQ', inicio: 15 },
  { genero: 'Disney', titulo: 'Hakuna Matata', yt: 'gRkTWCaDh58', inicio: 25 },
  { genero: 'Disney', titulo: 'Bajo el mar', yt: 'WTJVJ86YUEw', inicio: 25 },
  { genero: 'Disney', titulo: 'Hay un amigo en mí', yt: 'IUBahe3Fe9Q', inicio: 10 },
];

const CANCIONES_ANGIE = [
  { genero: 'Navidad', titulo: 'Mi burrito sabanero', yt: 'rL8mjg3bScA', inicio: 10 },
  { genero: 'Fiesta', titulo: 'Aserejé', yt: 'CCTZDXQnrm0', inicio: 42 },
  { genero: 'Pop latino', titulo: 'Color esperanza', yt: 'Nb1VOQRs-Vs', inicio: 46 },
  { genero: 'Fiesta', titulo: 'La Macarena', yt: 'l9qzVqq_6-0', inicio: 28 },
  { genero: 'Clásico', titulo: 'La Bamba', yt: 'YicJPLT1dWU', inicio: 45 },
  { genero: 'Salsa', titulo: 'La vida es un carnaval', yt: '7Ho86ggAVrY', inicio: 32 },
  { genero: 'Fiesta', titulo: 'Suavemente', yt: 'WPiEbYSF9kE', inicio: 18 },
  { genero: 'Clásico', titulo: 'Resistiré', yt: 'K1rKj6XMt4Q', inicio: 30 },
  { genero: 'Pop latino', titulo: 'María', yt: 'MBe_iDSD1q8', inicio: 30 },
  { genero: 'Clásico', titulo: 'La felicidad', yt: 'Z9As8OJ165w', inicio: 15 },
  { genero: 'Clásico', titulo: 'Un beso y una flor', yt: '2gsmZ-UZAA4', inicio: 30 },
];

const CANCIONES_GENERAL = [
  { genero: 'Reggaetón', titulo: 'Despacito', yt: 'kJQP7kiw5Fk', inicio: 48 },
  { genero: 'Pop latino', titulo: 'Bailando', yt: 'NUsoVlDFqZg', inicio: 42 },
  { genero: 'Reggaetón', titulo: 'Mi gente', yt: 'wnJ6LuUFpMo', inicio: 32 },
  { genero: 'Rock nacional', titulo: 'De música ligera', yt: 'T_FkEw27XJ0', inicio: 48 },
  { genero: 'Rock nacional', titulo: 'Persiana americana', yt: 'iURexk-09uE', inicio: 50 },
  { genero: 'Rock nacional', titulo: 'Flaca', yt: 'UCF9oHXhDMU', inicio: 12 },
  { genero: 'Rock', titulo: 'Lamento boliviano', yt: 'k2zjVN1_eY8', inicio: 35 },
  { genero: 'Cuarteto', titulo: 'Soy cordobés', yt: 'YysyM1Xs52k', inicio: 45 },
  { genero: 'Cumbia', titulo: 'La pollera amarilla', yt: 'wxmUNe8PkgQ', inicio: 18 },
  { genero: 'Pop latino', titulo: 'Caraluna', yt: '-zgDXIi1uYw', inicio: 35 },
  { genero: 'Salsa', titulo: 'Oye cómo va', yt: 'BpAXzTpANNw', inicio: 12 },
  { genero: 'Salsa', titulo: 'Vivir lo nuestro', yt: 'EGo6d8h2hFE', inicio: 30 },
  { genero: 'Reggaetón', titulo: 'Gasolina', yt: 'CCF1_jI8Prk', inicio: 42 },
  { genero: 'Salsa', titulo: 'Vivir mi vida', yt: 'YXnjy5YlDwk', inicio: 55 },
  { genero: 'Reggaetón', titulo: 'Provenza', yt: 'ca48oMV59LU', inicio: 28 },
  { genero: 'Reggaetón', titulo: 'Hawái', yt: 'pK060iUFWXg', inicio: 32 },
  { genero: 'Fiesta', titulo: 'Danza kuduro', yt: '7zp1TbLFPp8', inicio: 32 },
  { genero: 'Pop latino', titulo: 'Chantaje', yt: '6Mgqbai3fKo', inicio: 38 },
  { genero: 'Reggaetón', titulo: 'Me porto bonito', yt: 'saGYMhApaH8', inicio: 28 },
  { genero: 'Fiesta', titulo: 'Waka Waka', yt: 'dzsuE5ugxf4', inicio: 55 },
  { genero: 'Rock nacional', titulo: 'Matador', yt: 'pjPA7CXutDw', inicio: 40 },
  { genero: 'Rock nacional', titulo: 'Cuando pase el temblor', yt: 'ZNzYr4U7Zs8', inicio: 30 },
  { genero: 'Rock nacional', titulo: 'Mariposa tecknicolor', yt: 'CRBincBc_8k', inicio: 40 },
  { genero: 'Rock nacional', titulo: 'Demoliendo hoteles', yt: 'Mm3IgrVsu24', inicio: 30 },
  { genero: 'Rock nacional', titulo: 'La guitarra', yt: 'ID-iJOw9rLo', inicio: 35 },
  { genero: 'Cumbia', titulo: 'Mentirosa', yt: 'ihrUZRxgef4', inicio: 30 },
  { genero: 'Cumbia', titulo: 'No me arrepiento de este amor', yt: '8iUkmnLc1ec', inicio: 30 },
  { genero: 'Cuarteto', titulo: 'Lo mejor del amor', yt: '_wCPK6x0Rk4', inicio: 30 },
  { genero: 'Cumbia', titulo: 'El bombón asesino', yt: 'Bu5xo2m_b2U', inicio: 25 },
  { genero: 'Pop nacional', titulo: 'Ciudad mágica', yt: 'ZCPACcVgJ3U', inicio: 40 },
  { genero: 'Pop nacional', titulo: 'Don', yt: '61i0_xMaYTg', inicio: 40 },
  { genero: 'Urbano', titulo: 'Quédate', yt: 'A_g3lMcWVy0', inicio: 45 },
  { genero: 'Pop latino', titulo: 'La camisa negra', yt: 'kRt2sRyup6A', inicio: 35 },
  { genero: 'Rock latino', titulo: 'Rayando el sol', yt: '8lbsQyMhMT8', inicio: 40 },
  { genero: 'Pop latino', titulo: 'La bicicleta', yt: '-UV0QGLmYys', inicio: 40 },
  { genero: 'Pop latino', titulo: 'Corazón partío', yt: 'LxfqnqAG6bY', inicio: 40 },
  { genero: 'Pop latino', titulo: 'La tortura', yt: 'Dsp_8Lm1eSk', inicio: 40 },
  { genero: 'Pop nacional', titulo: 'Tratar de estar mejor', yt: 'ML9QIhUE5Vc', inicio: 40 },
  { genero: 'Reggaetón', titulo: 'Tití me preguntó', yt: 'WIMWwK7zp3I', inicio: 35 },
  { genero: 'Bachata', titulo: 'La bachata', yt: 'A7m8lQOMz1A', inicio: 30 },
  { genero: 'Navidad', titulo: 'Los peces en el río', yt: 'RW8zG2FRbn4', inicio: 10 },
  { genero: 'Navidad', titulo: 'Campana sobre campana', yt: 's6F_4Mw36wA', inicio: 10 },
];

const DURACION_PISTA = 10;

function ponerPrimero(lista, id) {
  if (!id) return lista;
  const idx = lista.findIndex(item => item.quien === id);
  if (idx > 0) lista.unshift(lista.splice(idx, 1)[0]);
  return lista;
}

// La ronda va de a uno: cada canción le toca a otra persona, siempre en el mismo orden
// (empieza quien salió en la presentación). Lucía y Angie tienen sus temas; el resto
// se reparte. Todos tienen la misma cantidad de turnos.
function armarRondaCanciones(primeroId) {
  const elenco = typeof ELENCO !== 'undefined' ? ELENCO : [];
  const nombreDe = (id) => elenco.find(p => p.id === id)?.nombre || id;
  let juegan = (typeof poolArranque === 'function' ? poolArranque() : elenco).map(p => p.id);
  if (!juegan.length) juegan = ['lucia', 'angelica', 'camila', 'erika', 'sofia', 'dylan', 'sebastian', 'gaston'];
  const pools = {};
  if (juegan.includes('lucia')) pools.lucia = mezclar(CANCIONES_LUCIA);
  if (juegan.includes('angelica')) pools.angelica = mezclar(CANCIONES_ANGIE);
  const otros = juegan.filter(id => !pools[id]);
  const general = mezclar(CANCIONES_GENERAL);
  otros.forEach(id => { pools[id] = []; });
  general.forEach((c, k) => { if (otros.length) pools[otros[k % otros.length]].push(c); });
  // Si alguien no tiene temas propios (pocos jugadores), usa los de Lucía o Angie que sobren
  const vueltas = Math.max(1, Math.min(...juegan.map(id => pools[id].length)));
  const orden = mezclar(juegan.filter(id => id !== primeroId));
  if (primeroId && juegan.includes(primeroId)) orden.unshift(primeroId);
  const ronda = [];
  for (let v = 0; v < vueltas; v++) {
    orden.forEach(id => {
      const c = pools[id][v];
      if (c) ronda.push({ ...c, quien: id, nombre: nombreDe(id), vuelta: v + 1 });
    });
  }
  return ronda;
}

// Pista que no es letra: cantidad de palabras y primera letra
function pistaTexto(titulo) {
  const palabras = titulo.split(' ');
  return `Pista: ${palabras.length} palabra${palabras.length > 1 ? 's' : ''} · empieza con "${titulo[0].toUpperCase()}"`;
}

// Otras formas de decir algunos títulos por voz (el micrófono escribe como escucha)
const ALIAS_CANCIONES = {
  'Tiburón bebé': ['tiburon bebe', 'baby shark', 'tiburoncito'],
  'Un elefante se balanceaba': ['un elefante', 'el elefante se balanceaba'],
  'Cumpleaños feliz': ['feliz cumpleaños'],
  'El pollito pío': ['pollito pio', 'el pollito'],
  'Y si hacemos un muñeco': ['hacemos un muñeco', 'si hacemos un muñeco', 'muñeco de nieve'],
  'Hay un amigo en mí': ['hay un amigo en mi', 'yo soy tu amigo fiel'],
  'Mi burrito sabanero': ['el burrito sabanero', 'burrito sabanero'],
  'Aserejé': ['asereje', 'aserejé', 'la cancion del aserejé'],
  'No me arrepiento de este amor': ['no me arrepiento'],
  'El bombón asesino': ['bombon asesino'],
  'Ciudad mágica': ['ciudad magica'],
  'Quédate': ['quedate'],
  'Corazón partío': ['corazon partido', 'corazon partio'],
  'Tití me preguntó': ['titi me pregunto'],
  'Los peces en el río': ['los peces en el rio', 'los peces'],
  'Waka Waka': ['esto es africa', 'waka waka esto es africa'],
};

function juegoVillancicos(cont) {
  const arranque = typeof marcarArranque === 'function' ? marcarArranque('adivina-la-cancion') : { persona: null, decirAhora: false };
  const lista = armarRondaCanciones(arranque.persona && arranque.persona.id);
  let avisarArranque = arranque.decirAhora;
  const RESPUESTA_SEG = [10, 8]; // tiempo para contestar después de la 1.ª y la 2.ª escucha
  let i = 0;
  let turno = 0;          // cambia con cada canción: corta lo que quedó pendiente de la anterior
  let fase = 'anuncio';   // anuncio | sonando | responde | acerto | revelada
  let escuchas = 0;       // cuántas veces sonó la pista de esta canción
  let pulsada = false;
  let valor = 3;          // lo que vale acertar ahora: 3 mientras suena, 2 después, 1 con la segunda escucha
  let ganados = 0;
  let oido = '';
  let audio = null;
  let audioTimeout = null;
  let barraTick = null;

  function vivo(t) { return t === turno && cont.isConnected; }
  function enPausa() { return !!document.querySelector('.noche-pausa, .pj-root'); }
  // Espera a que no esté la Pausa de la tele (ni "Cómo se juega") antes de seguir
  function cuandoSeguir(t, fn) {
    if (!vivo(t)) return;
    if (enPausa()) { setTimeout(() => cuandoSeguir(t, fn), 400); return; }
    fn();
  }

  function marcarSonando(on) {
    cont.querySelector('.pista-musical')?.classList.toggle('sonando', on);
  }

  // Pulsador como en "La pista musical" de Pasapalabra: corta la música y el que tocó responde
  function sonarPulsador() {
    try {
      const ctx = typeof audioCompartido === 'function' ? audioCompartido() : null;
      if (!ctx) return;
      [0, 0.16].forEach(d => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(330, ctx.currentTime + d);
        g.gain.setValueAtTime(0.16, ctx.currentTime + d);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + d + 0.14);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(ctx.currentTime + d); osc.stop(ctx.currentTime + d + 0.15);
      });
    } catch (_) { /* sin audio */ }
  }

  function detenerAudio() {
    marcarSonando(false);
    if (audioTimeout) { clearTimeout(audioTimeout); audioTimeout = null; }
    if (barraTick) { clearInterval(barraTick); barraTick = null; }
    const f = document.getElementById('yt-pista');
    if (f) f.remove();
  }

  function apagarMic() {
    if (Microfono.activo) Microfono.detener();
  }

  // Se registra para que se corte al salir del juego
  _temporizadores.push({ pausar: () => { detenerAudio(); apagarMic(); } });

  // Reloj para contestar (se pausa con la Pausa de la tele)
  const reloj = crearTemporizador(RESPUESTA_SEG[0], pintarReloj, () => {
    if (fase !== 'responde') return;
    if (escuchas < 2 && !pulsada) segundaEscucha();
    else revelar(false);
  });

  function pintarReloj(seg) {
    const el = cont.querySelector('#v-reloj');
    if (el) {
      el.textContent = seg;
      el.closest('.cancion-reloj')?.classList.toggle('urgente', seg > 0 && seg <= 3);
    }
    if (typeof Sonido100 !== 'undefined' && seg >= 1 && seg <= 3) Sonido100.cuenta(seg === 1);
  }

  // Reproduce solo el fragmento del video oficial (el iframe queda invisible: solo se escucha)
  // y muestra una barra con el inicio, el final y el avance.
  function reproducirPista() {
    const v = lista[i];
    const t = turno;
    detenerAudio();
    apagarMic(); // con la música sonando no se escucha: el micrófono tomaría la letra del tema
    reloj.pausar();
    AutoAvance.cancelar();
    escuchas += 1;
    pulsada = false;
    fase = 'sonando';
    valor = escuchas === 1 ? 3 : 1;
    oido = '';
    render(false);
    const f = document.createElement('iframe');
    f.id = 'yt-pista';
    f.allow = 'autoplay; encrypted-media';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    const desde = v.inicio || 30;
    f.src = `https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&controls=0&start=${desde}&end=${desde + DURACION_PISTA}`;
    f.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;border:0;left:0;top:0';
    document.body.appendChild(f);
    marcarSonando(true);

    const barra = cont.querySelector('#pista-barra');
    if (barra) {
      barra.innerHTML = `
        <div class="pista-tiempos">
          <span>${formatoTiempo(desde)}</span>
          <span id="pista-actual">${formatoTiempo(desde)}</span>
          <span>${formatoTiempo(desde + DURACION_PISTA)}</span>
        </div>
        <div class="pista-track"><div class="pista-fill"></div></div>`;
    }
    const inicio = Date.now();
    barraTick = setInterval(() => {
      const fill = cont.querySelector('#pista-barra .pista-fill');
      const actual = cont.querySelector('#pista-actual');
      const seg = Math.min(DURACION_PISTA, (Date.now() - inicio) / 1000);
      if (fill) fill.style.width = `${(seg / DURACION_PISTA) * 100}%`;
      if (actual) actual.textContent = formatoTiempo(Math.floor(desde + seg));
    }, 200);

    audioTimeout = setTimeout(() => {
      audioTimeout = null;
      detenerAudio();
      if (!vivo(t) || fase !== 'sonando') return;
      cuandoSeguir(t, () => { if (fase === 'sonando') abrirRespuesta(escuchas === 1 ? 2 : 1); });
    }, (DURACION_PISTA + 1.5) * 1000);
  }

  // Se terminó el fragmento (o tocaron el pulsador): corre el reloj y escucha la respuesta
  function abrirRespuesta(vale) {
    fase = 'responde';
    valor = vale;
    reloj.reiniciar(pulsada ? RESPUESTA_SEG[0] : RESPUESTA_SEG[Math.min(1, escuchas - 1)]);
    render(false);
    reloj.iniciar();
    escuchar();
  }

  function segundaEscucha() {
    const t = turno;
    reloj.pausar();
    apagarMic();
    if (typeof decir === 'function') {
      decir('Otra vez. Escuchá de nuevo.', () => cuandoSeguir(t, () => { if (fase === 'responde') reproducirPista(); }));
    } else reproducirPista();
  }

  function escuchar() {
    if (fase !== 'responde' || Microfono.activo || !MicAuto.quiere()) return;
    Microfono.iniciar(onVoz, marcarMic);
    marcarMic();
  }

  function marcarMic() {
    const b = cont.querySelector('#v-mic');
    if (!b) return;
    const on = Microfono.activo;
    b.className = `btn ${on ? 'btn-sec' : 'btn-fantasma'}`;
    b.innerHTML = `${icono(on ? 'mic' : 'mic-off')}${on ? 'Escuchando' : 'Micrófono'}`;
  }

  function alternarMic() {
    if (Microfono.activo) {
      Microfono.detener();
      MicAuto.guardar(false);
    } else {
      MicAuto.guardar(true);
      if (fase === 'responde') Microfono.iniciar(onVoz, marcarMic);
      else avisar('El micrófono se prende solo cuando termina la música');
    }
    marcarMic();
  }

  function dijoElTitulo(texto, v) {
    if (dijoLaRespuesta(texto, v.titulo)) return true;
    const alias = ALIAS_CANCIONES[v.titulo] || [];
    if (typeof normalizar100 === 'function') {
      const dicho = normalizar100(texto);
      if (alias.some(a => { const n = normalizar100(a); return n && (dicho === n || dicho.includes(n)); })) return true;
    }
    if (typeof evaluarUnica100 === 'function') {
      const ev = evaluarUnica100(texto, v.titulo, alias, '');
      if (ev.tipo === 'ok') return true;
    }
    return false;
  }

  function onVoz(texto) {
    if (!texto || fase !== 'responde') return;
    // La compu hablando no cuenta como respuesta
    if (window.speechSynthesis?.speaking) return;
    const v = lista[i];
    oido = texto;
    if (dijoElTitulo(texto, v)) { acertar(valor); return; }
    const el = cont.querySelector('#v-oido');
    if (el) el.textContent = `Escuché: “${texto}”`;
  }

  function acertar(pts) {
    if (fase === 'acerto' || fase === 'revelada') return;
    const v = lista[i];
    const t = turno;
    detenerAudio();
    apagarMic();
    reloj.pausar();
    fase = 'acerto';
    ganados = pts;
    sumarPuntos(pts);
    if (typeof Sonido100 !== 'undefined') Sonido100.acierto();
    render(false);
    const sig = lista[i + 1];
    if (typeof decir === 'function') decir(`¡Correcto! Era ${v.titulo}. ${pts} ${pts === 1 ? 'punto' : 'puntos'}.`);
    programarSiguiente(t, sig);
  }

  function revelar(manual) {
    if (fase === 'acerto' || fase === 'revelada') return;
    const v = lista[i];
    const t = turno;
    detenerAudio();
    apagarMic();
    reloj.pausar();
    fase = 'revelada';
    if (!manual && typeof Sonido100 !== 'undefined') Sonido100.error();
    render(false);
    if (typeof decir === 'function') decir(`${manual ? '' : 'Se acabó el tiempo. '}Era ${v.titulo}.`);
    programarSiguiente(t, lista[i + 1]);
  }

  function programarSiguiente(t, sig) {
    AutoAvance.programar(6, sig ? `Siguiente canción: le toca a ${sig.nombre}` : 'Fin de las canciones', () => {
      if (!vivo(t)) return;
      siguiente();
    }, { vivo: () => vivo(t) });
  }

  function siguiente() {
    AutoAvance.cancelar();
    detenerAudio();
    apagarMic();
    reloj.pausar();
    turno += 1;
    i += 1;
    if (i >= lista.length) { renderFin(); return; }
    empezarCancion();
  }

  function empezarCancion() {
    escuchas = 0;
    pulsada = false;
    valor = 3;
    ganados = 0;
    oido = '';
    fase = 'anuncio';
    reloj.reiniciar(RESPUESTA_SEG[0]);
    render(true);
  }

  function anunciar(v) {
    const t = turno;
    const texto = avisarArranque
      ? `Empieza ${v.nombre}. Adiviná. Género: ${v.genero}.`
      : `Le toca a ${v.nombre}. Género: ${v.genero}.`;
    avisarArranque = false;
    const arrancar = () => cuandoSeguir(t, () => { if (fase === 'anuncio') reproducirPista(); });
    if (typeof decir === 'function') decir(texto, () => setTimeout(arrancar, 300));
    else setTimeout(arrancar, 1200);
    if (typeof equipoDe !== 'function') return;
    if (equipoDe(v.quien) >= 0 && typeof elegirJugador === 'function') {
      elegirJugador(v.quien);
      return;
    }
    // Sigue en la bolsa: no dejes marcado a otra persona como si fuera su turno.
    if (typeof jugadorEnJuego !== 'undefined' && jugadorEnJuego) {
      jugadorEnJuego = null;
      try { sessionStorage.removeItem(CLAVE_JUGADOR); } catch (_) { /* modo privado */ }
      const host = document.getElementById('tira-jugador');
      if (host && typeof montarTiraJugadores === 'function') montarTiraJugadores(host);
    }
  }

  function fotoDe(id) {
    if (typeof ELENCO === 'undefined') return '';
    return ELENCO.find(p => p.id === id)?.foto || '';
  }

  function renderFin() {
    fase = 'fin';
    cont.innerHTML = `
      <div class="tarjeta-grande">
        <div class="tarjeta-icono">${icono('trophy')}</div>
        <h2 class="pregunta">¡Se terminaron las canciones!</h2>
        <p class="meta">Revisá el marcador de arriba.</p>
      </div>`;
    if (typeof decir === 'function') decir('Se terminaron las canciones.');
    autoTerminarJuego(cont);
  }

  function estadoTexto(v) {
    if (fase === 'anuncio') return `Le toca a ${v.nombre}…`;
    if (fase === 'sonando') return escuchas > 1 ? 'Segunda escucha · vale 1 punto' : 'Suena la pista · si la sabés, tocá ¡La sé! (vale 3)';
    if (fase === 'responde') return pulsada ? `¡Pulsó ${v.nombre}! Decí el nombre del tema` : `Decí el nombre del tema · vale ${valor} ${valor === 1 ? 'punto' : 'puntos'}`;
    if (fase === 'acerto') return `¡Correcto! +${ganados} ${ganados === 1 ? 'punto' : 'puntos'} para ${v.nombre}`;
    return 'Nadie la sacó esta vez';
  }

  function render(conVoz) {
    const v = lista[i];
    const sig = lista[i + 1];
    const foto = fotoDe(v.quien);
    const revelado = fase === 'acerto' || fase === 'revelada';
    const responde = fase === 'responde';
    cont.innerHTML = `
      <p class="meta">Canción ${i + 1} de ${lista.length} · Género: <strong>${esc(v.genero)}</strong>${sig ? ` · Después: <strong>${esc(sig.nombre)}</strong>` : ''}</p>
      <div class="cancion-quien">
        ${foto ? `<img src="${foto}" alt="">` : ''}
        <div>
          <p class="cancion-nombre">${esc(v.nombre.toUpperCase())}</p>
          <p class="cancion-adivina">${i === 0 ? 'EMPIEZA · ADIVINÁ' : 'LE TOCA · ADIVINÁ'}</p>
        </div>
        <div class="cancion-reloj ${responde ? 'on' : ''}" aria-hidden="${responde ? 'false' : 'true'}">
          <span class="tiempo" id="v-reloj">${reloj.restante}</span>
          <span class="cancion-reloj-ley">para contestar</span>
        </div>
      </div>
      <div class="tarjeta-grande pista-musical ${revelado ? 'revelada' : ''} ${fase === 'revelada' ? 'nadie' : ''} ${pulsada && responde ? 'pulsada' : ''} ${fase === 'sonando' ? 'sonando' : ''}">
        <span class="pista-sello">${icono('eighth-notes')}La pista musical</span>
        <div class="pista-eq" aria-hidden="true">${Array.from({ length: 14 }, (_, k) => `<span style="--k:${k}"></span>`).join('')}</div>
        <p class="frase">${esc(pistaTexto(v.titulo))}</p>
        <h2 class="pregunta">${revelado ? esc(v.titulo) : pulsada && responde ? `¡Pulsó ${esc(v.nombre)}! ¿Cuál es?` : '¿Qué canción es?'}</h2>
        <p class="cancion-estado ${fase}">${esc(estadoTexto(v))}</p>
        <p class="meta cancion-oido" id="v-oido">${oido && responde ? `Escuché: “${esc(oido)}”` : ''}</p>
      </div>
      <div id="pista-barra" class="pista-barra"></div>
      <div class="acciones">
        <button class="btn btn-peligro" id="v-pulsador" ${fase !== 'sonando' ? 'disabled' : ''}>${icono('bell')}¡La sé!</button>
        <button class="btn btn-verde" id="v-acerto" ${revelado || fase === 'anuncio' ? 'disabled' : ''}>${icono('check')}Acertó (+${valor})</button>
        <button class="btn btn-fantasma" id="v-audio" ${fase === 'anuncio' ? 'disabled' : ''}>${icono('rotate-ccw')}Repetir pista</button>
        <button class="btn btn-fantasma" id="v-revelar" ${revelado ? 'disabled' : ''}>${icono('eye')}Revelar</button>
        <button class="btn ${Microfono.activo ? 'btn-sec' : 'btn-fantasma'}" id="v-mic">${icono(Microfono.activo ? 'mic' : 'mic-off')}${Microfono.activo ? 'Escuchando' : 'Micrófono'}</button>
        <button class="btn btn-sec" id="v-siguiente">Siguiente${icono('skip-forward')}</button>
      </div>`;

    cont.querySelector('#v-pulsador').onclick = () => {
      if (fase !== 'sonando') return;
      detenerAudio();
      sonarPulsador();
      pulsada = true;
      const vale = escuchas === 1 ? 3 : 1;
      if (typeof decir === 'function') decir(`${v.nombre}, ¿cuál es?`);
      abrirRespuesta(vale);
    };
    cont.querySelector('#v-acerto').onclick = () => acertar(valor);
    cont.querySelector('#v-audio').onclick = () => {
      if (revelado) { reproducirPista(); fase = 'revelada'; render(false); return; }
      reproducirPista();
    };
    cont.querySelector('#v-revelar').onclick = () => revelar(true);
    cont.querySelector('#v-mic').onclick = alternarMic;
    cont.querySelector('#v-siguiente').onclick = siguiente;
    if (conVoz) anunciar(v);
  }

  empezarCancion();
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
const TIEMPO_TRIVIA = 30;

const fácil = (p, r) => ({ p, r, nivel: 'facil' });
const difícil = (p, r) => ({ p, r, nivel: 'dificil' });

function puntosTrivia(q) {
  return q.nivel === 'dificil' ? 4 : 2;
}

function textoNivel(q) {
  return q.nivel === 'dificil' ? 'Pregunta difícil' : 'Pregunta fácil';
}

// Preguntas para cada uno, según lo que sabe (Lucía tiene 8 años; Gatu, 51).
// Ninguna respuesta se repite entre personas.
const TRIVIA_LUCIA = [
  fácil('¿De qué color es el traje de Papá Noel?', 'Rojo'),
  fácil('¿De qué color es el arbolito?', 'Verde'),
  fácil('¿Qué se abre en Navidad?', 'Regalos'),
  fácil('¿Qué se pone arriba del arbolito?', 'Estrella'),
  fácil('¿En qué mes es la Navidad?', 'Diciembre'),
  fácil('¿Qué animal tira el trineo?', 'Reno'),
  difícil('¿Qué cae del cielo y es blanca en el Polo Norte?', 'Nieve'),
  difícil('¿Quién trae los regalos el 6 de enero?', 'Reyes Magos'),
  difícil('¿En qué ciudad nació Jesús?', 'Belén'),
  difícil('¿Qué ayudantes de Papá Noel arman los juguetes?', 'Duendes'),
];

const TRIVIA_SOFIA = [
  fácil('¿Cómo se llama el muñeco de nieve de Frozen?', 'Olaf'),
  fácil('¿Cómo se llama la hermana de Elsa?', 'Ana'),
  fácil('¿Qué se le deja de comer a Papá Noel?', 'Galletitas'),
  fácil('¿Cuántas cuerdas tiene una guitarra criolla?', 'Seis'),
  fácil('¿Qué cantante tiene «Shake It Off» y «Love Story»?', 'Taylor Swift'),
  fácil('¿Qué cantante colombiana canta «Waka Waka»?', 'Shakira'),
  difícil('¿Qué película de Pixar pasa en el Día de Muertos de México?', 'Coco'),
  difícil('¿Qué grupo de K-pop tiene a Jungkook?', 'BTS'),
  difícil('¿Qué nota viene después de «sol» en la escala?', 'La'),
  difícil('¿Cómo se llama el instrumento de cuerdas grande que se toca sentado y con arco?', 'Violonchelo'),
];

const TRIVIA_DYLAN = [
  fácil('¿Cuántos jugadores tiene un equipo de fútbol en la cancha?', 'Once'),
  fácil('¿Qué país ganó el Mundial de Qatar 2022?', 'Argentina'),
  fácil('¿Cuántas uvas se comen a las doce?', 'Doce'),
  fácil('¿Qué deporte juega LeBron James?', 'Básquet'),
  fácil('¿Con qué número jugaba Maradona en la Selección?', 'Diez'),
  fácil('¿Qué estación del año es la Navidad en Argentina?', 'Verano'),
  difícil('¿Quién atajó en la final de Qatar? Dibu…', 'Martínez'),
  difícil('¿En qué país fue el Mundial 2014, donde Argentina perdió la final?', 'Brasil'),
  difícil('¿Cuántos renos tiran el trineo sin contar a Rodolfo?', 'Ocho'),
  difícil('¿Qué tenista argentino ganó el US Open 2009? Juan Martín…', 'Del Potro'),
];

const TRIVIA_CAMILA = [
  fácil('¿Qué fiesta es el 25 de diciembre?', 'Navidad'),
  fácil('¿Cómo se llama la mamá de Jesús?', 'María'),
  fácil('¿Cómo se llama el papá de Jesús?', 'José'),
  fácil('¿Qué dulce de maní no falta en la mesa argentina?', 'Mantecol'),
  fácil('¿Qué animal lleva a María en el pesebre?', 'Burro'),
  fácil('¿Qué fruta se come a las doce para pedir deseos?', 'Uvas'),
  difícil('¿Qué rey mago empieza con M?', 'Melchor'),
  difícil('¿Qué rey mago empieza con G?', 'Gaspar'),
  difícil('¿Cómo se llama la planta de hojas rojas que se regala en Navidad? Flor de…', 'Pascua'),
  difícil('¿Qué dulce de almendras, duro o blando, viene de España?', 'Turrón'),
];

const TRIVIA_ERIKA = [
  fácil('¿Qué personaje verde se roba la Navidad?', 'Grinch'),
  fácil('¿Cómo se llama el reno de la nariz roja?', 'Rodolfo'),
  fácil('¿Qué se dice al chocar las copas?', 'Salud'),
  fácil('¿Dónde vive Papá Noel?', 'Polo Norte'),
  fácil('¿Qué se cuelga en la chimenea para los regalos?', 'Media'),
  fácil('¿Cómo se llama la película del chico que se queda solo en su casa con dos ladrones?', 'Mi pobre angelito'),
  difícil('¿Qué actor hace del Grinch en la película del 2000? Jim…', 'Carrey'),
  difícil('¿Cómo se llama el chico de Mi pobre angelito?', 'Kevin'),
  difícil('¿En qué película un elfo gigante busca a su papá en Nueva York?', 'Elf'),
  difícil('¿Qué juguete vaquero es el mejor amigo de Buzz?', 'Woody'),
];

const TRIVIA_ANGIE = [
  fácil('¿Qué se festeja el 6 de enero?', 'Reyes'),
  fácil('¿Qué bebida con burbujas se brinda a las doce en Argentina?', 'Sidra'),
  fácil('¿Qué fiambre de peceto con salsa de atún no falta el 24?', 'Vitel toné'),
  fácil('¿Qué figura se arma con María, José y el niño?', 'Pesebre'),
  fácil('¿Cuántos Reyes Magos hay?', 'Tres'),
  fácil('¿Qué se les deja a los camellos de los Reyes, junto con el pasto?', 'Agua'),
  difícil('¿Quién canta «Color esperanza»?', 'Diego Torres'),
  difícil('¿Qué grupo de hermanas cantaba «Aserejé»?', 'Las Ketchup'),
  difícil('¿Qué rey mago se suele dibujar con la piel oscura?', 'Baltasar'),
  difícil('¿De qué país viene el pan dulce, el panettone?', 'Italia'),
];

const TRIVIA_SEBASTIAN = [
  fácil('¿Qué santo inspiró la figura de Papá Noel? San…', 'Nicolás'),
  fácil('¿Cómo le dicen a Papá Noel en Estados Unidos? Santa…', 'Claus'),
  fácil('¿Qué planta se cuelga en la puerta para besarse debajo?', 'Muérdago'),
  fácil('¿Qué escritor inglés escribió «Cuento de Navidad», el del avaro Scrooge?', 'Dickens'),
  fácil('¿En qué país nació la costumbre del arbolito?', 'Alemania'),
  fácil('¿Qué le regalaron a Jesús junto con el oro y el incienso?', 'Mirra'),
  difícil('¿Cómo se llamaba el rey de Judea que mandó buscar al niño Jesús?', 'Herodes'),
  difícil('¿Qué villancico austríaco se cantó por primera vez en 1818?', 'Noche de paz'),
  difícil('¿Qué evangelista cuenta el nacimiento con los pastores? San…', 'Lucas'),
  difícil('¿En qué ciudad de la actual Turquía fue obispo San Nicolás?', 'Mira'),
];

const TRIVIA_GASTON = [
  fácil('¿Quién canta «Feliz Navidad, próspero año y felicidad»?', 'José Feliciano'),
  fácil('¿Qué grupo inglés canta «Last Christmas»?', 'Wham'),
  fácil('¿Quién canta «All I Want for Christmas Is You»?', 'Mariah Carey'),
  fácil('¿Qué banda de Liverpool tenía a Lennon y McCartney?', 'Beatles'),
  fácil('¿Qué instrumento tocaba Astor Piazzolla?', 'Bandoneón'),
  fácil('¿A quién le decían «La Negra», la de «Gracias a la vida»?', 'Mercedes Sosa'),
  difícil('¿Quién grabó «White Christmas», el single más vendido de la historia? Bing…', 'Crosby'),
  difícil('¿Quién cantaba «Blue Christmas» y era el Rey del rock?', 'Elvis'),
  difícil('¿Qué ballet de Chaikovski se ve siempre en Navidad?', 'Cascanueces'),
  difícil('¿Cómo se llamaba el grupo de Bob Geldof de «Do They Know It\'s Christmas?»? Band…', 'Aid'),
];

// La trivia va por vueltas: en cada vuelta, una pregunta para cada uno en el orden de
// turnos (alternando equipos). Primero las fáciles, después las difíciles.
// Termina cuando todos contestaron todas las suyas.
function armarRondaTrivia(primeroId) {
  const bancos = {
    lucia: TRIVIA_LUCIA,
    angelica: TRIVIA_ANGIE,
    camila: TRIVIA_CAMILA,
    sofia: TRIVIA_SOFIA,
    dylan: TRIVIA_DYLAN,
    sebastian: TRIVIA_SEBASTIAN,
    gaston: TRIVIA_GASTON,
    erika: TRIVIA_ERIKA,
  };
  const nombreDe = (id) => (typeof ELENCO !== 'undefined' && ELENCO.find(p => p.id === id)?.nombre) || id;
  let orden = typeof ordenPorEquipos === 'function' ? ordenPorEquipos(primeroId) : [];
  orden = orden.filter(id => bancos[id]);
  if (!orden.length) orden = Object.keys(bancos);
  const listas = {};
  orden.forEach(id => {
    const b = bancos[id];
    listas[id] = [...mezclar(b.filter(q => q.nivel !== 'dificil')), ...mezclar(b.filter(q => q.nivel === 'dificil'))];
  });
  const vueltas = Math.max(...orden.map(id => listas[id].length));
  const ronda = [];
  for (let v = 0; v < vueltas; v++) {
    orden.forEach(id => {
      const q = listas[id][v];
      if (q) ronda.push({ ...q, quien: id, nombre: nombreDe(id), vuelta: v + 1 });
    });
  }
  return ronda;
}

function letrasDe(respuesta) {
  return Array.from(respuesta).filter(ch => !/\s/.test(ch));
}

function letraCaigo(ch) {
  return ch.toLocaleUpperCase('es-AR');
}

function nombreLetra(ch) {
  const nombres = {
    A: 'a', B: 'be', C: 'ce', D: 'de', E: 'e', F: 'efe', G: 'ge',
    H: 'hache', I: 'i', J: 'jota', K: 'ka', L: 'ele', M: 'eme',
    N: 'ene', Ñ: 'eñe', O: 'o', P: 'pe', Q: 'cu', R: 'erre',
    S: 'ese', T: 'te', U: 'u', V: 've', W: 'doble ve', X: 'equis',
    Y: 'i griega', Z: 'zeta',
  };
  const letra = letraCaigo(ch);
  return nombres[letra] || letra;
}

// Como el ahorcado del programa: alguna letra ya puesta, y siempre quedan al menos dos ocultas.
function pistasCaigo(respuesta) {
  const n = letrasDe(respuesta).length;
  let cuantas = n >= 8 ? 2 : n >= 3 ? 1 : 0;
  cuantas = Math.min(cuantas, Math.max(0, n - 2));
  const puestos = mezclar(Array.from({ length: n }, (_, i) => i)).slice(0, cuantas);
  return new Set(puestos);
}

function htmlTableroCaigo(respuesta, escritas, pistas, revelada) {
  const palabras = respuesta.split(/\s+/).filter(Boolean);
  const total = letrasDe(respuesta).length;
  const tam = total > 16 ? 'largo' : total > 10 ? 'medio' : '';
  const primero = revelada ? -1 : escritas.findIndex((ch, i) => !pistas.has(i) && !ch);
  let n = 0;
  const grupos = palabras.map(palabra => {
    const circ = Array.from(palabra).map(ch => {
      const i = n++;
      const pista = pistas.has(i);
      const valor = revelada ? letraCaigo(ch) : (escritas[i] || '');
      const clases = ['caigo-circulo'];
      if (revelada || pista) clases.push('on');
      if (pista && !revelada) clases.push('pista');
      if (!revelada && !pista && valor) clases.push('escrito');
      if (i === primero) clases.push('foco');
      return `<span class="${clases.join(' ')}" data-i="${i}" data-pista="${pista ? 1 : 0}">${esc(valor)}</span>`;
    }).join('');
    return `<span class="caigo-palabra">${circ}</span>`;
  }).join('');
  const cuenta = `${total} ${total === 1 ? 'LETRA' : 'LETRAS'}`;
  return `
    <p class="caigo-cuenta">${cuenta}</p>
    <div class="caigo-tablero ${tam}" aria-label="${revelada ? esc(respuesta) : cuenta}">
      ${grupos}
    </div>
    ${revelada ? `<p class="caigo-respuesta">${esc(respuesta)}</p>` : '<p class="caigo-ayuda">Decilo o escribilo. A la tercera mal, pasa.</p>'}
    <input id="caigo-teclado" class="caigo-teclado" autocomplete="off" autocapitalize="characters" aria-label="Escribí la respuesta">`;
}

function dijoLaRespuesta(texto, respuesta) {
  if (typeof normalizar100 !== 'function') return false;
  const dicho = normalizar100(texto);
  const esperado = normalizar100(respuesta);
  if (!dicho || !esperado) return false;
  if (dicho === esperado) return true;
  const partes = esperado.split(' ');
  let k = 0;
  dicho.split(' ').forEach(w => {
    if (w === partes[k]) k += 1;
  });
  return k === partes.length;
}

// Otras formas válidas de decir cada respuesta de la Trivia (por voz).
// La clave es la respuesta sin tildes ni mayúsculas.
const SINONIMOS_TRIVIA = {
  'rojo': ['roja', 'colorado', 'rojo y blanco'],
  'roja': ['rojo', 'colorada'],
  'verde': ['verdecito', 'verde oscuro'],
  'blanca': ['blanco'],
  'regalos': ['regalo', 'paquetes', 'los regalos'],
  'estrella': ['estrellita', 'la estrella'],
  'papa noel': ['santa', 'santa claus', 'santa clos', 'papa noel'],
  'reno': ['renos', 'los renos'],
  'nieve': ['copos de nieve', 'nevada'],
  'tres': ['tres reyes', 'son tres'],
  'polo norte': ['el polo norte', 'laponia'],
  'media': ['medias', 'calcetin', 'bota navidena'],
  'luces': ['luz', 'lucecitas', 'las luces'],
  'rodolfo': ['rudolph', 'rodolfo el reno'],
  'pan dulce': ['pandulce', 'panettone', 'panetone'],
  'nochebuena': ['noche buena'],
  'turron': ['turrones'],
  'navidad': ['la navidad', 'navidades'],
  'maria': ['virgen maria', 'la virgen'],
  'jose': ['san jose'],
  'burro': ['burrito', 'burra', 'asno'],
  'galletitas': ['galletas', 'galletita', 'cookies', 'masitas'],
  'leche': ['vaso de leche', 'lechita'],
  'bolas': ['bolitas', 'esferas', 'bola'],
  'guantes': ['guante'],
  'solo en casa': ['mi pobre angelito'],
  'mariah carey': ['carey', 'maraia carey', 'maria carey'],
  'ana': ['anna'],
  'doce': ['doce uvas'],
  'uvas': ['uva'],
  'dos': ['dos equipos'],
  'ano nuevo': ['fin de ano', 'el ano nuevo'],
  'galera': ['sombrero de copa', 'galerita', 'sombrero de copa negro'],
  'papelitos': ['papel picado', 'papeles', 'papelito'],
  'ocho': ['ocho renos'],
  'reyes': ['dia de reyes', 'reyes magos', 'los reyes'],
  'establo': ['pesebre', 'en un establo'],
  'villancico': ['villancicos'],
  'campana': ['campanas', 'campanita'],
  'pandereta': ['pandero'],
  'feliciano': ['jose feliciano'],
  'wham': ['guam', 'wam'],
  'cascabeles': ['cascabel', 'navidad navidad'],
  'carey': ['mariah carey', 'maria carey'],
  'salud': ['chin chin'],
  'nombres': ['los nombres', 'papelitos con nombres', 'nombres de todos'],
  'duende': ['duendes', 'elfo', 'elfos'],
  'jose feliciano': ['feliciano'],
  'mirra': ['la mirra'],
  'grinch': ['el grinch'],
  'reyes magos': ['reyes', 'los reyes magos', 'los reyes', 'los tres reyes'],
  'belen': ['en belen'],
  'duendes': ['duende', 'elfos', 'los duendes'],
  'seis': ['6', 'seis cuerdas'],
  'taylor swift': ['taylor', 'teilor suift', 'teilor'],
  'bts': ['be te ese', 'bitiés', 'b t s', 'bitis'],
  'la': ['nota la', 'la nota la'],
  'violonchelo': ['chelo', 'cello', 'violoncelo', 'violoncello'],
  'once': ['11', 'once jugadores'],
  'basquet': ['basket', 'basquetbol', 'baloncesto', 'basketball'],
  'diez': ['10', 'la diez', 'el diez'],
  'verano': ['en verano'],
  'martinez': ['dibu martinez', 'emiliano martinez', 'dibu'],
  'brasil': ['en brasil'],
  'del potro': ['delpo', 'juan martin del potro', 'potro'],
  'pascua': ['flor de pascua'],
  'mi pobre angelito': ['solo en casa', 'pobre angelito', 'home alone'],
  'carrey': ['jim carrey', 'jim carry', 'carry'],
  'kevin': ['kevin mccallister'],
  'elf': ['el elfo', 'elf el duende', 'un duende en nueva york'],
  'woody': ['vudi', 'gudi', 'wudi', 'buddy'],
  'sidra': ['sidrita'],
  'vitel tone': ['vitel', 'vitel thone', 'viteltone'],
  'pesebre': ['el pesebre', 'nacimiento'],
  'agua': ['un balde de agua', 'aguita'],
  'diego torres': ['diego'],
  'las ketchup': ['ketchup', 'las kechup', 'kechup'],
  'baltasar': ['baltazar'],
  'nicolas': ['san nicolas'],
  'claus': ['santa claus', 'santa clos', 'clos'],
  'dickens': ['charles dickens', 'dikens'],
  'herodes': ['el rey herodes'],
  'lucas': ['san lucas'],
  'mira': ['myra'],
  'beatles': ['los beatles', 'the beatles', 'bitles', 'los bitles'],
  'mercedes sosa': ['la negra sosa', 'sosa', 'la negra'],
  'crosby': ['bing crosby', 'crosbi'],
  'elvis': ['elvis presley'],
  'cascanueces': ['el cascanueces'],
  'aid': ['band aid', 'eid', 'eyd'],
};

function sinonimosTrivia(respuesta) {
  return SINONIMOS_TRIVIA[normalizar100(respuesta)] || [];
}

function juegoTrivia(cont) {
  const arranque = typeof marcarArranque === 'function' ? marcarArranque('trivia') : { persona: null, decirAhora: false };
  let lista = armarRondaTrivia(arranque.persona && arranque.persona.id);
  let avisarArranque = arranque.decirAhora;
  let i = 0;
  let revelada = false;
  let sumado = false;
  let pasando = false;
  let dioPistaExtra = false;
  let errores = 0;
  let ultimoIntentoVoz = 0;
  let turnoVoz = 0;
  let esperandoVoz = false;
  const MAX_ERRORES = 3;
  let pistas = new Set();
  let escritas = [];
  let avanceTimer = null;

  function cancelarAvance() {
    if (avanceTimer) { clearTimeout(avanceTimer); avanceTimer = null; }
  }
  function soltarTeclas() {
    document.removeEventListener('keydown', onTecla);
    cancelarAvance();
  }
  _temporizadores.push({ pausar: soltarTeclas });

  function fotoDe(id) {
    if (typeof ELENCO === 'undefined') return '';
    return ELENCO.find(p => p.id === id)?.foto || '';
  }

  function arrancarReloj() {
    esperandoVoz = false;
    if (revelada || i >= lista.length) return;
    if (!timer.corriendo() && timer.restante > 0) timer.iniciar();
    const b = document.getElementById('t-start');
    if (b && timer.corriendo()) b.innerHTML = `${icono('pause')}Pausar`;
    escuchar();
  }

  function anunciar(v) {
    const marca = ++turnoVoz;
    esperandoVoz = true;
    const texto = avisarArranque
      ? `Empieza ${v.nombre}. Respondé. ${textoNivel(v)}. ${v.p}`
      : `${v.nombre}, respondé. ${textoNivel(v)}. ${v.p}`;
    avisarArranque = false;
    const alTerminar = () => {
      if (marca !== turnoVoz) return;
      arrancarReloj();
    };
    if (typeof decir === 'function') decir(texto, alTerminar);
    else alTerminar();
    if (typeof equipoDe !== 'function') return;
    if (equipoDe(v.quien) >= 0 && typeof elegirJugador === 'function') {
      elegirJugador(v.quien);
      return;
    }
    if (typeof jugadorEnJuego !== 'undefined' && jugadorEnJuego) {
      jugadorEnJuego = null;
      try { sessionStorage.removeItem(CLAVE_JUGADOR); } catch (_) { /* modo privado */ }
      const host = document.getElementById('tira-jugador');
      if (host && typeof montarTiraJugadores === 'function') montarTiraJugadores(host);
    }
  }

  function pintarReloj(seg) {
    const el = document.getElementById('t-tiempo');
    if (el) {
      el.textContent = seg;
      el.classList.toggle('urgente', seg > 0 && seg <= 5);
    }
    const ley = document.getElementById('t-leyenda');
    if (ley) ley.textContent = seg <= 0 ? 'tiempo' : 'segundos';
    if (typeof Sonido100 !== 'undefined') {
      if (seg === 1) Sonido100.cuenta(true);
      else if (seg >= 2 && seg <= 5) Sonido100.cuenta(false);
    }
    if (seg === 15) soltarUnaLetra();
  }

  const timer = crearTemporizador(
    TIEMPO_TRIVIA,
    pintarReloj,
    () => {
      if (revelada || i >= lista.length) return;
      revelada = true;
      if (typeof decir === 'function') decir(`Se acabó el tiempo. Era ${lista[i].r}. ¡Y se cae!`);
      if (typeof Sonido100 !== 'undefined') Sonido100.error();
      avisar('Se acabó el tiempo');
      render(false);
      programarSiguiente(2200);
    }
  );

  function marcarMic() {
    const b = document.getElementById('t-mic');
    if (!b) return;
    const on = Microfono.activo;
    b.className = `btn ${on ? 'btn-sec' : 'btn-fantasma'}`;
    b.innerHTML = `${icono(on ? 'mic' : 'mic-off')}${on ? 'Escuchando' : 'Micrófono'}`;
  }

  function escuchar() {
    if (revelada || !Microfono.soportado() || Microfono.activo) return;
    Microfono.iniciar(onVoz, marcarMic);
  }

  function enfocar() {
    if (revelada) return;
    const campo = document.getElementById('caigo-teclado');
    if (campo && document.activeElement !== campo) campo.focus({ preventScroll: true });
  }

  function sincronizarTablero() {
    const letras = letrasDe(lista[i].r);
    const primero = escritas.findIndex((ch, k) => !pistas.has(k) && !ch);
    cont.querySelectorAll('.caigo-circulo').forEach((el, k) => {
      const pista = pistas.has(k);
      const valor = revelada ? letraCaigo(letras[k]) : (escritas[k] || '');
      el.textContent = valor;
      el.dataset.pista = pista ? '1' : '0';
      el.classList.toggle('on', revelada || pista);
      el.classList.toggle('pista', pista && !revelada);
      el.classList.toggle('escrito', !revelada && !pista && !!valor);
      el.classList.toggle('foco', !revelada && k === primero);
    });
  }

  function soltarUnaLetra() {
    if (revelada || dioPistaExtra || i >= lista.length) return;
    const letras = letrasDe(lista[i].r);
    const ocultas = letras.map((_, k) => k).filter(k => !pistas.has(k));
    if (ocultas.length <= 2) return;
    dioPistaExtra = true;
    const k = ocultas[Math.floor(Math.random() * ocultas.length)];
    pistas.add(k);
    escritas[k] = letraCaigo(letras[k]);
    sincronizarTablero();
    avisar('Cayó otra letra');
    if (escritas.every(Boolean)) {
      probarEscrito();
      return;
    }
    const estaba = typeof Microfono !== 'undefined' && Microfono.activo;
    if (estaba) Microfono.detener();
    if (typeof decir === 'function') {
      decir(`Cayó otra letra. La ${nombreLetra(letras[k])}.`, () => {
        if (estaba && !revelada && !esperandoVoz) escuchar();
      });
    }
  }

  function acertar() {
    if (revelada) return;
    timer.pausar();
    revelada = true;
    if (!sumado) {
      sumado = true;
      if (typeof Sonido100 !== 'undefined') Sonido100.acierto();
      const pts = puntosTrivia(lista[i]);
      sumarPuntos(pts);
      avisar(`¡Correcto! (+${pts})`);
      if (typeof decir === 'function') decir('Correcto.');
    }
    render(false);
    programarSiguiente(1600);
  }

  function pintarErrores() {
    cont.querySelectorAll('#caigo-errores .x').forEach((el, k) => {
      el.classList.toggle('on', k < errores);
    });
  }

  function pareceIntento(texto, pregunta) {
    if (typeof normalizar100 !== 'function') return false;
    const dicho = normalizar100(texto);
    if (dicho.length < 3) return false;
    const palabras = dicho.split(' ').filter(Boolean);
    if (!palabras.length || palabras.length > 3) return false;
    const relleno = new Set(['no', 'si', 'eh', 'ehm', 'este', 'bueno', 'espera', 'ok', 'dale', 'para', 'que', 'no se', 'nose', 'a ver',
      'que dificil', 'no me acuerdo', 'no tengo idea', 'ni idea', 'repeti', 'repetila', 'otra vez', 'como', 'que dijo',
      'espera espera', 'mmm', 'uh', 'ay', 'pasa', 'paso', 'ayuda', 'una pista', 'dame una pista', 'como era', 'la se', 'lo se']);
    if (relleno.has(dicho)) return false;
    // Charla de la mesa, no un intento: preguntas, "no sé…", "esperá…"
    if (/^(que|como|cual|no se|espera|a ver|ay|uh|mmm|eh)\b/.test(dicho) && palabras.length > 1) return false;
    const preg = normalizar100(pregunta);
    if (preg.includes(dicho)) return false;
    return true;
  }

  function fallarIntento() {
    if (revelada) return;
    errores += 1;
    const tab = cont.querySelector('.caigo-tablero');
    tab?.classList.add('mal');
    if (typeof Sonido100 !== 'undefined') Sonido100.error();
    if (errores >= MAX_ERRORES) {
      timer.pausar();
      revelada = true;
      avisar('No contestó bien');
      if (typeof decir === 'function') decir(`No. Era ${lista[i].r}. ¡Y se cae!`);
      render(false);
      programarSiguiente(2200);
      return;
    }
    pintarErrores();
    avisar(`Mal. Error ${errores} de ${MAX_ERRORES}`);
    setTimeout(() => {
      if (revelada) return;
      escritas = escritas.map((ch, k) => pistas.has(k) ? ch : '');
      tab?.classList.remove('mal');
      sincronizarTablero();
      enfocar();
    }, 700);
  }

  function textoEscrito() {
    let n = 0;
    return Array.from(lista[i].r).map(ch => {
      if (/\s/.test(ch)) return ' ';
      const t = escritas[n] || '';
      n += 1;
      return t;
    }).join('');
  }

  function probarEscrito() {
    if (revelada || !escritas.length || escritas.some(ch => !ch)) return;
    if (dijoLaRespuesta(textoEscrito(), lista[i].r)) acertar();
    else fallarIntento();
  }

  function escribir(ch) {
    if (revelada || !/^[\p{L}\p{N}]$/u.test(ch)) return;
    const k = escritas.findIndex((letra, idx) => !pistas.has(idx) && !letra);
    if (k < 0) return;
    escritas[k] = letraCaigo(ch);
    sincronizarTablero();
    if (escritas.every(Boolean)) probarEscrito();
  }

  function borrarUltima() {
    if (revelada) return;
    for (let k = escritas.length - 1; k >= 0; k--) {
      if (!pistas.has(k) && escritas[k]) {
        escritas[k] = '';
        break;
      }
    }
    sincronizarTablero();
  }

  function onTecla(e) {
    if (revelada || i >= lista.length) return;
    if (document.activeElement?.id === 'caigo-teclado') return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Backspace') {
      e.preventDefault();
      borrarUltima();
      return;
    }
    if (e.key.length === 1) escribir(e.key);
  }

  // Si dicen algo general o solo una parte ("José" por "José Feliciano"), el conductor repregunta sin marcar error.
  let ultimaPista = 0;
  function repreguntarTrivia(pista) {
    const ahora = Date.now();
    if (ahora - ultimaPista < 2500) return;
    ultimaPista = ahora;
    if (typeof Sonido100 !== 'undefined' && Sonido100.pista) Sonido100.pista();
    avisar(pista);
    const estaba = typeof Microfono !== 'undefined' && Microfono.activo;
    if (typeof decir !== 'function') return;
    if (estaba) Microfono.detener();
    decir(pista, () => {
      if (estaba && !revelada && !esperandoVoz) escuchar();
    });
  }

  function onVoz(texto) {
    if (!texto || revelada || i >= lista.length) return;
    const q = lista[i];
    if (dijoLaRespuesta(texto, q.r)) {
      acertar();
      return;
    }
    const ev = typeof evaluarUnica100 === 'function'
      ? evaluarUnica100(texto, q.r, sinonimosTrivia(q.r), q.p, { parcialEsPista: true })
      : { tipo: 'no' };
    if (ev.tipo === 'ok') {
      acertar();
      return;
    }
    if (ev.tipo === 'pista') {
      repreguntarTrivia(ev.texto);
      return;
    }
    if (!pareceIntento(texto, q.p)) return;
    const ahora = Date.now();
    if (ahora - ultimoIntentoVoz < 1200) return;
    ultimoIntentoVoz = ahora;
    fallarIntento();
  }

  function alternarMicrofono() {
    if (Microfono.activo) Microfono.detener();
    else escuchar();
    marcarMic();
    enfocar();
  }

  function programarSiguiente(ms) {
    if (pasando) return;
    pasando = true;
    cancelarAvance();
    avanceTimer = setTimeout(() => {
      avanceTimer = null;
      pasando = false;
      i += 1;
      if (i < lista.length) {
        cargarPregunta();
        render(true);
      } else render(false);
    }, ms);
  }

  function cargarPregunta() {
    cancelarAvance();
    pasando = false;
    revelada = false;
    sumado = false;
    dioPistaExtra = false;
    errores = 0;
    ultimoIntentoVoz = 0;
    const respuesta = lista[i].r;
    pistas = pistasCaigo(respuesta);
    const letras = letrasDe(respuesta);
    escritas = letras.map((ch, k) => pistas.has(k) ? letraCaigo(ch) : '');
    timer.reiniciar(TIEMPO_TRIVIA);
  }

  function render(conVoz) {
    if (i >= lista.length) {
      timer.pausar();
      cont.innerHTML = `
        <div class="tarjeta-grande">
          <div class="tarjeta-icono">${icono('trophy')}</div>
          <h2 class="pregunta">¡Fin de la trivia!</h2>
          <p class="meta">Revisá el marcador de arriba.</p>
          <div class="acciones"><button class="btn btn-oro" id="t-otra">${icono('rotate-ccw')}Jugar de nuevo</button></div>
        </div>`;
      if (!AutoAvance.activo) autoTerminarJuego(cont);
      cont.querySelector('#t-otra').onclick = () => {
        AutoAvance.cancelar();
        const nuevo = typeof marcarArranque === 'function' ? marcarArranque('trivia') : null;
        lista = armarRondaTrivia(nuevo && nuevo.persona && nuevo.persona.id);
        avisarArranque = true;
        i = 0;
        cargarPregunta();
        render(true);
      };
      return;
    }

    const v = lista[i];
    const foto = fotoDe(v.quien);
    const seg = timer.restante;
    if (conVoz) esperandoVoz = true;
    const leyendo = esperandoVoz && !timer.corriendo();
    cont.innerHTML = `
      <div class="trivia-top">
        <span class="badge-ronda">${icono('circle-question-mark')}Pregunta ${i + 1} de ${lista.length}</span>
        <div class="caigo-reloj">
          <span class="tiempo${seg > 0 && seg <= 5 ? ' urgente' : ''}" id="t-tiempo">${seg}</span>
          <span class="caigo-reloj-leyenda" id="t-leyenda">${seg <= 0 ? 'tiempo' : 'segundos'}</span>
        </div>
        <span class="badge-mult">${icono('star')}Vale ${puntosTrivia(v)} puntos</span>
      </div>
      <div class="cancion-quien">
        ${foto ? `<div class="caigo-trampilla ${revelada && !sumado ? 'cayo' : ''} ${revelada && sumado ? 'salvado' : ''}"><img src="${foto}" alt=""><span class="caigo-hueco" aria-hidden="true"></span></div>` : ''}
        <div>
          <p class="cancion-nombre">${esc(v.nombre.toUpperCase())}</p>
          <p class="cancion-adivina">${revelada && !sumado ? '¡SE CAYÓ!' : revelada ? '¡SE SALVÓ!' : i === 0 ? 'EMPIEZA · RESPONDÉ' : 'RESPONDÉ'}</p>
          <p class="nivel-trivia ${v.nivel === 'dificil' ? 'dificil' : 'facil'}">${esc(textoNivel(v).toUpperCase())}</p>
        </div>
      </div>
      <h2 class="pregunta placa-pregunta">${esc(v.p)}</h2>
      <div class="errores caigo-vidas" id="caigo-errores" aria-label="Errores">
        ${[0, 1, 2].map(k => `<span class="x${k < errores ? ' on' : ''}">${icono('x')}</span>`).join('')}
      </div>
      ${htmlTableroCaigo(v.r, escritas, pistas, revelada)}
      <div class="acciones">
        <button class="btn btn-sec" id="t-start">${icono(leyendo ? 'volume-2' : timer.corriendo() ? 'pause' : 'timer')}${leyendo ? 'Leyendo' : timer.corriendo() ? 'Pausar' : 'Reanudar'}</button>
        <button class="btn btn-sec" id="t-sig">Siguiente${icono('skip-forward')}</button>
        <button class="btn ${Microfono.activo ? 'btn-sec' : 'btn-fantasma'}" id="t-mic">${icono(Microfono.activo ? 'mic' : 'mic-off')}${Microfono.activo ? 'Escuchando' : 'Micrófono'}</button>
      </div>`;

    cont.querySelector('#t-start').onclick = () => {
      if (revelada) return;
      if (esperandoVoz && !timer.corriendo()) {
        arrancarReloj();
        render(false);
        return;
      }
      if (timer.corriendo()) timer.pausar();
      else timer.iniciar();
      render(false);
    };
    cont.querySelector('#t-mic').onclick = alternarMicrofono;
    cont.querySelector('#t-sig').onclick = () => {
      cancelarAvance();
      pasando = false;
      i += 1;
      if (i < lista.length) {
        cargarPregunta();
        render(true);
      } else render(false);
    };
    const campo = cont.querySelector('#caigo-teclado');
    if (campo) {
      campo.oninput = () => {
        const texto = campo.value;
        campo.value = '';
        Array.from(texto).forEach(ch => escribir(ch));
      };
      campo.onkeydown = (e) => {
        if (e.key === 'Backspace') {
          e.preventDefault();
          borrarUltima();
        }
      };
    }
    cont.querySelector('.caigo-tablero')?.addEventListener('click', enfocar);
    marcarMic();
    if (!revelada) {
      if (!esperandoVoz) escuchar();
      enfocar();
    }
    if (conVoz) anunciar(v);
  }

  document.addEventListener('keydown', onTecla);
  cargarPregunta();
  render(true);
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
    // Contexto compartido (ver audioCompartido en app.js): no se abre uno nuevo por partida
    ctx = audioCompartido();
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
    // Contexto compartido (ver audioCompartido en app.js): no se abre uno nuevo por partida
    ctx = audioCompartido();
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
    corriendo() { return sonando; },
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
  const arranque = typeof marcarArranque === 'function' ? marcarArranque('pasa-el-regalo') : { persona: null, decirAhora: false };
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
  // Quiénes pueden jugar (el elenco y los que se sumen) y quiénes quedaron afuera
  const disponibles = typeof ELENCO !== 'undefined' ? ELENCO.map(p => p.nombre) : ['Dylan', 'Erika', 'Angie', 'Gatu', 'Seba', 'Cami', 'Sofi', 'Luchi'];
  const fuera = new Set();
  let quienEmpieza = '';
  let elegido = null;
  let ronda = 0;
  let sinAutoArranque = false; // la conductora tocó "Esperar" en la pantalla de quiénes juegan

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
    ronda++;
    quienEmpieza = siguiente || elegirAlAzar();
    elegido = null;
    const p = typeof buscarParticipante === 'function' ? buscarParticipante(quienEmpieza) : null;
    if (p && typeof elegirJugador === 'function' && equipoDe(p.id) >= 0) elegirJugador(p.id);
    if (typeof decir === 'function') decir(`Empieza ${quienEmpieza}.`);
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
    // Como en la tele: el conductor canta la prenda apenas se corta la música
    if (typeof decir === 'function') decir(`¡Paró la música! Quien tiene el regalo tiene que: ${prenda}`);
  }

  // Cara de cada persona: la foto del elenco si la hay, si no la inicial
  function caraPersona(n) {
    const p = typeof buscarParticipante === 'function' ? buscarParticipante(n) : null;
    return p && p.foto
      ? `<img src="${p.foto}" alt="" style="object-position:${p.foco || 'center 12%'}" decoding="async">`
      : `<span class="regalo-inicial">${esc(n.trim().charAt(0).toUpperCase())}</span>`;
  }

  function render() {
    if (fase === 'listo') {
      const enJuego = disponibles.filter(n => !fuera.has(n)).length;
      cont.innerHTML = `
        <div class="regalo-tv">
          <div class="regalo-tv-cab">
            <div class="regalo">${icono('gift')}</div>
            <div>
              <h2 class="regalo-tv-titulo">¡Pasá el regalo!</h2>
              <p class="regalo-tv-sub">Suena la música y el regalo pasa de mano en mano. Cuando para, quien lo tiene cumple una prenda.</p>
            </div>
          </div>
          ${arranque.persona ? `<p class="arranque-aviso">Empieza <strong>${esc(arranque.persona.nombre)}</strong></p>` : ''}
          <p class="regalo-tv-pide">¿Quiénes juegan? <span>Tocá para sacar o sumar</span></p>
          <div class="regalo-gente">
            ${disponibles.map((n, i) => `
              <button type="button" class="regalo-persona ${fuera.has(n) ? 'fuera' : ''}" data-toggle="${i}" aria-pressed="${!fuera.has(n)}">
                ${caraPersona(n)}<span>${esc(n)}</span>
              </button>`).join('')}
          </div>
          <form class="regalo-sumar" id="p-sumar" autocomplete="off">
            <input id="p-nuevo" placeholder="Sumar a alguien más" maxlength="24">
            <button type="submit" class="btn btn-fantasma">${icono('plus')}Sumar</button>
          </form>
          <div class="acciones">
            <button class="btn btn-oro" id="p-empezar">${icono('play')}Empezar música · ${enJuego} en juego</button>
          </div>
        </div>`;
      cont.querySelectorAll('[data-toggle]').forEach(btn => {
        btn.onclick = () => {
          const n = disponibles[Number(btn.dataset.toggle)];
          if (fuera.has(n)) fuera.delete(n); else fuera.add(n);
          render();
        };
      });
      cont.querySelector('#p-nuevo').onfocus = () => AutoAvance.cancelar();
      cont.querySelector('#p-sumar').onsubmit = (e) => {
        e.preventDefault();
        const n = cont.querySelector('#p-nuevo').value.trim();
        if (!n) return;
        if (!disponibles.some(d => d.toLowerCase() === n.toLowerCase())) disponibles.push(n);
        fuera.delete(n);
        render();
      };
      // Si nadie toca nada, la música arranca sola (tocar una cara reinicia la cuenta)
      if (!sinAutoArranque && enJuego >= 2) {
        AutoAvance.programar(12, `Arranca la música · ${enJuego} en juego`, () => cont.querySelector('#p-empezar')?.click(), {
          vivo: () => cont.isConnected && fase === 'listo',
          alEsperar: () => { sinAutoArranque = true; },
        });
      } else AutoAvance.cancelar();
      cont.querySelector('#p-empezar').onclick = () => {
        AutoAvance.cancelar();
        nombres = disponibles.filter(n => !fuera.has(n));
        if (nombres.length < 2) { avisar('Necesitás al menos 2 personas'); return; }
        const preferido = arranque.persona && nombres.find(n => {
          const p = typeof buscarParticipante === 'function' ? buscarParticipante(n) : null;
          return p && p.id === arranque.persona.id;
        });
        arrancarMusica(preferido || elegirAlAzar());
      };
      return;
    }

    if (fase === 'jugando') {
      cont.innerHTML = `
        <div class="regalo-tv regalo-tv-juega">
          <div class="regalo-envivo"><span class="regalo-envivo-punto"></span>Ronda ${ronda}</div>
          <p class="meta meta-destacada">${icono('eighth-notes')}¡Suena la música! Pásense el regalo rápido…</p>
          <div class="regalo bailando regalo-xl">${icono('gift')}</div>
          <div class="regalo-empieza">
            <div class="regalo-persona tiene">${caraPersona(quienEmpieza)}</div>
            <div><span>Empieza</span><strong>${esc(quienEmpieza)}</strong></div>
          </div>
        </div>`;
      return;
    }

    cont.innerHTML = `
      <div class="regalo-tv regalo-tv-parado">
        <div class="regalo-envivo"><span class="regalo-envivo-punto"></span>Ronda ${ronda}</div>
        <p class="meta meta-destacada alerta">${icono('square')}¡Paró la música!</p>
        <p class="regalo-tv-pide">Quien tiene el regalo debe:</p>
        <p class="prenda prenda-carta">${esc(prenda)}</p>
        <p class="regalo-tv-pide">¿A quién le quedó el regalo?</p>
        <div class="regalo-gente">
          ${nombres.map((n, i) => `
            <button type="button" class="regalo-persona ${elegido === n ? 'tiene' : ''}" data-persona="${i}">
              ${caraPersona(n)}<span>${esc(n)}</span>
            </button>`).join('')}
        </div>
        <div class="acciones">
          <button class="btn btn-oro" id="p-cumplio" ${!elegido ? 'disabled' : ''}>${icono('check')}Cumplió (+2)</button>
          <button class="btn btn-peligro" id="p-no-cumplio" ${!elegido ? 'disabled' : ''}>${icono('x')}No cumplió</button>
          <button class="btn btn-fantasma" id="p-otra-prenda">${icono('dices')}Otra prenda</button>
        </div>
      </div>`;

    cont.querySelectorAll('[data-persona]').forEach(btn => {
      btn.onclick = () => {
        elegido = nombres[Number(btn.dataset.persona)];
        const p = typeof buscarParticipante === 'function' ? buscarParticipante(elegido) : null;
        if (p && typeof elegirJugador === 'function' && equipoDe(p.id) >= 0) elegirJugador(p.id);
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
      if (typeof decir === 'function') decir(`Otra prenda: ${prenda}`);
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
  const arranque = typeof marcarArranque === 'function' ? marcarArranque('silueta') : { persona: null, decirAhora: false };
  // Cada persona tiene sus siluetas según lo que sabe. Van de a una, alternando
  // equipos, hasta que todos pasan por todas las vueltas.
  const orden = ordenPorEquipos(arranque.persona && arranque.persona.id);
  const pool = armarRondaSiluetas(orden);
  const tantos = {}; // aciertos por persona
  let i = 0;
  let opciones = [];
  let elegida = -1; // índice elegido (por clic o micrófono)
  let resultado = ''; // '' | 'espera' | 'ok' | 'no' | 'tiempo'
  let ultimoOido = '';
  let angulo = 0;
  let audioCtx = null;
  let anunciando = false;

  function sonarPip(urgente, largo) {
    try {
      audioCtx = audioCompartido(); // compartido: no se abre uno nuevo por partida
      if (!audioCtx) return;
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
      programarSiguiente();
    }
  );

  // Después de cada resultado pasa sola a la silueta del que sigue.
  let paso = 0;
  function programarSiguiente() {
    const marca = ++paso;
    const ultima = i + 1 >= pool.length;
    const sig = pool[i + 1];
    AutoAvance.programar(ultima ? 3 : 4, ultima ? 'Resultados' : `Silueta de ${sig.nombre}`, avanzar, {
      vivo: () => cont.isConnected && marca === paso,
    });
  }
  function avanzar() {
    paso++;
    AutoAvance.cancelar();
    if (resultado === 'espera') revelarRespuesta(elegida, true);
    i++;
    if (i < pool.length) cargar();
    render();
    if (i >= pool.length) {
      if (typeof decir === 'function') decir('¡Pasaron todos por las siluetas! Miren el marcador.');
      autoTerminarJuego(cont);
    }
  }
  function prenderMic() {
    if (!Microfono.activo && MicAuto.quiere()) Microfono.iniciar(onVoz, () => render());
  }

  function arrancarReloj() {
    if (resultado || timer.corriendo() || i >= pool.length) return;
    timer.iniciar();
    sonarPip(false, false);
    prenderMic();
  }

  function cargar() {
    tokenSuspenso++;
    const s = pool[i];
    opciones = mezclar(s.op);
    elegida = -1;
    resultado = '';
    ultimoOido = '';
    const angulos = [-135, -90, -45, 45, 90, 135, 180];
    angulo = s.rotar ? angulos[Math.floor(Math.random() * angulos.length)] : 0;
    timer.reiniciar(TIEMPO);
    if (typeof equipoDe === 'function' && equipoDe(s.quien) >= 0 && typeof elegirJugador === 'function') {
      elegirJugador(s.quien);
    }
    // Se dice a quién le toca y recién ahí corre el reloj de 5 segundos.
    if (typeof decir === 'function') {
      anunciando = true;
      const k = i;
      const primeraDeVuelta = !pool[i - 1] || pool[i - 1].vuelta !== s.vuelta;
      const texto = i === 0
        ? `Empieza ${s.nombre}.`
        : primeraDeVuelta ? `Siluetas: ${s.nivel}. ${s.nombre}.` : `${s.nombre}.`;
      decir(texto, () => {
        if (k !== i || !cont.isConnected) return;
        anunciando = false;
        arrancarReloj();
        render();
      });
    } else {
      arrancarReloj();
    }
  }

  // Como en Quién quiere ser millonario: la respuesta queda marcada en naranja
  // ("¿última palabra?") y después de un suspenso se ve si es la correcta.
  let tokenSuspenso = 0;
  function responder(idx) {
    if (resultado || idx < 0 || idx >= opciones.length) return;
    timer.pausar();
    anunciando = false;
    elegida = idx;
    resultado = 'espera';
    const marca = ++tokenSuspenso;
    sonarPip(false, true);
    render();
    setTimeout(() => {
      if (marca !== tokenSuspenso || resultado !== 'espera' || !cont.isConnected) return;
      revelarRespuesta(idx);
    }, 1400);
  }

  function revelarRespuesta(idx, sinSeguir) {
    const s = pool[i];
    const ok = opciones[idx] === s.correcta;
    resultado = ok ? 'ok' : 'no';
    if (ok) {
      if (typeof Sonido100 !== 'undefined') Sonido100.acierto();
      const eq = typeof equipoDe === 'function' ? equipoDe(s.quien) : -1;
      sumarPuntos(s.puntos, eq >= 0 ? eq : undefined);
      tantos[s.quien] = (tantos[s.quien] || 0) + s.puntos;
    } else {
      if (typeof Sonido100 !== 'undefined') Sonido100.error();
    }
    render();
    if (!sinSeguir) programarSiguiente();
  }

  function onVoz(texto) {
    if (!texto || resultado) return;
    ultimoOido = texto;
    const norm = normalizar100(texto);
    const letra = norm.match(/(?:opcion|letra)\s+([abcd])\b/) || norm.match(/^(?:la\s+)?([abcd])$/);
    const ordenDicho = norm.match(/\b(primera|segunda|tercera|cuarta)\b/);
    let idx = -1;
    if (letra) {
      idx = 'abcd'.indexOf(letra[1]);
    } else if (ordenDicho && norm.split(' ').length <= 3) {
      idx = ['primera', 'segunda', 'tercera', 'cuarta'].indexOf(ordenDicho[1]);
    } else {
      idx = buscarRespuesta100(texto, opciones.map(o => ({ texto: o, alias: [] })));
    }
    if (idx >= 0) responder(idx);
    else render();
  }

  function alternarMicrofono() {
    if (Microfono.activo) Microfono.detener();
    else Microfono.iniciar(onVoz, () => render());
    MicAuto.guardar(Microfono.activo);
    render();
  }

  function render() {
    if (i >= pool.length) {
      const filas = orden.map(id => {
        const eq = typeof equipoDe === 'function' ? equipoDe(id) : -1;
        return `<tr><td>${esc(nombrePersona(id))}</td><td>${eq >= 0 ? esc(nombreEquipoElenco(eq)) : '—'}</td><td>${tantos[id] || 0}</td></tr>`;
      }).join('');
      cont.innerHTML = `
        <div class="tarjeta-grande rosco-resumen">
          <div class="tarjeta-icono">${icono('trophy')}</div>
          <h2 class="pregunta">¡Pasaron todos por las siluetas!</h2>
          <table class="rosco-tabla">
            <thead><tr><th>Quién</th><th>Equipo</th><th>Puntos</th></tr></thead>
            <tbody>${filas}</tbody>
          </table>
        </div>`;
      return;
    }

    const s = pool[i];
    const sig = pool[i + 1];
    const espera = resultado === 'espera';
    const revelada = resultado !== '' && !espera;
    const estiloRot = !revelada && angulo ? `style="transform:rotate(${angulo}deg)"` : '';
    const eq = typeof equipoDe === 'function' ? equipoDe(s.quien) : -1;
    cont.innerHTML = `
      <div class="trivia-top">
        <span class="badge-ronda">${icono('scan-search')}Silueta ${i + 1} de ${pool.length} · ${esc(s.nivel)} (+${s.puntos})</span>
        <span class="tiempo" id="s-tiempo" style="${timer.restante <= 2 ? 'color:var(--rojo)' : ''}">${anunciando ? '…' : `${timer.restante}s`}</span>
        <span class="badge-ronda">${icono('users')}Le toca a <strong>${esc(s.nombre)}</strong>${eq >= 0 ? ` · ${esc(nombreEquipoElenco(eq))}` : ''}${sig ? ` · Después: ${esc(sig.nombre)}` : ''}</span>
      </div>
      <div class="silueta-caja">
        <div class="silueta-icono ${revelada ? 'revelada' : ''}" ${estiloRot}>${s.icono}</div>
        ${resultado === 'ok' ? `<div class="silueta-badge ok">${icono('check')}¡OK! +${s.puntos} ${s.puntos === 1 ? 'punto' : 'puntos'}</div>` : ''}
        ${resultado === 'no' ? `<div class="silueta-badge no">${icono('x')}NO OK · Era ${esc(s.correcta)}</div>` : ''}
        ${resultado === 'tiempo' ? `<div class="silueta-badge no">${icono('alarm-clock')}¡Se acabó el tiempo! · Era ${esc(s.correcta)}</div>` : ''}
        ${espera ? `<div class="silueta-badge espera">${icono('lock')}¿Última palabra?</div>` : ''}
        ${!revelada && !espera && ultimoOido ? `<p class="meta">Escuché: “${esc(ultimoOido)}”</p>` : ''}
      </div>
      <div class="respuestas">
        ${opciones.map((o, k) => {
          let clase = '';
          if (espera && k === elegida) clase = 'bloqueada';
          if (revelada) {
            if (o === s.correcta) clase = 'correcta';
            else if (k === elegida) clase = 'incorrecta';
          }
          return `<button type="button" class="respuesta ${clase}" data-k="${k}" ${revelada || espera ? 'disabled' : ''}>
            <span class="num">${'ABCD'[k]}:</span>${esc(o)}
          </button>`;
        }).join('')}
      </div>
      <div class="acciones">
        <button class="btn ${Microfono.activo ? 'btn-sec' : 'btn-fantasma'}" id="s-mic">${icono(Microfono.activo ? 'mic' : 'mic-off')}Micrófono: ${Microfono.activo ? 'ON' : 'OFF'}</button>
        <button class="btn btn-oro" id="s-sig">Siguiente${icono('skip-forward')}</button>
      </div>`;

    cont.querySelectorAll('.respuesta').forEach(b => {
      b.onclick = () => responder(Number(b.dataset.k));
    });
    cont.querySelector('#s-mic').onclick = alternarMicrofono;
    cont.querySelector('#s-sig').onclick = avanzar;
    actualizarEtiquetas();
  }

  if (!pool.length) {
    cont.innerHTML = `<div class="tarjeta-grande"><h2 class="pregunta">Faltan jugadores</h2><p class="meta">Armá los equipos para jugar a la silueta.</p></div>`;
    return;
  }
  cargar();
  render();
}

// La noche va de a un juego. El menú con todos aparece solo si salen.
const Noche = (() => {
  let placaToken = 0;

  function presentar(juego) {
    if (!juego) {
      if (typeof ir === 'function') ir('');
      return;
    }
    const token = ++placaToken;
    detenerTodos();
    if (typeof callar === 'function') callar();
    document.querySelector('.noche-pausa')?.remove();
    const n = JUEGOS.indexOf(juego) + 1;
    const quien = juego.individual && typeof reservarArranque === 'function' ? reservarArranque(juego.slug) : null;
    const main = document.getElementById('app');
    main.innerHTML = `
      <article class="noche-placa">
        <span class="cine-kicker">Juego ${n} de ${JUEGOS.length}</span>
        <h2>${esc(juego.titulo)}</h2>
        ${quien ? `<div class="noche-arranca"><img src="${quien.foto}" alt="" style="object-position:${quien.foco}"><span>Empieza <strong>${esc(quien.nombre)}</strong></span></div>` : ''}
      </article>`;
    const arrancar = () => {
      if (token !== placaToken) return;
      placaToken += 1;
      const dest = `#/${juego.slug}`;
      if ((location.hash || '#/') !== dest) location.hash = dest;
      else if (typeof navegar === 'function') navegar();
    };
    // Apertura animada con las reglas; si no está, la voz de siempre.
    if (typeof PresentacionJuego !== 'undefined' && PresentacionJuego.tiene(juego.slug)) {
      PresentacionJuego.abrir(juego, { quien, alTerminar: arrancar });
      return;
    }
    const texto = `${juego.voz || `${juego.titulo}. ${juego.descripcion}`}${quien ? ` Empieza ${quien.nombre}.` : ''}`;
    if (quien && typeof marcarArranqueDicho === 'function') marcarArranqueDicho(juego.slug);
    if (typeof decir === 'function') decir(texto, arrancar, 0.92);
    else arrancar();
  }

  function cierre() {
    placaToken += 1;
    if (typeof callar === 'function') callar();
    const main = document.getElementById('app');
    main.innerHTML = `
      <article class="noche-placa">
        <span class="cine-kicker">Fin de la noche</span>
        <h2>Gracias por jugar</h2>
        <p>Mirá el marcador. Si quieren, el menú tiene todos los juegos.</p>
        <button type="button" class="btn btn-oro" id="noche-menu">Ver todos los juegos</button>
      </article>`;
    main.querySelector('#noche-menu').onclick = () => { if (typeof ir === 'function') ir(''); };
    // Créditos como al final de una película; si no están, la voz de siempre.
    if (typeof Creditos !== 'undefined') Creditos.abrir();
    else if (typeof decir === 'function') decir('Se terminó la noche. Gracias por jugar.');
  }

  return {
    empezar() { presentar(JUEGOS[0]); },
    presentar,
    terminar() {
      const slug = typeof slugActual === 'function' ? slugActual() : '';
      const i = JUEGOS.findIndex(j => j.slug === slug);
      const siguiente = JUEGOS[i + 1];
      detenerTodos();
      if (typeof callar === 'function') callar();
      document.querySelector('.noche-pausa')?.remove();
      const main = document.getElementById('app');
      if (main) main.innerHTML = '';
      const seguir = () => { if (siguiente) presentar(siguiente); else cierre(); };
      if (typeof PublicidadesTV !== 'undefined') PublicidadesTV.mostrar(null, seguir, { siguiente, cierre: !siguiente });
      else seguir();
    },
    pausar() {
      if (document.querySelector('.noche-pausa')) return;
      if (typeof pausarRelojes === 'function') pausarRelojes();
      const capa = document.createElement('div');
      capa.className = 'noche-pausa';
      capa.innerHTML = `
        <span class="cine-kicker">En pausa</span>
        <h2>Paramos un momento</h2>
        <div class="acciones">
          <button type="button" class="btn btn-oro" id="noche-reanudar">Reanudar</button>
          <button type="button" class="btn btn-fantasma" id="noche-salir">Salir al menú</button>
        </div>`;
      document.body.appendChild(capa);
      capa.querySelector('#noche-reanudar').onclick = () => {
        capa.remove();
        if (typeof reanudarRelojes === 'function') reanudarRelojes();
      };
      capa.querySelector('#noche-salir').onclick = () => {
        capa.remove();
        if (typeof reanudarRelojes === 'function') reanudarRelojes();
        if (typeof ir === 'function') ir('');
      };
    },
  };
})();
