/*
${equiposPrimera.some(e => e.nombre === nombreEquipo)
  ? "Primera A"
  : equiposSegunda.some(e => e.nombre === nombreEquipo)
    ? "Primera B"
    : "Tercera División"}
*/

// =============================================
// TORNEO DE TERCERA DIVISIÓN
// Sin ascensos ni descensos por ahora
// =============================================

let campeonC1S = {};
let campeonC2S = {};

let tablaC1 = [];
let tablaC2 = [];

let resultadosCuadrangularesC = null;
let resultadoFinalCActual = null;

// =============================================
// TORNEO TODOS CONTRA TODOS
// =============================================
function simularTorneoC(semestreActual) {
    if (!equipoUsuario) {
        alert("⚠️ Debes seleccionar un equipo antes de iniciar la simulación.");
        return;
    }

    resetearVista();

    let tablaC = equiposTercera.map(e => ({
        nombre: e.nombre,
        pts: 0,
        gf: 0,
        gc: 0
    }));

    for (let i = 0; i < equiposTercera.length; i++) {

        for (let j = i + 1; j < equiposTercera.length; j++) {

            const local = equiposTercera[i].nombre;
            const visita = equiposTercera[j].nombre;

            const resultado = simularPartido(local, visita);

            let eqLocal = tablaC.find(t => t.nombre === local);
            let eqVisita = tablaC.find(t => t.nombre === visita);

            eqLocal.pts += resultado.puntosA;
            eqLocal.gf += resultado.golesA;
            eqLocal.gc += resultado.golesB;

            eqVisita.pts += resultado.puntosB;
            eqVisita.gf += resultado.golesB;
            eqVisita.gc += resultado.golesA;
        }
    }

    tablaC.sort((a, b) =>
        b.pts - a.pts ||
        (b.gf - b.gc) - (a.gf - a.gc)
    );

    mostrarTabla("tablaC",tablaC,`Tercera División - ${temporadaActual}-${semestreActual}`,true);

    const clasificados = tablaC.slice(0, 8);

    const campeon = simularCuadrangularesC(clasificados);

    if (semestreActual === 1) {
        campeonC1S[temporadaActual] = campeon;
        tablaC1 = tablaC;

    } else {
        campeonC2S[temporadaActual] = campeon;
        tablaC2 = tablaC;
    }

    agregarNotificacion(`🏆 ¡${campeon} es el campeón de la Tercera División ${temporadaActual}-${semestreActual}!`);
    return campeon;
}


// =============================================
// CUADRANGULARES
// =============================================
function simularCuadrangularesC(clasificados) {

    let gruposC = {
        A: [],
        B: []
    };

    clasificados.forEach((equipo, i) => {

        if (i % 2 === 0) {
            gruposC.A.push(equipo);
        } else {
            gruposC.B.push(equipo);
        }

    });

    const calendario = [
        [[0, 1], [2, 3]],
        [[2, 0], [3, 1]],
        [[1, 2], [3, 0]],
        [[1, 0], [3, 2]],
        [[0, 2], [1, 3]],
        [[2, 1], [0, 3]]

    ];

    let resultados = {
        A: [],
        B: []
    };

    ["A", "B"].forEach(g => {

        const grupo = gruposC[g];

        resultados[g] = grupo.map(e => ({
            nombre: e.nombre,
            pts: 0,
            gf: 0,
            gc: 0
        }));

        calendario.forEach(partidos => {
            partidos.forEach(([localIdx, visitaIdx]) => {

                const equipoLocal = grupo[localIdx].nombre;
                const equipoVisita = grupo[visitaIdx].nombre;

                const partido = simularPartido(
                    equipoLocal,
                    equipoVisita
                );

                const filaLocal = resultados[g].find(
                    e => e.nombre === equipoLocal
                );

                const filaVisita = resultados[g].find(
                    e => e.nombre === equipoVisita
                );

                filaLocal.pts += partido.puntosA;
                filaLocal.gf += partido.golesA;
                filaLocal.gc += partido.golesB;

                filaVisita.pts += partido.puntosB;
                filaVisita.gf += partido.golesB;
                filaVisita.gc += partido.golesA;
            });
        });

        // Ordenar grupo
        resultados[g].sort((a, b) =>
            b.pts - a.pts ||
            (b.gf - b.gc) - (a.gf - a.gc)
        );

    });
    resultadosCuadrangularesC = resultados;

    // Mostrar grupos
    mostrarTabla("cuadrangularesC_A",resultados.A,"Tercera División - Grupo A - Cuadrangulares",false,[resultados.A[0].nombre]);
    mostrarTabla("cuadrangularesC_B",resultados.B,"Tercera División - Grupo B - Cuadrangulares",false,[resultados.B[0].nombre]);

    // Finalistas
    const finalistas = [
        resultados.A[0],
        resultados.B[0]
    ];
    return simularFinalC(finalistas);
}


// =============================================
// FINAL DE TERCERA DIVISIÓN
// =============================================
function simularFinalC(finalistas) {
    const [equipo1, equipo2] = finalistas;

    // Partido de ida
    const ida = simularPartido(
        equipo1.nombre,
        equipo2.nombre
    );

    // Partido de vuelta
    const vuelta = simularPartido(
        equipo2.nombre,
        equipo1.nombre
    );

    // Resultado global
    const goles1 = ida.golesA + vuelta.golesB;
    const goles2 = ida.golesB + vuelta.golesA;

    let campeon;

    if (goles1 > goles2) {
        campeon = equipo1.nombre;
    } else if (goles2 > goles1) {
        campeon = equipo2.nombre;
    } else {
        campeon = Math.random() < 0.5
            ? equipo1.nombre
            : equipo2.nombre;
    }

    resultadoFinalCActual = {
        equipo1: equipo1.nombre,
        equipo2: equipo2.nombre,
        golesIda: `${ida.golesA}-${ida.golesB}`,
        golesVuelta: `${vuelta.golesA}-${vuelta.golesB}`,
        global: `${goles1}-${goles2}`,
        campeon: campeon
    };

    
   function EscudoFinalC(nombre) {
        return `<img src="${getEscudoEquipo(nombre)}"
            onerror="this.src='escudos/default.png'"
            class="escudo">`;
    }

    const escudo1 = EscudoFinalC(equipo1.nombre);
    const escudo2 = EscudoFinalC(equipo2.nombre);
    const escudoCampeon = EscudoFinalC(campeon);

    // Mostrar en pantalla
  document.getElementById("finalC").innerHTML = `
    <h3>🏆 Final - Tercera Division</h3>
    <p>${escudo1} ${equipo1.nombre} ${ida.golesA}-${ida.golesB} ${equipo2.nombre} ${escudo2}(Ida)</p>
    <p>${escudo2} ${equipo2.nombre} ${vuelta.golesA}-${vuelta.golesB} ${equipo1.nombre} ${escudo1}(Vuelta)</p>
    <p>Resultado global: ${goles1}-${goles2}</p>
    <h4>⭐ Campeón: ${escudoCampeon} ${campeon}</h4>
  `;
    return campeon;
}