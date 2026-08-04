import { Player, PlayerRating, AnnualRating } from './types';
import { randomGauss, getWeightedRandomIndices } from './utils';

export function calcularPuntajeJugador(playerOverall: number, equipoGano: 'gano' | 'empato' | 'perdio'): number {
    let baseResultado = 6.2;
    if (equipoGano === 'gano') baseResultado = 7.1;
    else if (equipoGano === 'empato') baseResultado = 6.7;

    const factorCalidad = (playerOverall - 70) * 0.03;
    const rendimientoPartido = randomGauss(0, 0.65);
    const puntajeFinal = baseResultado + factorCalidad + rendimientoPartido;

    return Math.max(5.0, Math.min(9.8, Math.round(puntajeFinal * 10) / 10));
}

export function simularCalificacionesPartido(
    plantel: Player[], 
    golesAFavor: number, 
    golesEnContra: number, 
    titularesIdx: number[], 
    suplentesIdx: number[]
): Record<string, PlayerRating> {
    
    const estadoPartido = golesAFavor > golesEnContra ? 'gano' : (golesAFavor === golesEnContra ? 'empato' : 'perdio');
    
    const arqIndices = plantel.map((p, i) => p.position === 'GK' ? i : -1).filter(i => i !== -1);
    const campoIndices = plantel.map((p, i) => p.position !== 'GK' ? i : -1).filter(i => i !== -1);
    
    let porteroElegido: number | null = null;
    if (arqIndices.length > 0) {
        const arqTitular = titularesIdx.find(i => arqIndices.includes(i)) ?? arqIndices[0];
        const arqSuplentes = arqIndices.filter(i => i !== arqTitular);
        porteroElegido = (arqSuplentes.length > 0 && Math.random() < 0.015) 
            ? arqSuplentes[Math.floor(Math.random() * arqSuplentes.length)] 
            : arqTitular;
    }

    const pesosCampo = campoIndices.map(idx => {
        if (titularesIdx.includes(idx)) return 0.92;
        if (suplentesIdx.includes(idx)) return 0.40;
        return 0.02;
    });

    const necesitaCampo = porteroElegido !== null ? 10 : 11;
    const titularesCampo = getWeightedRandomIndices(campoIndices, pesosCampo, necesitaCampo);
    
    const titularesFinales = [...titularesCampo];
    if (porteroElegido !== null) titularesFinales.push(porteroElegido);

    // Suplentes que ingresan 
    const convocadosBanco = suplentesIdx.filter(i => campoIndices.includes(i) && !titularesFinales.includes(i));
    const candidatos = convocadosBanco.length > 0 ? convocadosBanco : campoIndices.filter(i => !titularesFinales.includes(i));
    
    const suplentesIngresados = [];
    const copiacandidatos = [...candidatos];
    for(let i=0; i < Math.min(5, candidatos.length); i++) {
        const rndIdx = Math.floor(Math.random() * copiacandidatos.length);
        suplentesIngresados.push(copiacandidatos.splice(rndIdx, 1)[0]);
    }

    const calificaciones: Record<string, PlayerRating> = {};

    titularesFinales.forEach(idx => {
        const p = plantel[idx];
        calificaciones[p.name] = { jugador: p.name, pos: p.position, nota: calcularPuntajeJugador(p.overall, estadoPartido), partidos: 1 };
    });

    suplentesIngresados.forEach(idx => {
        const p = plantel[idx];
        calificaciones[p.name] = { jugador: p.name, pos: p.position, nota: calcularPuntajeJugador(p.overall - 0.4, estadoPartido), partidos: 1 };
    });

    return calificaciones;
}

export function calcularValoracionAnual(historial: Record<string, PlayerRating>[], plantelCompleto: Player[]): AnnualRating[] {
    const acumulador: Record<string, {pos: string, suma: number, pj: number}> = {};
    
    plantelCompleto.forEach(p => {
        acumulador[p.name] = { pos: p.position, suma: 0.0, pj: 0 };
    });

    historial.forEach(partido => {
        Object.values(partido).forEach(datos => {
            if (acumulador[datos.jugador]) {
                acumulador[datos.jugador].suma += datos.nota;
                acumulador[datos.jugador].pj += datos.partidos;
            }
        });
    });

    return Object.keys(acumulador).map(nombre => {
        const data = acumulador[nombre];
        const promedio = data.pj > 0 ? Math.round((data.suma / data.pj) * 100) / 100 : 0;
        return { jugador: nombre, pos: data.pos, nota: data.suma, partidos: data.pj, promedio };
    }).sort((a, b) => b.promedio - a.promedio || b.partidos - a.partidos);
}