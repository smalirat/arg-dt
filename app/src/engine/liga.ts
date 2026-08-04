import { Team, TeamStats, SimulationResult, PlayerRating, RevaluationReport } from './types';
import { getGolesPoisson, getCombinations } from './utils';
import { simularCalificacionesPartido, calcularValoracionAnual } from './calificaciones';
import { revalorizarPlantelPorTorneo, revalorizarPlantelCPU } from './revalorizacion';

function simularPartido(poderLocal: number, poderVisitante: number, isPlayoff: boolean): [number, number] {
    let local = poderLocal + 1.5;
    let diff = local - poderVisitante;
    if (isPlayoff) diff *= 0.4;
    const espLocal = Math.max(0.2, 1.3 + (diff * 0.12));
    const espVisita = Math.max(0.2, 1.3 - (diff * 0.12));
    return [getGolesPoisson(espLocal), getGolesPoisson(espVisita)];
}

export function simularTemporadaGlobal(
    mundoOriginal: Record<string, Team[]>, 
    ligaActivaId: string, 
    equipoUsuarioNombre: string, 
    titularesIdx: number[], 
    suplentesIdx: number[]
): SimulationResult {
    const mundo = structuredClone(mundoOriginal);
    const equiposLigaActiva = mundo[ligaActivaId];
    const historialUsuario: Record<string, PlayerRating>[] = [];
    const generarTablaVacia = (grupo: Team[]): Record<string, TeamStats> => {
        const t: Record<string, TeamStats> = {};
        grupo.forEach(eq => t[eq.nombre] = { nombre: eq.nombre, pts: 0, pj: 0, pg: 0, pe: 0, pp: 0, gf: 0, gc: 0, dif: 0, poder: eq.poder });
        return t;
    };

    const simularGrupo = (grupo: Team[]) => {
        const tabla = generarTablaVacia(grupo);
        const cruces = getCombinations(grupo);

        cruces.forEach(([eqA, eqB]) => {
            const [local, visita] = Math.random() > 0.5 ? [eqA, eqB] : [eqB, eqA];
            const [gl, gv] = simularPartido(local.poder, visita.poder, false);

            tabla[local.nombre].pj++; tabla[visita.nombre].pj++;
            tabla[local.nombre].gf += gl; tabla[local.nombre].gc += gv;
            tabla[visita.nombre].gf += gv; tabla[visita.nombre].gc += gl;

            if (local.nombre === equipoUsuarioNombre) {
                historialUsuario.push(simularCalificacionesPartido(local.players, gl, gv, titularesIdx, suplentesIdx));
            } else if (visita.nombre === equipoUsuarioNombre) {
                historialUsuario.push(simularCalificacionesPartido(visita.players, gv, gl, titularesIdx, suplentesIdx));
            }

            if (gl > gv) { tabla[local.nombre].pts += 3; tabla[local.nombre].pg++; tabla[visita.nombre].pp++; }
            else if (gv > gl) { tabla[visita.nombre].pts += 3; tabla[visita.nombre].pg++; tabla[local.nombre].pp++; }
            else { tabla[local.nombre].pts++; tabla[local.nombre].pe++; tabla[visita.nombre].pts++; tabla[visita.nombre].pe++; }
        });

        return Object.values(tabla).map(s => {
            s.dif = s.gf - s.gc;
            return s;
        }).sort((a, b) => b.pts - a.pts || b.dif - a.dif || b.gf - a.gf);
    };

    const grupoA = equiposLigaActiva.filter((_, i) => i % 2 === 0);
    const grupoB = equiposLigaActiva.filter((_, i) => i % 2 !== 0);

    const tablaA = simularGrupo(grupoA);
    const tablaB = simularGrupo(grupoB);

    const simularMataMata = (eq1Nombre: string, eq2Nombre: string): string => {
        const eq1 = equiposLigaActiva.find(e => e.nombre === eq1Nombre)!;
        const eq2 = equiposLigaActiva.find(e => e.nombre === eq2Nombre)!;
        const [gl, gv] = simularPartido(eq1.poder, eq2.poder, true);
        if (eq1.nombre === equipoUsuarioNombre) historialUsuario.push(simularCalificacionesPartido(eq1.players, gl, gv, titularesIdx, suplentesIdx));
        else if (eq2.nombre === equipoUsuarioNombre) historialUsuario.push(simularCalificacionesPartido(eq2.players, gv, gl, titularesIdx, suplentesIdx));

        if (gl > gv) return eq1Nombre;
        if (gv > gl) return eq2Nombre;
        return Math.random() < 0.5 ? eq1Nombre : eq2Nombre; 
    };

    const cuartos = [
        simularMataMata(tablaA[0].nombre, tablaB[7].nombre), simularMataMata(tablaB[3].nombre, tablaA[4].nombre),
        simularMataMata(tablaA[2].nombre, tablaB[5].nombre), simularMataMata(tablaB[1].nombre, tablaA[6].nombre),
        simularMataMata(tablaB[0].nombre, tablaA[7].nombre), simularMataMata(tablaA[3].nombre, tablaB[4].nombre),
        simularMataMata(tablaB[2].nombre, tablaA[5].nombre), simularMataMata(tablaA[1].nombre, tablaB[6].nombre)
    ];

    const semis = [simularMataMata(cuartos[0], cuartos[1]), simularMataMata(cuartos[2], cuartos[3]), simularMataMata(cuartos[4], cuartos[5]), simularMataMata(cuartos[6], cuartos[7])];
    const finalistas = [simularMataMata(semis[0], semis[1]), simularMataMata(semis[2], semis[3])];
    const campeon = simularMataMata(finalistas[0], finalistas[1]);

    const equipoUsuario = equiposLigaActiva.find(e => e.nombre === equipoUsuarioNombre)!;
    const promediosTorneo = calcularValoracionAnual(historialUsuario, equipoUsuario.players);
    const todosLosRetirados: string[] = [];
    const reportesUsuario: RevaluationReport[] = [];

    Object.entries(mundo).forEach(([idLiga, equipos]) => {
        equipos.forEach(equipo => {
            if (idLiga === ligaActivaId && equipo.nombre === equipoUsuarioNombre) {
                const { plantelModificado, reportes, retirados } = revalorizarPlantelPorTorneo(equipo.players, promediosTorneo);
                equipo.players = plantelModificado;
                reportesUsuario.push(...reportes);
                todosLosRetirados.push(...retirados.map(r => `[${equipo.nombre}] ${r}`));
            } else {
                const { plantelModificado, retirados } = revalorizarPlantelCPU(equipo.players);
                equipo.players = plantelModificado;
                todosLosRetirados.push(...retirados.map(r => `[${equipo.nombre}] ${r}`));
            }
            equipo.poder = equipo.players.reduce((sum, p) => sum + p.overall, 0) / equipo.players.length;
        });
    });

    return {
        campeon,
        tablaZonaA: tablaA,
        tablaZonaB: tablaB,
        historialUsuario,
        promediosTorneo,
        revalorizacion: reportesUsuario,
        equiposActualizados: equiposLigaActiva,
        retirados: todosLosRetirados,
        mundoActualizado: mundo 
    };
}