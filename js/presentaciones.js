// ===================================================
//  PRESENTACIÓN ANIMADA DE CADA JUEGO
//  Apertura de programa + pasos animados de cómo se juega
//  + resumen (cómo se responde, tiempo, puntos) + "Empieza…"
//  con cuenta 3, 2, 1. Todo con CSS liviano (transform/opacity).
// ===================================================

// ---------- Piezas chicas para armar las escenas ----------
function pjPersona(id) {
  return (typeof ELENCO !== 'undefined' && ELENCO.find(p => p.id === id)) || null;
}

function pjCara(id, clase = '', estilo = '') {
  const p = pjPersona(id);
  const nombre = p ? p.nombre : id;
  const foto = p ? `<img src="${p.foto}" alt="" style="object-position:${p.foco}" decoding="async">` : `<i>${esc(String(nombre)[0] || '?')}</i>`;
  return `<span class="pj-cara ${clase}" style="${estilo}">${foto}<b>${esc(nombre)}</b></span>`;
}

// Globo de "se dice en voz alta"
function pjHabla(texto, d, pos, clase = '') {
  return `<span class="pj-habla a-pop ${clase}" style="--d:${d}s;${pos}">${icono('mic')}<span>“${esc(texto)}”</span></span>`;
}

// Toque en pantalla (onda + dedo)
function pjToque(d, pos) {
  return `<span class="pj-toque" style="--d:${d}s;${pos}"><i></i><i></i>${icono('pointer')}</span>`;
}

// Puntos que suben
function pjMas(texto, d, pos) {
  return `<span class="pj-mas a-sube" style="--d:${d}s;${pos}">${esc(texto)}</span>`;
}

function pjMaletin(num, clase = '', estilo = '') {
  return `<span class="pj-maletin ${clase}" style="${estilo}"><span class="pj-maletin-num">${num}</span></span>`;
}

const PJ_LETRAS_ROSCO = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V'];

function pjRosco(clases) {
  return PJ_LETRAS_ROSCO.map((l, i) => {
    const a = (i / PJ_LETRAS_ROSCO.length) * 2 * Math.PI;
    const x = 50 + 42 * Math.sin(a);
    const y = 50 - 42 * Math.cos(a);
    return `<span class="rs-letra ${clases[l] || ''}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%">${l}</span>`;
  }).join('');
}

const PJ_RONDA = ['camila', 'dylan', 'sofia', 'gaston', 'lucia', 'sebastian'];

// ---------- Escenas animadas (una por paso) ----------
const PJ_ILUSTRACIONES = {
  // ---------- Pasá el regalo ----------
  'regalo-ronda': () => `
    <div class="rg-ronda">
      ${PJ_RONDA.map((id, i) => `<span class="rg-pos" style="--i:${i}">${pjCara(id)}</span>`).join('')}
      <span class="rg-regalo rg-gira">${icono('gift')}</span>
    </div>
    <span class="rg-nota" style="--x:12%;--d:0s">${icono('eighth-notes')}</span>
    <span class="rg-nota" style="--x:84%;--d:0.9s">${icono('eighth-notes')}</span>
    <span class="rg-nota" style="--x:22%;--d:1.8s">${icono('eighth-notes')}</span>
    <span class="rg-nota" style="--x:76%;--d:2.6s">${icono('eighth-notes')}</span>`,

  'regalo-corte': () => `
    <div class="rg-ronda rg-quieta">
      ${PJ_RONDA.map((id, i) => `<span class="rg-pos ${i === 2 ? 'rg-le-toco' : 'rg-apagada'}" style="--i:${i}">${pjCara(id)}</span>`).join('')}
      <span class="rg-regalo rg-frena">${icono('gift')}</span>
    </div>
    <span class="rg-stop a-sello" style="--d:2.0s">${icono('volume-x')}¡Paró la música!</span>`,

  'regalo-prenda': () => `
    <div class="rg-prenda-izq a-pop" style="--d:0.1s">
      ${pjCara('sofia', 'pj-cara-xl pj-brilla')}
      <span class="rg-regalo-chico">${icono('gift')}</span>
    </div>
    <div class="rg-carta">
      <div class="rg-carta-in">
        <span class="rg-carta-frente">${icono('dices')}<b>Prenda</b></span>
        <span class="rg-carta-dorso"><small>Quien tiene el regalo debe:</small>Imitá a un reno</span>
      </div>
    </div>
    <div class="rg-botones">
      <span class="pj-boton verde a-pop" style="--d:2.2s">${icono('check')}Cumplió +2</span>
      <span class="pj-boton gris a-pop" style="--d:2.35s">${icono('x')}No cumplió</span>
    </div>
    ${pjToque(3.0, 'left:40%;top:86%')}
    ${pjMas('+2', 3.4, 'left:40%;top:62%')}`,

  // ---------- Trato Hecho ----------
  'maletin-elegir': () => `
    <div class="ml-grilla">
      ${Array.from({ length: 12 }, (_, i) => pjMaletin(i + 1, `a-pop ${i === 6 ? 'ml-elegido' : 'ml-resto'}`, `--d:${(i * 0.06).toFixed(2)}s`)).join('')}
    </div>
    <span class="ml-total a-fade" style="--d:0.1s">24 maletines</span>
    ${pjHabla('¡El 7!', 0.6, 'left:50%;top:5%')}
    <span class="ml-tuyo a-pop" style="--d:2.1s">${icono('lock')}Tu maletín: el 7</span>`,

  'maletin-abrir': () => `
    <div class="ml-fila">
      ${[['3', 'Un pepino', 'bajo', 0.6], ['12', '$ 1.000', 'bajo', 2.0], ['18', '$ 500.000', 'alto', 3.4]].map(([n, v, t, d]) => `
        <span class="ml-abre" style="--d:${d}s">
          <span class="ml-premio ${t}">${esc(v)}</span>
          <span class="ml-tapa">${n}</span>
        </span>`).join('')}
    </div>
    <div class="ml-tablero">
      ${[['Un pepino', 'bajo', 1.1], ['$ 1.000', 'bajo', 2.5], ['$ 5.000', 'bajo', 0], ['$ 500.000', 'alto', 3.9], ['$ 1.000.000', 'alto', 0], ['$ 20.000.000', 'alto', 0]].map(([v, t, d]) => `
        <span class="ml-valor ${t} ${d ? 'ml-tacha' : ''}" style="--d:${d}s">${esc(v)}</span>`).join('')}
    </div>`,

  'banca': () => `
    <div class="bn-tel">
      <span class="bn-onda"></span><span class="bn-onda" style="animation-delay:0.5s"></span>
      <span class="bn-icono">${icono('phone')}</span>
    </div>
    <div class="bn-oferta a-entra-der" style="--d:1.3s">
      <small>La Banca ofrece</small>
      <strong>$ 250.000</strong>
    </div>
    <div class="bn-opciones">
      <span class="pj-boton verde a-pop" style="--d:2.4s">${icono('handshake')}Trato hecho</span>
      <span class="pj-boton rojo a-pop bn-elige" style="--d:2.55s">${icono('x')}No hay trato</span>
    </div>
    ${pjHabla('¡No hay trato!', 3.4, 'left:22%;top:76%')}`,

  'maletin-final': () => `
    <div class="mf-par">
      <span class="mf-lado mf-a">${pjMaletin(7, 'ml-oro')}<b>Tu maletín</b></span>
      <span class="mf-cambio">${icono('shuffle')}</span>
      <span class="mf-lado mf-b">${pjMaletin(19, 'ml-oro')}<b>El último</b></span>
    </div>
    <p class="mf-pregunta a-pop" style="--d:0.4s">¿Te quedás o cambiás?</p>
    <div class="mf-escala">
      <span class="a-fade" style="--d:2.2s"><b>$ 1.000.000 o más</b><i>10 puntos</i></span>
      <span class="a-fade" style="--d:2.5s"><b>$ 50.000</b><i>6 puntos</i></span>
      <span class="a-fade" style="--d:2.8s"><b>Un pepino</b><i>1 punto</i></span>
    </div>`,

  // ---------- Pasapalabra ----------
  'rosco-lee': () => `
    <div class="rs-rosco">
      ${pjRosco({ B: 'rs-actual' })}
      <div class="rs-centro">
        <small class="a-fade" style="--d:0.3s">Empieza con</small>
        <strong class="a-pop" style="--d:0.5s">B</strong>
        <p class="a-escribe" style="--d:1.2s">Lo que hacemos con las copas</p>
      </div>
    </div>
    <span class="pj-parlante a-pop" style="--d:0.2s;left:8%;top:10%">${icono('volume-2')}<i></i><i></i></span>`,

  'rosco-acierto': () => `
    <div class="rs-rosco">
      ${pjRosco({ A: 'rs-ok', B: 'rs-actual rs-pasa-a-ok', C: 'rs-siguiente' })}
      <div class="rs-centro">
        <small>Empieza con B</small>
        <strong class="rs-palabra a-pop" style="--d:1.2s">BRINDIS</strong>
        <p class="a-fade" style="--d:1.5s">¡Correcto!</p>
      </div>
    </div>
    ${pjHabla('¡Brindis!', 0.4, 'left:85%;top:12%')}
    ${pjMas('+1', 1.5, 'left:86%;top:44%')}`,

  'rosco-pasa': () => `
    <div class="rs-rosco">
      ${pjRosco({ A: 'rs-ok', B: 'rs-ok', C: 'rs-actual rs-pasa-a-pasa', D: 'rs-siguiente', T: 'rs-mal' })}
      <div class="rs-centro">
        <small>Empieza con C</small>
        <strong class="a-pop rs-amarillo" style="--d:1.2s">C</strong>
        <p class="a-fade" style="--d:1.4s">Vuelve al final</p>
      </div>
      <span class="rs-vuelta"><i></i></span>
    </div>
    ${pjHabla('¡Pasapalabra!', 0.4, 'left:84%;top:12%')}
    <div class="rs-leyenda a-fade" style="--d:2.4s">
      <span><i class="v"></i>Bien</span><span><i class="a"></i>Pasapalabra</span><span><i class="r"></i>Mal</span>
    </div>`,

  // ---------- Adiviná la silueta ----------
  'silueta-sombra': () => `
    <span class="sl-foco"></span>
    <span class="sl-sombra sl-respira">🔔</span>
    <span class="sl-preg" style="--x:20%;--y:22%;--d:0.2s">?</span>
    <span class="sl-preg" style="--x:78%;--y:30%;--d:0.7s">?</span>
    <span class="sl-preg" style="--x:26%;--y:70%;--d:1.2s">?</span>
    <span class="sl-preg" style="--x:74%;--y:72%;--d:1.6s">?</span>`,

  'silueta-opciones': () => `
    <span class="sl-sombra sl-chica sl-revela" style="--d:1.9s">🔔</span>
    <div class="sl-opciones">
      ${[['A', 'Campana'], ['B', 'Copa'], ['C', 'Lámpara'], ['D', 'Gorro']].map(([l, t], i) => `
        <span class="sl-op ${i === 0 ? 'sl-op-ok' : ''} a-pop" style="--d:${0.2 + i * 0.12}s"><i>${l}</i>${t}</span>`).join('')}
    </div>
    ${pjHabla('¡La A!', 0.8, 'left:72%;top:6%')}
    ${pjToque(1.5, 'left:64%;top:44%')}
    <span class="sl-ok a-sello" style="--d:2.2s">${icono('check')}¡OK! +1</span>`,

  'silueta-reloj': () => `
    <div class="sl-reloj">
      <svg viewBox="0 0 100 100" aria-hidden="true"><circle class="sl-reloj-fondo" cx="50" cy="50" r="44"/><circle class="sl-reloj-aro" cx="50" cy="50" r="44"/></svg>
      ${[5, 4, 3, 2, 1].map((n, i) => `<span class="sl-num ${n <= 2 ? 'urgente' : ''}" style="--d:${i * 0.8}s">${n}</span>`).join('')}
      <span class="sl-tiempo" style="--d:4s">¡Tiempo!</span>
    </div>
    <div class="sl-niveles">
      <span class="a-pop" style="--d:0.3s"><b>Muy fácil</b><i>+1</i></span>
      <span class="a-pop" style="--d:0.5s"><b>Fácil</b><i>+2</i></span>
      <span class="a-pop sl-nivel-dif" style="--d:0.7s"><b>Difícil</b><i>+3</i><em class="sl-girada">🦊</em></span>
    </div>`,

  // ---------- Adiviná la canción ----------
  'cancion-nombre': () => {
    const ids = ['camila', 'gaston', 'lucia', 'sebastian', 'angelica', 'erika', 'sofia', 'camila', 'gaston', 'lucia', 'dylan'];
    return `
    <div class="cn-maquina">
      <span class="cn-marco"></span>
      <div class="cn-rollo">${ids.map(id => `<span>${esc((pjPersona(id)?.nombre || id).toUpperCase())}</span>`).join('')}</div>
    </div>
    <span class="cn-foto a-pop" style="--d:2.4s">${pjCara('dylan', 'pj-cara-xl pj-brilla')}</span>
    <span class="cn-adivina a-sello" style="--d:2.7s">¡Adiviná!</span>`;
  },

  'cancion-pista': () => `
    <span class="cn-genero a-pop" style="--d:0.1s">Género: Navidad</span>
    <div class="cn-eq">${Array.from({ length: 14 }, (_, i) => `<i style="--d:${(i % 5) * 0.13}s;--h:${30 + ((i * 37) % 60)}%"></i>`).join('')}</div>
    <div class="cn-barra">
      <span>0:20</span>
      <div class="cn-track"><i></i></div>
      <span>0:30</span>
    </div>
    <span class="cn-dato a-fade" style="--d:0.6s">${icono('timer')}10 segundos</span>
    <span class="cn-pista a-pop" style="--d:1.6s">Pista: 2 palabras · empieza con «F»</span>`,

  'cancion-responde': () => `
    ${pjHabla('¡Feliz Navidad!', 0.4, 'left:50%;top:6%')}
    <div class="cn-carta">
      <div class="cn-carta-in">
        <span class="cn-carta-frente">${icono('eighth-notes')}¿Qué canción es?</span>
        <span class="cn-carta-dorso">${icono('check')}Feliz Navidad</span>
      </div>
    </div>
    <div class="cn-puntos">
      <span class="pj-boton oro a-pop" style="--d:2.2s">+1</span>
      <span class="pj-boton oro a-pop cn-elige" style="--d:2.32s">+2</span>
      <span class="pj-boton oro a-pop" style="--d:2.44s">+3</span>
    </div>
    ${pjToque(2.9, 'left:50%;top:84%')}
    ${pjMas('+2', 3.3, 'left:58%;top:70%')}`,

  // ---------- Trivia ----------
  'trivia-pregunta': () => `
    <div class="tv-quien a-pop" style="--d:0.1s">${pjCara('sofia', 'pj-cara-md')}<span>Pregunta para <b>${esc(pjPersona('sofia')?.nombre || 'Sofía')}</b></span></div>
    <div class="tv-niveles">
      <span class="tv-nivel facil a-pop" style="--d:0.5s">Pregunta fácil · +2</span>
      <span class="tv-nivel dificil a-pop" style="--d:0.65s">Pregunta difícil · +4</span>
    </div>
    <p class="tv-pregunta a-escribe" style="--d:1.1s">¿De qué color es el traje de Papá Noel?</p>
    <span class="pj-parlante a-pop" style="--d:0.9s;left:7%;top:58%">${icono('volume-2')}<i></i><i></i></span>`,

  'trivia-letras': () => `
    <span class="tv-cuenta a-fade" style="--d:0.1s">4 letras</span>
    <div class="tv-circulos">
      <span class="on pista">R</span><span></span><span class="tv-cae" style="--d:2.4s"><b>J</b></span><span></span>
    </div>
    <div class="tv-reloj">
      ${[30, 25, 20, 15].map((n, i) => `<span class="tv-seg" style="--d:${i * 0.6}s">${n}</span>`).join('')}
      <small>segundos</small>
    </div>
    <span class="tv-aviso a-sello" style="--d:2.6s">Cayó otra letra</span>`,

  'trivia-responde': () => `
    ${pjHabla('¡Rojo!', 0.4, 'left:50%;top:6%')}
    <div class="tv-circulos tv-completa">
      <span class="on pista">R</span><span class="tv-llena" style="--d:1.1s">O</span><span class="on pista">J</span><span class="tv-llena" style="--d:1.3s">O</span>
    </div>
    ${pjMas('+2', 2.0, 'left:86%;top:38%')}
    <div class="tv-intentos a-fade" style="--d:2.6s">
      <small>3 intentos, después pasa</small>
      <span><i class="x a-pop" style="--d:3.0s">${icono('x')}</i><i class="x a-pop" style="--d:3.2s">${icono('x')}</i><i class="x a-pop" style="--d:3.4s">${icono('x')}</i></span>
    </div>
    <span class="tv-teclado a-fade" style="--d:0.2s">${icono('keyboard')}o escribilo</span>`,

  // ---------- La Voz Karaoke ----------
  'voz-canta': () => `
    <div class="vz-mic">
      <span class="vz-onda"></span><span class="vz-onda" style="animation-delay:0.6s"></span><span class="vz-onda" style="animation-delay:1.2s"></span>
      <span class="vz-mic-ico">${icono('mic-vocal')}</span>
    </div>
    <div class="vz-letra">
      <p class="vz-linea" style="--d:0.4s">Noche de paz,</p>
      <p class="vz-linea" style="--d:2.2s">noche de amor</p>
    </div>
    <div class="vz-medidores">
      <span><b>Afinación</b><i><em style="--w:78%;--d:0.8s"></em></i></span>
      <span><b>Letra</b><i><em style="--w:92%;--d:1.2s"></em></i></span>
    </div>`,

  'voz-sillas': () => `
    <div class="vz-tema">
      <div class="vz-tema-track"><i></i><span class="vz-mitad">Mitad del tema</span></div>
    </div>
    <div class="vz-sillas">
      ${[['LALI', 0], ['LA SOLE', 2.9], ['MIRANDA!', 0], ['LUCK RA', 3.9]].map(([n, d]) => `
        <span class="vz-silla ${d ? 'vz-gira' : ''}" style="--d:${d}s">
          <span class="vz-silla-in">
            <span class="vz-espalda"><b>${n}</b></span>
            <span class="vz-frente">${icono('star')}<b>${n}</b></span>
          </span>
        </span>`).join('')}
    </div>
    <span class="vz-dato a-fade" style="--d:0.3s">Solo giran desde la mitad</span>`,

  'voz-duelos': () => `
    <div class="vz-llave">
      <div class="vz-duelo a-pop" style="--d:0.2s">${pjCara('camila', 'pj-cara-md vz-gana', '--d:1.4s')}<em>vs</em>${pjCara('gaston', 'pj-cara-md vz-pierde', '--d:1.4s')}</div>
      <div class="vz-duelo a-pop" style="--d:0.5s">${pjCara('sofia', 'pj-cara-md vz-pierde', '--d:2.2s')}<em>vs</em>${pjCara('sebastian', 'pj-cara-md vz-gana', '--d:2.2s')}</div>
    </div>
    <span class="vz-final a-pop" style="--d:3s">${icono('crown')}Final: Camila vs Sebastián</span>
    <span class="vz-regla a-fade" style="--d:0.8s">Gana el puntaje más alto</span>`,

  // ---------- 100 argentinos dicen ----------
  'c100-mano': () => `
    <p class="c1-pregunta a-pop" style="--d:0.1s">¿Qué no puede faltar en la mesa de Nochebuena?</p>
    <div class="c1-cara a-entra-izq" style="--d:0.4s">${pjCara('angelica', 'pj-cara-lg eq-rojo')}</div>
    <span class="c1-vs a-sello" style="--d:0.8s">VS</span>
    <div class="c1-cara c1-der a-entra-der" style="--d:0.4s">${pjCara('dylan', 'pj-cara-lg eq-verde')}</div>
    ${pjHabla('¡Pan dulce!', 1.6, 'left:34%;top:25%')}
    <div class="c1-elige">
      <span class="pj-boton verde a-pop" style="--d:2.6s">Juega</span>
      <span class="pj-boton gris a-pop" style="--d:2.75s">Pasa</span>
    </div>`,

  'c100-tablero': () => `
    <div class="c1-tablero">
      ${[['Pan dulce', 40, 0], ['Turrón', 25, 1.2], ['Vitel toné', 14, 0], ['Sidra', 12, 2.9], ['Garrapiñada', 6, 0], ['Ensalada rusa', 3, 0]].map(([t, p, d], i) => `
        <span class="c1-slot ${d ? 'c1-da-vuelta' : ''}" style="--d:${d}s">
          <span class="c1-slot-in">
            <span class="c1-oculta">${i + 1}</span>
            <span class="c1-vista"><b>${esc(t)}</b><i>${p}</i></span>
          </span>
        </span>`).join('')}
    </div>
    ${pjHabla('¡Turrón!', 0.4, 'left:22%;top:64%')}
    ${pjHabla('¡Sidra!', 2.1, 'left:78%;top:64%')}
    <div class="c1-pozo"><small>Pozo</small>
      <span class="c1-pozo-n" style="--d:0s">0</span>
      <span class="c1-pozo-n" style="--d:1.4s">25</span>
      <span class="c1-pozo-n" style="--d:3.1s">37</span>
    </div>`,

  'c100-errores': () => `
    <div class="c1-cruces">
      ${[0.3, 1.1, 1.9].map(d => `<span class="c1-x" style="--d:${d}s">${icono('x')}</span>`).join('')}
    </div>
    <div class="c1-robo a-sello" style="--d:2.8s">
      <strong>¡Robo!</strong>
      <span>El otro equipo: una sola respuesta para llevarse el pozo</span>
    </div>`,

  'c100-final': () => `
    <div class="c1-rondas">
      ${[['Ronda 1', 'x1', ''], ['Ronda 2', 'x1', ''], ['Ronda 3', 'x2', 'doble'], ['Ronda 4', 'x3', 'triple']].map(([r, m, c], i) => `
        <span class="c1-ronda ${c} a-pop" style="--d:${0.2 + i * 0.35}s"><small>${r}</small><b>${m}</b>${c ? icono('flame') : ''}</span>`).join('')}
    </div>
    <div class="c1-dinero a-entra-abajo" style="--d:2s">
      ${icono('zap')}
      <span><b>Dinero rápido</b><small>Dos jugadores, 5 preguntas, 1 minuto cada uno</small></span>
      <strong>+200</strong>
    </div>`,
};

// ---------- Guion de cada juego ----------
const PRESENTACIONES = {
  'pasa-el-regalo': {
    lema: 'Música, regalo y prenda',
    pasos: [
      { titulo: 'Suena la música', texto: 'El regalo pasa de mano en mano, bien rápido. Nadie quiere quedárselo.', voz: 'Suena la música, y el regalo pasa de mano en mano, bien rápido.', ilu: 'regalo-ronda', modo: ['users', 'Juegan todos en ronda'] },
      { titulo: 'La música se corta sola', texto: 'En cualquier momento, entre 6 y 18 segundos. Nadie sabe cuándo.', voz: 'La música se corta sola, en cualquier momento. Nadie sabe cuándo.', ilu: 'regalo-corte', modo: ['eighth-notes', 'Corte sorpresa'] },
      { titulo: 'Al que le quedó, cumple la prenda', texto: 'Quien conduce toca su nombre. Si cumple, suma 2 puntos para su equipo.', voz: 'El que se quedó con el regalo cumple la prenda. Si la cumple, suma dos puntos para su equipo.', ilu: 'regalo-prenda', modo: ['pointer', 'Quien conduce marca si cumplió'] },
    ],
    fichas: [['mic-off', 'Micrófono', 'No hace falta'], ['users', 'Quién juega', 'Todos en ronda'], ['eighth-notes', 'El corte', 'Sorpresa'], ['star', 'Puntos', '+2 si cumple']],
    resumenVoz: 'No hace falta micrófono. El que cumplió arranca la vuelta siguiente.',
  },
  'trato-hecho': {
    lema: '24 maletines, hasta $20.000.000 y La Banca',
    pasos: [
      { titulo: 'Elegí tu maletín', texto: 'Hay 24. Decí un número en voz alta: ese queda guardado para vos, cerrado.', voz: 'Hay veinticuatro maletines. Decí un número en voz alta, y ese maletín queda guardado para vos, sin abrir.', ilu: 'maletin-elegir', modo: ['mic', 'Decí «el 7»'] },
      { titulo: 'Abrí los otros', texto: 'De a uno. Cada premio que sale se tacha del tablero. Conviene que salgan los chicos.', voz: 'Después abrís los otros, de a uno. Cada premio que aparece se tacha del tablero. Conviene que salgan los chicos.', ilu: 'maletin-abrir', modo: ['mic', 'Decí otro número'] },
      { titulo: 'Llama La Banca', texto: 'Te ofrece plata por tu maletín. Respondé «Trato hecho» o «No hay trato».', voz: 'Cada tanto suena el teléfono. La Banca te ofrece plata por tu maletín. Respondé: trato hecho, o no hay trato.', ilu: 'banca', modo: ['mic', '«Trato hecho» o «No hay trato»'] },
      { titulo: 'El final', texto: 'Si llegás al final, te quedás con tu maletín o lo cambiás por el último.', voz: 'Si llegás al final, elegís: te quedás con tu maletín, o lo cambiás por el último que queda.', ilu: 'maletin-final', modo: ['shuffle', 'Quedarte o cambiar'] },
    ],
    fichas: [['mic', 'Se responde', 'Hablando'], ['briefcase', 'Rondas', '6 · 5 · 4 · 3 · 2 · 1'], ['phone', 'La Banca', 'Llama en cada ronda'], ['star', 'Puntos', 'De 1 a 10 según el premio']],
    resumenVoz: 'Todo se dice en voz alta. Cuanto más grande el premio que te llevás, más puntos para tu equipo, hasta diez.',
  },
  'pasapalabra': {
    lema: 'Un rosco para cada uno, 4 minutos',
    pasos: [
      { titulo: 'Cada uno tiene su rosco', texto: 'Hecho para lo que sabe cada uno. Pasan todos, alternando equipos.', voz: 'Cada uno tiene su propio rosco, hecho para lo que sabe. Pasamos todos, uno de cada equipo por vez. La compu lee la letra y la definición.', ilu: 'rosco-lee', modo: ['volume-2', 'Escuchá la definición'] },
      { titulo: 'Respondé en voz alta', texto: 'Si acertás, la letra se pone verde y suma 1 punto.', voz: 'Respondé en voz alta. Si acertás, la letra se pone verde, y suma un punto.', ilu: 'rosco-acierto', modo: ['mic', 'Decí la palabra'] },
      { titulo: '¿No sabés? Pasapalabra', texto: 'La letra vuelve al final de la vuelta. Si completás el rosco: +3 y +1 por minuto que sobre.', voz: 'Si no sabés, decí: pasapalabra, y esa letra vuelve al final. Si completás el rosco, tu equipo suma tres puntos más uno por cada minuto que te sobre. Si se acaba el tiempo con letras sin contestar, se restan hasta tres puntos.', ilu: 'rosco-pasa', modo: ['mic', 'Decí «Pasapalabra»'] },
    ],
    fichas: [['timer', 'Tiempo', '4 minutos cada uno'], ['star', 'Puntos', '+1 por letra'], ['trophy', 'Completo', '+3 y +1 por minuto'], ['x', 'Sin terminar', 'Resta hasta 3']],
    resumenVoz: 'Cada uno tiene cuatro minutos para su rosco. El juego termina cuando pasamos todos.',
  },
  'silueta': {
    lema: 'Siluetas para cada uno, cinco segundos',
    pasos: [
      { titulo: 'Una sombra para vos', texto: 'Cada uno tiene las suyas, según lo que sabe. Van de a uno, alternando equipos.', voz: 'Cada uno tiene sus propias siluetas, según lo que sabe. La compu dice a quién le toca, y aparece una sombra. Van de a uno, alternando equipos.', ilu: 'silueta-sombra', modo: ['eye', 'Mirá la pantalla'] },
      { titulo: 'Elegí entre cuatro', texto: 'Decí la letra o el nombre, o tocá la opción. Si acertás: ¡OK!', voz: 'Hay cuatro opciones. Decí la letra, o el nombre, o tocá la opción. Si acertás, aparece OK.', ilu: 'silueta-opciones', modo: ['mic', 'Decí «la A» o «Campana»'] },
      { titulo: 'Solo 5 segundos', texto: 'Cada pip es un segundo. En las últimas vueltas la sombra aparece girada.', voz: 'Tenés cinco segundos. Cada pip es un segundo. En las últimas vueltas, la sombra aparece girada.', ilu: 'silueta-reloj', modo: ['timer', '5 segundos'] },
    ],
    fichas: [['users', 'Turnos', '6 siluetas cada uno'], ['timer', 'Tiempo', '5 segundos'], ['gauge', 'Vueltas', 'Muy fácil · Fácil · Difícil'], ['star', 'Puntos', '+1 · +2 · +3']],
    resumenVoz: 'Las primeras vueltas valen un punto, las del medio dos, y las difíciles tres. Termina cuando pasamos todos.',
  },
  'adivina-la-cancion': {
    lema: 'Una canción para cada uno, por turno',
    pasos: [
      { titulo: 'Le toca a uno', texto: 'Cada canción es para otra persona. Van por turno, uno a uno.', voz: 'Cada canción es para una persona distinta. Van por turno, uno a uno.', ilu: 'cancion-nombre', modo: ['users', 'Una canción cada uno'] },
      { titulo: 'Suenan 10 segundos', texto: 'Un pedacito del tema. Si la sabés antes, tocá ¡La sé! y vale 3.', voz: 'Suenan diez segundos del tema. Si la sabés antes de que termine, tocá La sé, y vale tres puntos.', ilu: 'cancion-pista', modo: ['volume-2', 'Escuchá con atención'] },
      { titulo: 'Decí el nombre del tema', texto: 'Al terminar la música te escucho. Vale 2; con la segunda escucha, 1.', voz: 'Cuando termina la música, decí el nombre del tema en voz alta. Yo te escucho y sumo los puntos. Vale dos, y si hace falta escucharla otra vez, uno.', ilu: 'cancion-responde', modo: ['mic', 'Decilo en voz alta'] },
    ],
    fichas: [['users', 'Turnos', 'Uno por canción'], ['timer', 'Pista', '10 segundos'], ['refresh-cw', '¿Otra vez?', 'Suena dos veces'], ['star', 'Puntos', '+3 · +2 · +1']],
    resumenVoz: 'Si nadie la saca, suena otra vez, y después te digo cuál era.',
  },
  'trivia': {
    lema: 'Preguntas para cada uno, letra por letra',
    pasos: [
      { titulo: 'Una pregunta para vos', texto: 'Cada uno tiene las suyas, según lo que sabe. Van alternando equipos, primero las fáciles.', voz: 'Cada uno tiene sus propias preguntas, según lo que sabe. Van alternando equipos, primero las fáciles. La compu dice tu nombre y lee la pregunta.', ilu: 'trivia-pregunta', modo: ['volume-2', 'Escuchá la pregunta'] },
      { titulo: 'La respuesta en círculos', texto: 'Ves cuántas letras tiene y alguna ya aparece. A los 15 segundos cae otra.', voz: 'La respuesta aparece en circulitos, con alguna letra ya puesta. A los quince segundos, cae otra letra.', ilu: 'trivia-letras', modo: ['eye', 'Mirá las letras'] },
      { titulo: 'Decilo o escribilo', texto: 'Tenés 30 segundos y 3 intentos. La fácil suma 2, la difícil suma 4.', voz: 'Decilo en voz alta o escribilo. Tenés treinta segundos y tres intentos. La fácil vale dos puntos. La difícil, cuatro.', ilu: 'trivia-responde', modo: ['mic', 'Hablando o con teclado'] },
    ],
    fichas: [['mic', 'Se responde', 'Hablando o escribiendo'], ['timer', 'Tiempo', '30 segundos'], ['x', 'Intentos', '3, después pasa'], ['star', 'Puntos', 'Fácil +2 · Difícil +4']],
    resumenVoz: 'A la tercera mal, pasa a la pregunta siguiente.',
  },
  'karaoke': {
    lema: 'Cantá y hacé girar las sillas',
    pasos: [
      { titulo: 'Cada uno canta solo', texto: 'Es la audición. El micrófono escucha la afinación y la letra.', voz: 'Primero, las audiciones. Cada uno canta solo, y el micrófono escucha la afinación y la letra.', ilu: 'voz-canta', modo: ['mic-vocal', 'Cantá al micrófono'] },
      { titulo: 'Hacé girar las sillas', texto: 'Lali, La Sole, Miranda! y Luck Ra giran si les gusta. Solo desde la mitad del tema.', voz: 'Hay cuatro jurados de espaldas: Lali, La Sole, Miranda, y Luck Ra. Si les gusta, giran la silla. Pero solo desde la mitad del tema.', ilu: 'voz-sillas', modo: ['armchair', '4 sillas'] },
      { titulo: 'Después, duelos 1 contra 1', texto: 'Se arma la llave al azar. Gana el duelo quien saca más puntaje.', voz: 'Después se arman duelos, uno contra uno, al azar. Gana quien saca más puntaje.', ilu: 'voz-duelos', modo: ['swords', 'Duelos'] },
    ],
    fichas: [['mic-vocal', 'Se responde', 'Cantando'], ['armchair', 'Jurado', '4 sillas'], ['swords', 'Torneo', 'Audiciones y duelos'], ['star', 'Puntos', 'Hasta +4 al equipo']],
    resumenVoz: 'Cada actuación suma puntos para el equipo de quien canta. Hasta cuatro.',
  },
  '100-argentinos': {
    lema: 'Equipo contra equipo, contra lo que dijo la familia',
    pasos: [
      { titulo: 'Mano a mano', texto: 'Uno de cada equipo. Gana quien dice la respuesta más votada, y elige si juega o pasa.', voz: 'Empieza el mano a mano: uno de cada equipo. Gana quien dice la respuesta más votada, y elige si juega, o pasa.', ilu: 'c100-mano', modo: ['swords', 'Uno de cada equipo'] },
      { titulo: 'Destapá el tablero', texto: 'Digan respuestas. Si está, se da vuelta y suma sus puntos al pozo.', voz: 'El equipo que juega dice respuestas. Si está en el tablero, se da vuelta, y suma sus puntos al pozo.', ilu: 'c100-tablero', modo: ['mic', 'Hablando o escribiendo'] },
      { titulo: 'Tres errores y roban', texto: 'Con 3 cruces, el otro equipo tiene una sola chance para robarse el pozo.', voz: 'Con tres errores, el otro equipo tiene una sola chance para robarse todo el pozo.', ilu: 'c100-errores', modo: ['x', '3 cruces'] },
      { titulo: 'Puntos que se multiplican', texto: 'La ronda 3 vale doble y la 4, triple. Al final, Dinero rápido por 200 puntos.', voz: 'La tercera ronda vale doble, y la cuarta, triple. Y al final, Dinero Rápido, por doscientos puntos.', ilu: 'c100-final', modo: ['flame', 'x2 y x3'] },
    ],
    fichas: [['users', 'Juegan', 'Por equipos'], ['mic', 'Se responde', 'Hablando o escribiendo'], ['timer', 'Tiempo', '2 minutos por respuesta'], ['trophy', 'Final', 'Dinero rápido +200']],
    resumenVoz: 'Cada respuesta tiene dos minutos. Juegan los equipos completos.',
  },
};

// ---------- El show ----------
// Achica el título grande hasta que cada palabra entre entera y ocupe como mucho 2 renglones.
function ajustarTituloPJ(el) {
  if (!el || !el.isConnected) return;
  el.style.fontSize = '';
  const caja = el.parentElement;
  const ancho = (caja ? caja.clientWidth : el.clientWidth) - 8;
  if (ancho <= 0) return;
  let fs = parseFloat(getComputedStyle(el).fontSize);
  const palabras = Array.from(el.querySelectorAll('.pj-palabra'));
  for (let n = 0; n < 40 && fs > 18; n++) {
    const masAncha = Math.max(0, ...palabras.map(p => p.offsetWidth));
    const renglones = new Set(palabras.map(p => p.offsetTop)).size;
    if (masAncha <= ancho && renglones <= 2) break;
    fs *= 0.93;
    el.style.fontSize = `${fs.toFixed(1)}px`;
  }
}
if (typeof window !== 'undefined') {
  const reajustar = () => document.querySelectorAll('.pj-titulo').forEach(ajustarTituloPJ);
  window.addEventListener('resize', reajustar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reajustar);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', reajustar);
}

const PresentacionJuego = (() => {
  let root = null;
  let slides = [];
  let idx = 0;
  let token = 0;
  let timers = [];
  let pausado = false;
  let modo = 'noche'; // noche | repaso
  let juego = null;
  let quien = null;
  let alTerminar = null;
  let musicaPropia = false;
  let teclas = null;

  function espera(fn, ms) {
    const id = setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  function limpiarTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  // ---------- Sonidos cortos (sintetizados, sin archivos) ----------
  function sfx(tipo) {
    if (modo !== 'noche') return;
    if (typeof MusicaCine !== 'undefined' && !MusicaCine.sonando()) return;
    const ctx = typeof audioCompartido === 'function' ? audioCompartido() : null;
    if (!ctx || ctx.state !== 'running') return;
    const t0 = ctx.currentTime + 0.02;
    const nota = (f, t, dur, vol, forma = 'triangle', hasta) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = forma;
      o.frequency.setValueAtTime(f, t);
      if (hasta) o.frequency.exponentialRampToValueAtTime(hasta, t + dur);
      g.gain.setValueAtTime(0.0008, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.03);
    };
    try {
      if (tipo === 'apertura') {
        nota(180, t0, 0.55, 0.06, 'sawtooth', 900);
        [523.25, 659.25, 783.99, 1046.5].forEach(f => nota(f, t0 + 0.5, 0.9, 0.07));
      } else if (tipo === 'paso') {
        nota(660, t0, 0.12, 0.05, 'sine', 990);
      } else if (tipo === 'tic') {
        nota(880, t0, 0.14, 0.09, 'sine');
      } else if (tipo === 'ya') {
        [523.25, 659.25, 783.99].forEach(f => nota(f, t0, 0.5, 0.08));
        [659.25, 783.99, 1046.5].forEach(f => nota(f, t0 + 0.18, 0.8, 0.08));
      }
    } catch (_) { /* sin audio */ }
  }

  // ---------- Armado ----------
  function armar() {
    const conf = PRESENTACIONES[juego.slug];
    const n = (typeof JUEGOS !== 'undefined' ? JUEGOS.indexOf(juego) : -1) + 1;
    const total = typeof JUEGOS !== 'undefined' ? JUEGOS.length : 0;
    const lista = [{
      tipo: 'apertura',
      voz: `${n ? `Juego ${n}. ` : ''}${juego.titulo}. ${conf.lema}.`,
      texto: conf.lema,
      n, total,
      min: 3800,
    }];
    conf.pasos.forEach((p, k) => lista.push({ tipo: 'paso', ...p, k, total: conf.pasos.length, min: 5600 }));
    lista.push({ tipo: 'resumen', voz: conf.resumenVoz, texto: conf.fichas.map(f => f[2]).join(' '), fichas: conf.fichas, min: 5200 });
    if (modo === 'noche') lista.push({ tipo: 'arranca', min: 0 });
    return lista;
  }

  function htmlApertura(s) {
    // Cada palabra va entera en un bloque: el título salta de línea entre palabras, nunca en el medio.
    let k = 0;
    const letras = juego.titulo.split(' ').map(palabra => {
      const spans = Array.from(palabra).map(ch => `<span class="pj-letra" style="--i:${k++}">${esc(ch)}</span>`).join('');
      k += 1;
      return `<span class="pj-palabra">${spans}</span>`;
    }).join(' ');
    return `
      <section class="pj-apertura">
        <div class="pj-medalla">
          <span class="pj-medalla-aro"></span>
          <span class="pj-medalla-ico">${icono(juego.icono)}</span>
        </div>
        ${s.n ? `<span class="pj-kicker a-fade" style="--d:0.4s">Juego ${s.n} de ${s.total}</span>` : ''}
        <h2 class="pj-titulo">${letras}</h2>
        <p class="pj-lema a-fade" style="--d:1.1s">${esc(s.texto)}</p>
        ${juego.nivel ? `<span class="pj-nivel a-pop" style="--d:1.4s">${esc(juego.nivel)}</span>` : ''}
      </section>`;
  }

  function htmlPaso(s) {
    const ilu = PJ_ILUSTRACIONES[s.ilu];
    return `
      <section class="pj-paso">
        <div class="pj-ilu-caja">
          <div class="pj-ilu ilu-${esc(s.ilu)}">${ilu ? ilu() : ''}</div>
        </div>
        <div class="pj-paso-txt">
          <span class="pj-paso-num a-fade" style="--d:0.05s"><b>${s.k + 1}</b> de ${s.total} · Cómo se juega</span>
          <h3 class="a-sube-txt" style="--d:0.12s">${esc(s.titulo)}</h3>
          <p class="a-sube-txt" style="--d:0.3s">${esc(s.texto)}</p>
          ${s.modo ? `<span class="pj-modo a-pop" style="--d:0.6s">${icono(s.modo[0])}${esc(s.modo[1])}</span>` : ''}
        </div>
      </section>`;
  }

  function htmlResumen(s) {
    return `
      <section class="pj-resumen">
        <span class="pj-kicker a-fade" style="--d:0s">${esc(juego.titulo)}</span>
        <h3 class="a-sube-txt" style="--d:0.1s">Lo que hay que saber</h3>
        <div class="pj-fichas">
          ${s.fichas.map(([ic, t, v], i) => `
            <div class="pj-ficha a-pop" style="--d:${0.35 + i * 0.18}s">
              <span class="pj-ficha-ico">${icono(ic)}</span>
              <small>${esc(t)}</small>
              <strong>${esc(v)}</strong>
            </div>`).join('')}
        </div>
      </section>`;
  }

  function htmlArranca() {
    const centro = quien
      ? `<div class="pj-arranca-foto a-pop" style="--d:0.1s"><img src="${quien.foto}" alt="" style="object-position:${quien.foco}"></div>
         <span class="pj-kicker a-fade" style="--d:0.3s">Empieza</span>
         <h2 class="pj-arranca-nombre a-sube-txt" style="--d:0.4s">${esc(quien.nombre)}</h2>`
      : `<div class="pj-arranca-equipos a-pop" style="--d:0.1s">
           ${(typeof equipos !== 'undefined' ? equipos : []).slice(0, 4).map((eq, i) =>
             `<span style="--color:${typeof COLORES !== 'undefined' ? COLORES[i % COLORES.length] : '#fff'}">${esc(eq.nombre)}</span>`
           ).join('<em>vs</em>')}
         </div>
         <span class="pj-kicker a-fade" style="--d:0.3s">Juegan los equipos</span>
         <h2 class="pj-arranca-nombre a-sube-txt" style="--d:0.4s">¡A jugar!</h2>`;
    return `
      <section class="pj-arranca">
        ${centro}
        <div class="pj-cuenta" id="pj-cuenta" aria-live="polite"></div>
      </section>`;
  }

  // ---------- Pantalla ----------
  function montar() {
    root = document.createElement('div');
    root.className = `pj-root pj-${modo}`;
    root.style.setProperty('--acento', juego.acento || '#f7c948');
    root.tabIndex = 0;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', `Cómo se juega: ${juego.titulo}`);
    root.innerHTML = `
      <div class="pj-fondo" aria-hidden="true">
        <span class="pj-haz pj-haz-1"></span><span class="pj-haz pj-haz-2"></span>
        <span class="pj-brillo"></span>
      </div>
      <header class="pj-top">
        <span class="pj-envivo"><i></i>${modo === 'repaso' ? 'Repaso' : 'En vivo'}</span>
        <span class="pj-top-titulo">${icono(juego.icono)}${esc(juego.titulo)}</span>
        <div class="pj-segs" id="pj-segs">${slides.map(() => '<span class="pj-seg"><i></i></span>').join('')}</div>
        <button type="button" class="pj-cerrar" id="pj-cerrar" title="${modo === 'repaso' ? 'Volver al juego' : 'Salir al menú'}" aria-label="${modo === 'repaso' ? 'Volver al juego' : 'Salir al menú'}">${icono('x')}</button>
      </header>
      <main class="pj-escena" id="pj-escena" aria-live="polite"></main>
      <footer class="pj-controles">
        <button type="button" class="btn btn-fantasma pj-btn" id="pj-ant">${icono('chevron-left')}Anterior</button>
        <button type="button" class="btn btn-fantasma pj-btn" id="pj-pausa"></button>
        ${modo === 'noche' ? '<button type="button" class="btn btn-fantasma pj-btn" id="pj-musica"></button>' : ''}
        <span class="pj-ayuda">← → para moverte · Esc para ${modo === 'repaso' ? 'volver' : 'jugar ya'}</span>
        <button type="button" class="btn btn-sec pj-btn" id="pj-sig">Siguiente${icono('chevron-right')}</button>
        <button type="button" class="btn btn-oro pj-btn pj-btn-jugar" id="pj-saltar"></button>
      </footer>`;
    document.body.appendChild(root);

    root.querySelector('#pj-ant').onclick = (e) => { e.stopPropagation(); anterior(); };
    root.querySelector('#pj-sig').onclick = (e) => { e.stopPropagation(); siguiente(); };
    root.querySelector('#pj-pausa').onclick = (e) => { e.stopPropagation(); alternarPausa(); };
    root.querySelector('#pj-saltar').onclick = (e) => { e.stopPropagation(); saltar(); };
    root.querySelector('#pj-cerrar').onclick = (e) => { e.stopPropagation(); salir(); };
    const bMus = root.querySelector('#pj-musica');
    if (bMus) bMus.onclick = (e) => {
      e.stopPropagation();
      if (typeof MusicaCine !== 'undefined') MusicaCine.alternar();
      pintarBotones();
    };
    root.querySelector('#pj-escena').addEventListener('click', () => siguiente());
    if (modo === 'noche') root.addEventListener('pointerdown', () => { if (typeof MusicaCine !== 'undefined' && musicaPropia) MusicaCine.iniciar(); });

    teclas = (e) => {
      if (!root) return;
      const k = e.key;
      let hecho = true;
      if (k === 'ArrowRight' || k === ' ' || k === 'PageDown') siguiente();
      else if (k === 'ArrowLeft' || k === 'PageUp') anterior();
      else if (k === 'Escape') jugarYa();
      else if (k === 'Enter') saltar();
      else if (k === 'p' || k === 'P' || k === 'MediaPlayPause') alternarPausa();
      else hecho = false;
      if (hecho) e.preventDefault();
      // Mientras está la presentación, el juego de abajo no recibe teclas.
      e.stopImmediatePropagation();
    };
    window.addEventListener('keydown', teclas, true);
    root.focus({ preventScroll: true });
  }

  function pintarBotones() {
    if (!root) return;
    const s = slides[idx];
    const bP = root.querySelector('#pj-pausa');
    if (bP) bP.innerHTML = pausado ? `${icono('play')}Seguir` : `${icono('pause')}Pausa`;
    const bM = root.querySelector('#pj-musica');
    if (bM && typeof MusicaCine !== 'undefined') {
      const on = MusicaCine.sonando();
      bM.innerHTML = `${icono(on ? 'volume-2' : 'volume-x')}${on ? 'Música' : 'Sin música'}`;
    }
    const bA = root.querySelector('#pj-ant');
    if (bA) bA.disabled = idx === 0;
    const bS = root.querySelector('#pj-saltar');
    if (bS) {
      if (modo === 'repaso') bS.innerHTML = `${icono('play')}Volver al juego`;
      else if (s && s.tipo === 'arranca') bS.innerHTML = `${icono('play')}¡A jugar ya!`;
      else bS.innerHTML = `${icono('skip-forward')}Saltar a jugar`;
    }
    const bN = root.querySelector('#pj-sig');
    if (bN) bN.hidden = !!(s && s.tipo === 'arranca');
    root.classList.toggle('pausado', pausado);
  }

  function pintarSegmentos(dur) {
    const segs = root.querySelectorAll('.pj-seg');
    segs.forEach((seg, i) => {
      seg.classList.toggle('hecho', i < idx);
      seg.classList.remove('activo');
      const fill = seg.querySelector('i');
      fill.style.animationDuration = '';
    });
    const actual = segs[idx];
    if (actual) {
      void actual.offsetWidth; // reinicia la animación de la barrita
      actual.querySelector('i').style.animationDuration = `${Math.max(1200, dur)}ms`;
      actual.classList.add('activo');
    }
  }

  // Lo que tarda en leerse en voz alta (aprox.) o en leerse con la vista en el repaso
  function duracionEstimada(s) {
    const txt = modo === 'noche' ? (s.voz || '') : `${s.titulo || ''} ${s.texto || ''}`;
    const porLetra = modo === 'noche' ? 68 : 58;
    return Math.max(s.min, 900 + txt.length * porLetra);
  }

  function mostrar(i) {
    if (!root) return;
    idx = Math.max(0, Math.min(slides.length - 1, i));
    const t = ++token;
    limpiarTimers();
    if (typeof callar === 'function' && modo === 'noche') callar();
    pausado = false;
    const s = slides[idx];
    const escena = root.querySelector('#pj-escena');
    root.dataset.tipo = s.tipo;
    let html = '';
    if (s.tipo === 'apertura') html = htmlApertura(s);
    else if (s.tipo === 'paso') html = htmlPaso(s);
    else if (s.tipo === 'resumen') html = htmlResumen(s);
    else html = htmlArranca();
    escena.innerHTML = `<div class="pj-cuadro">${html}</div>`;
    if (s.tipo === 'apertura') ajustarTituloPJ(escena.querySelector('.pj-titulo'));
    const dur = duracionEstimada(s);
    pintarSegmentos(s.tipo === 'arranca' ? 4200 : dur);
    pintarBotones();

    if (s.tipo === 'apertura') sfx('apertura');
    else if (s.tipo !== 'arranca') sfx('paso');

    if (s.tipo === 'arranca') {
      correrArranca(t);
      return;
    }

    // Avanza cuando terminó la voz y pasó el mínimo para ver la animación
    const conVoz = modo === 'noche' && s.voz && typeof decir === 'function';
    let vozLista = !conVoz;
    let minListo = false;
    const quizas = () => {
      if (t !== token || pausado || !vozLista || !minListo) return;
      espera(() => { if (t === token && !pausado) siguiente(); }, modo === 'noche' ? 900 : 400);
    };
    espera(() => { minListo = true; quizas(); }, conVoz ? s.min : dur);
    if (conVoz) {
      // Pausa chiquita para que la animación arranque antes que la voz
      espera(() => {
        if (t !== token) return;
        decir(s.voz, () => { if (t !== token) return; vozLista = true; quizas(); }, 0.98);
      }, s.tipo === 'apertura' ? 700 : 250);
      // Tope por si la voz del navegador nunca avisa que terminó
      espera(() => { vozLista = true; quizas(); }, dur + 6000);
    }
  }

  function correrArranca(t) {
    const conVoz = modo === 'noche' && typeof decir === 'function';
    if (quien && typeof marcarArranqueDicho === 'function') marcarArranqueDicho(juego.slug);
    const texto = quien ? `Empieza ${quien.nombre}.` : 'Juegan los equipos.';
    let arranco = false;
    const cuenta = () => {
      if (t !== token || arranco) return;
      arranco = true;
      const caja = root && root.querySelector('#pj-cuenta');
      const pasos = ['3', '2', '1'];
      pasos.forEach((n, k) => {
        espera(() => {
          if (t !== token || !caja) return;
          caja.innerHTML = `<span class="pj-num">${n}</span>`;
          sfx('tic');
        }, k * 850);
      });
      espera(() => {
        if (t !== token || !caja) return;
        caja.innerHTML = '<span class="pj-num pj-num-ya">¡A jugar!</span>';
        sfx('ya');
        lanzarChispas();
      }, pasos.length * 850);
      espera(() => { if (t === token) terminar(); }, pasos.length * 850 + 1100);
    };
    if (conVoz) {
      espera(() => { if (t === token) decir(texto, cuenta, 0.98); }, 450);
      espera(cuenta, 4500); // si la voz se cuelga, la cuenta sale igual
    } else {
      espera(cuenta, 900);
    }
  }

  function lanzarChispas() {
    const escena = root && root.querySelector('#pj-escena');
    if (!escena) return;
    const capa = document.createElement('div');
    capa.className = 'pj-chispas';
    capa.innerHTML = Array.from({ length: 26 }, (_, i) => {
      const ang = (i / 26) * 360;
      const dist = 22 + (i % 5) * 7;
      return `<i style="--a:${ang}deg;--r:${dist}vmin;--c:${i % 3 === 0 ? 'var(--oro)' : i % 3 === 1 ? 'var(--acento)' : '#fff'}"></i>`;
    }).join('');
    escena.appendChild(capa);
  }

  // ---------- Navegación ----------
  function siguiente() {
    if (!root) return;
    const s = slides[idx];
    if (s && s.tipo === 'arranca') { terminar(); return; }
    if (idx >= slides.length - 1) { terminar(); return; }
    mostrar(idx + 1);
  }

  function anterior() {
    if (!root || idx === 0) return;
    mostrar(idx - 1);
  }

  // Botón dorado: en la noche va al "Empieza…" (y si ya está ahí, arranca el juego)
  function saltar() {
    if (!root) return;
    if (modo === 'repaso') { terminar(); return; }
    const ultimo = slides.length - 1;
    if (idx >= ultimo) terminar();
    else mostrar(ultimo);
  }

  function jugarYa() {
    if (!root) return;
    terminar();
  }

  function alternarPausa() {
    if (!root) return;
    if (pausado) {
      mostrar(idx); // vuelve a contar este paso desde el principio
      return;
    }
    pausado = true;
    token++;
    limpiarTimers();
    if (typeof callar === 'function' && modo === 'noche') callar();
    if (typeof MusicaCine !== 'undefined' && modo === 'noche') MusicaCine.subir();
    pintarBotones();
  }

  function salir() {
    if (!root) return;
    if (modo === 'repaso') { terminar(); return; }
    cerrar();
    if (typeof ir === 'function') ir('');
  }

  function terminar() {
    if (!root) return;
    const seguir = alTerminar;
    const eraRepaso = modo === 'repaso';
    cerrar();
    if (eraRepaso) {
      if (typeof reanudarRelojes === 'function') reanudarRelojes();
      return;
    }
    if (typeof seguir === 'function') seguir();
  }

  // Cierra todo sin dejar voz, música, timers ni teclas colgadas.
  function cerrar() {
    token++;
    limpiarTimers();
    if (!root) return;
    const eraRepaso = modo === 'repaso';
    if (teclas) { window.removeEventListener('keydown', teclas, true); teclas = null; }
    if (!eraRepaso && typeof callar === 'function') callar();
    if (musicaPropia && typeof MusicaCine !== 'undefined') MusicaCine.detener();
    musicaPropia = false;
    const viejo = root;
    root = null;
    viejo.classList.add('pj-saliendo');
    setTimeout(() => viejo.remove(), 260);
    alTerminar = null;
    pausado = false;
  }

  // ---------- API ----------
  function abrir(j, opts = {}) {
    if (!j || !PRESENTACIONES[j.slug]) {
      if (typeof opts.alTerminar === 'function') opts.alTerminar();
      return;
    }
    cerrar();
    document.querySelectorAll('.pj-root').forEach(r => r.remove());
    modo = 'noche';
    juego = j;
    quien = opts.quien || null;
    alTerminar = opts.alTerminar || null;
    slides = armar();
    montar();
    if (typeof MusicaCine !== 'undefined') { MusicaCine.iniciar(); musicaPropia = true; }
    mostrar(0);
  }

  // Desde un juego abierto: sin voz, con los relojes del juego en pausa.
  function repaso(j) {
    if (!j || !PRESENTACIONES[j.slug] || root) return;
    if (typeof pausarRelojes === 'function') pausarRelojes();
    modo = 'repaso';
    juego = j;
    quien = null;
    alTerminar = null;
    slides = armar();
    montar();
    mostrar(0);
  }

  // Llamado al salir de un juego o cambiar de pantalla: cierra sin reanudar nada.
  function cortar() {
    if (!root) return;
    if (modo === 'repaso' && typeof _relojesEnPausa !== 'undefined') _relojesEnPausa = [];
    cerrar();
  }

  return {
    abrir,
    repaso,
    cortar,
    activa: () => !!root,
    tiene: (slug) => !!PRESENTACIONES[slug],
  };
})();
