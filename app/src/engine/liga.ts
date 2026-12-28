import { Team, TeamStats, SimulationResult, PlayerRating, RevaluationReport, AnnualRating, Player } from './types';
import { getGolesPoisson, getCombinations } from './utils';
import { simularCalificacionesPartido, calcularValoracionAnual } from './calificaciones';
import { revalorizarPlantelPorTorneo, revalorizarPlantelCPU } from './revalorizacion';
import { ejecutarMercadoDePases } from './mercado';
import { LEAGUES_DB } from '../leagues';


function simularPartido(poderLocal: number, poderVisitante: number, isPlayoff: boolean): [number, number] {
    let local = poderLocal + 1.5;
    let diff = local - poderVisitante;
    if (isPlayoff) diff *= 0.4;
    const espLocal = Math.max(0.2, 1.3 + (diff * 0.12));
    const espVisita = Math.max(0.2, 1.3 - (diff * 0.12));
    return [getGolesPoisson(espLocal), getGolesPoisson(espVisita)];
}

function generarTablaVacia(grupo: Team[]): Record<string, TeamStats> {
    const t: Record<string, TeamStats> = {};
    grupo.forEach(eq => t[eq.nombre] = { nombre: eq.nombre, pts: 0, pj: 0, pg: 0, pe: 0, pp: 0, gf: 0, gc: 0, dif: 0, poder: eq.poder });
    return t;
}

function simularGrupo(grupo: Team[], equipoUsuarioNombre: string, titularesIdx: number[], suplentesIdx: number[]) {
    const tabla = generarTablaVacia(grupo);
    const cruces = getCombinations(grupo);
    const historial: Record<string, PlayerRating>[] = [];

    cruces.forEach(([eqA, eqB]) => {
        const [local, visita] = Math.random() > 0.5 ? [eqA, eqB] : [eqB, eqA];
        const [gl, gv] = simularPartido(local.poder, visita.poder, false);

        tabla[local.nombre].pj++; tabla[visita.nombre].pj++;
        tabla[local.nombre].gf += gl; tabla[local.nombre].gc += gv;
        tabla[visita.nombre].gf += gv; tabla[visita.nombre].gc += gl;

        if (local.nombre === equipoUsuarioNombre) {
            historial.push(simularCalificacionesPartido(local.players, gl, gv, titularesIdx, suplentesIdx));
        } else if (visita.nombre === equipoUsuarioNombre) {
            historial.push(simularCalificacionesPartido(visita.players, gv, gl, titularesIdx, suplentesIdx));
        }

        if (gl > gv) { tabla[local.nombre].pts += 3; tabla[local.nombre].pg++; tabla[visita.nombre].pp++; }
        else if (gv > gl) { tabla[visita.nombre].pts += 3; tabla[visita.nombre].pg++; tabla[local.nombre].pp++; }
        else { tabla[local.nombre].pts++; tabla[local.nombre].pe++; tabla[visita.nombre].pts++; tabla[visita.nombre].pe++; }
    });

    const tablaOrdenada = Object.values(tabla).map(s => {
        s.dif = s.gf - s.gc;
        return s;
    }).sort((a, b) => b.pts - a.pts || b.dif - a.dif || b.gf - a.gf);

    return { tabla: tablaOrdenada, historial };
}

function simularMataMata(eq1Nombre: string, eq2Nombre: string, equipos: Team[], equipoUsuarioNombre: string, titularesIdx: number[], suplentesIdx: number[]) {
    const eq1 = equipos.find(e => e.nombre === eq1Nombre)!;
    const eq2 = equipos.find(e => e.nombre === eq2Nombre)!;
    const [gl, gv] = simularPartido(eq1.poder, eq2.poder, true);

    let historial = null;
    if (eq1.nombre === equipoUsuarioNombre) historial = simularCalificacionesPartido(eq1.players, gl, gv, titularesIdx, suplentesIdx);
    else if (eq2.nombre === equipoUsuarioNombre) historial = simularCalificacionesPartido(eq2.players, gv, gl, titularesIdx, suplentesIdx);

    let ganador = gl > gv ? eq1Nombre : (gv > gl ? eq2Nombre : (Math.random() < 0.5 ? eq1Nombre : eq2Nombre));
    return { ganador, historial };
}


interface EstrategiaTorneo {
    simular(equipos: Team[], equipoUsuarioNombre: string, titularesIdx: number[], suplentesIdx: number[]): {
        campeon: string;
        tablaZonaA: TeamStats[];
        tablaZonaB: TeamStats[];
        historialTorneo: Record<string, PlayerRating>[];
    };
}

const FormatoLiga: EstrategiaTorneo = {
    simular(equipos, equipoUsuarioNombre, titularesIdx, suplentesIdx) {
        const { tabla, historial } = simularGrupo(equipos, equipoUsuarioNombre, titularesIdx, suplentesIdx);
        return {
            campeon: tabla[0].nombre, 
            tablaZonaA: tabla,
            tablaZonaB: [], 
            historialTorneo: historial
        };
    }
};

const FormatoCopaDeLaLiga: EstrategiaTorneo = {
    simular(equipos, equipoUsuarioNombre, titularesIdx, suplentesIdx) {
        const grupoA = equipos.filter((_, i) => i % 2 === 0);
        const grupoB = equipos.filter((_, i) => i % 2 !== 0);

        const resA = simularGrupo(grupoA, equipoUsuarioNombre, titularesIdx, suplentesIdx);
        const resB = simularGrupo(grupoB, equipoUsuarioNombre, titularesIdx, suplentesIdx);

        const historialTorneo = [...resA.historial, ...resB.historial];

        const cruce = (e1: string, e2: string) => {
            const { ganador, historial } = simularMataMata(e1, e2, equipos, equipoUsuarioNombre, titularesIdx, suplentesIdx);
            if (historial) historialTorneo.push(historial);
            return ganador;
        };

        const cuartos = [
            cruce(resA.tabla[0].nombre, resB.tabla[7].nombre), cruce(resB.tabla[3].nombre, resA.tabla[4].nombre),
            cruce(resA.tabla[2].nombre, resB.tabla[5].nombre), cruce(resB.tabla[1].nombre, resA.tabla[6].nombre),
            cruce(resB.tabla[0].nombre, resA.tabla[7].nombre), cruce(resA.tabla[3].nombre, resB.tabla[4].nombre),
            cruce(resB.tabla[2].nombre, resA.tabla[5].nombre), cruce(resA.tabla[1].nombre, resB.tabla[6].nombre)
        ];

        const semis = [cruce(cuartos[0], cuartos[1]), cruce(cuartos[2], cuartos[3]), cruce(cuartos[4], cuartos[5]), cruce(cuartos[6], cuartos[7])];
        const finalistas = [cruce(semis[0], semis[1]), cruce(semis[2], semis[3])];
        const campeon = cruce(finalistas[0], finalistas[1]);

        return {
            campeon,
            tablaZonaA: resA.tabla,
            tablaZonaB: resB.tabla,
            historialTorneo
        };
    }
};

const ESTRATEGIAS: Record<string, EstrategiaTorneo> = {
    'liga': FormatoLiga,
    'copa_de_la_liga': FormatoCopaDeLaLiga
};


export function simularTemporadaGlobal(
    mundoOriginal: Record<string, Team[]>, 
    agentesLibresOriginales: Player[],
    ligaActivaId: string, 
    equipoUsuarioNombre: string, 
    titularesIdx: number[], 
    suplentesIdx: number[]
): SimulationResult {
    
    const mundo = structuredClone(mundoOriginal);
    const agentesLibres = structuredClone(agentesLibresOriginales);
    const equiposLigaActiva = mundo[ligaActivaId];
    
    const formatoTorneo = (LEAGUES_DB[ligaActivaId] as any)?.formato || 'copa';
    
    const estrategia = ESTRATEGIAS[formatoTorneo] || ESTRATEGIAS['copa'];

    const { campeon, tablaZonaA, tablaZonaB, historialTorneo } = estrategia.simular(
        equiposLigaActiva, 
        equipoUsuarioNombre, 
        titularesIdx, 
        suplentesIdx
    );

    const equipoUsuario = equiposLigaActiva.find(e => e.nombre === equipoUsuarioNombre)!;
    const promediosTorneo = calcularValoracionAnual(historialTorneo, equipoUsuario.players);
    
    const todosLosRetirados: string[] = [];
    const reportesUsuario: RevaluationReport[] = [];

    Object.entries(mundo).forEach(([idLiga, equipos]) => {
        equipos.forEach(equipo => {
            if (idLiga === ligaActivaId && equipo.nombre === equipoUsuarioNombre) {
                const { plantelModificado, reportes, retirados } = revalorizarPlantelPorTorneo(equipo.players, promediosTorneo);
                equipo.players = plantelModificado;
                reportesUsuario.push(...reportes);
                todosLosRetirados.push(...retirados); 
            } else {
                const { plantelModificado, retirados } = revalorizarPlantelCPU(equipo.players);
                equipo.players = plantelModificado;
            }
            equipo.poder = equipo.players.reduce((sum, p) => sum + p.overall, 0) / equipo.players.length;
        });
    });

    return {
        campeon,
        formato: formatoTorneo,
        tablaZonaA,
        tablaZonaB,
        historialUsuario: historialTorneo,
        promediosTorneo,
        revalorizacion: reportesUsuario,
        equiposActualizados: equiposLigaActiva,
        retirados: todosLosRetirados,
        mundoActualizado: mundo,
        libresActualizados: agentesLibres
    };
}