
// ==========================
// 📌 TORNEO DE LA B
// ==========================
let campeonB1S = {};
let campeonB2S = {};


let resultadosCuadrangularesB = null;
let resultadoFinalBActual = null;

let calendarioB1 = null;
let calendarioB2 = null;
let mensajesPrimeraB = [];
let tablaBModal = [];


function simularTorneoB(semestreActual) {
 if (!equipoUsuario) {
    alert("⚠️ Debes seleccionar un equipo antes de iniciar la simulación.");
    return;
  }

   resetearVista();
   
  // Tabla inicial
  let tablaB = equiposSegunda.map(e => ({
    nombre: e.nombre,
    pts: 0, gf: 0, gc: 0
  }));

  // Round robin (ida simple)
  for (let i = 0; i < equiposSegunda.length; i++) {
    for (let j = i + 1; j < equiposSegunda.length; j++) {
      const local = equiposSegunda[i].nombre;
      const visita = equiposSegunda[j].nombre;
      const resultado = simularPartido(local, visita);

      let eqLocal = tablaB.find(t => t.nombre === local);
      let eqVisita = tablaB.find(t => t.nombre === visita);

      eqLocal.pts += resultado.puntosA;
      eqLocal.gf += resultado.golesA;
      eqLocal.gc += resultado.golesB;

      eqVisita.pts += resultado.puntosB;
      eqVisita.gf += resultado.golesB;
      eqVisita.gc += resultado.golesA;
    }
  }

  // Ordenar
  tablaB.sort((a, b) => b.pts - a.pts || (b.gf - b.gc) - (a.gf - a.gc));

  // Mostrar tabla del semestre en pantalla
  mostrarTabla("tablaB", tablaB, `📊 Torneo Betplay - ${temporadaActual}-${semestreActual}`, true);

  // Clasificados a cuadrangulares
  const clasificados = tablaB.slice(0, 8);

  // Simular cuadrangulares
  const campeon = simularCuadrangularesB(clasificados);

  // Guardar campeón según semestre
  if (semestreActual === 1) {
    campeonB1S[temporadaActual] = campeon;
  } else {
    campeonB2S[temporadaActual] = campeon;
  }
   actualizarHistorialB();
  //alert(`🏆 Campeón Primera B - Semestre ${semestre}: ${campeon}`);
  agregarNotificacion(`🎉 ¡Felicidades!, La DIMAYOR felicita al Club: ${campeon} por ser Campeón de la Primera B - ${temporadaActual}-${semestreActual}`);
  agregarTitulo(campeon, "B");
  mostrarPalmaresColombia();
 
if (semestreActual === 1) {
  tablaB1 = tablaB;
} else {
  tablaB2 = tablaB;
}

  return campeon;
}


// ==========================
// 📌 CUADRANGULARES DE LA B
// ==========================
function simularCuadrangularesB(clasificados) {
  let gruposB = { A: [], B: [] };
  clasificados.forEach((equipo, i) => {
    if (i % 2 === 0) gruposB.A.push(equipo);
    else gruposB.B.push(equipo);
  });

  const calendario = [
    [[0, 1], [2, 3]],
    [[2, 0], [3, 1]],
    [[1, 2], [3, 0]],
    [[1, 0], [3, 2]],
    [[0, 2], [1, 3]],
    [[2, 1], [0, 3]]
  ];

  let resultados = { A: [], B: [] };

  ["A", "B"].forEach(g => {
    const grupo = gruposB[g];
    resultados[g] = grupo.map(e => ({
      nombre: e.nombre, pts: 0, gf: 0, gc: 0
    }));

    calendario.forEach(partidos => {
      partidos.forEach(([localIdx, visitaIdx]) => {
        const equipoLocal = grupo[localIdx].nombre;
        const equipoVisita = grupo[visitaIdx].nombre;

        const idxLocal = resultados[g].findIndex(e => e.nombre === equipoLocal);
        const idxVisita = resultados[g].findIndex(e => e.nombre === equipoVisita);

        const partido = simularPartido(equipoLocal, equipoVisita);

        resultados[g][idxLocal].pts += partido.puntosA;
        resultados[g][idxLocal].gf += partido.golesA;
        resultados[g][idxLocal].gc += partido.golesB;

        resultados[g][idxVisita].pts += partido.puntosB;
        resultados[g][idxVisita].gf += partido.golesB;
        resultados[g][idxVisita].gc += partido.golesA;
      });
    });

    resultados[g].sort((a, b) => b.pts - a.pts || (b.gf - b.gc) - (a.gf - a.gc));
  });

  // Finalistas
  const finalistasB = [resultados.A[0], resultados.B[0]];

  // Mostrar cuadrangulares en pantalla
   mostrarTabla("cuadrangularesB_A", resultados.A, "Torneo Betplay - Grupo A - Cuadrangulares", false, [resultados.A[0].nombre]);
   mostrarTabla("cuadrangularesB_B", resultados.B, "Torneo Betplay - Grupo B - Cuadrangulares", false, [resultados.B[0].nombre]);

  return simularFinalB(finalistasB);
}

// ==========================
// 📌 FINAL DE LA B
// ==========================
function simularFinalB(finalistas) {
  const [equipo1, equipo2] = finalistas;
  const ida = simularPartido(equipo1.nombre, equipo2.nombre);
  const vuelta = simularPartido(equipo2.nombre, equipo1.nombre);

  const goles1 = ida.golesA + vuelta.golesB;
  const goles2 = ida.golesB + vuelta.golesA;

  let campeon;
  if (goles1 > goles2) campeon = equipo1.nombre;
  else if (goles2 > goles1) campeon = equipo2.nombre;
  else campeon = Math.random() < 0.5 ? equipo1.nombre : equipo2.nombre;
  
  if (campeon === equipoUsuario) {
    primerabGanadasPorUsuario++;
    document.getElementById("titulospb").innerText = `Primera B: ${primerabGanadasPorUsuario}`;
  }

  function obtenerEscudo(nombre) {
  return `<img src="${getEscudoEquipo(nombre)}" 
    onerror="this.src='escudos/default.png'" 
    alt="${nombre}" 
    class="escudo">`;
}

  const escudo1 = obtenerEscudo(equipo1.nombre);
  const escudo2 = obtenerEscudo(equipo2.nombre);
  const escudoCampeon = obtenerEscudo(campeon);


  // Mostrar en pantalla
  document.getElementById("finalB").innerHTML = `
    <h3>🏆 Final - Primera B</h3>
    <p>${escudo1} ${equipo1.nombre} ${ida.golesA}-${ida.golesB} ${equipo2.nombre}${escudo2} (Ida)</p>
    <p>${escudo2} ${equipo2.nombre} ${vuelta.golesA}-${vuelta.golesB} ${equipo1.nombre}${escudo1} (Vuelta)</p>
    <h4>⭐ Campeón: ${escudoCampeon} ${campeon}</h4>
  `;
 
  return campeon;

}

function mostrarTablaHTML(tabla, titulo) {
  let html = `<h4>${titulo}</h4><table border="1"><tr><th>Equipo</th><th>Pts</th><th>GF</th><th>GC</th></tr>`;
  tabla.forEach(t => {
    html += `<tr><td>${t.nombre}</td><td>${t.pts}</td><td>${t.gf}</td><td>${t.gc}</td></tr>`;
  });
  html += `</table>`;
  return html;
}


/*
function prepararPartidoEnVivoB(local, visita) {
    const resultado = simularPartido(local, visita);

    return {
        equipoA: local,
        equipoB: visita,
        golesA: resultado.golesA,
        golesB: resultado.golesB,
        goleadoresA: [...(resultado.goleadoresA || [])],
        goleadoresB: [...(resultado.goleadoresB || [])],
        puntosA: resultado.puntosA,
        puntosB: resultado.puntosB
    };
}

// ==========================================
// ACTUALIZAR TABLA DE POSICIONES
// ==========================================

function actualizarTablaB(tabla, partido) {
    const local = tabla.find(e => e.nombre === partido.equipoA);
    const visita = tabla.find(e => e.nombre === partido.equipoB);

    if (!local || !visita) return;

    local.pts += partido.puntosA;
    local.gf += partido.golesA;
    local.gc += partido.golesB;

    visita.pts += partido.puntosB;
    visita.gf += partido.golesB;
    visita.gc += partido.golesA;
}

// ==========================================
// ORDENAR TABLA
// ==========================================

function ordenarTablaB(tabla) {
    return [...tabla].sort((a, b) =>
        b.pts - a.pts ||
        (b.gf - b.gc) - (a.gf - a.gc)
    );
}

// ==========================================
// SIMULAR TORNEO DE LA B
// ==========================================
function simularTorneoB(semestre) {
  if (!equipoUsuario) {
    alert("⚠️ Debes seleccionar un equipo antes de iniciar la simulación.");
    return [];
  }

  resetearVista();

  // Los mensajes de B se preparan por separado.
  mensajesSimulacion = [];

  const nombresB = equiposSegunda.map(e => e.nombre);

  // Crear y conservar los calendarios de cada semestre.
  if (!calendarioB1) {
    calendarioB1 = generarCalendarioSemestre(nombresB, false);

    calendarioB2 = calendarioB1.map(fecha => ({
      numero: fecha.numero,
      partidos: fecha.partidos.map(p => ({
        local: p.visita,
        visita: p.local
      }))
    }));
  }

  const calendarioB = semestre === 1
    ? calendarioB1
    : calendarioB2;

  let tablaB = nombresB.map(nombre => ({
    nombre,
    pts: 0,
    gf: 0,
    gc: 0
  }));

  const tablaTemporalB = nombresB.map(nombre => ({
    nombre,
    pts: 0,
    gf: 0,
    gc: 0
  }));

  // Calendario del equipo del usuario.
  let textoCalendario = `📅 Calendario de ${equipoUsuario}<br><br>`;

  calendarioB.forEach(fecha => {
    fecha.partidos.forEach(p => {
      if (p.local === equipoUsuario || p.visita === equipoUsuario) {
        const esLocal = p.local === equipoUsuario;
        const rival = esLocal ? p.visita : p.local;

        textoCalendario += `<div class="calendario-linea">Fecha ${fecha.numero}: <span class="${esLocal ? "local" : "visita"}">${equipoUsuario} vs ${rival} (${esLocal ? "L" : "V"})</span> </div>`;
      }
    });
  });

  mensajesSimulacion.push({
    titulo: "📅 Calendario - Torneo Betplay",
    texto: textoCalendario
  });

  // Simular todas las jornadas.
  calendarioB.forEach(fecha => {
    const partidos = [];

    fecha.partidos.forEach(p => {
      const resultado = simularPartido(p.local, p.visita);

      const eqA = tablaB.find(e => e.nombre === p.local);
      const eqB = tablaB.find(e => e.nombre === p.visita);

      eqA.pts += resultado.puntosA;
      eqA.gf += resultado.golesA;
      eqA.gc += resultado.golesB;

      eqB.pts += resultado.puntosB;
      eqB.gf += resultado.golesB;
      eqB.gc += resultado.golesA;

      partidos.push({
        equipoA: p.local,
        equipoB: p.visita,
        golesA: resultado.golesA,
        golesB: resultado.golesB,
        goleadoresA: [...resultado.goleadoresA],
        goleadoresB: [...resultado.goleadoresB]
      });
    });

    // Mensaje de partidos en vivo.
    mensajesSimulacion.push({
      titulo: `Torneo Betplay - Fecha ${fecha.numero} — En vivo`,
      enVivo: true,
      partidos
    });

    // Actualizar tabla parcial.
    partidos.forEach(p => {
      const eqA = tablaTemporalB.find(e => e.nombre === p.equipoA);
      const eqB = tablaTemporalB.find(e => e.nombre === p.equipoB);

      eqA.pts += p.golesA > p.golesB ? 3 : p.golesA === p.golesB ? 1 : 0;
      eqB.pts += p.golesB > p.golesA ? 3 : p.golesA === p.golesB ? 1 : 0;

      eqA.gf += p.golesA;
      eqA.gc += p.golesB;

      eqB.gf += p.golesB;
      eqB.gc += p.golesA;
    });

    const tablaParcial = JSON.parse(JSON.stringify(tablaTemporalB));

    tablaParcial.sort((a, b) =>
      b.pts - a.pts ||
      (b.gf - b.gc) - (a.gf - a.gc)
    );

    mensajesSimulacion.push({
      titulo: `Torneo Betplay - Tabla tras Fecha ${fecha.numero}`,
      texto: "",
      tabla: tablaParcial
    });
  });

  // Ordenar tabla definitiva.
  tablaB.sort((a, b) =>
    b.pts - a.pts ||
    (b.gf - b.gc) - (a.gf - a.gc)
  );

  tablaBModal = JSON.parse(JSON.stringify(tablaB));

  mostrarTabla(
    "tablaB",
    tablaB,
    `Torneo Betplay - ${temporadaActual}-${semestreActual}`,
    true
  );

  // Cuadrangulares y final también generan mensajes.
  const clasificados = tablaB.slice(0, 8);
  const campeon = simularCuadrangularesB(clasificados);

  if (semestreActual === 1) {
    campeonB1S[temporadaActual] = campeon;
    tablaB1 = tablaB;
  } else {
    campeonB2S[temporadaActual] = campeon;
    tablaB2 = tablaB;
  }

  actualizarHistorialB();

  agregarNotificacion(
    `🎉 ¡Felicidades!, La DIMAYOR felicita al Club: ${campeon} por ser Campeón del Torneo Betplay - ${temporadaActual}-${semestreActual}`
  );

  agregarTitulo(campeon, "B");
  mostrarPalmaresColombia();

  // Guardar los mensajes de B.
  mensajesPrimeraB = [...mensajesSimulacion];

    indiceMensaje = 0;
    mostrarModalSimulacion();
  

  return mensajesPrimeraB;
}


// ==========================================
// CUADRANGULARES DE LA B
// ==========================================

function simularCuadrangularesB(clasificados) {
  let gruposB = { A: [], B: [] };

  clasificados.forEach((equipo, i) => {
    if (i % 2 === 0) gruposB.A.push(equipo);
    else gruposB.B.push(equipo);
  });

  const calendario = [
    [[0, 1], [2, 3]],
    [[2, 0], [3, 1]],
    [[1, 2], [3, 0]],
    [[1, 0], [3, 2]],
    [[0, 2], [1, 3]],
    [[2, 1], [0, 3]]
  ];

  let resultados = { A: [], B: [] };

  ["A", "B"].forEach(g => {
    const grupo = gruposB[g];

    resultados[g] = grupo.map(e => ({
      nombre: e.nombre,
      pts: 0,
      gf: 0,
      gc: 0
    }));

    calendario.forEach((partidosFecha, fechaIndex) => {
      let texto = `📅 Primera B - Grupo ${g} - Fecha ${fechaIndex + 1}\n\n`;

      partidosFecha.forEach(([localIdx, visitaIdx]) => {
        const equipoLocal = grupo[localIdx].nombre;
        const equipoVisita = grupo[visitaIdx].nombre;

        const partido = simularPartido(equipoLocal, equipoVisita);

        const eqA = resultados[g].find(e => e.nombre === equipoLocal);
        const eqB = resultados[g].find(e => e.nombre === equipoVisita);

        eqA.pts += partido.puntosA;
        eqA.gf += partido.golesA;
        eqA.gc += partido.golesB;

        eqB.pts += partido.puntosB;
        eqB.gf += partido.golesB;
        eqB.gc += partido.golesA;

        texto += `${equipoLocal} ${partido.golesA} - ${partido.golesB} ${equipoVisita}\n`;
      });

      mensajesSimulacion.push({
        titulo: `🏆 Primera B - Cuadrangulares - Grupo ${g} - Fecha ${fechaIndex + 1}`,
        texto
      });

      const tablaGrupo = JSON.parse(JSON.stringify(resultados[g]));

      tablaGrupo.sort((a, b) =>
        b.pts - a.pts ||
        (b.gf - b.gc) - (a.gf - a.gc)
      );

      mensajesSimulacion.push({
        titulo: `📊 Primera B - Tabla Grupo ${g} - Fecha ${fechaIndex + 1}`,
        texto: "",
        tabla: tablaGrupo
      });
    });

    resultados[g].sort((a, b) =>
      b.pts - a.pts ||
      (b.gf - b.gc) - (a.gf - a.gc)
    );
  });

  // Conservar resultados para mostrar las tablas B.
  resultadosCuadrangularesB = resultados;

  mostrarTabla(
    "cuadrangularesB_A",
    resultados.A,
    "📊 Grupo A - Cuadrangulares B",
    false,
    [resultados.A[0].nombre]
  );

  mostrarTabla(
    "cuadrangularesB_B",
    resultados.B,
    "📊 Grupo B - Cuadrangulares B",
    false,
    [resultados.B[0].nombre]
  );

  const finalistasB = [resultados.A[0], resultados.B[0]];

  return simularFinalB(finalistasB);
}


// ==========================================
// FINAL DE LA B - IDA Y VUELTA
// ==========================================

function simularFinalB(finalistas) {
  const [equipo1, equipo2] = finalistas;

  const ida = simularPartido(equipo1.nombre, equipo2.nombre);
  const vuelta = simularPartido(equipo2.nombre, equipo1.nombre);

  const goles1 = ida.golesA + vuelta.golesB;
  const goles2 = ida.golesB + vuelta.golesA;

  let campeon;

  if (goles1 > goles2) campeon = equipo1.nombre;
  else if (goles2 > goles1) campeon = equipo2.nombre;
  else campeon = Math.random() < 0.5
    ? equipo1.nombre
    : equipo2.nombre;

  if (campeon === equipoUsuario) {
    primerabGanadasPorUsuario++;

    document.getElementById("titulospb").innerText =
      `Primera B: ${primerabGanadasPorUsuario}`;
  }

  // Mantener la presentación de la final en la página
  const escudo1 = `<img src="${getEscudoEquipo(equipo1.nombre)}" onerror="this.src='escudos/default.png'" class="escudo">`;
  const escudo2 = `<img src="${getEscudoEquipo(equipo2.nombre)}" onerror="this.src='escudos/default.png'" class="escudo">`;
  const escudoCampeon = `<img src="${getEscudoEquipo(campeon)}" onerror="this.src='escudos/default.png'" class="escudo">`;

  document.getElementById("finalB").innerHTML = `
    <h3>🏆 Final - Primera B</h3>
    <p>${escudo1} ${equipo1.nombre} ${ida.golesA}-${ida.golesB} ${equipo2.nombre} ${escudo2} (Ida)</p>
    <p>${escudo2} ${equipo2.nombre} ${vuelta.golesA}-${vuelta.golesB} ${equipo1.nombre} ${escudo1} (Vuelta)</p>
    <h4>⭐ Campeón: ${escudoCampeon} ${campeon}</h4>
  `;

  mensajesSimulacion.push({
  titulo: `🏆 Final - Torneo ${temporadaActual}-${semestreActual}`,
  texto:
    `${equipo1.nombre} ${ida.golesA}-${ida.golesB} ${equipo2.nombre} (Ida)\n\n` +
    `${equipo2.nombre} ${vuelta.golesA}-${vuelta.golesB} ${equipo1.nombre} (Vuelta)\n\n` +
    `⭐ Campeón: ${campeon}`
});

  return campeon;
}


// ==========================================
// TABLA HTML
// ==========================================

function mostrarTablaHTML(tabla, titulo) {

    let html = `
        <h4>${titulo}</h4>
        <table border="1">
            <tr>
                <th>Equipo</th>
                <th>Pts</th>
                <th>GF</th>
                <th>GC</th>
            </tr>
    `;

    tabla.forEach(t => {
        html += `
            <tr>
                <td>${t.nombre}</td>
                <td>${t.pts}</td>
                <td>${t.gf}</td>
                <td>${t.gc}</td>
            </tr>
        `;
    });

    html += `</table>`;

    return html;
}
*/


// ==========================
// 📌 ASCENSO REALISTA ACTUALIZADO
// ==========================
function simularAscensoRealista() {
  // Campeones de semestre ya simulados
  const campeon1S = campeonB1S[temporadaActual] || simularTorneoB(1);
  const campeon2S = campeonB2S[temporadaActual] || simularTorneoB(2);

  // 📊 Obtener tabla anual real sumando semestres
  let tablaAscenso = obtenerTablaAnualB();
  const tablaOrdenada = tablaAscenso.map(e => e.nombre);
  const top1 = tablaOrdenada[0];
  const top2 = tablaOrdenada[1];

  let equiposQueAscienden = [];
  let repechajeResultado = null;

  // ⚽ Lógica de ascenso
  if (campeon1S === campeon2S) {
    equiposQueAscienden.push(campeon1S);
    const [r1, r2] = tablaOrdenada.filter(e => e !== campeon1S);
    repechajeResultado = simularPartidoIdaVuelta(r1, r2);
    equiposQueAscienden.push(repechajeResultado.ganador);

  } else if ((campeon1S === top1 || campeon1S === top2) && (campeon2S === top1 || campeon2S === top2)) {
    equiposQueAscienden.push(campeon1S, campeon2S);

  } else if ((campeon1S === top1 || campeon1S === top2) || (campeon2S === top1 || campeon2S === top2)) {
    const ascendidoDirecto = (campeon1S === top1 || campeon1S === top2) ? campeon1S : campeon2S;
    const otroCampeon = ascendidoDirecto === campeon1S ? campeon2S : campeon1S;
    equiposQueAscienden.push(ascendidoDirecto);

    const mejorNoCampeon = tablaOrdenada.find(e => e !== campeon1S && e !== campeon2S);
    repechajeResultado = simularPartidoIdaVuelta(otroCampeon, mejorNoCampeon);
    equiposQueAscienden.push(repechajeResultado.ganador);

  } else {
    const final = simularPartidoIdaVuelta(campeon1S, campeon2S);
    const ganadorFinal = final.ganador;
    const perdedorFinal = ganadorFinal === campeon1S ? campeon2S : campeon1S;
    equiposQueAscienden.push(ganadorFinal);

    const mejorTabla = tablaOrdenada.find(e => e !== campeon1S && e !== campeon2S);
    repechajeResultado = simularPartidoIdaVuelta(perdedorFinal, mejorTabla);
    equiposQueAscienden.push(repechajeResultado.ganador);
  }

  // 📊 Mostrar en pantalla la tabla anual de la B
  mostrarTabla("segunda", tablaAscenso, `📊 Primera B - Reclasificación - ${temporadaActual}`, false, equiposQueAscienden);

// 🔼 Si la asamblea aprobó aumentar equipos, suben más clubes (sin duplicar)
if (numeroAscensosExtra > 0) {
  // Filtramos solo equipos que aún no ascendieron
  const posibles = tablaOrdenada.filter(e => !equiposQueAscienden.includes(e));
  const adicionales = posibles.slice(0, numeroAscensosExtra);

  // Agregar los nuevos equipos
  equiposQueAscienden = equiposQueAscienden.concat(adicionales);

  alert(`📈 Por decisión de la Asamblea, ascienden ${numeroAscensosExtra} equipos adicionales: ${adicionales.join(", ")}`);

  // Reset para volver a formato normal la próxima temporada
  numeroAscensosExtra = 0;
}

  return { tablaAscenso, equiposQueAscienden, repechaje: repechajeResultado };
}




let tablaB1 = [];
let tablaB2 = [];

function obtenerTablaAnualB() {
  let anual = {};

  [tablaB1, tablaB2].forEach(tabla => {
    tabla.forEach(e => {
      if (!anual[e.nombre]) {
        anual[e.nombre] = { nombre: e.nombre, pts: 0, gf: 0, gc: 0 };
      }
      anual[e.nombre].pts += e.pts;
      anual[e.nombre].gf += e.gf;
      anual[e.nombre].gc += e.gc;
    });
  });

  return Object.values(anual).sort((a, b) => 
    b.pts - a.pts || (b.gf - b.gc) - (a.gf - a.gc)
  );
}




function simularPartidoIdaVuelta(equipo1, equipo2) {
  const ida = simularPartido(equipo1, equipo2); // equipo1 local
  const vuelta = simularPartido(equipo2, equipo1); // equipo2 local

  const goles1 = ida.golesA + vuelta.golesB;
  const goles2 = ida.golesB + vuelta.golesA;
  const golesVisita1 = vuelta.golesB;
  const golesVisita2 = ida.golesB;

  let ganador;
  if (goles1 > goles2) {
    ganador = equipo1;
  } else if (goles2 > goles1) {
    ganador = equipo2;
  } else {
    if (golesVisita1 > golesVisita2) {
      ganador = equipo1;
    } else if (golesVisita2 > golesVisita1) {
      ganador = equipo2;
    } else {
      ganador = Math.random() < 0.5 ? equipo1 : equipo2;
    }
  }

  return {
    equipo1,
    equipo2,
    resultadoIda: `${ida.golesA} - ${ida.golesB}`,
    resultadoVuelta: `${vuelta.golesA} - ${vuelta.golesB}`,
    resultadoGlobal: `${goles1} - ${goles2}`,
    ganador
  };
}


function obtenerCampeonSemestre(semestre) {
  const pesos = [0.32, 0.16, 0.14, 0.13, 0.13, 0.12]; // pesos por posición 1–6
  const acumulado = pesos.map((p, i) => pesos.slice(0, i + 1).reduce((a, b) => a + b));

  const r = Math.random();
  let index = acumulado.findIndex(p => r <= p);
  if (index === -1) index = 0; // seguridad

  return equiposSegunda[index].nombre;
}
