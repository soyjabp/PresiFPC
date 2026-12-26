
//MORAL EQUIPO
function ajustarMoralHinchada(resultado) {
  if (resultado === "ganado") moralHinchada = Math.min(200, moralHinchada + 20);
  else if (resultado === "empatado") moralHinchada = Math.min(200, moralHinchada + 2);
  else if (resultado === "perdido") moralHinchada = Math.max(0, moralHinchada - 20);

  //evaluarMoralHinchada(); // 👈 llamada aquí
}

function actualizarMoralHinchadaUI() {
  const moralUI = document.getElementById("moralHinchada");
  const barra = document.getElementById("barraMoral");

  let emoji = "😬";
  let color = "#f1c40f"; // amarillo

  if (moralHinchada >= 120) {
    emoji = "🤩";
    color = "#27ae60"; // verde
  } else if (moralHinchada <= 40) {
    emoji = "🤬";
    color = "#c0392b"; // rojo
  }

  moralUI.textContent = `Moral Hinchada: ${emoji} ${moralHinchada}`;

  // Actualizar ancho y color de la barra
  barra.style.width = `${(moralHinchada / 200) * 100}%`; // normalizado a 100%
  barra.style.backgroundColor = color;
}


// =======================
// 📩 Sistema de buzón
// =======================

//let notificacionPendiente = null; // almacena el mensaje
//let mensajesPendientes = 0;
let esDespido = false;

function evaluarMoralHinchada() {
  if (moralEvaluadaEsteSemestre) return;

  const division = obtenerDivision(equipoUsuario);

  let mensaje = "";
  let posicionFinal = 0;
  let posicionFinalB = 0;
  //let campeonActual = null;

  // 🔎 Obtener posición del usuario en la tabla
  if (tabla && Array.isArray(tabla)) {
    const pos = tabla.findIndex(t => t.nombre === equipoUsuario);
    posicionFinal = pos >= 0 ? pos + 1 : null;
  }

  if (tablaB && Array.isArray(tablaB)) {
    const posB = tablaB.findIndex(t => t.nombre === equipoUsuario);
    posicionFinalB = posB >= 0 ? posB + 1 : null;
  }

if (division === "primera") {
  if (campeonActual === equipoUsuario) {
    mensaje = "🏆 La Junta Directiva felicita a la Presidencia por la obtención del campeonato. La hinchada celebra este histórico logro y reconoce la gestión realizada. ¡Un título que fortalece el prestigio de nuestra institución!";

  } else if (posicionFinal === 1) {
    mensaje = "🥇 Desde la Junta Directiva destacamos el excelente desempeño del equipo. La afición se encuentra ilusionada y considera que estamos construyendo un proyecto competitivo. Esperamos que este rendimiento se traduzca pronto en títulos.";

  } else if (posicionFinal <= 8) {
    mensaje = "💪 La Junta Directiva considera positiva la campaña realizada. La hinchada reconoce el compromiso del club y valora haber estado entre los mejores. Existe satisfacción, aunque sabemos que nuestra institución siempre debe aspirar a más.";

  } else if (posicionFinal >= 9 && posicionFinal <= 11) {
    mensaje = "😐 La Junta Directiva ha recibido algunas manifestaciones de inconformidad por parte de los aficionados. Aunque el equipo estuvo cerca de los objetivos, la hinchada esperaba una clasificación. Confiamos en que la Presidencia tome las medidas necesarias.";

  } else if (posicionFinal >= 12 && posicionFinal <= 13) {
    mensaje = "📉 La Junta Directiva expresa su preocupación por los resultados obtenidos. La afición considera insuficiente esta campaña y comienza a cuestionar el rumbo del proyecto deportivo. La Presidencia deberá evaluar los ajustes necesarios. (-1)";
    modificarFuerzaEquipo(-1);

  } else if (posicionFinal >= 14 && posicionFinal <= 15) {
    mensaje = "😕 La inconformidad entre los aficionados ha aumentado. La Junta Directiva considera que el rendimiento estuvo por debajo de las expectativas institucionales. Esperamos una respuesta contundente de la Presidencia para recuperar la confianza de la hinchada. (-2)";
    modificarFuerzaEquipo(-2);

  } else if (posicionFinal >= 16 && posicionFinal <= 17) {
    mensaje = "🚨 La Junta Directiva manifiesta su profunda preocupación. La hinchada ha perdido la paciencia y exige explicaciones por esta campaña. La continuidad del proyecto presidencial comienza a generar dudas entre los sectores del club. (-3)";
    modificarFuerzaEquipo(-3);

  } else if (posicionFinal >= 18) {
    mensaje = "🔴 La Junta Directiva considera inaceptable el desempeño deportivo del equipo. La hinchada exige cambios inmediatos y la presión sobre la Presidencia es máxima. La continuidad de la actual administración será sometida a una evaluación extraordinaria.";
    esDespido = true;
  }
}

// ==========================
// ⚽ SEGUNDA DIVISIÓN
// ==========================
else if (division === "segunda") {
  if (posicionFinalB === 1) {
    mensaje = "🥇 La Junta Directiva felicita a la Presidencia por el liderato conseguido. La hinchada reconoce el esfuerzo de la institución y mantiene viva la ilusión del ascenso. Sin embargo, todavía queda camino por recorrer.";

  } else if (posicionFinalB <= 8) {
    mensaje = "👏 La Junta Directiva considera que el equipo ha cumplido parcialmente con las expectativas. La afición reconoce el esfuerzo, pero tiene claro que el objetivo institucional es conseguir el ascenso.";

  } else if (posicionFinalB >= 9 && posicionFinalB <= 11) {
    mensaje = "😐 La Junta Directiva lamenta no haber alcanzado los primeros puestos. La hinchada comienza a mostrar impaciencia y espera que la Presidencia impulse cambios para el próximo semestre.";

  } else if (posicionFinalB >= 12 && posicionFinalB <= 13) {
    mensaje = "📉 La Junta Directiva expresa su descontento con los resultados. Los aficionados consideran que el proyecto deportivo está estancado y exigen una reacción de la Presidencia. (-1)";
    modificarFuerzaEquipo(-1);

  } else if (posicionFinalB >= 14 && posicionFinalB <= 16) {
    mensaje = "🚨 La situación deportiva es preocupante. La Junta Directiva ha recibido fuertes críticas de los aficionados, quienes cuestionan la gestión de la institución. La Presidencia deberá asumir responsabilidades y tomar decisiones importantes para cambiar el rumbo del club. (-2)";
    modificarFuerzaEquipo(-2);
  }
} else{
  mensaje = "Un solo objetivo: ¡el ascenso! Metan huevo y corazón, que la tribuna los lleva en hombros hasta la B.";
}

  agregarNotificacion(mensaje);
  moralEvaluadaEsteSemestre = true;
}



/*
function MostrarModal() {
  if (!notificacionPendiente) return;

  document.getElementById("notificacionTexto").innerText = notificacionPendiente;
  document.getElementById("buzonModal").style.display = "flex";

  // al abrir modal, se consume un mensaje
  mensajesPendientes--;
  notificacionPendiente = null;
  actualizarBuzon();
}
*/

let notificacionesPendientes = [];
let mensajesPendientes = 0;

/*
function agregarNotificacion(mensaje){
    notificacionesPendientes.push(mensaje);
    mensajesPendientes++;
    actualizarBuzon();
}
*/

function agregarNotificacion(mensaje, campeon = null) {

    notificacionesPendientes.push({
        mensaje: mensaje,
        campeon: campeon
    });

    mensajesPendientes++;

    actualizarBuzon();
}

/*
function MostrarModal() {
    if (notificacionesPendientes.length === 0) return;

    let mensaje = notificacionesPendientes.shift();

    document.getElementById("notificacionTexto").innerText = mensaje;
    document.getElementById("buzonModal").style.display = "flex";

    mensajesPendientes--;
    actualizarBuzon();
}
*/

function MostrarModal() {

    if (notificacionesPendientes.length === 0) return;

    const notificacion = notificacionesPendientes.shift();

    document.getElementById("notificacionTexto").innerText = notificacion.mensaje;

    document.getElementById("buzonModal").style.display = "flex";

    // Reproducir audio SOLO si esta notificación tiene campeón
    if (notificacion.campeon) {
        reproducirAudioCampeon(notificacion.campeon);
    }

    mensajesPendientes--;

    actualizarBuzon();
}









document.getElementById("cerrarModal").onclick = function () {
  document.getElementById("buzonModal").style.display = "none";

  // ✅ ahora depende del flag, no del texto
  if (esDespido) {
      abrirDespido();
      //location.reload();
  }
// Si fue despedido, reinicia
  if (document.getElementById("notificacionTexto").innerText.includes("despedido")) {
     abrirDespido();
    //location.reload();
}
};

document.getElementById("buzonNotificaciones").onclick = MostrarModal;


function actualizarBuzon() {
  const buzon = document.getElementById("buzonNotificaciones");
  const contador = document.getElementById("contadorBuzon");

  if (mensajesPendientes > 0) {
    buzon.style.display = "block";
    contador.style.display = "inline-block";
    contador.innerText = mensajesPendientes;
  } else {
    //buzon.style.display = "none";
    contador.style.display = "none";
  }
}


