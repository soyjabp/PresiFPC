
// 📍 Información de estadios
const estadiosEquipos = {
   //Estadios Compartidos
   "Nacional": { nombre: "Atanasio Girardot", foto: "img/estadios/atanasio.png", capacidad: 44826 },
   "Medellín": { nombre: "Atanasio Girardot", foto: "img/estadios/atanasio.png", capacidad: 44826 },

   "Millonarios": { nombre: "El Campín", foto: "img/estadios/campin.png", capacidad: 39000 },
   "Santa Fe": { nombre: "El Campín", foto: "img/estadios/campin.png", capacidad: 39000 },

   "América": { nombre: "Pascual Guerrero", foto: "img/estadios/pascual.png", capacidad: 37900 },
   "Atlético FC": { nombre: "Pascual Guerrero", foto: "img/estadios/pascual.png", capacidad: 37900 },
   "Boca Jrs. Cali": { nombre: "Pascual Guerrero", foto: "img/estadios/pascual.png", capacidad: 37900 },
   "CA Boca Jrs": { nombre: "Pascual Guerrero", foto: "img/estadios/pascual.png", capacidad: 37900 },

   "Inter Bogotá": { nombre: "Metropolitano de Techo", foto: "img/estadios/techo.png", capacidad: 10000 },
   "Fortaleza": { nombre: "Metropolitano de Techo", foto: "img/estadios/techo.png", capacidad: 10000 },
   "Tigres": { nombre: "Metropolitano de Techo", foto: "img/estadios/techo.png", capacidad: 10000 },
   "Equidad": { nombre: "Metropolitano de Techo", foto: "img/estadios/techo.png", capacidad: 10000 },

   "B.Chico": { nombre: "La Independencia", foto: "img/estadios/independencia.png", capacidad: 20000 },
   "Patriotas": { nombre: "La Independencia", foto: "img/estadios/independencia.png", capacidad: 20000 },
   "Lanceros B.": { nombre: "La Independencia", foto: "img/estadios/independencia.png", capacidad: 20000 },

   "A.Petrolera": { nombre: "Daniel Villa Zapata", foto: "img/estadios/villazapata.png", capacidad: 10400 },
   "Oro Negro": { nombre: "Daniel Villa Zapata", foto: "img/estadios/villazapata.png", capacidad: 10400 },

   "Junior": { nombre: "Metropolitano", foto: "img/estadios/metro.png", capacidad: 46700 },
   "Uniautonoma": { nombre: "Metropolitano", foto: "img/estadios/metro.png", capacidad: 46700 },

   "Llaneros": { nombre: "Bello Horizonte", foto: "img/estadios/villavicencio.png", capacidad: 15000 },
   "Centauros V.": { nombre: "Bello Horizonte", foto: "img/estadios/villavicencio.png", capacidad: 15000 },

   "Alianza": { nombre: "Armando Maestre Pavajeau", foto: "img/estadios/maestre.png", capacidad: 11500 },
   "Valledupar": { nombre: "Armando Maestre Pavajeau", foto: "img/estadios/maestre.png", capacidad: 11500 },

   "Inter Palmira": { nombre: "Francisco Rivera Escobar", foto: "img/estadios/rivera.png", capacidad: 15300 },
   "IVC": { nombre: "Francisco Rivera Escobar", foto: "img/estadios/rivera.png", capacidad: 15300 },
   "Orsomarso": { nombre: "Francisco Rivera Escobar", foto: "img/estadios/rivera.png", capacidad: 15300 },

   "Barranquilla": { nombre: "Romelio Martinez", foto: "img/estadios/romelio.png", capacidad: 8600 },
   "Unicosta": { nombre: "Romelio Martinez", foto: "img/estadios/romelio.png", capacidad: 8600 },

   //Estadios con equipo Unico
   "Bucaramanga": { nombre: "Americo Montanini", foto: "img/estadios/americo.png", capacidad: 25000 },

   "Cali": { nombre: "Deportivo Cali", foto: "img/estadios/cali.png", capacidad: 42000 },

   "Tolima": { nombre: "Manuel Murillo Toro", foto: "img/estadios/mamut.png", capacidad: 30000 },

   "Águilas": { nombre: "Cincuentenario", foto: "img/estadios/cincuentenario.png", capacidad: 4000 },

   "Once Caldas": { nombre: "Palogrande", foto: "img/estadios/palogrande.png", capacidad: 35850 },

   "Pereira": { nombre: "Hernán Ramírez Villegas", foto: "img/estadios/ramirez.png", capacidad: 30300 },

   "Envigado": { nombre: "Polideportivo Sur", foto: "img/estadios/polideportivo.png", capacidad: 14000 },

   "U.Magdalena": { nombre: "Sierra Nevada", foto: "img/estadios/nevada.png", capacidad: 16000 },

   "Cucuta": { nombre: "General Santander", foto: "img/estadios/general.png", capacidad: 42000 },

   "Quindio": { nombre: "Centenario de Armenia", foto: "img/estadios/centenario.png", capacidad: 20700 },

   "Pasto": { nombre: "Departamental Libertad", foto: "img/estadios/departamental.png", capacidad: 20660 },

   "R.Cundinamarca": { nombre: "Municipal de Mosquera", foto: "img/estadios/mosquera.png", capacidad: 5440 },

   "Expreso Rojo": { nombre: "Luis Carlos Galan", foto: "img/estadios/galan.png", capacidad: 8000 },

   "Real Cartagena": { nombre: "Jaime Moron", foto: "img/estadios/moron.png", capacidad: 16000 },

   "Jaguares": { nombre: "Jaraguay", foto: "img/estadios/jaraguay.png", capacidad: 12000 },

   "R.Santander": { nombre: "Villa Concha", foto: "img/estadios/concha.png", capacidad: 5500 },

   "Leones": { nombre: "Metropolitano de Itagüí", foto: "img/estadios/ditaires.png", capacidad: 12000 },

   "Bogotá": { nombre: "Olaya Herrera", foto: "img/estadios/olaya.png", capacidad: 2500 },

   "P.Casanare": { nombre: "Santiago Atalayas", foto: "img/estadios/atalayas.png", capacidad: 10000 },

   "U.Popayan": { nombre: "Ciro Lopez", foto: "img/estadios/ciro.png", capacidad: 5000 },

   "Fiorentina": { nombre: "Alberto Buitrago", foto: "img/estadios/buitrago.png", capacidad: 6000 },

   "Huila": { nombre: "Plazas Alcid", foto: "img/estadios/gpa.png", capacidad: 12000 },

   "R.Sincelejo": { nombre: "Cumplido Sierra", foto: "img/estadios/cumplido.png", capacidad: 8000 },

   "Bajo Cauca": { nombre: "Orlando Anibal Monroy", foto: "img/estadios/oam.png", capacidad: 4000 },

   "R.San Andres": { nombre: " Erwin O'Neil", foto: "img/estadios/erwin.png", capacidad: 5000 },

   "Cortuluá": { nombre: "12 de Octubre", foto: "img/estadios/octubre.png", capacidad: 16000 }
};


function mostrarEstadio(nombreEquipo) {
  const estadio = estadiosEquipos[nombreEquipo];
  if (!estadio) return;

  document.getElementById("nombreEstadio").innerText = estadio.nombre;
  document.getElementById("fotoEstadio").src = estadio.foto;
  document.getElementById("capacidadEstadio").innerText = `${estadio.capacidad.toLocaleString()}`;
  
}



let taquillaCobrada = false;

function simularTaquilla() {
  if (taquillaCobrada) return;

  const estadio = estadiosEquipos[equipoUsuario];
  if (!estadio) return;

  const capacidad = estadio.capacidad;
  const fuerza = obtenerFuerzaTotal(equipoUsuario);

  // Precio elegido por el usuario
  const precioEntrada = Math.max(
    1,
    Number(document.getElementById("precioEntrada").value) || 50
  );

  // Clasificación según la fuerza del equipo
  let porcentajeMin;
  let porcentajeMax;

  if (fuerza >= 72) {
    porcentajeMin = 0.30;
    porcentajeMax = 0.50;
  } else if (fuerza >= 69) {
    porcentajeMin = 0.25;
    porcentajeMax = 0.42;
  } else if (fuerza >= 67) {
    porcentajeMin = 0.20;
    porcentajeMax = 0.35;
  } else if (fuerza >= 63) {
    porcentajeMin = 0.15;
    porcentajeMax = 0.28;
  } else if (fuerza >= 57) {
    porcentajeMin = 0.10;
    porcentajeMax = 0.20;
  } else {
    porcentajeMin = 0.05;
    porcentajeMax = 0.15;
  }

  // El precio modifica la asistencia
  // Precio 50 = asistencia normal
  // Precio mayor = menos espectadores
  // Precio menor = más espectadores
  const factorPrecio = Math.max(
    0.35,
    Math.min(1.25, Math.pow(50 / precioEntrada, 0.7))
  );

  // Simulación de los 9 partidos
  const asistencias = [];

  for (let i = 0; i < 9; i++) {
    const porcentaje =
      Math.random() * (porcentajeMax - porcentajeMin) + porcentajeMin;

    const asistencia = Math.min(
      capacidad,
      Math.round(capacidad * porcentaje * factorPrecio)
    );

    asistencias.push(asistencia);
  }

  // Total y promedio
  const asistenciaTotal = asistencias.reduce(
    (total, asistencia) => total + asistencia,
    0
  );

  const asistenciaPromedio = Math.round(asistenciaTotal / 9);

  // Taquilla: asistencia total por precio
  const ingresoSemestre = Math.round(
    asistenciaTotal * precioEntrada
  );

  // Límite económico
  const ingresoFinal = Math.min(ingresoSemestre, 10000000);

  // Sumar presupuesto
  sumarPresupuesto(ingresoFinal);

  balanceEconomico.taquilla += ingresoFinal;
  actualizarBalanceUI();

  taquillaCobrada = true;

  // Mostrar asistencia de los 9 partidos
  /*
  document.getElementById("asistenciasPartidos").innerText =
    asistencias.map((cantidad, i) =>
      `Partido ${i + 1}: ${cantidad.toLocaleString()} espectadores`
    ).join("\n");
    */

  // Mostrar total y promedio
  document.getElementById("resultadoAsistenciaTotal").innerText =
    asistenciaTotal.toLocaleString();

  document.getElementById("resultadoAsistencia").innerText =
    asistenciaPromedio.toLocaleString();

  // Mostrar taquilla
  document.getElementById("resultadoTaquilla").innerText =
    `$${ingresoFinal.toLocaleString()}`;

  // Mostrar precio utilizado
  document.getElementById("precioUtilizado").innerText =
    `$${precioEntrada.toLocaleString()}`;
}



/*
let taquillaCobrada = false;

function simularTaquilla() {
  if (taquillaCobrada) return;

  const estadio = estadiosEquipos[equipoUsuario];
  if (!estadio) return;

  const capacidad = estadio.capacidad;
  const fuerza = obtenerFuerzaTotal(equipoUsuario);

  let porcentajeMin = 0;
  let porcentajeMax = 0;

  // 🔥 Clasificación por fuerza
if (fuerza >= 72) {
  porcentajeMin = 0.30;
  porcentajeMax = 0.50;
} else if (fuerza >= 69) {
  porcentajeMin = 0.25;
  porcentajeMax = 0.42;
} else if (fuerza >= 67) {
  porcentajeMin = 0.20;
  porcentajeMax = 0.35;
} else if (fuerza >= 63) {
  porcentajeMin = 0.15;
  porcentajeMax = 0.28;
} else if (fuerza >= 57) {
  porcentajeMin = 0.10;
  porcentajeMax = 0.20;
} else {
  porcentajeMin = 0.05;
  porcentajeMax = 0.15;
}

  const porcentaje =
    Math.random() * (porcentajeMax - porcentajeMin) + porcentajeMin;

  const asistenciaPromedio = Math.round(capacidad * porcentaje);

  const precioEntrada = Math.random() * (80 - 55) + 55;
  const ingresoSemestre = Math.round(asistenciaPromedio *
        precioEntrada);

  // 🔒 Límite entre 0 y 10M
  const ingresoFinal = Math.min(ingresoSemestre, 10000000);

  sumarPresupuesto(ingresoFinal);

  balanceEconomico.taquilla += ingresoFinal;
  actualizarBalanceUI();

  taquillaCobrada = true;

  document.getElementById("resultadoAsistencia").innerText =
    ` ${asistenciaPromedio.toLocaleString()}`;

  document.getElementById("resultadoTaquilla").innerText =
    ` $${ingresoFinal.toLocaleString()}`;
}
*/