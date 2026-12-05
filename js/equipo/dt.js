const estilosDT = [
  "ofensivo",
  "defensivo",
  "equilibrado",
  "motivador",
  "posesion",
  "juego por bandas",
  "juego interior",
  "vertical",
  "conservador",
  "juego lento",
  "atrevido",
  "experimental",
  "creativo",
  "contragolpe",
  "presión alta",
  "intensidad alta",
  "transiciones rápidas"
];

// 📌 Variable global para guardar el DT del usuario
let dtUsuario = null;

// 📌 Seleccionar DT desde el <select>
function seleccionarDT(claveDT) {
  dtUsuario = entrenadores[claveDT];
  if (dtUsuario) {

  dtSeleccionado = dtUsuario.nombre;

document.getElementById("fotoDT").src = dtUsuario.foto;
document.getElementById("dtNombre").innerText = dtUsuario.nombre;
document.getElementById("dtEstilo").innerText = `Estilo: ${dtUsuario.estilo}`;
  }
}

function asignarEstiloAleatorio() {
  return estilosDT[Math.floor(Math.random() * estilosDT.length)];
}

const entrenadores = {
  gonzalez: { nombre: "David González", foto: "https://img.a.transfermarkt.technology/portrait/header/105297-1660790349.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  repetto: { nombre: "Pablo Repetto", foto: "https://img.a.transfermarkt.technology/portrait/header/15809-1769099327.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  duda: { nombre: "Rafael Dudamel", foto: "https://img.a.transfermarkt.technology/portrait/header/23984-1542038074.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  valino: { nombre: "Ricardo Valiño", foto: "https://img.a.transfermarkt.technology/portrait/header/21925-1768703768.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  gamero: { nombre: "Alberto Gamero", foto: "https://img.a.transfermarkt.technology/portrait/header/9496-1659450345.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  peirano: { nombre: "Pablo Peirano", foto: "https://img.a.transfermarkt.technology/portrait/header/53258-1716772945.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  lucas: { nombre: "Lucas González", foto: "https://img.a.transfermarkt.technology/portrait/header/111501-1792087113.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  alexis: { nombre: "Alexis Marquez", foto: "https://img.a.transfermarkt.technology/portrait/header/88417-1688753092.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  merino: { nombre: "Diego Merino", foto: "https://img.a.transfermarkt.technology/portrait/header/47175-1732934188.JPEG?lm=4711", estilo: asignarEstiloAleatorio() },
  perea: { nombre: "Amaranto Perea", foto: "https://img.a.transfermarkt.technology/portrait/header/64788-1654242128.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  suarez: { nombre: "Luis F. Suarez", foto: "https://img.a.transfermarkt.technology/portrait/header/2782-1662411210.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  bava: { nombre: "Jorge Bava", foto: "https://img.a.transfermarkt.technology/portrait/header/93501-1750430567.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  chiesa: { nombre: "Nicolas Chiesa", foto: "https://img.a.transfermarkt.technology/portrait/header/57783-1770340240.jpeg?lm=4711", estilo: asignarEstiloAleatorio() },
  robatto: { nombre: "Flavio Robatto", foto: "https://img.a.transfermarkt.technology/portrait/header/64670-1772545194.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  flabio: { nombre: "Flabio Torres", foto: "https://img.a.transfermarkt.technology/portrait/header/22746-1680200366.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  darias: { nombre: "Diego Arias", foto: "https://img.a.transfermarkt.technology/portrait/header/121452-1759026189.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  corredor: { nombre: "Diego Corredor", foto: "https://img.a.transfermarkt.technology/portrait/header/60179-1632494272.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  panelo: { nombre: "Carlos Valencia", foto: "https://i.deportesrcn.com/media/social-images/2026/11/18/032219/panelovalencia-1200x630.jpg?r=4_3", estilo: asignarEstiloAleatorio() },
  rivera: { nombre: "Harold Rivera", foto: "https://img.a.transfermarkt.technology/portrait/header/35978-1672930747.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  alvaro: { nombre: "Alvaro Hernandez", foto: "https://img.a.transfermarkt.technology/portrait/header/27205-1764440598.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  lopez: { nombre: "Juan M. Lopez", foto: "https://img.a.transfermarkt.technology/portrait/header/116087-1711469775.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  dayron: { nombre: "Dayron Perez", foto: "https://img.a.transfermarkt.technology/portrait/header/64794-1695838178.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  silva: { nombre: "Carlos Silva", foto: "https://img.a.transfermarkt.technology/portrait/header/54063-1665592536.png?lm=4711", estilo: asignarEstiloAleatorio() },
  alberto: { nombre: "Alberto Suarez", foto: "https://img.a.transfermarkt.technology/portrait/header/67322-1683060218.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  flecha: { nombre: "Jhon Gomez", foto: "https://codigofutbol.co/wp-content/uploads/2025/02/post_img_1.jpg", estilo: asignarEstiloAleatorio() },
  willy: { nombre: "Jose Rodriguez", foto: "https://www.futbolred.com/files/image_800_600/uploads/2018/02/09/5a7dfeab55201.jpeg", estilo: asignarEstiloAleatorio() },
  julio: { nombre: "Julio Mendez", foto: "https://cloudfront-us-east-1.images.arcpublishing.com/vanguardiaeluniversal/JFOFQAY4SFDKREQGNJEKEM4BHI.jpg", estilo: asignarEstiloAleatorio() },
  
  //extras
  leonel: { nombre: "Leonel Alvarez", foto: "https://img.a.transfermarkt.technology/portrait/header/10794-1758554715.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  bodhert: { nombre: "Huberth Bodhert", foto: "https://img.a.transfermarkt.technology/portrait/header/25709-1677267338.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  bustos: { nombre: "Fabian Bustos", foto: "https://img.a.transfermarkt.technology/portrait/header/26897-1738286337.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  hernan: { nombre: "Hernan Torres", foto: "https://img.a.transfermarkt.technology/portrait/header/10792-1657232437.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  arias: { nombre: "Alfredo Arias", foto: "https://img.a.transfermarkt.technology/portrait/header/23077-1651676093.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  oliveros: { nombre: "Sebastian Oliveros", foto: "https://img.a.transfermarkt.technology/portrait/header/113091-1706290531.jpg?lm=4711", estilo: asignarEstiloAleatorio() },
  restrepo: { nombre: "Alejandro Restrepo", foto: "https://img.a.transfermarkt.technology/portrait/header/69926-1737650922.JPG?lm=4711", estilo: asignarEstiloAleatorio() },
  reyes: { nombre: "Arturo Reyes", foto: "https://img.a.transfermarkt.technology/portrait/header/27311-1668806240.JPG?lm=4711", estilo: asignarEstiloAleatorio() },

  //sin foto
  serrano: { nombre: "Nicolas Serrano", foto: "img/generico.png", estilo: asignarEstiloAleatorio() },
  gimenez: { nombre: "Juan Gimenez", foto: "img/generico.png", estilo: asignarEstiloAleatorio() },
  mazo: { nombre: "Diego Mazo", foto: "img/generico.png", estilo: asignarEstiloAleatorio() },
  alejo: { nombre: "Alejandro Arboleda", foto: "img/generico.png", estilo: asignarEstiloAleatorio() },
  rafael: { nombre: "Rafael Rodriguez", foto: "img/generico.png", estilo: asignarEstiloAleatorio() },
  oscar: { nombre: "Oscar Alvarez", foto: "img/generico.png", estilo: asignarEstiloAleatorio() },
  arquez: { nombre: "Mauricio Arquez", foto: "img/generico.png", estilo: asignarEstiloAleatorio() },
  sicacha: { nombre: "Victor Sicacha", foto: "img/generico.png", estilo: asignarEstiloAleatorio() },
  botero: { nombre: "Sebastian Botero", foto: "img/generico.png", estilo: asignarEstiloAleatorio() }
 
};

// 📌 DTs predeterminados para cada equipo
const dtPorEquipo = {
  "Millonarios": "gamero",
  "Nacional": "lucas",
  "América": "gonzalez",
  "Cali": "duda",
  "Junior": "bava",
  "Santa Fe": "repetto",
  "Tolima": "suarez",
  "Medellín": "perea",
  "Once Caldas": "panelo",
  "Pereira": "alexis",
  "Alianza": "flabio",
  "Bucaramanga": "peirano",
  "Inter Bogotá": "valino",
  "Pasto": "merino",
  "Águilas": "robatto",
  "B.Chico": "flecha",
  "Fortaleza": "darias",
  "Llaneros": "corredor",
  "Envigado": "lopez",
  "U.Magdalena": "silva",
  "Jaguares": "julio",
  "Real Cartagena": "alvaro",
  "Cucuta": "chiesa",
  "Boca Jrs. Cali": "willy",
  "Barranquilla": "dayron",
  "Quindio": "rivera",
  "Inter Palmira": "alberto",

  //dts sin foto
  "IVC": "serrano",
  "Patriotas": "gimenez",
  "R.Cundinamarca": "mazo",
  "Leones": "alejo",
  "Tigres": "rafael",
  "R.Santander": "oscar",
  "Orsomarso": "arquez",
  "Atlético FC": "sicacha",
  "Bogotá": "botero"
};

// 📌 Relación DT → Equipo actual
let equipoDeDT = {}; // { gamero: "Millonarios", ... }

/*========================================
   BUZÓN DEL DIRECTOR TÉCNICO
========================================*/

let mensajesBuzonDT = [];
let ultimoTipoMensajeDT = null;
let ultimoPeriodoMensajeDT = null;
let ultimoTextoMensajeDT = null;


function actualizarContadorBuzonDT() {
    const contador = document.getElementById("contadorDT");
    const buzon = document.getElementById("buzonDT");

    if (!contador || !buzon) return;

    const pendientes = mensajesBuzonDT.filter(m => !m.leido).length;

    // Mostrar el icono cuando exista al menos un mensaje
    buzon.style.display = mensajesBuzonDT.length > 0 ? "block" : "none";

    // Actualizar contador
    contador.textContent = pendientes;
    contador.style.display = pendientes > 0 ? "inline-block" : "none";
}


// Guardar mensaje
/*
function guardarMensajeDT(asunto, texto, tipo) {

    const periodo = `${temporadaActual}-${semestreActual}`;

    mensajesBuzonDT.push({

        asunto: asunto,
        remitente: dtUsuario.nombre,
        periodo: periodo,
        texto: texto,
        tipo: tipo,
        leido: false

    });

    actualizarContadorBuzonDT();
}
*/
function guardarMensajeDT(asunto, texto, tipo) {

    // Eliminar mensajes anteriores
    mensajesBuzonDT = [];

    // Guardar únicamente el mensaje nuevo
    const periodo = `${temporadaActual}-${semestreActual}`;

    mensajesBuzonDT.push({
        asunto: asunto,
        remitente: dtUsuario.nombre,
        periodo: periodo,
        texto: texto,
        tipo: tipo,
        leido: false
    });

    actualizarContadorBuzonDT();
}


// Mostrar mensajes
function renderizarBuzonDT() {

    const contenido = document.getElementById("contenidoDT");

    if (!contenido) return;

    contenido.innerHTML = "";

    if (mensajesBuzonDT.length === 0) {

        contenido.innerHTML = "<p>No tienes mensajes del Director Técnico.</p>";

        return;
    }

    [...mensajesBuzonDT].reverse().forEach(mensaje => {

        const tarjeta = document.createElement("div");

        tarjeta.className = "mensaje-buzon-dt";

        const titulo = document.createElement("h3");
        titulo.textContent = mensaje.asunto;

        const remitente = document.createElement("p");
        remitente.textContent = `De: ${mensaje.remitente}`;

        const periodo = document.createElement("small");
        periodo.textContent = `Temporada: ${mensaje.periodo}`;

        const texto = document.createElement("p");
        texto.textContent = mensaje.texto;
        texto.style.whiteSpace = "pre-line";

        tarjeta.append(titulo, remitente, periodo, texto);

        contenido.appendChild(tarjeta);

        mensaje.leido = true;

    });

    actualizarContadorBuzonDT();
}

function inicializarBuzonDT() {
    const boton = document.getElementById("buzonDT");
    const modal = document.getElementById("modalBuzonDT");
    const cerrar = document.getElementById("cerrarModalDT");

    if (!boton || !modal || !cerrar) {
        console.error("No se encontraron los elementos del buzón DT.");
        return;
    }

    boton.addEventListener("click", function(evento) {
        evento.preventDefault();
        renderizarBuzonDT();
        modal.style.setProperty("display", "flex", "important");
    });

    cerrar.addEventListener("click", function() {
        modal.style.display = "none";
    });

    //console.log("Evento del buzón conectado.");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarBuzonDT);
} else {
    inicializarBuzonDT();
}



// Elegir frase aleatoria sin repetir inmediatamente
function elegirMensajeDT(opciones) {

    let disponibles = opciones.filter(
        mensaje => mensaje !== ultimoTextoMensajeDT
    );

    if (disponibles.length === 0) {
        disponibles = opciones;
    }

    const elegido = disponibles[
        Math.floor(Math.random() * disponibles.length)
    ];

    ultimoTextoMensajeDT = elegido;

    return elegido;
}


// Posiciones
function nombrePosicion(pos) {

    const nombres = {

        PO: "portero",
        DFC: "defensa central",
        LI: "lateral izquierdo",
        LD: "lateral derecho",
        MO: "mediocampista ofensivo",
        MD: "mediocampista defensivo",
        DC: "delantero",
        EI: "extremo izquierdo",
        ED: "extremo derecho"

    };

    return nombres[pos] || pos;
}


/*========================================
   RECOMENDACIÓN DE FICHAJES
========================================*/

function generarRecomendacionFichajesDT() {

    const MAX_PLANTILLA = 30;

    const plantilla = plantillasJugadores[equipoUsuario];

    if (!plantilla || plantilla.length >= MAX_PLANTILLA) {
        return null;
    }

    const fuerzaEquipo = obtenerFuerzaTotal(equipoUsuario);

    const { min, max } = obtenerRangoFichajePorFuerza(fuerzaEquipo);

    const candidatos = [];

    Object.keys(plantillasJugadores).forEach(equipo => {

        if (equipo === equipoUsuario) return;

        plantillasJugadores[equipo].forEach(jugador => {

            if (jugador.media >= min && jugador.media <= max) {

                candidatos.push(jugador);

            }

        });

    });

    if (candidatos.length === 0) return null;

    candidatos.sort(() => Math.random() - 0.5);

    const espacios = MAX_PLANTILLA - plantilla.length;

    const maxCandidatos = Math.min(5, espacios, candidatos.length);

    const minCandidatos = Math.min(2, maxCandidatos);

    const cantidad = Math.floor(
        Math.random() * (maxCandidatos - minCandidatos + 1)
    ) + minCandidatos;

    const seleccionados = candidatos.slice(0, cantidad);

    const introducciones = [

        "Presidente, he estado siguiendo el mercado y encontré algunos jugadores que podrían darle más profundidad al equipo.",

        "He analizado distintas alternativas y considero que estos futbolistas podrían encajar en nuestra idea de juego.",

        "Creo que podemos aprovechar este mercado para reforzar algunas posiciones. Estas son mis recomendaciones.",

        "Tras revisar nuestra plantilla y las opciones disponibles, quisiera poner estos nombres a su consideración."

    ];

    let lista = "";

    seleccionados.forEach((jugador, index) => {

        lista += `${index + 1}. ${jugador.nombre} | ${nombrePosicion(jugador.posicion)} | Media: ${jugador.media}\n`;

    });

    return `${elegirMensajeDT(introducciones)}

Jugadores recomendados:

${lista}

La decisión final sobre las incorporaciones queda en sus manos.`;

}


/*========================================
   RECOMENDACIÓN DE VENTAS
========================================*/

function generarRecomendacionVentasDT() {

    const plantilla = plantillasJugadores[equipoUsuario];

    if (!plantilla || plantilla.length === 0) return null;

    const disponibles = plantilla.filter(
        jugador => jugador.leyenda !== true
    );

    if (disponibles.length === 0) return null;

    const valorados = disponibles.map(jugador => {

        const forma = jugador.forma ?? 0;

        let puntuacion =
            (100 - jugador.media) * 0.7 +
            (-forma) * 2 +
            Math.random() * 10;

        if (jugador.media >= 80) {
            puntuacion -= 15;
        }

        if (forma >= 4) {
            puntuacion -= 5;
        }

        return {
            jugador,
            puntuacion
        };

    });

    valorados.sort((a, b) => b.puntuacion - a.puntuacion);

    const cantidad = Math.floor(
        Math.random() * Math.min(4, valorados.length)
    ) + 1;

    const seleccionados = valorados
        .slice(0, cantidad)
        .map(item => item.jugador);

    const introducciones = [

        "Presidente, después de evaluar la plantilla, considero que estos jugadores podrían tener una salida si llega una oferta conveniente.",

        "He revisado la participación y el rendimiento del equipo. Estos son algunos casos en los que estudiaría una transferencia.",

        "Creo que podríamos liberar algunos espacios de la plantilla. Me gustaría que analizáramos estas posibles salidas.",

        "Estos futbolistas no están teniendo el protagonismo esperado en mis planes. Recomiendo escuchar ofertas por ellos."

    ];

    let lista = "";

    seleccionados.forEach((jugador, index) => {

        const forma = jugador.forma ?? 0;

        lista += `${index + 1}. ${jugador.nombre} | ${nombrePosicion(jugador.posicion)} | Forma: ${forma > 0 ? "+" : ""}${forma}\n`;

    });

    return `${elegirMensajeDT(introducciones)}

Jugadores cuya salida propongo estudiar:

${lista}

Estas son recomendaciones; ninguna transferencia se realizará sin su decisión.`;

}


/*========================================
   GENERAR MENSAJE DEL SEMESTRE
========================================*/

function generarMensajeSemestralDT() {

    if (!dtUsuario) return false;

    if (!equipoUsuario || !plantillasJugadores[equipoUsuario]) {
        return false;
    }

    const periodo = `${temporadaActual}-${semestreActual}`;

    // Evitar duplicados
    if (ultimoPeriodoMensajeDT === periodo) {
        return false;
    }

    const plantilla = plantillasJugadores[equipoUsuario];

    const tipos = [
        "fichajes",
        "ventas",
        "plantilla",
        "presidente",
        "sin_movimientos"
    ];

    // Evitar repetir el mismo tipo consecutivamente
    let disponibles = tipos.filter(
        tipo => tipo !== ultimoTipoMensajeDT
    );

    // Comprobar si se pueden recomendar fichajes
    const fuerza = obtenerFuerzaTotal(equipoUsuario);

    const rango = obtenerRangoFichajePorFuerza(fuerza);

    const hayCandidatos = Object.keys(plantillasJugadores).some(equipo => {

        if (equipo === equipoUsuario) return false;

        return plantillasJugadores[equipo].some(jugador =>
            jugador.media >= rango.min &&
            jugador.media <= rango.max
        );

    });

    if (plantilla.length >= 30 || !hayCandidatos) {

        disponibles = disponibles.filter(
            tipo => tipo !== "fichajes"
        );

    }

    // Comprobar si hay jugadores para vender
    const hayJugadoresVenta = plantilla.some(
        jugador => jugador.leyenda !== true
    );

    if (!hayJugadoresVenta) {

        disponibles = disponibles.filter(
            tipo => tipo !== "ventas"
        );

    }

    if (disponibles.length === 0) {
        disponibles = ["plantilla", "presidente", "sin_movimientos"];
    }

    // Elegir tipo de comunicación
    const tipo = disponibles[
        Math.floor(Math.random() * disponibles.length)
    ];

    let asunto = "";
    let texto = "";

    switch (tipo) {

        case "fichajes":

            asunto = "Recomendaciones de fichajes";

            texto = generarRecomendacionFichajesDT();

            if (!texto) {
                asunto = "Evaluación del mercado";
                texto = "Presidente, he revisado el mercado y no encontré incorporaciones que mejoren claramente nuestra plantilla. Prefiero esperar una mejor oportunidad.";
            }

            break;


        case "ventas":

            asunto = "Posibles salidas de la plantilla";

            texto = generarRecomendacionVentasDT();

            if (!texto) {
                asunto = "Evaluación de la plantilla";
                texto = "He revisado la plantilla y no encuentro jugadores cuya salida considere necesaria en este momento.";
            }

            break;


        case "plantilla":

            asunto = "Evaluación de la plantilla";

            texto = elegirMensajeDT([

                "Presidente, he analizado nuestra plantilla y considero que tenemos un equipo competitivo. Por ahora no veo necesario incorporar nuevos jugadores.",

                "Después de revisar todas las posiciones, creo que contamos con alternativas suficientes para afrontar este semestre.",

                "Considero que la plantilla actual tiene equilibrio y profundidad. Mi recomendación es mantener la base del equipo."

            ]);

            break;


        case "presidente":

            asunto = "Decisiones del mercado";

            texto = elegirMensajeDT([

                "Presidente, he estado revisando las necesidades del equipo. Dejo a su criterio las decisiones sobre fichajes y salidas durante este semestre.",

                "Confío en su criterio para gestionar el mercado. Por mi parte, trabajaré con los jugadores que estén a nuestra disposición.",

                "He evaluado las opciones, pero considero que la decisión final sobre las incorporaciones y las salidas debe quedar en sus manos."

            ]);

            break;


        case "sin_movimientos":

            asunto = "Planificación del semestre";

            texto = elegirMensajeDT([

                "Creo que lo mejor es mantener la base actual de la plantilla. No considero necesario realizar cambios en este mercado.",

                "No veo movimientos imprescindibles para este semestre. Podemos concentrarnos en trabajar con el grupo actual.",

                "Mi recomendación es no realizar movimientos por ahora y dar continuidad al proyecto deportivo."

            ]);

            break;

    }

    // Guardar en el buzón
    guardarMensajeDT(asunto, texto, tipo);

    ultimoTipoMensajeDT = tipo;
    ultimoPeriodoMensajeDT = periodo;

    return true;

}


/*========================================
   LIMPIAR BUZÓN
========================================*/

function limpiarDT() {

    mensajesBuzonDT = [];

    ultimoTipoMensajeDT = null;
    ultimoPeriodoMensajeDT = null;
    ultimoTextoMensajeDT = null;

    actualizarContadorBuzonDT();

    renderizarBuzonDT();

}



//despedir
function despedirDT() {
  if (!dtUsuario) {
    alert("No tienes DT para despedir.");
    return;
  }

  // limpiar DT actual
  dtUsuario = null;

  document.getElementById("fotoDT").src = "";
  document.getElementById("dtNombre").innerText = "Sin DT";
  document.getElementById("dtEstilo").innerText = "Estilo: -";

  // abrir nuevo modal de contratación
  mostrarOpcionesDT();
}

function obtenerDTsAleatorios(cantidad = 3) {
  const claves = Object.keys(entrenadores);
  const seleccionados = [];

  while (seleccionados.length < cantidad) {
    const random = claves[Math.floor(Math.random() * claves.length)];
    if (!seleccionados.includes(random)) {
      seleccionados.push(random);
    }
  }

  return seleccionados;
}

function mostrarOpcionesDT() {
   if (dtUsuario) {
    alert("Ya tienes DT debes despedirlo para contratar.");
    return;
  }
  
   if (!equipoUsuario) {
    alert("Elige un equipo.");
    return;
  }
  const modalOpciones = document.getElementById("modalContratarDT");
  const contenedor = document.getElementById("listaDTs");

  contenedor.innerHTML = "";

  const dts = obtenerDTsAleatorios(3);

  dts.forEach(clave => {
    const dt = entrenadores[clave];

    const div = document.createElement("div");
    div.classList.add("card-dt");

    div.innerHTML = `
      <img src="${dt.foto}" width="80">
      <h4>${dt.nombre}</h4>
      <p>${dt.estilo}</p>
      <button onclick="contratarDT('${clave}')">Contratar</button>
    `;

    contenedor.appendChild(div);
  });

  modalOpciones.style.display = "block";
}

function contratarDT(claveDT) {
  dtUsuario = entrenadores[claveDT];

  document.getElementById("fotoDT").src = dtUsuario.foto;
  document.getElementById("dtNombre").innerText = dtUsuario.nombre;
  document.getElementById("dtEstilo").innerText =
    `Estilo: ${dtUsuario.estilo}`;

  document.getElementById("modalContratarDT").style.display = "none";

agregarNotificacion( 
  "Nos complace comunicar oficialmente la contratación como nuevo Director Técnico del club. Al señor " + dtUsuario.nombre +
  "\nLe damos la bienvenida y le deseamos muchos éxitos en esta nueva etapa. " +
  "Atentamente, el Presidente y la Junta Directiva del Club."
);
}


function inicializarDTsPorEquipo() {
  const listaEquipos = [
    ...equiposPrimera.map(e => e.nombre),
    ...equiposSegunda.map(e => e.nombre)
  ];

  listaEquipos.forEach(equipo => {
    const claveDT = dtPorEquipo[equipo];
    if (claveDT) {
      equipoDeDT[claveDT] = equipo;
    }
  });
}
