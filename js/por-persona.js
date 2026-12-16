// ===================================================
//  JUEGOS POR PERSONA
//  Rosco, siluetas y orden de turnos para cada participante.
//  Cada uno tiene lo suyo, según lo que sabe: no es lo mismo Lucía (8 años)
//  que Gatu (51). Nadie repite respuestas de otro, así que mirar el turno
//  de los demás no ayuda.
// ===================================================

// Nivel de cada uno (se muestra en pantalla y define qué tan difícil es).
// Edades conocidas: Lucía 8, Gatu 51. El resto, por lo que cuenta el elenco.
const NIVEL_PERSONA = {
  lucia: 'Nivel chicos',
  sofia: 'Nivel joven',
  dylan: 'Nivel joven',
  camila: 'Nivel grandes',
  erika: 'Nivel grandes',
  angelica: 'Nivel grandes',
  sebastian: 'Nivel experto',
  gaston: 'Nivel experto',
};

// Orden de turnos: uno de un equipo, después uno del otro, hasta que pasen todos.
// Empieza quien salió en la presentación y siguen alternando equipos.
// Si un equipo tiene más gente, los que sobran juegan al final.
function ordenPorEquipos(primeroId) {
  const elenco = typeof ELENCO !== 'undefined' ? ELENCO : [];
  const pool = typeof poolArranque === 'function' ? poolArranque() : elenco;
  const ids = pool.map(p => p.id);
  if (!ids.length) return [];
  const eqDe = id => (typeof equipoDe === 'function' ? equipoDe(id) : -1);
  const grupos = new Map();
  mezclar(ids).forEach(id => {
    const eq = eqDe(id);
    if (!grupos.has(eq)) grupos.set(eq, []);
    grupos.get(eq).push(id);
  });
  const primero = primeroId && ids.includes(primeroId) ? primeroId : null;
  if (primero) {
    const g = grupos.get(eqDe(primero));
    g.splice(g.indexOf(primero), 1);
    g.unshift(primero);
  }
  // Los equipos de verdad se alternan; los que siguen en la bolsa van al final.
  let equiposOrden = [...grupos.keys()].filter(k => k >= 0).sort((a, b) => a - b);
  if (primero && eqDe(primero) >= 0) {
    const e = eqDe(primero);
    equiposOrden = [e, ...equiposOrden.filter(k => k !== e)];
  }
  const orden = [];
  let quedan = true;
  while (quedan) {
    quedan = false;
    equiposOrden.forEach(eq => {
      const g = grupos.get(eq);
      if (g.length) { orden.push(g.shift()); quedan = true; }
    });
  }
  const sinEquipo = grupos.get(-1) || [];
  if (primero && eqDe(primero) < 0) return [...sinEquipo, ...orden];
  return [...orden, ...sinEquipo];
}

function nombrePersona(id) {
  return (typeof ELENCO !== 'undefined' && ELENCO.find(p => p.id === id)?.nombre) || id;
}

// ---------- Roscos ----------
// [letra, definición, respuesta, tipo, alias]  tipo: 'empieza' | 'contiene'
const ROSCOS_POR_PERSONA = {
  // Lucía, 8 años: animales, comida y cosas de todos los días
  lucia: [
    ['A', 'Lo que tomamos cuando tenemos sed', 'AGUA', 'empieza', ['agüita', 'un vaso de agua']],
    ['B', 'Animal enorme que vive en el mar y tira agua por arriba de la cabeza', 'BALLENA', 'empieza', ['ballenas']],
    ['C', 'Animal que salta y tiene orejas muy largas', 'CONEJO', 'empieza', ['conejito', 'conejos']],
    ['D', 'Animal gigante que vivió hace muchísimo tiempo. El T-Rex era uno', 'DINOSAURIO', 'empieza', ['dinosaurios', 'dino']],
    ['E', 'Animal gris enorme con una trompa larga', 'ELEFANTE', 'empieza', ['elefantes', 'elefantito']],
    ['F', 'Fruta roja y chiquita con semillitas por afuera', 'FRUTILLA', 'empieza', ['frutillas', 'fresa', 'frutillita']],
    ['G', 'Animal que hace miau', 'GATO', 'empieza', ['gatito', 'gata', 'michi']],
    ['H', 'Postre frío que se come en cucurucho', 'HELADO', 'empieza', ['helados', 'heladito']],
    ['I', 'Casita redonda hecha con bloques de hielo', 'IGLÚ', 'empieza', ['iglu', 'iglues']],
    ['J', 'Animal con el cuello larguísimo', 'JIRAFA', 'empieza', ['jirafas']],
    ['L', 'El rey de la selva, tiene melena', 'LEÓN', 'empieza', ['leon', 'leones']],
    ['M', 'Insecto de colores que vuela de flor en flor', 'MARIPOSA', 'empieza', ['mariposas']],
    ['N', 'Cae del cielo, es blanca y muy fría', 'NIEVE', 'empieza', []],
    ['Ñ', 'Así se le dice a una chica chiquita, como vos', 'NIÑA', 'contiene', ['niño', 'niños', 'niñas']],
    ['O', 'Animal grande y peludo al que le encanta la miel', 'OSO', 'empieza', ['osito', 'osos']],
    ['P', 'Ave que no vuela, vive en el hielo y camina como si tuviera traje', 'PINGÜINO', 'empieza', ['pinguino', 'pingüinos', 'pinguinos']],
    ['Q', 'Comida amarilla que a veces tiene agujeritos', 'QUESO', 'empieza', ['quesito']],
    ['R', 'Animalito gris al que le encanta el queso', 'RATÓN', 'empieza', ['raton', 'ratoncito', 'ratones']],
    ['S', 'Brilla en el cielo de día y nos da calor', 'SOL', 'empieza', ['el sol']],
    ['T', 'Animal que camina despacito y lleva su casa en la espalda', 'TORTUGA', 'empieza', ['tortugas', 'tortuguita']],
    ['U', 'Caballo de los cuentos con un cuerno en la frente', 'UNICORNIO', 'empieza', ['unicornios']],
    ['V', 'Animal de la granja que nos da la leche', 'VACA', 'empieza', ['vacas', 'vaquita']],
    ['Y', 'Lugar con arena y mar adonde vamos en vacaciones', 'PLAYA', 'contiene', ['la playa']],
    ['Z', 'Verdura naranja que les encanta a los conejos', 'ZANAHORIA', 'empieza', ['zanahorias']],
  ],

  // Sofía: música, instrumentos y lo que se escucha y se mira hoy
  sofia: [
    ['A', 'Instrumento con fuelle y teclas que se abre y se cierra', 'ACORDEÓN', 'empieza', ['acordeon']],
    ['B', 'Instrumento de tambores y platillos que marca el ritmo de la banda', 'BATERÍA', 'empieza', ['bateria']],
    ['C', 'Signo que va al principio del pentagrama: la ___ de sol', 'CLAVE', 'empieza', ['clave de sol']],
    ['D', 'Empresa de dibujos y películas del ratón Mickey', 'DISNEY', 'empieza', ['disni', 'disney plus']],
    ['E', 'Lugar donde se para el artista en un recital', 'ESCENARIO', 'empieza', ['escenarios', 'el escenario']],
    ['F', 'Instrumento de viento que muchos aprenden a tocar en la escuela', 'FLAUTA', 'empieza', ['flauta dulce', 'flautas']],
    ['G', 'El premio más importante de la música, se entrega en Estados Unidos', 'GRAMMY', 'empieza', ['grami', 'gramy', 'los grammy', 'grammys']],
    ['H', 'Nombre del mago Potter', 'HARRY', 'empieza', ['harry potter', 'jari', 'hari']],
    ['I', 'Idioma en el que cantan Taylor Swift y Ed Sheeran', 'INGLÉS', 'empieza', ['ingles']],
    ['J', 'Día de la semana que viene después del miércoles', 'JUEVES', 'empieza', []],
    ['L', 'Cantante argentina de apellido Espósito, coach de La Voz', 'LALI', 'empieza', ['lali esposito']],
    ['M', 'Capitán de la Selección campeona del mundo en Qatar', 'MESSI', 'empieza', ['lionel messi', 'leo messi', 'mesi']],
    ['N', 'Plataforma para mirar series y películas', 'NETFLIX', 'empieza', ['netflis', 'netflics']],
    ['Ñ', 'Lo que tenemos a la noche cuando ya es hora de dormir', 'SUEÑO', 'contiene', ['sueno', 'sueños']],
    ['O', 'Muchos músicos tocando juntos con un director', 'ORQUESTA', 'empieza', ['orquestas', 'una orquesta']],
    ['P', 'Ciudad de la Torre Eiffel', 'PARÍS', 'empieza', ['paris']],
    ['Q', 'Deporte que se hace en la nieve con dos tablas largas', 'ESQUÍ', 'contiene', ['esqui', 'esquiar']],
    ['R', 'Género musical de Bad Bunny y Daddy Yankee', 'REGGAETÓN', 'empieza', ['regueton', 'reggaeton', 'reguetón']],
    ['S', 'Instrumento de viento dorado, típico del jazz', 'SAXOFÓN', 'empieza', ['saxofon', 'saxo']],
    ['T', 'Instrumento eléctrico con teclas blancas y negras', 'TECLADO', 'empieza', ['teclados']],
    ['U', 'Guitarrita hawaiana de cuatro cuerdas', 'UKELELE', 'empieza', ['ukulele', 'ukelele']],
    ['V', 'Lo que subimos para escuchar más fuerte', 'VOLUMEN', 'empieza', ['el volumen']],
    ['Y', 'Página para ver videos de todo el mundo', 'YOUTUBE', 'empieza', ['yutub', 'you tube', 'yutube']],
    ['Z', 'Calzado que se usa para hacer deporte', 'ZAPATILLAS', 'empieza', ['zapatilla', 'zapas']],
  ],

  // Dylan: deportes y gimnasio
  dylan: [
    ['A', 'Ejercicio que se hace acostado para marcar la panza', 'ABDOMINALES', 'empieza', ['abdominal', 'abdominales']],
    ['B', 'Club de la Bombonera', 'BOCA JUNIORS', 'empieza', ['boca', 'boca juniors']],
    ['C', 'Lo que se pone el jugador, con el número en la espalda', 'CAMISETA', 'empieza', ['camisetas', 'la camiseta']],
    ['D', 'Jugador que está más cerca del arco rival y hace los goles', 'DELANTERO', 'empieza', ['delanteros', 'el delantero']],
    ['E', 'El que dirige a un equipo y arma la táctica', 'ENTRENADOR', 'empieza', ['entrenadores', 'tecnico', 'director tecnico', 'dt']],
    ['F', 'Deporte de once contra once con pelota y arcos', 'FÚTBOL', 'empieza', ['futbol']],
    ['G', 'Lo que grita la hinchada cuando la pelota entra', 'GOL', 'empieza', ['goles', 'golazo']],
    ['H', 'Los que alientan desde la tribuna', 'HINCHADA', 'empieza', ['hinchas', 'la hinchada']],
    ['I', 'País donde se inventó el fútbol', 'INGLATERRA', 'empieza', []],
    ['J', 'Arte marcial japonés de agarres y caídas', 'JUDO', 'empieza', []],
    ['L', 'Nombre de pila de Messi', 'LIONEL', 'empieza', ['leo', 'lionel']],
    ['M', 'Campeonato de selecciones que se juega cada cuatro años', 'MUNDIAL', 'empieza', ['el mundial', 'copa del mundo']],
    ['N', 'Deporte que se practica en la pileta', 'NATACIÓN', 'empieza', ['natacion', 'nadar']],
    ['Ñ', 'Parte del día en la que se va a entrenar temprano', 'MAÑANA', 'contiene', ['manana', 'la mañana']],
    ['O', 'Estación del año en la que se caen las hojas', 'OTOÑO', 'empieza', ['otono']],
    ['P', 'Lo que se levanta en el gimnasio', 'PESAS', 'empieza', ['pesa', 'las pesas', 'mancuernas']],
    ['Q', 'Se usa para jugar al tenis', 'RAQUETA', 'contiene', ['raquetas']],
    ['R', 'Club que juega de local en el Monumental', 'RIVER PLATE', 'empieza', ['river', 'river plate']],
    ['S', 'Ejercicio de piernas en el que se baja la cola como para sentarse', 'SENTADILLA', 'empieza', ['sentadillas']],
    ['T', 'El árbitro la saca amarilla o roja', 'TARJETA', 'empieza', ['tarjetas', 'tarjeta roja', 'tarjeta amarilla']],
    ['U', 'País vecino que ganó el primer Mundial, en 1930', 'URUGUAY', 'empieza', []],
    ['V', 'Deporte con red en el que la pelota se golpea con las manos', 'VÓLEY', 'empieza', ['voley', 'voleibol', 'vóleibol', 'voli']],
    ['Y', 'Ejercicio de posturas, estiramiento y respiración', 'YOGA', 'empieza', []],
    ['Z', 'Jugador que le pega con la pierna izquierda', 'ZURDO', 'empieza', ['zurda', 'zurdos']],
  ],

  // Camila: cosas de la casa, la ciudad y el canto
  camila: [
    ['A', 'Juego de tablero con rey, reina, alfiles y caballos', 'AJEDREZ', 'empieza', []],
    ['B', 'Danza clásica con zapatillas de punta y tutú', 'BALLET', 'empieza', ['balet', 'bale']],
    ['C', 'Órgano que late en el pecho', 'CORAZÓN', 'empieza', ['corazon']],
    ['D', 'El último día del fin de semana', 'DOMINGO', 'empieza', ['domingos']],
    ['E', 'Donde nos miramos antes de salir', 'ESPEJO', 'empieza', ['espejos']],
    ['F', 'Negocio donde se compran remedios', 'FARMACIA', 'empieza', ['farmacias']],
    ['G', 'Insecto que canta de noche en el verano', 'GRILLO', 'empieza', ['grillos']],
    ['H', 'Insecto chiquito que trabaja en fila y lleva hojas', 'HORMIGA', 'empieza', ['hormigas']],
    ['I', 'Pedazo de tierra rodeado de agua por todos lados', 'ISLA', 'empieza', ['islas']],
    ['J', 'Parte de la casa con pasto, plantas y flores', 'JARDÍN', 'empieza', ['jardin']],
    ['L', 'Sirve para escribir y se borra con goma', 'LÁPIZ', 'empieza', ['lapiz', 'lapices']],
    ['M', 'Aparato para cantar y que se escuche fuerte', 'MICRÓFONO', 'empieza', ['microfono', 'micro']],
    ['N', 'Fruta que también es un color', 'NARANJA', 'empieza', ['naranjas']],
    ['Ñ', 'Es más alta que una colina; el Aconcagua es una', 'MONTAÑA', 'contiene', ['montana', 'montañas']],
    ['O', 'Recipiente donde se cocina el guiso', 'OLLA', 'empieza', ['ollas', 'cacerola']],
    ['P', 'Lugar donde se corta y se peina el pelo', 'PELUQUERÍA', 'empieza', ['peluqueria', 'peluquero']],
    ['Q', 'Años que cumplen las chicas en la fiesta con vals', 'QUINCE', 'empieza', ['15', 'quince años', 'los quince']],
    ['R', 'Flor con espinas, roja, la del día de los enamorados', 'ROSA', 'empieza', ['rosas']],
    ['S', 'Mueble para sentarse; en La Voz giran', 'SILLA', 'empieza', ['sillas', 'sillon']],
    ['T', 'Sirve para cortar papel o tela', 'TIJERA', 'empieza', ['tijeras']],
    ['U', 'Donde se estudia una carrera después de la secundaria', 'UNIVERSIDAD', 'empieza', ['facultad', 'la facu', 'facu']],
    ['V', 'Por donde entra la luz a una habitación', 'VENTANA', 'empieza', ['ventanas']],
    ['Y', 'Luz que cae del cielo en una tormenta', 'RAYO', 'contiene', ['rayos', 'relampago']],
    ['Z', 'Lugar donde se visitan leones, jirafas y monos', 'ZOOLÓGICO', 'empieza', ['zoologico', 'zoo']],
  ],

  // Erika: tele, viajes y cosas de todos los días
  erika: [
    ['A', 'Continente donde vivimos', 'AMÉRICA', 'empieza', ['america', 'sudamerica', 'america del sur']],
    ['B', 'Apellido de Darío, el conductor de 100 argentinos dicen', 'BARASSI', 'empieza', ['barasi', 'dario barassi']],
    ['C', 'Animal australiano que salta y lleva a su cría en una bolsa', 'CANGURO', 'empieza', ['canguros']],
    ['D', 'Lo que se guarda en el banco o se gasta', 'DINERO', 'empieza', ['plata']],
    ['E', 'Lugar donde se graba un programa de tele', 'ESTUDIO', 'empieza', ['estudio de television', 'estudio de tele']],
    ['F', 'Postre de huevo con caramelo, con dulce de leche o crema', 'FLAN', 'empieza', ['flancito']],
    ['G', 'Lugar donde se entrena con aparatos y pesas', 'GIMNASIO', 'empieza', ['gym', 'gimnasios']],
    ['H', 'Carne picada redonda dentro de un pan', 'HAMBURGUESA', 'empieza', ['hamburguesas', 'burger']],
    ['I', 'Red social de fotos y videos cortos', 'INSTAGRAM', 'empieza', ['insta']],
    ['J', 'Fiambre de cerdo que va en el sándwich con queso', 'JAMÓN', 'empieza', ['jamon']],
    ['L', 'Tiene páginas y se lee', 'LIBRO', 'empieza', ['libros']],
    ['M', 'Capital de España', 'MADRID', 'empieza', []],
    ['N', 'Ciudad de los rascacielos y de la Estatua de la Libertad', 'NUEVA YORK', 'empieza', ['new york', 'nueva york', 'ny']],
    ['Ñ', 'Se festeja una vez por año, con torta y velitas', 'CUMPLEAÑOS', 'contiene', ['cumpleanos', 'cumple']],
    ['O', 'Juegos que se hacen cada cuatro años con atletas de todo el mundo', 'OLÍMPICOS', 'empieza', ['olimpicos', 'juegos olimpicos', 'olimpiadas']],
    ['P', 'Se abre cuando llueve', 'PARAGUAS', 'empieza', ['paraguas', 'sombrilla']],
    ['Q', 'Lugar lleno de árboles', 'BOSQUE', 'contiene', ['bosques']],
    ['R', 'Se lleva en la muñeca y marca la hora', 'RELOJ', 'empieza', ['relojes']],
    ['S', 'Día que viene antes del domingo', 'SÁBADO', 'empieza', ['sabado']],
    ['T', 'Pez enorme con dientes filosos de una película de Spielberg', 'TIBURÓN', 'empieza', ['tiburon', 'tiburones']],
    ['U', 'Número que va antes del dos', 'UNO', 'empieza', ['1']],
    ['V', 'Estación del año en la que cae la Navidad en Argentina', 'VERANO', 'empieza', []],
    ['Y', 'El día anterior a hoy', 'AYER', 'contiene', []],
    ['Z', 'Animal astuto de los cuentos, con la cola peluda', 'ZORRO', 'empieza', ['zorros', 'zorrito']],
  ],

  // Angie: la mesa, la casa y las costumbres de siempre
  angelica: [
    ['A', 'Carne a la parrilla de los domingos', 'ASADO', 'empieza', ['asadito']],
    ['B', 'Capital de la Argentina', 'BUENOS AIRES', 'empieza', ['capital federal', 'caba']],
    ['C', 'Bebida negra y caliente de la mañana', 'CAFÉ', 'empieza', ['cafe', 'cafecito']],
    ['D', 'Va en los alfajores y en los panqueques, y es bien argentino', 'DULCE DE LECHE', 'empieza', ['dulce de leche']],
    ['E', 'Se usa para barrer el piso', 'ESCOBA', 'empieza', ['escobas']],
    ['F', 'Se hacen con salsa los domingos en lo de la nona', 'FIDEOS', 'empieza', ['fideo', 'tallarines', 'pasta', 'ñoquis']],
    ['G', 'Maní con azúcar que se vende en la calle en un cucurucho', 'GARRAPIÑADA', 'empieza', ['garrapinada', 'garrapiñadas']],
    ['H', 'Lo que pone la gallina', 'HUEVO', 'empieza', ['huevos']],
    ['I', 'Lugar donde se va a misa', 'IGLESIA', 'empieza', ['iglesias', 'capilla']],
    ['J', 'Se usa para lavarse las manos', 'JABÓN', 'empieza', ['jabon']],
    ['L', 'Brilla de noche en el cielo, a veces llena', 'LUNA', 'empieza', ['la luna']],
    ['M', 'Infusión argentina que se toma con bombilla', 'MATE', 'empieza', ['mates', 'matecito']],
    ['N', 'Así se le dice a la abuela, como en italiano', 'NONA', 'empieza', ['nonna', 'la nona']],
    ['Ñ', 'Lo que se festeja el 31 a la medianoche', 'AÑO NUEVO', 'contiene', ['ano nuevo', 'año nuevo']],
    ['O', 'Animal del que sale la lana', 'OVEJA', 'empieza', ['ovejas']],
    ['P', 'Masa redonda con salsa y muzzarella', 'PIZZA', 'empieza', ['pizza', 'pizzas', 'piza']],
    ['Q', 'Juego de números de la suerte que se juega en la agencia', 'QUINIELA', 'empieza', ['quinielas']],
    ['R', 'Ciudad del Monumento a la Bandera', 'ROSARIO', 'empieza', []],
    ['S', 'Botella de soda con gatillo', 'SIFÓN', 'empieza', ['sifon']],
    ['T', 'Historia de amor en la tele que se mira capítulo por capítulo', 'TELENOVELA', 'empieza', ['novela', 'telenovelas']],
    ['U', 'Se pintan en las manos con esmalte', 'UÑAS', 'empieza', ['unas', 'uña']],
    ['V', 'Bebida de uva, tinto o blanco', 'VINO', 'empieza', ['vinito', 'vino tinto']],
    ['Y', 'Lo que se pone en el mate', 'YERBA', 'empieza', ['yerba mate']],
    ['Z', 'Calabaza grande que se come al horno o en puré', 'ZAPALLO', 'empieza', ['zapallos', 'calabaza']],
  ],

  // Sebastián: cultura general difícil
  sebastian: [
    ['A', 'Capital de Grecia', 'ATENAS', 'empieza', []],
    ['B', 'Capital de Brasil', 'BRASILIA', 'empieza', []],
    ['C', 'Dióxido de ___: el gas que exhalamos', 'CARBONO', 'empieza', ['dioxido de carbono']],
    ['D', 'Pintor surrealista de los relojes derretidos', 'DALÍ', 'empieza', ['dali', 'salvador dali']],
    ['E', 'La montaña más alta del mundo', 'EVEREST', 'empieza', ['monte everest']],
    ['F', 'Ciencia que estudia la materia, la energía y el movimiento', 'FÍSICA', 'empieza', ['fisica']],
    ['G', 'Científico italiano que defendió que la Tierra gira alrededor del Sol', 'GALILEO', 'empieza', ['galileo galilei']],
    ['H', 'El primer elemento de la tabla periódica, el más liviano', 'HIDRÓGENO', 'empieza', ['hidrogeno']],
    ['I', 'País con forma de bota', 'ITALIA', 'empieza', []],
    ['J', 'El planeta más grande del sistema solar', 'JÚPITER', 'empieza', ['jupiter']],
    ['L', 'Capital de Perú', 'LIMA', 'empieza', []],
    ['M', 'El planeta rojo', 'MARTE', 'empieza', []],
    ['N', 'Emperador francés derrotado en Waterloo', 'NAPOLEÓN', 'empieza', ['napoleon', 'napoleon bonaparte']],
    ['Ñ', 'Ave corredora de la llanura, pariente del avestruz', 'ÑANDÚ', 'empieza', ['nandu', 'ñandu', 'ñandúes']],
    ['O', 'Gas que respiramos para vivir', 'OXÍGENO', 'empieza', ['oxigeno']],
    ['P', 'Figura geométrica de cinco lados', 'PENTÁGONO', 'empieza', ['pentagono']],
    ['Q', 'Ciencia que estudia las sustancias y sus reacciones', 'QUÍMICA', 'empieza', ['quimica']],
    ['R', 'El país más grande del mundo', 'RUSIA', 'empieza', []],
    ['S', 'Libertador que cruzó los Andes', 'SAN MARTÍN', 'empieza', ['san martin', 'jose de san martin']],
    ['T', 'Barco que se hundió en 1912 después de chocar un iceberg', 'TITANIC', 'empieza', ['el titanic', 'titanik']],
    ['U', 'País cuya capital es Kiev', 'UCRANIA', 'empieza', []],
    ['V', 'Pintor holandés de «Los girasoles», se cortó una oreja', 'VAN GOGH', 'empieza', ['van gog', 'van go', 'vangog', 'vincent van gogh']],
    ['Y', 'Civilización antigua de Chichén Itzá y su calendario', 'MAYAS', 'contiene', ['maya', 'los mayas']],
    ['Z', 'Los signos del ___ son Aries, Tauro, Leo...', 'ZODÍACO', 'empieza', ['zodiaco']],
  ],

  // Gatu, 51: música y rock nacional
  gaston: [
    ['A', 'Grupo sueco de «Mamma Mia» y «Dancing Queen»', 'ABBA', 'empieza', ['aba']],
    ['B', 'Instrumento de cuatro cuerdas graves que va con la batería', 'BAJO', 'empieza', ['bajo electrico']],
    ['C', 'Autor de «Demoliendo hoteles», de Sui Generis y Serú Girán', 'CHARLY GARCÍA', 'empieza', ['charly', 'charly garcia', 'charli garcia']],
    ['D', 'Juego de fichas con puntitos que se arma sobre la mesa', 'DOMINÓ', 'empieza', ['domino']],
    ['E', 'Banda de Mendoza de «Lamento boliviano»', 'ENANITOS VERDES', 'empieza', ['los enanitos verdes', 'enanitos']],
    ['F', 'Nombre del rosarino de «El amor después del amor»', 'FITO', 'empieza', ['fito paez', 'fito páez']],
    ['G', 'Nombre de pila de Cerati', 'GUSTAVO', 'empieza', ['gustavo cerati']],
    ['H', 'Canción patria que se canta en los actos', 'HIMNO', 'empieza', ['himno nacional']],
    ['I', 'Apodo de Carlos Solari, el de los Redondos', 'INDIO', 'empieza', ['el indio', 'indio solari']],
    ['J', 'Nombre del uruguayo que ganó el Oscar con «Al otro lado del río»', 'JORGE DREXLER', 'empieza', ['jorge', 'drexler', 'jorge drexler']],
    ['L', 'Nombre de pila del Flaco Spinetta', 'LUIS ALBERTO', 'empieza', ['luis', 'luis alberto spinetta']],
    ['M', 'Dúo de Ale Sergi y Juliana Gattas', 'MIRANDA', 'empieza', ['miranda!']],
    ['N', 'Do, re, mi, fa, sol, la y si', 'NOTAS', 'empieza', ['notas musicales', 'nota']],
    ['Ñ', 'País del flamenco y de Joaquín Sabina', 'ESPAÑA', 'contiene', ['espana']],
    ['O', 'Lo que tiene fino un buen músico', 'OÍDO', 'empieza', ['oido', 'oidos']],
    ['P', 'Instrumento de teclas que tocaba Charly', 'PIANO', 'empieza', ['pianos']],
    ['Q', 'La banda de Freddie Mercury', 'QUEEN', 'empieza', ['quin', 'kuin', 'kin']],
    ['R', 'Patricio Rey y sus ___ de Ricota', 'REDONDITOS', 'empieza', ['redondos', 'los redondos']],
    ['S', 'Banda de Cerati, Bosio y Alberti', 'SODA STEREO', 'empieza', ['soda', 'soda stereo']],
    ['T', 'La música del dos por cuatro con bandoneón', 'TANGO', 'empieza', ['tangos']],
    ['U', 'Banda irlandesa de Bono', 'U2', 'empieza', ['u dos', 'u2', 'yu tu', 'iu tu']],
    ['V', 'Banda de Federico Moura', 'VIRUS', 'empieza', []],
    ['Y', 'Atahualpa ___, el gran folclorista', 'YUPANQUI', 'empieza', ['yupanki']],
    ['Z', 'Instrumento andino de cañas que se sopla', 'ZAMPOÑA', 'empieza', ['zampona']],
  ],
};

function roscoDe(id) {
  return ROSCOS_POR_PERSONA[id] || (typeof ROSCO !== 'undefined' ? ROSCO : []);
}

// ---------- Siluetas ----------
// Seis para cada uno: dos de 1 punto, dos de 2 y dos de 3 (las de 3 aparecen giradas,
// menos para Lucía). Ningún dibujo se repite entre personas.
const silPP = (icono, correcta, ...otras) => ({ icono, correcta, op: [correcta, ...otras] });

const SILUETAS_POR_PERSONA = {
  lucia: [
    silPP('🎅', 'Papá Noel', 'Duende', 'Mago', 'Cocinero'),
    silPP('⛄', 'Muñeco de nieve', 'Papá Noel', 'Pingüino', 'Oso polar'),
    silPP('🧸', 'Oso de peluche', 'Conejo', 'Perro', 'Muñeca'),
    silPP('🎁', 'Regalo', 'Caja fuerte', 'Torta', 'Valija'),
    silPP('🐧', 'Pingüino', 'Búho', 'Pato', 'Oso'),
    silPP('🦉', 'Búho', 'Pingüino', 'Gato', 'Murciélago'),
  ],
  sofia: [
    silPP('🦌', 'Reno', 'Caballo', 'Perro', 'Alce'),
    silPP('🎸', 'Guitarra', 'Violín', 'Raqueta', 'Banjo'),
    silPP('🎧', 'Auriculares', 'Herradura', 'Imán', 'Vincha'),
    silPP('🎤', 'Micrófono', 'Helado', 'Linterna', 'Antorcha'),
    silPP('🪅', 'Piñata', 'Caballo', 'Unicornio', 'Reno'),
    silPP('🥥', 'Coco', 'Bola navideña', 'Nuez', 'Pelota'),
  ],
  dylan: [
    silPP('⚽', 'Pelota de fútbol', 'Pelota de básquet', 'Globo', 'Naranja'),
    silPP('🏆', 'Copa', 'Florero', 'Corona', 'Vela'),
    silPP('🏋️', 'Levantador de pesas', 'Bailarín', 'Mozo', 'Malabarista'),
    silPP('🚲', 'Bicicleta', 'Moto', 'Patineta', 'Carretilla'),
    silPP('🦊', 'Zorro', 'Lobo', 'Perro', 'Gato'),
    silPP('🏈', 'Pelota de rugby', 'Pelota de fútbol', 'Limón', 'Papa'),
  ],
  camila: [
    silPP('❄️', 'Copo de nieve', 'Estrella', 'Flor', 'Telaraña'),
    silPP('👼', 'Ángel', 'Hada', 'Bebé', 'Duende'),
    silPP('🧁', 'Cupcake', 'Helado', 'Hongo', 'Vela'),
    silPP('🧤', 'Guantes', 'Medias', 'Hojas', 'Manoplas'),
    silPP('🎀', 'Moño', 'Mariposa', 'Caramelo', 'Corbata'),
    silPP('🥐', 'Medialuna', 'Luna', 'Banana', 'Bumerán'),
  ],
  erika: [
    silPP('🧦', 'Media navideña', 'Bota', 'Guante', 'Gorro'),
    silPP('🍾', 'Botella de sidra', 'Cohete', 'Vela', 'Copa'),
    silPP('🥂', 'Copas brindando', 'Campanas', 'Velas', 'Flores'),
    silPP('🍰', 'Porción de torta', 'Porción de pizza', 'Queso', 'Sándwich'),
    silPP('🥨', 'Pretzel', 'Moño', 'Nudo', 'Corazón'),
    silPP('🫙', 'Frasco', 'Botella', 'Vela en vaso', 'Farol'),
  ],
  angelica: [
    silPP('🔔', 'Campana', 'Copa', 'Lámpara', 'Gorro'),
    silPP('🕯️', 'Vela', 'Antorcha', 'Botella', 'Chimenea'),
    silPP('🧣', 'Bufanda', 'Serpiente', 'Cinturón', 'Lazo'),
    silPP('🍪', 'Galletita', 'Moneda', 'Reloj', 'Luna llena'),
    silPP('🫖', 'Tetera', 'Lámpara mágica', 'Regadera', 'Jarra'),
    silPP('🌰', 'Castaña', 'Bellota', 'Cebolla', 'Higo'),
  ],
  sebastian: [
    silPP('⭐', 'Estrella', 'Sol', 'Flor', 'Copo de nieve'),
    silPP('🛷', 'Trineo', 'Barco', 'Auto', 'Patín'),
    silPP('👑', 'Corona', 'Flor', 'Sombrero', 'Estrella'),
    silPP('🏠', 'Casa', 'Iglesia', 'Granero', 'Castillo'),
    silPP('🦪', 'Ostra', 'Almeja', 'Nuez', 'Piedra'),
    silPP('🦡', 'Tejón', 'Mapache', 'Zorro', 'Oso hormiguero'),
  ],
  gaston: [
    silPP('🎄', 'Árbol de Navidad', 'Pino sin adornos', 'Cactus', 'Montaña'),
    silPP('🎺', 'Trompeta', 'Megáfono', 'Linterna', 'Flauta'),
    silPP('🎻', 'Violín', 'Guitarra', 'Ukelele', 'Remo'),
    silPP('🪘', 'Tambor', 'Balde', 'Maceta', 'Taza'),
    silPP('🎷', 'Saxofón', 'Pipa', 'Trompeta', 'Tuba'),
    silPP('🪗', 'Acordeón', 'Fuelle', 'Persiana', 'Valija'),
  ],
};

// Las tres vueltas de siluetas: cada una vale más y en la última la sombra gira.
const VUELTAS_SILUETA = [
  { nombre: 'Muy fácil', puntos: 1, rotar: false },
  { nombre: 'Muy fácil', puntos: 1, rotar: false },
  { nombre: 'Fácil', puntos: 2, rotar: false },
  { nombre: 'Fácil', puntos: 2, rotar: false },
  { nombre: 'Difícil', puntos: 3, rotar: true },
  { nombre: 'Difícil', puntos: 3, rotar: true },
];

// Ronda de siluetas: vuelta por vuelta, cada persona en el orden de turnos.
function armarRondaSiluetas(orden) {
  const ronda = [];
  VUELTAS_SILUETA.forEach((vuelta, v) => {
    orden.forEach(id => {
      const lista = SILUETAS_POR_PERSONA[id];
      const s = lista && lista[v];
      if (!s) return;
      ronda.push({
        ...s, quien: id, nombre: nombrePersona(id), vuelta: v,
        nivel: vuelta.nombre, puntos: vuelta.puntos,
        rotar: vuelta.rotar && id !== 'lucia',
      });
    });
  });
  return ronda;
}
