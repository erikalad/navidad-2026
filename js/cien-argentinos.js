// ===================================================
//  100 ARGENTINOS DICEN — Edición Navidad
//  Juego completo por equipos: Mano a mano, Jugar o Pasar,
//  escritura con reconocimiento inteligente y sinónimos,
//  strikes (X), Robo de puntos, Multiplicadores (x1/x2/x3)
//  y Ronda Final de Dinero Rápido.
// ===================================================

// ---------- Sonidos (Web Audio API, sin archivos externos) ----------
const Sonido100 = (() => {
  let ctx = null;
  let silenciado = false;

  function obtenerCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tono(freq, dur, tipo = 'sine', vol = 0.2, delay = 0) {
    if (silenciado) return;
    const c = obtenerCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = tipo;
    osc.frequency.setValueAtTime(freq, c.currentTime + delay);
    gain.gain.setValueAtTime(vol, c.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + dur);
  }

  return {
    get silenciado() { return silenciado; },
    alternar() { silenciado = !silenciado; return silenciado; },
    acierto() {
      tono(587.33, 0.14, 'triangle', 0.25, 0);
      tono(880, 0.28, 'triangle', 0.25, 0.09);
    },
    error() {
      tono(140, 0.45, 'sawtooth', 0.22, 0);
      tono(115, 0.45, 'sawtooth', 0.18, 0.05);
    },
    pista() {
      tono(660, 0.12, 'sine', 0.16, 0);
      tono(784, 0.18, 'sine', 0.16, 0.11);
    },
    repetida() {
      tono(300, 0.12, 'square', 0.12, 0);
      tono(240, 0.15, 'square', 0.12, 0.13);
    },
    victoria() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        tono(f, 0.24, 'triangle', 0.22, i * 0.09);
      });
    },
    tic() {
      tono(880, 0.09, 'square', 0.1, 0);
    },
    // Dinero rápido: alarma de los últimos 5 segundos (tic-tac que sube de tono)
    alarma(quedan) {
      const f = 740 + (5 - quedan) * 110;
      tono(f, 0.16, 'square', 0.24, 0);
      tono(f * 0.75, 0.1, 'square', 0.16, 0.5);
    },
    // Chicharra de fin de tiempo, como la del programa
    chicharra() {
      tono(165, 0.9, 'sawtooth', 0.26, 0);
      tono(131, 0.9, 'sawtooth', 0.2, 0);
      tono(98, 0.9, 'square', 0.12, 0);
    },
    // Se destapa una pregunta del tablero
    destapa() {
      tono(520, 0.08, 'triangle', 0.16, 0);
      tono(780, 0.14, 'triangle', 0.16, 0.06);
    },
    // Cuenta regresiva: pip corto, y el último segundo un pip largo.
    cuenta(final = false) {
      if (final) tono(988, 0.55, 'square', 0.16, 0);
      else tono(880, 0.09, 'square', 0.14, 0);
    },
  };
})();

// ---------- Matching inteligente de texto en español ----------
const STOPWORDS_100 = new Set([
  'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas',
  'de', 'del', 'al', 'a', 'en', 'con', 'por', 'para', 'mi', 'su', 'tu', 'que', 'se', 'lo', 'y', 'o',
]);

function normalizar100(texto) {
  return String(texto)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const fila = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = i;
    for (let j = 1; j <= b.length; j++) {
      const val = a[i - 1] === b[j - 1]
        ? fila[j - 1]
        : 1 + Math.min(fila[j - 1], prev, fila[j]);
      fila[j - 1] = prev;
      prev = val;
    }
    fila[b.length] = prev;
  }
  return fila[b.length];
}

// Muletillas y palabras que no dicen nada por sí solas ("eh, yo diría el pan dulce").
const MULETILLAS_100 = new Set([
  'es', 'son', 'era', 'yo', 'vos', 'me', 'te', 'le', 'les', 'nos', 'ya', 'si', 'no', 'eh', 'em', 'emm', 'mmm', 'ehh',
  'este', 'esta', 'esto', 'eso', 'esa', 'ese', 'bueno', 'creo', 'digo', 'diria', 'diriamos', 'decimos', 'pongo',
  'pondria', 'seria', 'tipo', 'como', 'onda', 'obvio', 're', 'muy', 'mas', 'algo', 'alguna', 'alguno', 'algun',
  'cosa', 'cosas', 'otra', 'otro', 'otras', 'otros', 'tengo', 'tiene', 'tienen', 'hay', 'cuando', 'quien',
  'siempre', 'todo', 'todos', 'toda', 'todas', 'nada', 'vez', 'veces', 'sea', 'pero', 'sin', 'sus', 'mis', 'tus',
]);

// Palabras generales: si dicen solo esto y en el tablero hay algo de ese tipo,
// el conductor repregunta en vez de marcar error ("comida" → "¿Qué tipo de comida?").
const CATEGORIAS_100 = {
  comida: { palabras: ['comida', 'comidas', 'comer', 'plato', 'platos', 'morfi', 'cena', 'manjar', 'fiambre'], pregunta: '¿Qué tipo de comida?' },
  dulce: { palabras: ['postre', 'postres', 'dulce', 'dulces', 'golosina', 'golosinas'], pregunta: '¿Qué dulce? Decí cuál.' },
  bebida: { palabras: ['bebida', 'bebidas', 'trago', 'tragos', 'alcohol', 'tomar', 'bebi', 'chupi'], pregunta: '¿Qué bebida?' },
  carne: { palabras: ['carne', 'carnes', 'corte', 'cortes'], pregunta: '¿Qué carne o qué corte?' },
  fruta: { palabras: ['fruta', 'frutas'], pregunta: '¿Qué fruta?' },
  ropa: { palabras: ['ropa', 'prenda', 'prendas', 'vestimenta'], pregunta: '¿Qué prenda?' },
  musica: { palabras: ['musica', 'tema', 'temas', 'cancion', 'canciones', 'genero', 'ritmo'], pregunta: '¿Qué música o qué género?' },
  ruido: { palabras: ['ruido', 'ruidos', 'sonido', 'sonidos', 'bullicio', 'quilombo'], pregunta: '¿Qué ruido? Decí cuál.' },
};

// Formas de una palabra para comparar singular y plural: luces/luz, uvas/uva, turrones/turrón.
function formas100(p) {
  const f = new Set([p]);
  if (p.length > 3 && p.endsWith('s')) f.add(p.slice(0, -1));
  if (p.length > 4 && p.endsWith('es')) f.add(p.slice(0, -2));
  if (p.length > 4 && p.endsWith('ces')) f.add(p.slice(0, -3) + 'z');
  return f;
}

// Una palabra dicha coincide con otra: igual, singular/plural, o con un error de tipeo chico.
function palabraCoincide100(dicha, otra) {
  if (dicha === otra) return true;
  const fd = formas100(dicha);
  for (const x of formas100(otra)) if (fd.has(x)) return true;
  const largo = Math.max(dicha.length, otra.length);
  const tolerancia = largo >= 8 ? 2 : largo >= 5 ? 1 : 0;
  return tolerancia > 0 && dicha[0] === otra[0] && levenshtein(dicha, otra) <= tolerancia;
}

// Palabras que importan de un texto: sin artículos, conectores ni muletillas.
// El micrófono a veces escribe números con dígitos ("3", "12"): se comparan como palabras.
const NUMEROS_100 = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez',
  'once', 'doce', 'trece', 'catorce', 'quince', 'dieciseis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte'];

function tokens100(texto) {
  return normalizar100(texto).split(' ')
    .map(p => (/^\d+$/.test(p) && Number(p) < NUMEROS_100.length ? NUMEROS_100[Number(p)] : p))
    .filter(p => p && !STOPWORDS_100.has(p) && !MULETILLAS_100.has(p));
}

function quitarStopwords(norm) {
  const palabras = norm.split(' ').filter(p => p && !STOPWORDS_100.has(p));
  return palabras.length ? palabras.join(' ') : norm;
}

// Formas aceptadas de una respuesta: cada parte del texto visible ("Asado / Vacío",
// "Mi pobre angelito (Solo en casa)") más sus sinónimos.
function frasesDeRespuesta100(r) {
  if (r._frases) return r._frases;
  const partes = String(r.texto).split(/[\/()]/).map(s => s.trim()).filter(Boolean);
  const frases = [];
  [...partes, ...(r.alias || [])].forEach(t => {
    const toks = tokens100(t);
    if (toks.length && !frases.some(f => f.join(' ') === toks.join(' '))) frases.push(toks);
  });
  Object.defineProperty(r, '_frases', { value: frases, enumerable: false });
  return frases;
}

function secuenciaCoincide100(dichas, frase, desde) {
  for (let k = 0; k < frase.length; k++) {
    if (!palabraCoincide100(dichas[desde + k], frase[k])) return false;
  }
  return true;
}

function categoriaDe100(tokens) {
  if (!tokens.length) return null;
  for (const [clave, c] of Object.entries(CATEGORIAS_100)) {
    if (tokens.every(t => c.palabras.some(p => palabraCoincide100(t, p)))) return clave;
  }
  return null;
}

// Evalúa lo que dijeron contra el tablero, como lo haría un conductor:
//   { tipo: 'ok', idx }        → es esa respuesta (puede estar ya revelada)
//   { tipo: 'pista', texto }   → dijeron algo general o ambiguo: repreguntar sin marcar error
//   { tipo: 'no' }             → no está
// Opciones para juegos de una sola respuesta (Trivia): parcialEsPista hace que decir solo
// una parte ("José" por "José Feliciano") repregunte en vez de aceptar.
function evaluarRespuesta100(entrada, pregunta, reveladas, opciones) {
  const opts = opciones || {};
  const respuestas = pregunta.respuestas;
  const yaSalio = reveladas || new Set();
  const dichas = tokens100(entrada);
  if (!dichas.length) return { tipo: 'no' };

  const delaPregunta = new Set(tokens100(pregunta.pregunta || ''));
  const esDeLaPregunta = t => [...delaPregunta].some(q => palabraCoincide100(t, q));

  // 1) Coincidencia fuerte: dijeron una parte del texto o un sinónimo (entero o dentro de la frase)
  const puntajes = respuestas.map((r, i) => {
    let mejor = 0;
    for (const frase of frasesDeRespuesta100(r)) {
      if (frase.length === dichas.length && secuenciaCoincide100(dichas, frase, 0)) {
        mejor = Math.max(mejor, 200 + frase.length);
        continue;
      }
      if (frase.length > dichas.length) continue;
      // Una frase de una sola palabra que es la misma pregunta no alcanza ("dulce" en "Algo dulce…")
      if (frase.length === 1 && esDeLaPregunta(frase[0])) continue;
      for (let d = 0; d + frase.length <= dichas.length; d++) {
        if (secuenciaCoincide100(dichas, frase, d)) { mejor = Math.max(mejor, 100 + frase.length); break; }
      }
    }
    return mejor;
  });

  let tope = Math.max(...puntajes);
  const fuerte = tope > 0;
  if (tope === 0) {
    // 2) Coincidencia débil: alguna palabra suelta del texto visible
    const utiles = dichas.filter(t => !esDeLaPregunta(t));
    respuestas.forEach((r, i) => {
      const visibles = tokens100(r.texto).filter(v => !esDeLaPregunta(v));
      const aciertos = utiles.filter(t => visibles.some(v => palabraCoincide100(t, v))).length;
      if (aciertos) puntajes[i] = 10 + aciertos;
    });
    tope = Math.max(...puntajes);
  }

  const categoria = categoriaDe100(dichas);
  const preguntaCat = categoria
    ? ((pregunta.repreguntas && pregunta.repreguntas[categoria]) || CATEGORIAS_100[categoria].pregunta)
    : null;

  if (tope > 0 && !fuerte && opts.parcialEsPista) {
    return { tipo: 'pista', texto: preguntaCat || 'Casi. ¿Y qué más?' };
  }
  if (tope > 0) {
    const empatadas = puntajes.map((p, i) => (p === tope ? i : -1)).filter(i => i >= 0);
    if (empatadas.length === 1) return { tipo: 'ok', idx: empatadas[0] };
    const pendientes = empatadas.filter(i => !yaSalio.has(i));
    if (!pendientes.length) return { tipo: 'ok', idx: empatadas[0] };
    const dicho = normalizar100(entrada);
    return { tipo: 'pista', texto: preguntaCat || `Hay más de una respuesta con “${dicho}”. ¿Cuál querés decir?` };
  }

  // 3) Nada coincide: si dijeron algo general y en el tablero hay de ese tipo, repreguntar
  if (categoria) {
    const hayDeEseTipo = respuestas.some((r, i) => !yaSalio.has(i) && (r.cat || []).includes(categoria));
    if (hayDeEseTipo) return { tipo: 'pista', texto: preguntaCat };
  }
  if (!opts.unica && dichas.every(esDeLaPregunta)) {
    return { tipo: 'pista', texto: 'Eso es lo que pregunta el tablero. ¿Cuál, concretamente?' };
  }
  return { tipo: 'no' };
}

// Para juegos de una sola respuesta: { tipo: 'ok' | 'pista' | 'no', texto }.
function evaluarUnica100(entrada, respuesta, alias, preguntaTexto, opciones) {
  const r = evaluarRespuesta100(entrada,
    { pregunta: preguntaTexto || '', respuestas: [{ texto: respuesta, alias: alias || [], cat: Object.keys(CATEGORIAS_100) }] },
    null, Object.assign({ unica: true }, opciones || {}));
  return r.tipo === 'ok' ? { tipo: 'ok' } : r;
}

// Compatibilidad: índice de la respuesta o -1 (sin repreguntas).
function buscarRespuesta100(entrada, respuestas) {
  const r = evaluarRespuesta100(entrada, { pregunta: '', respuestas });
  return r.tipo === 'ok' ? r.idx : -1;
}

// ---------- Banco de 20 preguntas navideñas argentinas (adultos) ----------
const PREGUNTAS_100 = [
  {
    pregunta: 'Algo que no puede faltar en la mesa de Nochebuena argentina',
    respuestas: [
      { texto: 'Vitel toné', pts: 28, alias: ['vitel tone', 'viteltone', 'vitel thone', 'bitel tone', 'vitel', 'peceto con salsa'], cat: ['comida'] },
      { texto: 'Asado / Vacío', pts: 21, alias: ['asado', 'vacio', 'parrilla', 'carne', 'costilla', 'tira de asado', 'churrasco', 'carne asada', 'vacio a la parrilla'], cat: ['comida', 'carne'] },
      { texto: 'Ensalada rusa', pts: 15, alias: ['rusa', 'ensalada', 'papas con mayonesa', 'ensaladita rusa'], cat: ['comida'] },
      { texto: 'Pan dulce', pts: 13, alias: ['pandulce', 'panettone', 'panetone', 'pan dulce con frutas'], cat: ['comida', 'dulce'] },
      { texto: 'Pionono', pts: 9, alias: ['pionono salado', 'arrollado'], cat: ['comida'] },
      { texto: 'Matambre', pts: 7, alias: ['matambre arrollado', 'matambre relleno', 'matambrito'], cat: ['comida', 'carne'] },
      { texto: 'Lechón', pts: 4, alias: ['lechon', 'cerdo', 'chancho', 'cochinillo', 'lechoncito', 'cerdito'], cat: ['comida', 'carne'] },
      { texto: 'Lengua a la vinagreta', pts: 3, alias: ['lengua', 'vinagreta'], cat: ['comida', 'carne'] },
    ],
  },
  {
    pregunta: 'Una bebida que se toma en las fiestas',
    respuestas: [
      { texto: 'Sidra', pts: 31, alias: ['sidra real', 'sidra 1888', 'sidrita', 'la real'], cat: ['bebida'] },
      { texto: 'Fernet', pts: 22, alias: ['fernet con coca', 'branca', 'ferne', 'fernando', 'fernecito'], cat: ['bebida'] },
      { texto: 'Champagne / Espumante', pts: 18, alias: ['champagne', 'champan', 'champaña', 'espumante', 'chandon', 'champu', 'espumantes', 'burbujas'], cat: ['bebida'] },
      { texto: 'Vino', pts: 12, alias: ['vino tinto', 'vino blanco', 'malbec', 'vinos', 'tinto', 'vinito', 'blanco'], cat: ['bebida'] },
      { texto: 'Cerveza', pts: 8, alias: ['birra', 'cervezas', 'porron', 'chela', 'cervecita', 'porrones'], cat: ['bebida'] },
      { texto: 'Clericó', pts: 5, alias: ['clerico', 'ponche'], cat: ['bebida'] },
      { texto: 'Ananá Fizz', pts: 4, alias: ['anana fizz', 'anana', 'fizz'], cat: ['bebida'] },
    ],
  },
  {
    pregunta: 'Algo dulce de la mesa navideña',
    respuestas: [
      { texto: 'Pan dulce', pts: 29, alias: ['pandulce', 'panettone', 'panetone', 'pan dulce con frutas', 'pan dulce con chips'], cat: ['dulce', 'comida'] },
      { texto: 'Mantecol', pts: 22, alias: ['nucrem', 'pasta de mani', 'mantecol'], cat: ['dulce', 'comida'] },
      { texto: 'Turrón', pts: 17, alias: ['turron', 'turrones', 'turron de mani', 'turron blando', 'turron duro', 'turron misky', 'turron arcor'], cat: ['dulce', 'comida'] },
      { texto: 'Garrapiñada', pts: 12, alias: ['garrapinada', 'garrapiñadas', 'mani azucarado', 'garrapiniada', 'mani garrapiñado'], cat: ['dulce', 'comida'] },
      { texto: 'Budín', pts: 8, alias: ['budin', 'budin ingles', 'budincito', 'budin de pan'], cat: ['dulce', 'comida'] },
      { texto: 'Confites / Maní con chocolate', pts: 6, alias: ['confites', 'mani con chocolate', 'almendras con chocolate', 'pasas con chocolate', 'rocklets', 'pasitas de chocolate', 'bombones', 'chocolates'], cat: ['dulce', 'comida'] },
      { texto: 'Ensalada de frutas', pts: 4, alias: ['ensalada de fruta', 'frutas', 'macedonia', 'frutas picadas'], cat: ['dulce', 'comida', 'fruta'] },
      { texto: 'Helado', pts: 2, alias: ['helados', 'almendrado', 'postre helado', 'palito helado', 'torta helada'], cat: ['dulce', 'comida'] },
    ],
  },
  {
    pregunta: 'Un tema de discusión clásico en la mesa familiar de Navidad',
    respuestas: [
      { texto: 'Política', pts: 36, alias: ['politica', 'gobierno', 'presidente', 'elecciones', 'economia', 'dolar', 'politicos', 'kirchnerismo', 'peronismo', 'inflacion', 'impuestos'] },
      { texto: 'Fútbol', pts: 21, alias: ['futbol', 'boca', 'river', 'mundial', 'seleccion', 'partido', 'futbol argentino', 'messi', 'racing', 'independiente', 'san lorenzo'] },
      { texto: 'Terrenos / Herencia / Plata', pts: 15, alias: ['terrenos', 'herencia', 'plata', 'dinero', 'la casa de la abuela', 'terreno', 'guita', 'deudas', 'quien paga'] },
      { texto: 'El aire acondicionado / Calor', pts: 10, alias: ['aire', 'aire acondicionado', 'calor', 'ventilador', 'frio', 'temperatura', 'el aire', 'prender el aire'] },
      { texto: 'Parejas / Novios', pts: 8, alias: ['pareja', 'parejas', 'novio', 'novia', 'novios', 'ex', 'casamiento'] },
      { texto: 'La comida / Quién cocina', pts: 6, alias: ['comida', 'quien cocina', 'lavar los platos', 'asado', 'pan dulce con frutas', 'quien lava los platos', 'la cena', 'que comemos'] },
      { texto: 'Religión', pts: 4, alias: ['religion', 'iglesia', 'dios', 'misa', 'creer en dios'] },
    ],
  },
  {
    pregunta: 'Un regalo que nadie quiere pero siempre te regalan',
    respuestas: [
      { texto: 'Medias', pts: 34, alias: ['media', 'soquetes', 'calcetines', 'medias de navidad', 'zoquetes'], cat: ['ropa'] },
      { texto: 'Ropa interior / Calzoncillos', pts: 22, alias: ['ropa interior', 'calzoncillos', 'calzoncillo', 'boxer', 'bombacha', 'bombachas', 'tanga', 'calzones', 'corpinio', 'corpino', 'slip'], cat: ['ropa'] },
      { texto: 'Desodorante / Perfume barato', pts: 16, alias: ['desodorante', 'perfume', 'colonia', 'axe', 'jabon', 'crema', 'kit de aseo', 'set de baño', 'jabones', 'sales de baño', 'body splash'] },
      { texto: 'Taza', pts: 11, alias: ['tazas', 'jarro', 'vaso'] },
      { texto: 'Adorno / Vela', pts: 8, alias: ['adorno', 'vela', 'velas', 'portarretrato', 'llavero', 'adornito', 'figurita', 'cuadro', 'imanes'] },
      { texto: 'Pantuflas / Ojotas', pts: 5, alias: ['pantuflas', 'pantufla', 'ojotas', 'chancletas', 'chinelas'], cat: ['ropa'] },
      { texto: 'Corbata / Pañuelo', pts: 4, alias: ['corbata', 'panuelo', 'pañuelo', 'bufanda', 'gorro'], cat: ['ropa'] },
    ],
  },
  {
    pregunta: 'Algo que hacés el 25 de diciembre',
    respuestas: [
      { texto: 'Comer las sobras', pts: 35, alias: ['sobras', 'comer sobras', 'recalentar', 'comer lo que quedo', 'vitel tone', 'sanguchitos', 'comer lo que sobro', 'sobras de la cena', 'recalentado', 'comer de nuevo', 'seguir comiendo'], cat: ['comida'] },
      { texto: 'Dormir hasta tarde / Siesta', pts: 25, alias: ['dormir', 'siesta', 'descansar', 'levantarse tarde', 'fiaca', 'dormir la siesta', 'no levantarse', 'quedarse en la cama'] },
      { texto: 'Ir a la pileta / Playa', pts: 15, alias: ['pileta', 'playa', 'piscina', 'tomar sol', 'nadar', 'pile', 'meterse al agua', 'rio'] },
      { texto: 'Curar la resaca', pts: 10, alias: ['resaca', 'tomar agua', 'ibuprofeno', 'alikal', 'dolor de cabeza', 'estar de resaca', 'rehidratarse', 'sertal'] },
      { texto: 'Visitar a la otra parte de la familia', pts: 8, alias: ['visitar familia', 'familia', 'suegros', 'abuelos', 'almuerzo familiar', 'ver a la familia', 'ir a lo de los suegros', 'ir a lo de la abuela', 'visitar'] },
      { texto: 'Abrir / Probar regalos', pts: 7, alias: ['regalos', 'abrir regalos', 'estrenar', 'usar los regalos', 'jugar con los regalos'] },
    ],
  },
  {
    pregunta: 'Una pregunta incómoda que te hacen las tías o abuelas en la cena',
    respuestas: [
      { texto: '¿Y el novio / la novia?', pts: 38, alias: ['novio', 'novia', 'pareja', 'cuando te casas', 'estas saliendo con alguien', 'soltero', 'soltera', 'y el novio', 'y la novia', 'para cuando el casamiento', 'no tenes novio', 'no tenes novia'] },
      { texto: '¿Cuándo tienen hijos?', pts: 21, alias: ['hijos', 'bebe', 'bebes', 'embarazo', 'nietos', 'para cuando el bebe', 'cuando el nene', 'para cuando los hijos', 'familia propia'] },
      { texto: '¿Cuándo te recibís?', pts: 15, alias: ['recibis', 'facultad', 'estudios', 'carrera', 'universidad', 'tesis', 'facu', 'te recibiste', 'cuanto te falta'] },
      { texto: '¿Estás más gordo/a o flaco/a?', pts: 12, alias: ['gordo', 'gorda', 'flaco', 'flaca', 'peso', 'engordaste', 'adelgazaste', 'cuerpo', 'kilos', 'comes mucho'] },
      { texto: '¿Cómo anda el trabajo / Cuánto ganás?', pts: 9, alias: ['trabajo', 'laburo', 'sueldo', 'plata', 'ganas', 'empleo', 'cuanto ganas', 'que haces de la vida', 'en que trabajas'] },
      { texto: '¿Cuándo te mudás solo/a?', pts: 5, alias: ['mudas', 'vivir solo', 'departamento', 'casa propia', 'mudanza', 'te vas a mudar', 'seguis viviendo con tus padres', 'alquiler'] },
    ],
  },
  {
    pregunta: 'Algo que se escucha a las 12 de la noche del 24',
    respuestas: [
      { texto: 'Fuegos artificiales / Cohetes', pts: 34, alias: ['fuegos artificiales', 'cohetes', 'pirotecnia', 'petardos', 'cuetes', 'bombas', 'estruendos', 'fuegos', 'explosiones', 'cohetitos', 'tres tiros'], cat: ['ruido'] },
      { texto: 'Gritos de "¡Feliz Navidad!"', pts: 22, alias: ['feliz navidad', 'gritos', 'saludos', 'grito', 'gritar feliz navidad', 'felicitaciones'], cat: ['ruido'] },
      { texto: 'Descorche de sidra / champagne', pts: 16, alias: ['descorche', 'corcho', 'sidra', 'champagne', 'copas', 'brindis', 'chin chin', 'choque de copas', 'destapar la sidra', 'pop del corcho'], cat: ['ruido'] },
      { texto: 'Perros ladrando', pts: 12, alias: ['perros', 'ladridos', 'perro', 'mascotas', 'perros asustados', 'ladrar', 'aullidos'], cat: ['ruido'] },
      { texto: 'Música / Cumbia fuerte', pts: 10, alias: ['musica', 'cumbia', 'villancicos', 'cuarteto', 'parlante', 'musica fuerte', 'reggaeton', 'canciones'], cat: ['ruido', 'musica'] },
      { texto: 'Bocinas / Alarmas de autos', pts: 6, alias: ['bocinas', 'alarmas', 'autos', 'alarma', 'bocinazos', 'alarmas de autos'], cat: ['ruido'] },
    ],
  },
  {
    pregunta: 'Una excusa para irse temprano de la reunión familiar',
    respuestas: [
      { texto: 'Mañana trabajo / Me levanto temprano', pts: 30, alias: ['trabajo', 'laburo', 'me levanto temprano', 'madrugo', 'trabajo manana', 'tengo que trabajar', 'trabajar', 'laburar', 'madrugar', 'tengo que madrugar'] },
      { texto: 'Me duele la cabeza / la panza', pts: 22, alias: ['dolor de cabeza', 'dolor de panza', 'me siento mal', 'descompuesto', 'enfermo', 'cansado', 'me duele', 'dolor', 'estoy cansado', 'comi mucho', 'cai mal'] },
      { texto: 'Tengo que ir a lo de la otra familia / suegros', pts: 18, alias: ['otra familia', 'suegros', 'suegra', 'familia de mi pareja', 'otra fiesta', 'amigos', 'otra reunion', 'otro festejo', 'nos esperan', 'otro compromiso', 'compromiso'] },
      { texto: 'Los chicos tienen sueño', pts: 13, alias: ['chicos', 'ninos', 'bebe', 'hijos', 'tienen sueno', 'los chicos', 'los nenes', 'nenes', 'los ninos', 'se durmieron los chicos', 'chicos cansados'] },
      { texto: 'Vivo lejos / El viaje', pts: 10, alias: ['lejos', 'viaje', 'manejar', 'trafico', 'colectivo', 'uber', 'transporte', 'la forma de llegar a casa', 'llegar a casa', 'volver a casa', 'como vuelvo', 'no tengo como volver', 'la vuelta', 'auto', 'tren', 'taxi', 'remis', 'bondi', 'subte', 'manejo', 'me vienen a buscar', 'me llevan', 'ultimo colectivo', 'ultimo tren'] },
      { texto: 'Dejé al perro solo', pts: 7, alias: ['perro', 'mascota', 'gato', 'animales', 'el perro', 'perro solo', 'los perros', 'perro asustado', 'cohetes y el perro'] },
    ],
  },
  {
    pregunta: 'Algo que siempre sale mal o se arruina en Nochebuena',
    respuestas: [
      { texto: 'Se corta la luz', pts: 31, alias: ['corte de luz', 'apagon', 'sin luz', 'se corto la luz', 'edesur', 'edenor', 'luz', 'se va la luz', 'corte'] },
      { texto: 'Llueve / Se larga la tormenta', pts: 23, alias: ['lluvia', 'llueve', 'tormenta', 'se larga a llover', 'mal clima', 'meter la mesa', 'clima', 'el tiempo', 'diluvio'] },
      { texto: 'Se acaba el hielo', pts: 15, alias: ['sin hielo', 'falta hielo', 'se termino el hielo', 'bebida caliente', 'hielo'] },
      { texto: 'Se quema o se pasa la comida', pts: 12, alias: ['se quema la comida', 'comida quemada', 'se paso la comida', 'asado quemado', 'asado crudo', 'comida cruda', 'comida salada', 'se quema', 'quemado', 'se pasa la carne', 'se arruina la comida'] },
      { texto: 'Alguien se pelea / Discusión', pts: 10, alias: ['pelea', 'discusion', 'se pelean', 'discusion familiar', 'tio borracho', 'pelea familiar', 'alguien se enoja', 'discuten', 'gritos'] },
      { texto: 'Se rompe una copa o vaso', pts: 5, alias: ['se rompe copa', 'se rompe vaso', 'copa rota', 'vaso roto', 'se rompe plato', 'se rompe algo', 'se rompe', 'rotura', 'algo roto'] },
      { texto: 'Se acaba la bebida', pts: 4, alias: ['sin bebida', 'falta bebida', 'se acaba el alcohol', 'sin alcohol', 'falta alcohol', 'se termino la bebida', 'se acabo el fernet', 'se acabo la sidra', 'no alcanza la bebida'] },
    ],
  },
  {
    pregunta: 'Algo que hacés a último momento el 24 a la tarde',
    respuestas: [
      { texto: 'Comprar los regalos', pts: 36, alias: ['regalos', 'comprar regalos', 'shopping', 'regalo', 'ir de compras regalos', 'salir a comprar regalos'] },
      { texto: 'Comprar hielo', pts: 20, alias: ['hielo', 'buscar hielo'] },
      { texto: 'Ir al supermercado / Comprar bebida', pts: 16, alias: ['supermercado', 'super', 'hacer las compras', 'bebida', 'almacen', 'panaderia', 'chino', 'supermercado chino', 'ir al chino', 'comprar comida'], cat: ['bebida'] },
      { texto: 'Cocinar / Preparar la comida', pts: 12, alias: ['cocinar', 'comida', 'ensalada', 'vitel tone', 'prender el fuego', 'preparar la cena', 'hacer la comida', 'el asado', 'cocina'], cat: ['comida'] },
      { texto: 'Envolver los regalos', pts: 9, alias: ['envolver', 'papel', 'moño', 'tarjetas', 'envolver regalos', 'papel de regalo'] },
      { texto: 'Bañarse / Elegir la ropa', pts: 7, alias: ['banarse', 'ducharse', 'ropa', 'planchar', 'arreglarse', 'peluqueria', 'vestirse', 'cambiarse', 'depilarse', 'pintarse', 'maquillarse'] },
    ],
  },
  {
    pregunta: 'Una película clásica para ver en Navidad',
    respuestas: [
      { texto: 'Mi pobre angelito (Solo en casa)', pts: 38, alias: ['mi pobre angelito', 'solo en casa', 'home alone', 'kevin', 'pobre angelito', 'angelito', 'macaulay culkin'] },
      { texto: 'El Grinch', pts: 25, alias: ['grinch', 'grinch jim carrey'] },
      { texto: 'Duro de matar', pts: 12, alias: ['duro de matar', 'die hard', 'bruce willis'] },
      { texto: 'El expreso polar', pts: 9, alias: ['expreso polar', 'polar express', 'el tren polar'] },
      { texto: 'Elf (El duende)', pts: 7, alias: ['elf', 'duende', 'will ferrell', 'el elfo'] },
      { texto: 'El regalo prometido', pts: 5, alias: ['regalo prometido', 'turbo man', 'schwarzenegger'] },
      { texto: 'El extraño mundo de Jack', pts: 4, alias: ['jack', 'extrano mundo de jack', 'pesadilla antes de navidad', 'extrano mundo', 'el extrano mundo de jack'] },
    ],
  },
  {
    pregunta: 'Algo que siempre sobra después de Navidad',
    respuestas: [
      { texto: 'Pan dulce', pts: 32, alias: ['pandulce', 'pan dulce con frutas', 'panetone', 'panettone'], cat: ['comida', 'dulce'] },
      { texto: 'Turrón / Garrapiñada', pts: 20, alias: ['turron', 'garrapinada', 'confites', 'mesa dulce', 'turrones', 'mantecol', 'golosinas'], cat: ['comida', 'dulce'] },
      { texto: 'Vitel toné', pts: 16, alias: ['vitel tone', 'viteltone', 'vitel'], cat: ['comida'] },
      { texto: 'Ensalada rusa', pts: 14, alias: ['rusa', 'ensalada'], cat: ['comida'] },
      { texto: 'Sidra', pts: 10, alias: ['sidra', 'champagne', 'bebida', 'champan', 'espumante', 'alcohol'], cat: ['bebida'] },
      { texto: 'Asado / Carne', pts: 8, alias: ['asado', 'carne', 'lechon', 'pollo', 'matambre'], cat: ['comida', 'carne'] },
    ],
  },
  {
    pregunta: 'Un deseo clásico al brindar en las fiestas',
    respuestas: [
      { texto: 'Salud', pts: 39, alias: ['salud', 'estar sanos', 'que estemos sanos', 'estar bien de salud', 'salud para todos'] },
      { texto: 'Dinero / Plata', pts: 24, alias: ['dinero', 'plata', 'guita', 'prosperidad', 'economia', 'que no falte la plata', 'abundancia', 'que haya plata'] },
      { texto: 'Amor', pts: 16, alias: ['amor', 'pareja', 'familia', 'estar juntos', 'unidos', 'union'] },
      { texto: 'Trabajo', pts: 11, alias: ['trabajo', 'laburo', 'empleo', 'que no falte el trabajo', 'laburito'] },
      { texto: 'Paz', pts: 6, alias: ['paz', 'tranquilidad', 'paz mundial', 'armonia'] },
      { texto: 'Viajar', pts: 4, alias: ['viajar', 'viajes', 'vacaciones', 'conocer el mundo', 'irse de viaje'] },
    ],
  },
  {
    pregunta: 'Algo que se cuelga o pone en el arbolito de Navidad',
    respuestas: [
      { texto: 'Bolas / Esferas', pts: 32, alias: ['bolas', 'esferas', 'pelotitas', 'bochas', 'adornos', 'bolitas', 'pelotas'] },
      { texto: 'Luces', pts: 28, alias: ['luces', 'lucecitas', 'guirnalda de luces', 'focos', 'luz', 'lucecitas de colores', 'tira de luces'] },
      { texto: 'Estrella (en la punta)', pts: 18, alias: ['estrella', 'punta', 'estrella de belen'] },
      { texto: 'Guirnalda / Boa', pts: 10, alias: ['guirnalda', 'boa', 'cinta', 'espumillon', 'guirnaldas', 'escarcha'] },
      { texto: 'Moños', pts: 6, alias: ['monos', 'moño', 'lazos', 'monitos'] },
      { texto: 'Campanas / Bastones / Ángel', pts: 6, alias: ['campanas', 'campana', 'bastones', 'angel', 'pesebre', 'papa noel', 'bastones de caramelo', 'angelitos', 'muñequitos', 'figuras'] },
    ],
  },
  {
    pregunta: 'Música o género que suena en la fiesta después de las 12',
    respuestas: [
      { texto: 'Cumbia', pts: 36, alias: ['cumbia', 'los palmeras', 'damas gratis', 'gilda', 'cumbia vieja', 'cumbia santafesina', 'cumbia villera', 'la nueva luna', 'karina'], cat: ['musica'] },
      { texto: 'Cuarteto', pts: 22, alias: ['cuarteto', 'rodrigo', 'la mona', 'luck ra', 'la konga'], cat: ['musica'] },
      { texto: 'Reggaetón / Cachengue', pts: 16, alias: ['reggaeton', 'regueton', 'cachengue', 'trap', 'rkt', 'cumbia 420', 'bad bunny', 'perreo', 'reggaeton viejo', 'urbano'], cat: ['musica'] },
      { texto: 'Rock nacional', pts: 11, alias: ['rock', 'rock nacional', 'soda stereo', 'redondos', 'charly', 'rock argentino', 'los piojos', 'la renga', 'ratones paranoicos'], cat: ['musica'] },
      { texto: 'Clásicos de los 80 / 90 / Pop', pts: 9, alias: ['80', '90', 'pop', 'disco', 'retro', 'luis miguel', 'chayanne', 'los 80', 'los 90', 'clasicos', 'ochentas', 'noventas', 'enganchados'], cat: ['musica'] },
      { texto: 'Villancicos', pts: 6, alias: ['villancicos', 'mariah carey', 'michael buble', 'canciones de navidad', 'musica navidena', 'all i want for christmas'], cat: ['musica'] },
    ],
  },
  {
    pregunta: 'Algo que te hace dar cuenta de que "ya estás grande" en Navidad',
    respuestas: [
      { texto: 'Te alegrás cuando te regalan medias o ropa', pts: 30, alias: ['medias', 'ropa', 'te alegras por medias', 'electrodomesticos', 'tupper', 'regalos utiles', 'cosas para la casa'] },
      { texto: 'Tenés que comprar / pagar los regalos vos', pts: 25, alias: ['comprar regalos', 'pagar', 'gastar plata', 'poner plata', 'hacer regalos', 'regalar', 'comprar los regalos'] },
      { texto: 'Te da sueño temprano / Querés irte a dormir', pts: 18, alias: ['sueno', 'dormir', 'cansado', 'irse temprano', 'acostarse', 'te queres ir a dormir', 'irse a dormir'] },
      { texto: 'Te toca cocinar o lavar los platos', pts: 14, alias: ['cocinar', 'lavar', 'limpiar', 'organizar', 'hacer el asado', 'lavar los platos', 'limpiar la cocina', 'hacer la comida'] },
      { texto: 'Ya no recibís regalos (o recibís menos)', pts: 8, alias: ['no recibis regalos', 'menos regalos', 'sin regalos', 'no te dan plata'] },
      { texto: 'Te sentás en la mesa de los grandes', pts: 5, alias: ['mesa de los grandes', 'mesa grande', 'disfrazarte de papa noel'] },
    ],
  },
  {
    pregunta: 'Un personaje famoso de la Navidad',
    respuestas: [
      { texto: 'Papá Noel / Santa Claus', pts: 40, alias: ['papa noel', 'santa', 'santa claus', 'san nicolas', 'santa clos', 'viejito pascuero'] },
      { texto: 'El Grinch', pts: 22, alias: ['grinch'] },
      { texto: 'Los Reyes Magos', pts: 14, alias: ['reyes magos', 'reyes', 'melchor', 'gaspar', 'baltasar'] },
      { texto: 'Rodolfo el reno', pts: 10, alias: ['rodolfo', 'reno', 'renos', 'rudolph', 'reno de nariz roja'] },
      { texto: 'Los duendes / Elfos', pts: 8, alias: ['duendes', 'duende', 'elfos', 'elfo'] },
      { texto: 'El Niño Jesús / Pesebre', pts: 6, alias: ['jesus', 'nino jesus', 'nino dios', 'maria', 'jose', 'angel', 'virgen maria', 'san jose', 'pesebre'] },
    ],
  },
  {
    pregunta: 'Un lugar donde la gente pasa Nochebuena además de su casa',
    respuestas: [
      { texto: 'Casa de los abuelos / padres', pts: 36, alias: ['abuelos', 'padres', 'mama', 'papa', 'suegros', 'familia', 'tios', 'casa de la abuela', 'casa de los viejos', 'casa de mis viejos', 'casa de un familiar', 'casa de familia'] },
      { texto: 'La playa / La costa', pts: 22, alias: ['playa', 'costa', 'mar del plata', 'pinamar', 'brasil', 'mar', 'la costa atlantica', 'pileta'] },
      { texto: 'Quinta / Campo', pts: 16, alias: ['quinta', 'campo', 'casa quinta', 'country', 'pueblo', 'casa de campo', 'barrio cerrado'] },
      { texto: 'Quincho / Club', pts: 11, alias: ['quincho', 'club', 'salon', 'sum'] },
      { texto: 'Restaurante / Hotel', pts: 9, alias: ['restaurante', 'hotel', 'bar', 'afuera', 'restoran', 'resto', 'cena afuera'] },
      { texto: 'De viaje / En el exterior', pts: 6, alias: ['viaje', 'exterior', 'europa', 'avion', 'montana', 'bariloche', 'afuera del pais', 'otro pais', 'viajando'] },
    ],
  },
  {
    pregunta: 'Algo que se le deja a Papá Noel o a los Reyes Magos',
    respuestas: [
      { texto: 'Pasto', pts: 30, alias: ['pasto', 'cesped', 'hierba', 'pastito', 'pasto para los renos'] },
      { texto: 'Agua', pts: 24, alias: ['agua', 'vaso de agua', 'balde', 'agua para los renos', 'agua para los camellos'], cat: ['bebida'] },
      { texto: 'Galletitas', pts: 18, alias: ['galletitas', 'galletas', 'cookies', 'pan dulce', 'masitas', 'galletitas dulces'], cat: ['comida', 'dulce'] },
      { texto: 'Leche', pts: 13, alias: ['leche', 'vaso de leche', 'lechita'], cat: ['bebida'] },
      { texto: 'Zapatos / Cartita', pts: 9, alias: ['zapatos', 'zapatillas', 'carta', 'cartita'] },
      { texto: 'Sidra / Vino / Copa', pts: 6, alias: ['sidra', 'vino', 'fernet', 'champagne', 'zanahoria', 'zanahorias', 'copita', 'alcohol'], cat: ['bebida'] },
    ],
  },
];

// ---------- Preguntas para Dinero Rápido (Ronda Final) ----------
const DINERO_RAPIDO_100 = [
  {
    pregunta: 'Un gusto clásico de helado para el postre navideño',
    respuestas: [
      { texto: 'Dulce de leche', pts: 38, alias: ['dulce de leche', 'ddl', 'dulce de leche granizado', 'super dulce de leche'] },
      { texto: 'Chocolate', pts: 24, alias: ['chocolate', 'choco'] },
      { texto: 'Frutilla', pts: 15, alias: ['frutilla', 'frutilla a la crema'] },
      { texto: 'Limón', pts: 12, alias: ['limon'] },
      { texto: 'Vainilla / Americana', pts: 11, alias: ['vainilla', 'americana', 'crema americana', 'tramontana', 'menta', 'crema'] },
    ],
  },
  {
    pregunta: 'Algo de color rojo típico de Navidad',
    respuestas: [
      { texto: 'Traje de Papá Noel', pts: 42, alias: ['papa noel', 'traje', 'gorro', 'santa', 'traje rojo', 'gorro de papa noel'] },
      { texto: 'Bolas / Adornos del árbol', pts: 22, alias: ['bolas', 'esferas', 'adornos', 'mono', 'moño'] },
      { texto: 'La nariz de Rodolfo', pts: 14, alias: ['nariz', 'rodolfo', 'reno'] },
      { texto: 'Vino tinto / Manteles / Velas', pts: 12, alias: ['vino', 'mantel', 'vela', 'velas', 'ropa interior', 'bombacha'] },
      { texto: 'Regalos / Papel', pts: 10, alias: ['regalo', 'regalos', 'papel', 'cinta'] },
    ],
  },
  {
    pregunta: 'Un corte de carne para el asado de Nochebuena',
    respuestas: [
      { texto: 'Vacío', pts: 36, alias: ['vacio'], cat: ['carne'] },
      { texto: 'Asado / Costilla', pts: 28, alias: ['asado', 'costilla', 'tira', 'tira de asado'], cat: ['carne'] },
      { texto: 'Matambre / Bondiola', pts: 18, alias: ['matambre', 'bondiola', 'matambrito'], cat: ['carne'] },
      { texto: 'Chorizo / Morcilla', pts: 12, alias: ['chorizo', 'chori', 'morcilla', 'achuras', 'molleja'], cat: ['carne'] },
      { texto: 'Pollo / Lechón', pts: 6, alias: ['pollo', 'lechon', 'entrana', 'entraña', 'colita', 'cerdo', 'chancho', 'pechito'], cat: ['carne'] },
    ],
  },
  {
    pregunta: 'Algo que hacés antes de sentarte a cenar el 24',
    respuestas: [
      { texto: 'Picar / Comer picada', pts: 34, alias: ['picada', 'picar', 'salame', 'queso', 'mani', 'papas fritas', 'entrada', 'fiambre', 'sanguchitos'], cat: ['comida'] },
      { texto: 'Tomar algo (Fernet / Cerveza)', pts: 26, alias: ['tomar', 'fernet', 'cerveza', 'aperitivo', 'vermut', 'vino', 'trago', 'brindar', 'tomar algo'], cat: ['bebida'] },
      { texto: 'Armar la mesa', pts: 18, alias: ['mesa', 'armar la mesa', 'poner la mesa', 'sillas'] },
      { texto: 'Bañarse / Cambiarse', pts: 13, alias: ['banarse', 'ducharse', 'cambiarse', 'vestirse', 'arreglarse'] },
      { texto: 'Sacarse fotos / Saludar', pts: 9, alias: ['fotos', 'foto', 'saludar', 'mandar mensajes', 'whatsapp'] },
    ],
  },
  {
    pregunta: 'Algo que la gente tira o guarda después de abrir los regalos',
    respuestas: [
      { texto: 'Papel de regalo', pts: 45, alias: ['papel', 'papel de regalo', 'envoltorio'] },
      { texto: 'Bolsas', pts: 24, alias: ['bolsa', 'bolsas'] },
      { texto: 'Cajas', pts: 15, alias: ['caja', 'cajas', 'carton'] },
      { texto: 'Moños / Cintas', pts: 10, alias: ['mono', 'moño', 'monos', 'cinta', 'cintas'] },
      { texto: 'Ticket de cambio / Tarjeta', pts: 6, alias: ['ticket', 'cambio', 'tarjeta', 'etiqueta'] },
    ],
  },
  {
    pregunta: 'Una fruta que se come en las fiestas',
    respuestas: [
      { texto: 'Durazno', pts: 28, alias: ['durazno', 'duraznos'], cat: ['fruta'] },
      { texto: 'Cereza / Frutilla', pts: 24, alias: ['cereza', 'cerezas', 'frutilla', 'frutillas'], cat: ['fruta'] },
      { texto: 'Ananá / Melón / Sandía', pts: 22, alias: ['anana', 'pina', 'piña', 'melon', 'sandia'], cat: ['fruta'] },
      { texto: 'Uva', pts: 16, alias: ['uva', 'uvas'], cat: ['fruta'] },
      { texto: 'Manzana / Banana / Naranja', pts: 10, alias: ['manzana', 'banana', 'naranja', 'kiwi'], cat: ['fruta'] },
    ],
  },
  {
    pregunta: 'Algo que siempre se pide prestado al vecino o familiar el 24',
    respuestas: [
      { texto: 'Sillas / Mesa', pts: 38, alias: ['sillas', 'silla', 'mesa', 'tablones', 'banquetas'] },
      { texto: 'Hielo', pts: 26, alias: ['hielo', 'conservadora'] },
      { texto: 'Copas / Vasos / Platos', pts: 18, alias: ['copas', 'vasos', 'platos', 'cubiertos', 'fuentes'] },
      { texto: 'Carbón / Parrilla', pts: 10, alias: ['carbon', 'lena', 'leña', 'parrilla', 'encendedor'] },
      { texto: 'Parlante / Alargue', pts: 8, alias: ['parlante', 'alargue', 'zapatilla', 'sal', 'limon'] },
    ],
  },
  {
    pregunta: 'Un ingrediente que divide opiniones en la mesa navideña',
    respuestas: [
      { texto: 'Frutas abrillantadas / Pasas de uva', pts: 48, alias: ['frutas abrillantadas', 'fruta abrillantada', 'pasas', 'pasas de uva', 'frutas confitadas', 'pan dulce con frutas', 'frutas secas', 'frutitas'] },
      { texto: 'Anchoas / Alcaparras', pts: 20, alias: ['anchoas', 'alcaparras', 'salsa del vitel tone'] },
      { texto: 'Aceitunas', pts: 14, alias: ['aceitunas', 'aceituna'] },
      { texto: 'Mayonesa / Arvejas', pts: 11, alias: ['mayonesa', 'arvejas', 'remolacha', 'cebolla'] },
      { texto: 'Agridulce (manzana/ananá con carne)', pts: 7, alias: ['agridulce', 'anana', 'manzana', 'ciruela'] },
    ],
  },
];

// ---------- Overlay de X roja gigante ----------
function mostrarCruzGigante(cantidad = 1, textoExtra = '') {
  document.querySelectorAll('.overlay-x100').forEach(e => e.remove());
  const ov = document.createElement('div');
  ov.className = 'overlay-x100';
  const cruces = icono('x').repeat(Math.max(1, Math.min(3, cantidad)));
  ov.innerHTML = `
    <div class="x-gigante-caja">
      <div class="x-gigante">${cruces}</div>
      ${textoExtra ? `<div class="x-gigante-texto">${esc(textoExtra)}</div>` : ''}
    </div>`;
  document.body.appendChild(ov);
  setTimeout(() => ov.remove(), 1100);
}

// ===================================================
//  MOTOR PRINCIPAL DEL JUEGO
// ===================================================
function juego100(cont) {
  const MULTIPLICADORES = [1, 1, 2, 3]; // Ronda 1 x1, Ronda 2 x1, Ronda 3 x2, Ronda 4 x3

  let mazo = mezclar(PREGUNTAS_100);
  let rondaNum = 1; // 1..4 (y sigue en x3 si quieren jugar más)
  let eqA = 0;
  let eqB = equipos.length > 1 ? 1 : 0;

  // Estado de la ronda actual
  let preguntaActual = null;
  let reveladas = new Set();
  let recienRevelada = -1;
  let errores = 0;
  let pozoBase = 0; // suma sin multiplicar
  let intentosFallidos = [];
  let modoConductor = false;
  let mensajeEstado = '';

  // Fases: 'mano' | 'decidir' | 'jugando' | 'robo' | 'fin_ronda' | 'dinero_rapido'
  let fase = 'mano';
  let turnoMano = 0; // índice de equipo que responde en mano a mano
  let manoPrimerEq = -1;
  let manoPrimerIdx = -1; // índice de respuesta que acertó el primero (-1 si falló)
  let manoIntentos = 0;

  let equipoControl = 0; // equipo dueño de la ronda
  let ganadorRonda = -1;
  let puntosGanadosRonda = 0;
  let motivoFin = '';

  // Estado de Dinero Rápido
  let dr = null;

  // ---------- Micrófono: cada frase reconocida entra como si la hubieran escrito ----------
  function onVozFinal(texto) {
    if (!texto) return;
    if (fase === 'dinero_rapido') {
      vozDR(texto);
      return;
    }
    if (fase === 'decidir') {
      // Que no cuente la compu preguntando "¿juegan o pasan?"
      if (window.speechSynthesis?.speaking || Date.now() - finPreguntaDecision < 700) return;
      const n = normalizar100(texto);
      if (/\b(juego|jugamos|jugamo|juega|jugar|jugamos nosotros)\b/.test(n)) { AutoAvance.cancelar(); jugarRonda(); return; }
      if (/\b(paso|pasamos|pasa|pasar)\b/.test(n)) { AutoAvance.cancelar(); pasarRonda(); return; }
      return;
    }
    procesarRespuesta(texto);
  }

  function alternarMicrofono() {
    if (Microfono.activo) Microfono.detener();
    else Microfono.iniciar(onVozFinal, () => render());
    MicAuto.guardar(Microfono.activo);
    render();
  }

  function prenderMic() {
    if (!Microfono.activo && MicAuto.quiere()) Microfono.iniciar(onVozFinal, () => render());
  }

  function jugarRonda() {
    if (fase !== 'decidir') return;
    fase = 'jugando';
    mensajeEstado = `¡Juega ${nombreEq(equipoControl)}! Tienen 3 errores permitidos. 2 minutos por respuesta.`;
    continuarTurno();
  }

  function pasarRonda() {
    if (fase !== 'decidir') return;
    equipoControl = otroEq(equipoControl);
    fase = 'jugando';
    mensajeEstado = `¡Pasaron la ronda! Ahora juega ${nombreEq(equipoControl)}. 2 minutos por respuesta.`;
    continuarTurno();
  }

  // Juega o pasa: lo dicen en voz alta ("jugamos" / "pasamos") o, si nadie dice nada, juega.
  let marcaAuto = 0;
  let finPreguntaDecision = 0;
  function programarDecision() {
    const marca = ++marcaAuto;
    if (typeof decir === 'function') {
      finPreguntaDecision = Date.now() + 60000;
      decir(`${nombreEq(equipoControl)}, ¿juegan o pasan?`, () => { finPreguntaDecision = Date.now(); });
    }
    AutoAvance.programar(12, `Juega ${nombreEq(equipoControl)}`, jugarRonda, {
      vivo: () => cont.isConnected && fase === 'decidir' && marca === marcaAuto,
    });
  }

  // Fin de ronda: muestra las que faltaban y pasa sola a la siguiente (o al Dinero rápido)
  function programarFinRonda() {
    const marca = ++marcaAuto;
    const vivo = () => cont.isConnected && fase === 'fin_ronda' && marca === marcaAuto;
    setTimeout(() => {
      if (!vivo()) return;
      if (reveladas.size < preguntaActual.respuestas.length) {
        preguntaActual.respuestas.forEach((_, k) => reveladas.add(k));
        render();
      }
      const alFinal = rondaNum >= 4;
      AutoAvance.programar(12, alFinal ? 'Dinero rápido' : `Ronda ${rondaNum + 1}`, () => {
        if (alFinal) irAlDineroRapido(); else nuevaRonda(true);
      }, { vivo });
    }, 3500);
  }

  // Al Dinero rápido juega el equipo que va ganando entre los dos que se enfrentan
  function irAlDineroRapido() {
    if (equipos.length > 1) {
      const lider = (equipos[eqA]?.puntos || 0) >= (equipos[eqB]?.puntos || 0) ? eqA : eqB;
      if (typeof activo !== 'undefined') {
        activo = lider;
        if (typeof renderMarcador === 'function') renderMarcador();
      }
    }
    iniciarDineroRapido();
  }

  function asegurarEquiposValidos() {
    if (eqA >= equipos.length) eqA = 0;
    if (eqB >= equipos.length) eqB = equipos.length > 1 ? (eqA === 0 ? 1 : 0) : 0;
    if (equipos.length > 1 && eqA === eqB) eqB = (eqA + 1) % equipos.length;
  }

  function nombreEq(idx) {
    return equipos[idx]?.nombre || 'Equipo';
  }

  function otroEq(idx) {
    if (equipos.length < 2) return idx;
    return idx === eqA ? eqB : eqA;
  }

  function multiplicador() {
    return MULTIPLICADORES[Math.min(rondaNum - 1, MULTIPLICADORES.length - 1)];
  }

  function pozoTotal() {
    return pozoBase * multiplicador();
  }

  function nuevaRonda(avanzarNumero = false) {
    asegurarEquiposValidos();
    if (avanzarNumero) rondaNum++;
    if (mazo.length === 0) mazo = mezclar(PREGUNTAS_100);
    preguntaActual = mazo.shift();
    reveladas = new Set();
    recienRevelada = -1;
    errores = 0;
    pozoBase = 0;
    intentosFallidos = [];
    mensajeEstado = '';
    ganadorRonda = -1;
    puntosGanadosRonda = 0;
    motivoFin = '';

    // Si solo hay 1 equipo, arranca directo a jugar
    if (equipos.length < 2) {
      fase = 'jugando';
      equipoControl = 0;
    } else {
      fase = 'mano';
      turnoMano = rondaNum % 2 === 1 ? eqA : eqB;
      manoPrimerEq = -1;
      manoPrimerIdx = -1;
      manoIntentos = 0;
    }
    marcaAuto++;
    AutoAvance.cancelar();
    continuarTurno();
    // El conductor lee la encuesta en voz alta con el micrófono apagado (para no escucharse)
    // y después lo prende solo.
    const leida = preguntaActual;
    if (Microfono.activo) Microfono.detener();
    const vivo = () => cont.isConnected && preguntaActual === leida && faseConTiempo();
    esperarLibre(vivo, () => {
      if (typeof decir === 'function') {
        decir(`Le preguntamos a 100 argentinos: ${leida.pregunta} Hay ${leida.respuestas.length} respuestas en el tablero.`,
          () => setTimeout(() => { if (vivo()) { prenderMic(); render(); } }, 300));
      } else prenderMic();
    });
  }

  function enfocarInput() {
    setTimeout(() => {
      const inp = cont.querySelector('#c100-input');
      if (inp && !inp.disabled) inp.focus();
    }, 30);
  }

  const TIEMPO_RESPUESTA = 120;
  let reloj = null;
  let relojSeg = TIEMPO_RESPUESTA;

  function faseConTiempo() {
    return fase === 'mano' || fase === 'jugando' || fase === 'robo';
  }

  function quitarCuenta() {
    document.querySelectorAll('.c100-cuenta').forEach(el => el.remove());
  }

  function pintarCuenta(n) {
    let ov = document.querySelector('.c100-cuenta');
    if (!ov) {
      ov = document.createElement('div');
      ov.className = 'overlay c100-cuenta';
      ov.innerHTML = '<span></span>';
      document.body.appendChild(ov);
    }
    const span = ov.querySelector('span');
    if (span.textContent === String(n)) return;
    span.textContent = String(n);
    span.classList.remove('c100-cuenta-pop');
    void span.offsetWidth;
    span.classList.add('c100-cuenta-pop');
    Sonido100.tic();
  }

  function tickReloj(t) {
    relojSeg = t;
    const el = document.getElementById('c100-reloj');
    if (el) {
      el.textContent = formatoTiempo(t);
      el.classList.toggle('urgente', t > 0 && t <= 5);
    }
    if (t >= 1 && t <= 5) pintarCuenta(t);
    else quitarCuenta();
  }

  function empezarReloj() {
    relojSeg = TIEMPO_RESPUESTA;
    if (!reloj) reloj = crearTemporizador(TIEMPO_RESPUESTA, tickReloj, seAcaboElTiempo);
    reloj.reiniciar(TIEMPO_RESPUESTA);
    reloj.iniciar();
  }

  function pararReloj() {
    if (reloj) reloj.pausar();
    quitarCuenta();
  }

  function continuarTurno() {
    if (faseConTiempo()) relojSeg = TIEMPO_RESPUESTA;
    render();
    enfocarInput();
    if (faseConTiempo()) empezarReloj();
    else pararReloj();
    if (fase === 'decidir') programarDecision();
  }

  function seAcaboElTiempo() {
    if (!faseConTiempo()) return;
    quitarCuenta();
    if (fase === 'mano') {
      Sonido100.error();
      mostrarCruzGigante(1, '¡Tiempo!');
      intentosFallidos.push('Tiempo');
      if (manoIntentos === 0) {
        manoPrimerEq = turnoMano;
        manoIntentos = 1;
        manoPrimerIdx = -1;
        turnoMano = otroEq(turnoMano);
        mensajeEstado = `Se acabó el tiempo. Oportunidad para ${nombreEq(turnoMano)}.`;
      } else if (manoPrimerIdx >= 0) {
        equipoControl = manoPrimerEq;
        fase = 'decidir';
        mensajeEstado = `Se acabó el tiempo. ¡${nombreEq(manoPrimerEq)} gana el mano a mano!`;
      } else {
        turnoMano = otroEq(turnoMano);
        manoIntentos = 0;
        mensajeEstado = `Se acabó el tiempo. Vuelve a intentar ${nombreEq(turnoMano)}.`;
      }
      continuarTurno();
      return;
    }
    if (fase === 'jugando') {
      errores++;
      intentosFallidos.push('Tiempo');
      Sonido100.error();
      mostrarCruzGigante(errores, errores >= 3 ? '¡Tiempo!' : `Tiempo ${errores} de 3`);
      if (errores >= 3) {
        if (equipos.length < 2) {
          cerrarRonda(equipoControl, `Se acabó el tiempo. ${nombreEq(equipoControl)} se queda con lo sumado.`);
          return;
        }
        fase = 'robo';
        mensajeEstado = `¡Tiempo y 3 X para ${nombreEq(equipoControl)}! ${nombreEq(otroEq(equipoControl))} tiene 1 intento para ROBAR ${pozoTotal()} pts.`;
      } else {
        mensajeEstado = `Se acabó el tiempo (${errores}/3 X).`;
      }
      continuarTurno();
      return;
    }
    intentosFallidos.push('Tiempo');
    Sonido100.error();
    mostrarCruzGigante(1, '¡Tiempo!');
    cerrarRonda(equipoControl, `Se acabó el tiempo. ¡${nombreEq(equipoControl)} defiende y se lleva ${pozoTotal()} pts!`);
  }

  function revelarTarjeta(idx) {
    if (reveladas.has(idx)) return false;
    reveladas.add(idx);
    recienRevelada = idx;
    pozoBase += preguntaActual.respuestas[idx].pts;
    return true;
  }

  function cerrarRonda(ganadorIdx, motivo) {
    pararReloj();
    fase = 'fin_ronda';
    ganadorRonda = ganadorIdx;
    puntosGanadosRonda = pozoTotal();
    motivoFin = motivo;
    mensajeEstado = '';
    if (puntosGanadosRonda > 0) {
      sumarPuntos(puntosGanadosRonda, ganadorIdx);
    }
    Sonido100.victoria();
    render();
    programarFinRonda();
  }

  // El conductor repregunta sin marcar error ni pasar el turno ("comida" → "¿Qué tipo de comida?").
  // Con el micrófono abierto no lo dice en voz alta, para que no se escuche a sí mismo.
  function repreguntar(texto, pista) {
    Sonido100.pista();
    if (!Microfono.activo && typeof decir === 'function') decir(pista);
    return `“${texto}”… ${pista}`;
  }

  function procesarRespuesta(textoCrudo) {
    const texto = textoCrudo.trim();
    if (!texto) return;
    if (!['mano', 'jugando', 'robo'].includes(fase)) return;

    const evaluada = evaluarRespuesta100(texto, preguntaActual, reveladas);
    recienRevelada = -1;
    if (evaluada.tipo === 'pista') {
      mensajeEstado = repreguntar(texto, evaluada.texto);
      render();
      enfocarInput();
      return;
    }
    const idx = evaluada.tipo === 'ok' ? evaluada.idx : -1;

    // --- FASE MANO A MANO ---
    if (fase === 'mano') {
      if (idx >= 0 && reveladas.has(idx)) {
        Sonido100.repetida();
        mensajeEstado = `“${texto}” ya está en el tablero. Probá con otra.`;
        render();
        enfocarInput();
        return;
      }

      if (manoIntentos === 0) {
        manoPrimerEq = turnoMano;
        manoIntentos = 1;
        if (idx >= 0) {
          revelarTarjeta(idx);
          Sonido100.acierto();
          manoPrimerIdx = idx;
          if (idx === 0) {
            // Sacó la #1: gana el mano a mano automáticamente
            equipoControl = turnoMano;
            fase = 'decidir';
            mensajeEstado = `¡${nombreEq(turnoMano)} acertó la #1 (${preguntaActual.respuestas[0].texto})! Elige si juega o pasa.`;
          } else {
            turnoMano = otroEq(turnoMano);
            mensajeEstado = `¡Bien! Ahora ${nombreEq(turnoMano)} debe superar la #${idx + 1}.`;
          }
        } else {
          Sonido100.error();
          mostrarCruzGigante(1, '¡No está!');
          manoPrimerIdx = -1;
          intentosFallidos.push(texto);
          turnoMano = otroEq(turnoMano);
          mensajeEstado = `“${texto}” no está. Oportunidad para ${nombreEq(turnoMano)}.`;
        }
        continuarTurno();
        return;
      }

      // Segundo turno del mano a mano (o desempate si ambos fallaron)
      if (idx >= 0) {
        revelarTarjeta(idx);
        Sonido100.acierto();
        if (manoPrimerIdx === -1 || idx < manoPrimerIdx) {
          // Superó al primero (o el primero había fallado)
          equipoControl = turnoMano;
          fase = 'decidir';
          mensajeEstado = `¡${nombreEq(turnoMano)} ganó el mano a mano con la #${idx + 1}! Elige si juega o pasa.`;
        } else {
          // No superó al primero -> gana el primero
          equipoControl = manoPrimerEq;
          fase = 'decidir';
          mensajeEstado = `La #${idx + 1} no supera la #${manoPrimerIdx + 1}. ¡${nombreEq(manoPrimerEq)} gana el mano a mano!`;
        }
      } else {
        Sonido100.error();
        mostrarCruzGigante(1, '¡No está!');
        intentosFallidos.push(texto);
        if (manoPrimerIdx >= 0) {
          // El primero había acertado y el segundo falló -> gana el primero
          equipoControl = manoPrimerEq;
          fase = 'decidir';
          mensajeEstado = `“${texto}” no está. ¡${nombreEq(manoPrimerEq)} gana el mano a mano!`;
        } else {
          // Ambos fallaron -> vuelve al otro equipo hasta que alguien acierte
          turnoMano = otroEq(turnoMano);
          manoIntentos = 0;
          mensajeEstado = `Nadie acertó todavía. Vuelve a intentar ${nombreEq(turnoMano)}.`;
        }
      }
      continuarTurno();
      return;
    }

    // --- FASE RONDA EN JUEGO ---
    if (fase === 'jugando') {
      if (idx >= 0 && reveladas.has(idx)) {
        Sonido100.repetida();
        mensajeEstado = `“${texto}” ya fue dicha. ¡Probá con otra!`;
        render();
        enfocarInput();
        return;
      }

      if (idx >= 0) {
        revelarTarjeta(idx);
        Sonido100.acierto();
        mensajeEstado = `¡Correcto! ${preguntaActual.respuestas[idx].texto} (+${preguntaActual.respuestas[idx].pts * multiplicador()} pts al pozo)`;
        if (reveladas.size === preguntaActual.respuestas.length) {
          cerrarRonda(equipoControl, `¡Tablero completo! ${nombreEq(equipoControl)} se lleva el pozo.`);
          return;
        }
      } else {
        errores++;
        intentosFallidos.push(texto);
        Sonido100.error();
        mostrarCruzGigante(errores, errores >= 3 ? '¡3 errores!' : `Error ${errores} de 3`);
        if (errores >= 3) {
          if (equipos.length < 2) {
            cerrarRonda(equipoControl, `Se acumularon 3 errores. ${nombreEq(equipoControl)} se queda con lo sumado.`);
            return;
          }
          fase = 'robo';
          mensajeEstado = `¡3 X para ${nombreEq(equipoControl)}! ${nombreEq(otroEq(equipoControl))} tiene 1 intento para ROBAR ${pozoTotal()} pts.`;
        } else {
          mensajeEstado = `“${texto}” no está en el tablero (${errores}/3 X).`;
        }
      }
      continuarTurno();
      return;
    }

    // --- FASE ROBO ---
    if (fase === 'robo') {
      if (idx >= 0 && reveladas.has(idx)) {
        Sonido100.repetida();
        mensajeEstado = `“${texto}” ya está revelada. Digan una que falte para el robo.`;
        render();
        enfocarInput();
        return;
      }

      const ladron = otroEq(equipoControl);
      if (idx >= 0) {
        revelarTarjeta(idx);
        cerrarRonda(ladron, `¡Robo exitoso! ${nombreEq(ladron)} acertó “${preguntaActual.respuestas[idx].texto}” y se llevó ${pozoTotal()} pts.`);
      } else {
        intentosFallidos.push(texto);
        Sonido100.error();
        mostrarCruzGigante(1, '¡Robo fallido!');
        cerrarRonda(equipoControl, `“${texto}” no estaba. ¡${nombreEq(equipoControl)} defiende y se lleva ${pozoTotal()} pts!`);
      }
    }
  }

  // ===================================================
  //  DINERO RÁPIDO (RONDA FINAL)
  //  Como en la tele: las 5 preguntas en un tablero, tapadas, que se
  //  destapan de a una y se leen en voz alta. Cada jugador tiene 1 minuto
  //  (lo pidió Erika; en la tele son 20 y 25 s). El reloj arranca cuando termina de leer la
  //  primera. Se puede pasar y volver. Si el Jugador 2 repite, chicharra
  //  y "probá otra". Al terminar cada turno, la encuesta destapa los
  //  puntos de a uno. Con 200 o más entre los dos, ganan.
  // ===================================================
  const DR_SEGUNDOS = { 1: 60, 2: 60 };
  const drTiempoTxt = j => DR_SEGUNDOS[j] === 60 ? '1 minuto' : `${DR_SEGUNDOS[j]} segundos`;
  const DR_META = 200;
  const DR_CLAVE_MIC = 'navidad-dr-mic';
  const DR_CLAVE_VOZ = 'navidad-dr-voz';
  const DR_PASO = new Set(['paso', 'pasar', 'pase', 'paso paso', 'siguiente', 'otra', 'no se', 'ni idea']);
  let drFinHabla = 0;

  function drPref(clave, porDefecto) {
    try {
      const v = localStorage.getItem(clave);
      return v === null ? porDefecto : v === '1';
    } catch (_) { return porDefecto; }
  }
  function drGuardarPref(clave, valor) {
    try { localStorage.setItem(clave, valor ? '1' : '0'); } catch (_) { /* sin almacenamiento */ }
  }

  function drVivo(d) {
    return dr === d && fase === 'dinero_rapido' && cont.isConnected;
  }

  // Mientras la tele está en pausa o mostrando "Cómo se juega", la encuesta espera.
  function drEnPausa() {
    return !!document.querySelector('.noche-pausa, .pj-root');
  }

  function drEsperar(d, ms, fn) {
    const id = setTimeout(function paso() {
      if (!drVivo(d)) return;
      if (drEnPausa()) { d.esperas.push(setTimeout(paso, 400)); return; }
      fn();
    }, ms);
    d.esperas.push(id);
  }

  function cortarDR() {
    if (!dr) return;
    if (dr.timer) dr.timer.pausar();
    dr.esperas.forEach(clearTimeout);
    dr.esperas = [];
    dr.marca++;
    if (typeof callar === 'function') callar();
  }

  // Lee en voz alta (si la voz está prendida). alTerminar se llama igual sin voz.
  function leerDR(texto, alTerminar) {
    const d = dr;
    const fin = () => { drFinHabla = Date.now(); if (alTerminar && drVivo(d)) alTerminar(); };
    if (!d.voz || typeof decir !== 'function') { fin(); return; }
    decir(texto, fin, 1.08);
  }

  // El micrófono también escucha a la compu leyendo: eso no cuenta como respuesta.
  function esEcoDR(texto) {
    const p = dr.preguntas[dr.actual];
    const dichas = tokens100(texto);
    if (!dichas.length) return true;
    const dePregunta = p ? tokens100(p.pregunta) : [];
    const enPregunta = dichas.filter(t => dePregunta.some(q => palabraCoincide100(t, q))).length;
    const hablando = !!window.speechSynthesis?.speaking || Date.now() - drFinHabla < 700;
    if (hablando) return enPregunta * 2 >= dichas.length;
    return enPregunta === dichas.length;
  }

  function vozDR(texto) {
    if (!dr || dr.etapa !== 'turno') return;
    if (esEcoDR(texto)) return;
    enviarRespuestaDR(texto);
  }

  function parcialDR(texto) {
    if (!dr || dr.etapa !== 'turno' || esEcoDR(texto)) return;
    const el = cont.querySelector('#dr-oido-txt');
    if (el) el.textContent = `“${texto}”`;
  }

  function prenderMicDR() {
    if (Microfono.activo || !Microfono.soportado()) return;
    Microfono.iniciar(onVozFinal, on => {
      if (on === false) { dr && (dr.mic = false); drGuardarPref(DR_CLAVE_MIC, false); }
      if (dr) renderDineroRapido();
    }, { interim: true, onParcial: parcialDR });
  }

  function alternarMicDR() {
    if (Microfono.activo) {
      Microfono.detener();
      dr.mic = false;
    } else {
      dr.mic = true;
      prenderMicDR();
    }
    drGuardarPref(DR_CLAVE_MIC, dr.mic);
    renderDineroRapido();
    enfocarInput();
  }

  function iniciarDineroRapido() {
    pararReloj();
    cortarDR();
    const pregs = mezclar(DINERO_RAPIDO_100).slice(0, 5);
    dr = {
      preguntas: pregs,
      jugador: 1,
      etapa: 'intro', // intro | turno | revela | pausa_j2 | resultado
      resp: { 1: [null, null, null, null, null], 2: [null, null, null, null, null] },
      pts: { 1: new Set(), 2: new Set() }, // filas con los puntos ya destapados
      cola: [],
      destapadas: new Set(),
      pasadas: new Set(),
      actual: -1,
      tiempo: DR_SEGUNDOS[1],
      corriendo: false,
      timer: null,
      aviso: '',
      avisoTipo: '',
      recienFila: -1,
      recienPts: -1,
      repetida: -1,
      revelando: -1,
      revelaLista: false,
      mic: drPref(DR_CLAVE_MIC, true),
      voz: drPref(DR_CLAVE_VOZ, true),
      esperas: [],
      marca: 0,
    };
    fase = 'dinero_rapido';
    render();
  }

  function totalJugadorDR(j) {
    return dr.resp[j].reduce((s, r, i) => s + (r && dr.pts[j].has(i) ? r.pts : 0), 0);
  }

  function totalDR() {
    return totalJugadorDR(1) + totalJugadorDR(2);
  }

  function empezarTurnoDR() {
    const d = dr;
    const segs = DR_SEGUNDOS[d.jugador];
    d.etapa = 'turno';
    d.cola = [0, 1, 2, 3, 4];
    d.destapadas = new Set();
    d.pasadas = new Set();
    d.actual = -1;
    d.aviso = '';
    d.tiempo = segs;
    d.corriendo = false;
    if (d.timer) d.timer.pausar();
    d.timer = crearTemporizador(segs, tickDR, () => finalizarTurnoDR(true));
    destaparSiguienteDR(true);
    if (d.mic) prenderMicDR();
  }

  function tickDR(t) {
    if (!dr) return;
    dr.tiempo = t;
    const num = cont.querySelector('#dr-reloj-num');
    const caja = cont.querySelector('.dr-reloj');
    const raiz = cont.querySelector('.dr');
    if (num) num.textContent = t;
    if (caja) {
      caja.style.setProperty('--resto', String(t / DR_SEGUNDOS[dr.jugador]));
      caja.classList.toggle('urgente', t > 0 && t <= 5);
      if (t > 0 && t <= 5) {
        caja.classList.remove('late');
        void caja.offsetWidth;
        caja.classList.add('late');
      }
    }
    if (raiz) raiz.classList.toggle('dr-urgente', t > 0 && t <= 5);
    if (t > 0 && t <= 5) Sonido100.alarma(t);
  }

  // Destapa la próxima pregunta de la cola, la lee y (la primera vez) arranca el reloj.
  function arrancarRelojDR(d) {
    if (!drVivo(d) || d.etapa !== 'turno' || d.corriendo) return false;
    d.corriendo = true;
    d.timer.iniciar();
    return true;
  }

  function destaparSiguienteDR(primera) {
    const d = dr;
    // Si contestaron antes de que se terminara de leer la primera, el reloj arranca igual.
    if (!primera) arrancarRelojDR(d);
    if (!d.cola.length) { finalizarTurnoDR(false); return; }
    d.actual = d.cola.shift();
    const nueva = !d.destapadas.has(d.actual);
    d.destapadas.add(d.actual);
    d.recienFila = nueva ? d.actual : -1;
    if (nueva) Sonido100.destapa();
    renderDineroRapido();
    enfocarInput();
    d.recienFila = -1;
    leerDR(d.preguntas[d.actual].pregunta, primera ? () => {
      if (!arrancarRelojDR(d)) return;
      renderDineroRapido();
      enfocarInput();
    } : null);
  }

  function pasarDR() {
    const d = dr;
    if (!d || d.etapa !== 'turno') return;
    d.pasadas.add(d.actual);
    d.cola.push(d.actual);
    d.aviso = '';
    d.repetida = -1;
    destaparSiguienteDR(false);
  }

  function enviarRespuestaDR(textoCrudo) {
    const d = dr;
    if (!d || d.etapa !== 'turno' || d.actual < 0) return;
    const texto = String(textoCrudo || '').trim();
    if (!texto || DR_PASO.has(normalizar100(texto))) { pasarDR(); return; }
    const i = d.actual;
    const p = d.preguntas[i];
    const evaluada = evaluarRespuesta100(texto, p);
    if (evaluada.tipo === 'pista') {
      Sonido100.pista();
      d.aviso = `“${texto}”… ${evaluada.texto}`;
      d.avisoTipo = 'pista';
      renderDineroRapido();
      enfocarInput();
      return;
    }
    const matchIdx = evaluada.tipo === 'ok' ? evaluada.idx : -1;

    // Jugador 2 repite lo del Jugador 1: chicharra y "probá otra", como en la tele
    if (d.jugador === 2 && matchIdx >= 0 && d.resp[1][i]?.matchIdx === matchIdx) {
      Sonido100.repetida();
      d.aviso = `¡Repetida! “${texto}” ya lo dijo el Jugador 1. Probá otra.`;
      d.avisoTipo = 'repetida';
      d.repetida = i;
      renderDineroRapido();
      enfocarInput();
      return;
    }

    d.resp[d.jugador][i] = {
      dicho: texto.charAt(0).toUpperCase() + texto.slice(1),
      matchIdx,
      pts: matchIdx >= 0 ? p.respuestas[matchIdx].pts : 0,
    };
    d.pasadas.delete(i);
    d.aviso = '';
    d.repetida = -1;
    Sonido100.tic();
    destaparSiguienteDR(false);
  }

  function finalizarTurnoDR(porTiempo) {
    const d = dr;
    if (!d || d.etapa !== 'turno') return;
    if (d.timer) d.timer.pausar();
    d.corriendo = false;
    if (typeof callar === 'function') callar();
    if (porTiempo) Sonido100.chicharra();
    for (let i = 0; i < 5; i++) {
      if (!d.resp[d.jugador][i]) d.resp[d.jugador][i] = { dicho: '', matchIdx: -1, pts: 0, vacia: true };
    }
    d.etapa = 'revela';
    d.actual = -1;
    d.aviso = '';
    d.repetida = -1;
    d.revelando = -1;
    renderDineroRapido();
    drEsperar(d, porTiempo ? 1500 : 900, () => leerDR('¡La encuesta dice!', () => drEsperar(d, 250, () => revelarPasoDR(d))));
  }

  // La encuesta destapa los puntos de a uno: lee lo que dijo y muestra cuánto vale.
  function revelarPasoDR(d) {
    const j = d.jugador;
    const i = d.revelando + 1;
    if (i >= 5) { terminarRevelaDR(d); return; }
    d.revelando = i;
    const r = d.resp[j][i];
    renderDineroRapido();
    const mostrar = () => drEsperar(d, 350, () => {
      d.pts[j].add(i);
      d.recienPts = i;
      if (r.pts > 0) Sonido100.acierto(); else Sonido100.error();
      renderDineroRapido();
      d.recienPts = -1;
      drEsperar(d, 1100, () => revelarPasoDR(d));
    });
    if (r.vacia) mostrar();
    else leerDR(r.dicho, mostrar);
  }

  // Con el Jugador 1 se queda mostrando lo que sumó hasta que el conductor hace pasar al 2.
  function terminarRevelaDR(d) {
    d.revelando = 5;
    if (d.jugador === 1) {
      d.revelaLista = true;
      renderDineroRapido();
      leerDR(`El jugador uno sumó ${totalJugadorDR(1)} puntos.`);
      // Pasa solo a tapar las respuestas para el Jugador 2
      AutoAvance.programar(8, 'Que pase el Jugador 2', cerrarRevelaDR, {
        vivo: () => drVivo(d) && d.etapa === 'revela' && d.jugador === 1,
      });
      return;
    }
    drEsperar(d, 1200, cerrarRevelaDR);
  }

  function mostrarTodoDR() {
    const d = dr;
    if (!d || d.etapa !== 'revela') return;
    cortarDR();
    for (let i = 0; i < 5; i++) d.pts[d.jugador].add(i);
    terminarRevelaDR(d);
  }

  function cerrarRevelaDR() {
    const d = dr;
    if (!d || d.etapa !== 'revela') return;
    cortarDR();
    d.revelando = -1;
    d.revelaLista = false;
    if (d.jugador === 1) {
      d.etapa = 'pausa_j2';
      d.jugador = 2;
      d.tiempo = DR_SEGUNDOS[2];
      renderDineroRapido();
      leerDR('Muy bien. Ahora que pase el jugador dos.');
      return;
    }
    d.etapa = 'resultado';
    const total = totalDR();
    if (total >= DR_META) Sonido100.victoria(); else Sonido100.repetida();
    // Si llegaron a la meta, el premio se suma solo al equipo que jugó
    d.premio = false;
    if (total >= DR_META) {
      sumarPuntos(200, activo);
      d.premio = true;
    }
    renderDineroRapido();
    autoTerminarJuego(cont, 20);
    leerDR(total >= DR_META
      ? `¡${total} puntos! ¡Ganaron el dinero rápido!`
      : `${total} puntos. Faltaron ${DR_META - total}.`);
  }

  // ---------- Pantalla ----------
  function preguntaVisibleDR(i) {
    if (dr.etapa === 'intro' || dr.etapa === 'pausa_j2') return false;
    if (dr.etapa === 'turno') return dr.destapadas.has(i);
    return true;
  }

  function columnaOcultaDR(j) {
    return j === 1 && dr.jugador === 2 && (dr.etapa === 'pausa_j2' || dr.etapa === 'turno');
  }

  function celdaDR(j, i) {
    if (columnaOcultaDR(j)) {
      return `<div class="dr-casilla oculta"><span class="dr-dicho"></span><span class="dr-pts"></span></div>`;
    }
    const r = dr.resp[j][i];
    const enJuego = dr.etapa === 'turno' && dr.jugador === j && dr.actual === i;
    const repetida = enJuego && dr.repetida === i;
    const ptsVisibles = r && dr.pts[j].has(i);
    const clases = ['dr-casilla'];
    if (enJuego) clases.push('en-juego');
    if (repetida) clases.push('repetida');
    if (r) clases.push('llena');
    if (ptsVisibles) clases.push(r.pts > 0 ? 'suma' : 'cero');
    if (dr.etapa === 'revela' && dr.jugador === j && dr.revelando === i) clases.push('leyendo');
    let dicho = '';
    if (r) dicho = r.vacia ? '—' : `<span class="dr-dicho-txt">${esc(r.dicho)}</span>`;
    else if (enJuego) dicho = `<span class="dr-escucha" id="dr-oido-txt">${Microfono.activo ? 'Escuchando…' : 'Respondé…'}</span>`;
    else if (dr.etapa === 'turno' && dr.jugador === j && dr.pasadas.has(i)) dicho = '<span class="dr-paso">Pasó</span>';
    const pts = ptsVisibles ? String(r.pts) : '';
    return `<div class="${clases.join(' ')}">
        <span class="dr-dicho">${dicho}</span>
        <span class="dr-pts ${ptsVisibles && dr.recienPts === i && dr.jugador === j ? 'recien' : ''}">${pts}</span>
      </div>`;
  }

  function filaDR(p, i) {
    const visible = preguntaVisibleDR(i);
    const actual = dr.etapa === 'turno' && dr.actual === i;
    const clases = ['dr-linea'];
    if (!visible) clases.push('tapada');
    if (actual) clases.push('actual');
    if (dr.recienFila === i) clases.push('recien');
    return `
      <div class="${clases.join(' ')}">
        <span class="dr-n">${i + 1}</span>
        <div class="dr-pregunta"><span class="dr-pregunta-txt">${visible ? esc(p.pregunta) : ''}</span></div>
        ${celdaDR(1, i)}
        ${celdaDR(2, i)}
      </div>`;
  }

  function relojDR() {
    const segs = DR_SEGUNDOS[dr.jugador];
    const urg = dr.corriendo && dr.tiempo > 0 && dr.tiempo <= 5;
    return `
      <div class="dr-reloj ${urg ? 'urgente' : ''} ${dr.corriendo ? '' : 'quieto'}" style="--resto:${dr.tiempo / segs}">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle class="dr-reloj-fondo" cx="60" cy="60" r="52"></circle>
          <circle class="dr-reloj-arco" cx="60" cy="60" r="52" pathLength="100"></circle>
        </svg>
        <span class="dr-reloj-num" id="dr-reloj-num">${dr.tiempo}</span>
        <span class="dr-reloj-leyenda">segundos</span>
      </div>`;
  }

  function botonesSonidoDR() {
    return `
      <div class="dr-ajustes">
        <button type="button" class="btn ${Microfono.activo ? 'btn-sec' : 'btn-fantasma'} c100-mini" id="dr-mic">${icono(Microfono.activo ? 'mic' : 'mic-off')}Micrófono ${Microfono.activo ? 'prendido' : 'apagado'}</button>
        <button type="button" class="btn ${dr.voz ? 'btn-sec' : 'btn-fantasma'} c100-mini" id="dr-voz">${icono(dr.voz ? 'megaphone' : 'volume-x')}${dr.voz ? 'Lee en voz alta' : 'Sin lectura'}</button>
        <button type="button" class="btn btn-fantasma c100-mini" id="dr-sonido" title="Sonidos">${icono(Sonido100.silenciado ? 'volume-x' : 'volume-2')}</button>
      </div>`;
  }

  function ladoDR() {
    const eqNombre = esc(equipos[activo]?.nombre || 'el equipo');
    const total = totalDR();

    if (dr.etapa === 'intro') {
      return `
        <div class="dr-lado-titulo">
          <span class="dr-kicker">${icono('zap')}Ronda final</span>
          <h2 class="dr-gran">Dinero rápido</h2>
        </div>
        <ul class="dr-reglas">
          <li><b>1</b><span>Juegan dos de <strong>${eqNombre}</strong>. El Jugador&nbsp;2 sale del cuarto.</span></li>
          <li><b>2</b><span>Jugador&nbsp;1: <strong>${drTiempoTxt(1)}</strong> para las 5 preguntas. Se puede pasar y volver.</span></li>
          <li><b>3</b><span>Jugador&nbsp;2: <strong>${drTiempoTxt(2)}</strong>, sin repetir lo del Jugador&nbsp;1.</span></li>
          <li><b>4</b><span>Entre los dos, <strong>200 puntos</strong> ganan +200 para el equipo.</span></li>
        </ul>
        ${botonesSonidoDR()}
        <div class="dr-botones">
          <button class="btn btn-oro dr-btn-grande" id="dr-start">${icono('play')}Empieza el Jugador 1</button>
          <button class="btn btn-fantasma" id="dr-volver">${icono('arrow-left')}Volver a las rondas</button>
        </div>`;
    }

    if (dr.etapa === 'turno') {
      const p = dr.preguntas[dr.actual] || { pregunta: '' };
      const respondidas = dr.resp[dr.jugador].filter(Boolean).length;
      return `
        <div class="dr-quien">
          <span class="dr-jugador">Jugador ${dr.jugador}</span>
          <span class="dr-quien-sub">${respondidas} de 5 respondidas</span>
        </div>
        ${relojDR()}
        <div class="dr-actual">
          <span class="dr-actual-n">${dr.corriendo ? `Pregunta ${dr.actual + 1}` : 'Escuchen la primera'}</span>
          <p class="dr-actual-txt">${esc(p.pregunta)}</p>
        </div>
        <p class="dr-aviso ${dr.avisoTipo}" aria-live="polite">${dr.aviso ? esc(dr.aviso) : ''}</p>
        <form class="dr-form" id="dr-form" autocomplete="off">
          <input id="c100-input" class="c100-input" placeholder="${Microfono.activo ? 'Decilo en voz alta o escribilo…' : 'Escribí y apretá Enter…'}" autocomplete="off">
          <button type="submit" class="btn btn-oro">${icono('send')}Listo</button>
          <button type="button" class="btn btn-fantasma" id="dr-pasar">${icono('skip-forward')}Paso</button>
        </form>
        ${botonesSonidoDR()}`;
    }

    if (dr.etapa === 'revela') {
      const j = dr.jugador;
      return `
        <div class="dr-lado-titulo">
          <span class="dr-kicker">${icono('users')}Jugador ${j}</span>
          <h2 class="dr-gran">La encuesta dice…</h2>
        </div>
        <div class="dr-suma">
          <span class="dr-suma-label">Sumó</span>
          <span class="dr-suma-num">${totalJugadorDR(j)}</span>
        </div>
        <div class="dr-botones">
          ${dr.revelaLista
            ? `<button class="btn btn-oro" id="dr-sigue">${icono('play')}Que pase el Jugador 2</button>`
            : `<button class="btn btn-fantasma" id="dr-todo">${icono('eye')}Mostrar todo</button>`}
        </div>`;
    }

    if (dr.etapa === 'pausa_j2') {
      const faltan = Math.max(0, DR_META - total);
      return `
        <div class="dr-lado-titulo">
          <span class="dr-kicker">${icono('users')}Cambio de jugador</span>
          <h2 class="dr-gran">Que pase el Jugador 2</h2>
        </div>
        <ul class="dr-reglas">
          <li><b>${icono('eye-off')}</b><span>Las respuestas del Jugador 1 quedan tapadas.</span></li>
          <li><b>${icono('timer')}</b><span>Tiene <strong>${drTiempoTxt(2)}</strong> para las mismas 5 preguntas.</span></li>
          <li><b>${icono('target')}</b><span>${faltan === DR_META ? 'Tiene que sumar los <strong>200 puntos</strong> él solo.' : faltan ? `Para ganar faltan <strong>${faltan} puntos</strong>.` : '¡Ya llegaron a 200! Que sume más.'}</span></li>
        </ul>
        <div class="dr-botones">
          <button class="btn btn-oro dr-btn-grande" id="dr-start">${icono('play')}Empieza el Jugador 2</button>
        </div>`;
    }

    // Resultado
    const gano = total >= DR_META;
    return `
      <div class="dr-lado-titulo">
        <span class="dr-kicker">${icono(gano ? 'trophy' : 'target')}${gano ? '¡Lo lograron!' : 'Fin del dinero rápido'}</span>
        <h2 class="dr-gran ${gano ? 'gano' : ''}">${gano ? '¡Ganaron!' : `Faltaron ${DR_META - total}`}</h2>
      </div>
      <div class="dr-suma">
        <span class="dr-suma-label">Entre los dos</span>
        <span class="dr-suma-num">${total}</span>
      </div>
      <div class="dr-botones">
        ${gano ? (dr.premio
          ? `<button class="btn btn-fantasma" id="dr-premio">${icono('check')}+200 sumados a ${eqNombre} · Deshacer</button>`
          : `<button class="btn btn-oro dr-btn-grande" id="dr-premio">${icono('trophy')}Sumar +200 a ${eqNombre}</button>`) : ''}
        <button class="btn btn-sec" id="dr-otra">${icono('refresh-cw')}Otro dinero rápido</button>
        <button class="btn btn-fantasma" id="dr-volver">${icono('arrow-left')}Volver a las rondas</button>
      </div>`;
  }

  function renderDineroRapido() {
    if (!dr) return;
    const total = totalDR();
    const avance = Math.min(1, total / DR_META);
    const urgente = dr.etapa === 'turno' && dr.corriendo && dr.tiempo > 0 && dr.tiempo <= 5;
    // Si el tablero se redibuja mientras alguien escribe, no se pierde lo tipeado.
    const inpPrevio = cont.querySelector('#dr-form #c100-input');
    const borrador = inpPrevio ? inpPrevio.value : '';
    const teniaFoco = !!inpPrevio && document.activeElement === inpPrevio;
    cont.innerHTML = `
      <div class="dr dr-${dr.etapa} ${urgente ? 'dr-urgente' : ''} ${total >= DR_META ? 'dr-meta-ok' : ''}">
        <section class="dr-pizarra" aria-label="Tablero de Dinero rápido">
          <div class="dr-cab">
            <span></span>
            <span class="dr-cab-preg">Dinero rápido</span>
            <span class="dr-cab-j ${dr.jugador === 1 && dr.etapa !== 'resultado' ? 'activo' : ''}">Jugador 1</span>
            <span class="dr-cab-j ${dr.jugador === 2 && dr.etapa !== 'resultado' ? 'activo' : ''}">Jugador 2</span>
          </div>
          <div class="dr-lineas">${dr.preguntas.map(filaDR).join('')}</div>
          <div class="dr-pie">
            <div class="dr-meta-barra" style="--avance:${avance}">
              <i></i><span>${total >= DR_META ? '¡Superaron los 200!' : `Meta: ${DR_META} puntos`}</span>
            </div>
            <div class="dr-total"><span>Total</span><strong>${total}</strong></div>
          </div>
        </section>
        <aside class="dr-lado">${ladoDR()}</aside>
      </div>`;

    const $ = sel => cont.querySelector(sel);
    const start = $('#dr-start');
    if (start) start.onclick = empezarTurnoDR;
    const volver = $('#dr-volver');
    if (volver) volver.onclick = () => { AutoAvance.cancelar(); cortarDR(); dr = null; nuevaRonda(false); };
    const otra = $('#dr-otra');
    if (otra) otra.onclick = () => { AutoAvance.cancelar(); iniciarDineroRapido(); };
    const todo = $('#dr-todo');
    if (todo) todo.onclick = mostrarTodoDR;
    const sigue = $('#dr-sigue');
    if (sigue) sigue.onclick = () => { AutoAvance.cancelar(); cerrarRevelaDR(); };
    const form = $('#dr-form');
    if (form && borrador) {
      const inp = $('#c100-input');
      if (inp) {
        inp.value = borrador;
        if (teniaFoco) { inp.focus(); inp.setSelectionRange(borrador.length, borrador.length); }
      }
    }
    if (form) {
      form.onsubmit = e => {
        e.preventDefault();
        const inp = $('#c100-input');
        const val = inp.value;
        inp.value = '';
        enviarRespuestaDR(val);
      };
    }
    const pasar = $('#dr-pasar');
    if (pasar) pasar.onclick = () => {
      const inp = $('#c100-input');
      if (inp) inp.value = '';
      pasarDR();
    };
    const mic = $('#dr-mic');
    if (mic) mic.onclick = alternarMicDR;
    const voz = $('#dr-voz');
    if (voz) {
      voz.onclick = () => {
        dr.voz = !dr.voz;
        drGuardarPref(DR_CLAVE_VOZ, dr.voz);
        if (!dr.voz && typeof callar === 'function') callar();
        renderDineroRapido();
        enfocarInput();
      };
    }
    const sonido = $('#dr-sonido');
    if (sonido) sonido.onclick = () => { Sonido100.alternar(); renderDineroRapido(); enfocarInput(); };
    const premio = $('#dr-premio');
    if (premio) {
      premio.onclick = () => {
        sumarPuntos(dr.premio ? -200 : 200, activo);
        dr.premio = !dr.premio;
        renderDineroRapido();
      };
    }
  }

  // ===================================================
  //  RENDER PRINCIPAL
  // ===================================================
  function render() {
    if (fase === 'dinero_rapido') {
      renderDineroRapido();
      return;
    }

    asegurarEquiposValidos();
    const mult = multiplicador();
    const p = preguntaActual;
    const totalRes = p.respuestas.length;
    const mitad = Math.ceil(totalRes / 2);

    // Orden estilo TV: columna izquierda 1..mitad, columna derecha mitad+1..total
    const colIzq = p.respuestas.slice(0, mitad).map((r, idx) => ({ r, idx }));
    const colDer = p.respuestas.slice(mitad).map((r, idx) => ({ r, idx: idx + mitad }));

    const tarjetaHtml = ({ r, idx }) => {
      const abierta = reveladas.has(idx);
      const nueva = idx === recienRevelada;
      const clickeable = modoConductor && !abierta;
      return `
        <button type="button" class="respuesta c100-card ${abierta ? 'revelada' : ''} ${nueva ? 'recien' : ''} ${clickeable ? 'conductor' : ''}" data-idx="${idx}" ${clickeable ? '' : 'tabindex="-1"'}>
          <span class="num">${idx + 1}</span>
          <span class="c100-txt">${abierta ? esc(r.texto) : '???'}</span>
          ${abierta ? `<em class="c100-pts">${r.pts}</em>` : ''}
        </button>`;
    };

    // Selector de equipos que se enfrentan (útil si hay 3 o 4 equipos)
    const enfrentamientoHtml = equipos.length >= 2 ? `
      <div class="c100-vs">
        <span class="c100-eq ${((fase === 'mano' && turnoMano === eqA) || (fase === 'jugando' && equipoControl === eqA) || (fase === 'robo' && otroEq(equipoControl) === eqA)) ? 'en-turno' : ''}" style="--color:${COLORES[eqA % COLORES.length]}">${esc(nombreEq(eqA))}</span>
        <span class="c100-vs-sep">VS</span>
        <span class="c100-eq ${((fase === 'mano' && turnoMano === eqB) || (fase === 'jugando' && equipoControl === eqB) || (fase === 'robo' && otroEq(equipoControl) === eqB)) ? 'en-turno' : ''}" style="--color:${COLORES[eqB % COLORES.length]}">${esc(nombreEq(eqB))}</span>
        ${equipos.length > 2 ? `<button type="button" class="btn btn-fantasma c100-mini" id="c100-rotar">${icono('shuffle')}Cambiar equipos</button>` : ''}
      </div>` : '';

    // Banner de fase
    let bannerHtml = '';
    if (fase === 'mano') {
      bannerHtml = `<div class="c100-banner mano">${icono('zap')}<span>Mano a mano — responde <strong>${esc(nombreEq(turnoMano))}</strong></span></div>`;
    } else if (fase === 'decidir') {
      bannerHtml = `<div class="c100-banner decidir">${icono('target')}<span><strong>${esc(nombreEq(equipoControl))}</strong> ganó el mano a mano — ¿Juega o Pasa?</span></div>`;
    } else if (fase === 'jugando') {
      bannerHtml = `<div class="c100-banner jugando">${icono('mic')}<span>Turno de <strong>${esc(nombreEq(equipoControl))}</strong></span></div>`;
    } else if (fase === 'robo') {
      const ladron = otroEq(equipoControl);
      bannerHtml = `<div class="c100-banner robo">${icono('siren')}<span>¡Oportunidad de robo! — responde <strong>${esc(nombreEq(ladron))}</strong> por ${pozoTotal()} pts</span></div>`;
    } else if (fase === 'fin_ronda') {
      bannerHtml = `<div class="c100-banner fin">${icono('trophy')}<span>${esc(motivoFin)}</span></div>`;
    }

    // Zona de interacción según la fase
    let controlesHtml = '';
    if (fase === 'mano' || fase === 'jugando' || fase === 'robo') {
      const placeholder = fase === 'robo'
        ? `Respuesta de robo de ${nombreEq(otroEq(equipoControl))}…`
        : `Escribí la respuesta de ${nombreEq(fase === 'mano' ? turnoMano : equipoControl)} y apretá Enter…`;

      controlesHtml = `
        <form class="c100-form" id="c100-form" autocomplete="off">
          <input id="c100-input" class="c100-input" placeholder="${esc(placeholder)}" autocomplete="off">
          <button type="submit" class="btn btn-oro">${icono('send')}Probar</button>
        </form>`;
    } else if (fase === 'decidir') {
      controlesHtml = `
        <div class="acciones">
          <button class="btn btn-oro" id="c100-jugar">${icono('play')}Jugar (${esc(nombreEq(equipoControl))})</button>
          <button class="btn btn-sec" id="c100-pasar">${icono('skip-forward')}Pasar a ${esc(nombreEq(otroEq(equipoControl)))}</button>
        </div>`;
    } else if (fase === 'fin_ronda') {
      const faltan = reveladas.size < p.respuestas.length;
      controlesHtml = `
        <div class="acciones">
          ${faltan ? `<button class="btn btn-fantasma" id="c100-ver-faltantes">${icono('eye')}Revelar las que faltaban</button>` : ''}
          <button class="btn btn-oro" id="c100-siguiente">Siguiente ronda (Ronda ${rondaNum + 1}${MULTIPLICADORES[Math.min(rondaNum, MULTIPLICADORES.length - 1)] > 1 ? ' · x' + MULTIPLICADORES[Math.min(rondaNum, MULTIPLICADORES.length - 1)] : ''})${icono('chevron-right')}</button>
          ${rondaNum >= 4 ? `<button class="btn btn-sec" id="c100-dr">${icono('zap')}Jugar Dinero Rápido</button>` : ''}
        </div>`;
    }

    cont.innerHTML = `
      <div class="c100-header">
        <div class="c100-meta-izq">
          <span class="badge-ronda">${icono('flag')}Ronda ${rondaNum}</span>
          ${mult > 1 ? `<span class="badge-mult">${icono('flame')}x${mult} ${mult === 2 ? 'doble' : 'triple'}</span>` : ''}
        </div>
        <div class="c100-pozo">
          <span class="c100-pozo-label">POZO</span>
          <span class="c100-pozo-num">${pozoTotal()}</span>
        </div>
        <div class="c100-meta-der">
          ${faseConTiempo() ? `<div class="c100-reloj-caja" title="2 minutos por respuesta"><span class="c100-reloj ${relojSeg > 0 && relojSeg <= 5 ? 'urgente' : ''}" id="c100-reloj">${formatoTiempo(relojSeg)}</span><span class="c100-reloj-leyenda">por respuesta</span></div>` : ''}
          <button type="button" class="btn btn-fantasma c100-mini" id="c100-sonido" title="Sonido">${icono(Sonido100.silenciado ? 'volume-x' : 'volume-2')}</button>
          <button type="button" class="btn btn-fantasma c100-mini" id="c100-ir-dr" title="Ir directo a Dinero Rápido">${icono('zap')}Final</button>
        </div>
      </div>

      ${enfrentamientoHtml}
      ${bannerHtml}

      <p class="c100-encuesta">${icono('users')}Encuestamos a 100 argentinos<span>·</span>${totalRes} respuestas en el tablero</p>
      <h2 class="pregunta c100-pregunta">${esc(p.pregunta)}</h2>

      <div class="errores">
        ${[0, 1, 2].map(n => `<span class="x ${n < errores ? 'on' : ''}">${icono('x')}</span>`).join('')}
      </div>

      ${mensajeEstado ? `<p class="c100-estado">${esc(mensajeEstado)}</p>` : ''}

      ${controlesHtml}

      <div class="c100-tablero">
        <div class="c100-col">${colIzq.map(tarjetaHtml).join('')}</div>
        <div class="c100-col">${colDer.map(tarjetaHtml).join('')}</div>
      </div>

      ${intentosFallidos.length ? `
        <div class="c100-fallos">
          <span>No estaban:</span>
          ${intentosFallidos.map(f => `<span class="chip-fallo">${esc(f)}</span>`).join('')}
        </div>` : ''}

      <div class="acciones c100-footer">
        ${fase === 'mano' ? `<button type="button" class="btn btn-fantasma c100-mini" id="c100-saltar-mano">${icono('skip-forward')}Saltar mano a mano (juega ${esc(nombreEq(turnoMano))})</button>` : ''}
        <button type="button" class="btn btn-fantasma c100-mini" id="c100-modo-conductor">${icono(modoConductor ? 'lock-open' : 'lock')}${modoConductor ? 'Modo conductor: ON (clic revela)' : 'Modo conductor: OFF'}</button>
        <button type="button" class="btn btn-fantasma c100-mini" id="c100-cambiar-preg">${icono('refresh-cw')}Otra pregunta</button>
        <button type="button" class="btn ${Microfono.activo ? 'btn-sec' : 'btn-fantasma'} c100-mini" id="c100-mic">${icono(Microfono.activo ? 'mic' : 'mic-off')}Micrófono: ${Microfono.activo ? 'ON' : 'OFF'}</button>
      </div>`;

    // --- Eventos ---
    const form = cont.querySelector('#c100-form');
    if (form) {
      form.onsubmit = e => {
        e.preventDefault();
        const inp = cont.querySelector('#c100-input');
        const val = inp.value;
        inp.value = '';
        procesarRespuesta(val);
      };
    }

    const btnJugar = cont.querySelector('#c100-jugar');
    if (btnJugar) {
      btnJugar.onclick = () => { AutoAvance.cancelar(); jugarRonda(); };
    }

    const btnPasar = cont.querySelector('#c100-pasar');
    if (btnPasar) {
      btnPasar.onclick = () => { AutoAvance.cancelar(); pasarRonda(); };
    }

    const btnVerFaltantes = cont.querySelector('#c100-ver-faltantes');
    if (btnVerFaltantes) {
      btnVerFaltantes.onclick = () => {
        p.respuestas.forEach((_, k) => reveladas.add(k));
        render();
      };
    }

    const btnSig = cont.querySelector('#c100-siguiente');
    if (btnSig) btnSig.onclick = () => { AutoAvance.cancelar(); nuevaRonda(true); };

    const btnDr = cont.querySelector('#c100-dr');
    if (btnDr) btnDr.onclick = () => { AutoAvance.cancelar(); irAlDineroRapido(); };

    cont.querySelector('#c100-ir-dr').onclick = () => { AutoAvance.cancelar(); irAlDineroRapido(); };

    cont.querySelector('#c100-sonido').onclick = () => {
      Sonido100.alternar();
      render();
    };

    const btnSaltar = cont.querySelector('#c100-saltar-mano');
    if (btnSaltar) {
      btnSaltar.onclick = () => {
        equipoControl = turnoMano;
        fase = 'jugando';
        mensajeEstado = `Arranca jugando ${nombreEq(equipoControl)}. 2 minutos por respuesta.`;
        continuarTurno();
      };
    }

    cont.querySelector('#c100-modo-conductor').onclick = () => {
      modoConductor = !modoConductor;
      render();
    };

    cont.querySelector('#c100-cambiar-preg').onclick = () => nuevaRonda(false);
    cont.querySelector('#c100-mic').onclick = alternarMicrofono;

    const btnRotar = cont.querySelector('#c100-rotar');
    if (btnRotar) {
      btnRotar.onclick = () => {
        eqA = (eqA + 1) % equipos.length;
        eqB = (eqA + 1) % equipos.length;
        nuevaRonda(false);
      };
    }

    // En modo conductor, clic en una tarjeta oculta la revela manualmente
    if (modoConductor) {
      cont.querySelectorAll('.c100-card').forEach(btn => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.idx);
          if (reveladas.has(idx)) return;
          if (fase === 'robo') {
            revelarTarjeta(idx);
            const ladron = otroEq(equipoControl);
            cerrarRonda(ladron, `¡Robo exitoso! ${nombreEq(ladron)} acertó “${p.respuestas[idx].texto}” y se llevó ${pozoTotal()} pts.`);
            return;
          }
          revelarTarjeta(idx);
          Sonido100.acierto();
          if (fase === 'jugando' && reveladas.size === p.respuestas.length) {
            cerrarRonda(equipoControl, `¡Tablero completo! ${nombreEq(equipoControl)} se lleva el pozo.`);
            return;
          }
          render();
          if (faseConTiempo()) empezarReloj();
        };
      });
    }
  }

  nuevaRonda(false);
}
