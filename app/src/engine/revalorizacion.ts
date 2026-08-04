import { Player, AnnualRating, RevaluationReport } from './types';
import { randomGauss } from './utils';
import { generarNombreJugador } from './generador'; 




function procesarRetiro(jugador: Player, nuevaEdad: number, nuevoOvr: number, teamAvgOvr: number): Player | null {
    let baseRetirementChance = 0;
    if (nuevaEdad >= 40) baseRetirementChance = 0.85;
    else if (nuevaEdad >= 38) baseRetirementChance = 0.50;
    else if (nuevaEdad >= 36) baseRetirementChance = 0.25;
    else if (nuevaEdad >= 34) baseRetirementChance = 0.08;
    else if (nuevaEdad >= 32) baseRetirementChance = 0.02;

    if (baseRetirementChance === 0) return null;

    const diffOvr = nuevoOvr - teamAvgOvr;
    let modifier = 1.0;
    if (diffOvr > 6) modifier = 0.05;       
    else if (diffOvr > 3) modifier = 0.3;   
    else if (diffOvr < -4) modifier = 2.0;  

    const finalRetirementChance = baseRetirementChance * modifier;

    if (Math.random() < finalRetirementChance) {
        const regenAge = 16 + Math.floor(Math.random() * 3); 
        const regenPot = jugador.potential; 
        const baseRegenOvr = 45 + ((regenAge - 16) * 5) + Math.max(0, (regenPot - 70) * 0.3);
        let regenOvr = Math.round(randomGauss(baseRegenOvr, 3)); 
        regenOvr = Math.max(45, Math.min(regenOvr, regenPot - 3));

        return {
            name: generarNombreJugador(),
            position: jugador.position,
            age: regenAge,
            overall: regenOvr,
            potential: regenPot
        };
    }
    return null;
}




export function revalorizarPlantelPorTorneo(plantel: Player[], rankingTorneo: AnnualRating[]): { plantelModificado: Player[], reportes: RevaluationReport[], retirados: string[] } {
    const notasDict: Record<string, number> = {};
    rankingTorneo.forEach(item => notasDict[item.jugador] = item.promedio);

    const teamAvgOvr = plantel.reduce((sum, p) => sum + p.overall, 0) / plantel.length;
    const reportes: RevaluationReport[] = [];
    const retirados: string[] = []; 

    const plantelModificado = plantel.map(jugador => {
        const promedio = notasDict[jugador.name] || 6.5;
        let cambio = 0;

        if (promedio >= 7.5) cambio = 2;
        else if (promedio >= 7.0) cambio = 1;
        else if (promedio <= 6.3) cambio = -1;

        let nuevoOvr = jugador.overall + cambio;
        nuevoOvr = Math.min(jugador.potential, nuevoOvr);
        nuevoOvr = Math.max(45, nuevoOvr);
        const nuevaEdad = jugador.age + 1;

        const regen = procesarRetiro(jugador, nuevaEdad, nuevoOvr, teamAvgOvr);
        if (regen) {
            retirados.push(`🚪 ${jugador.name} (${nuevaEdad}a, OVR ${nuevoOvr}) colgó los botines. Nació su regen: 👶 ${regen.name} (${regen.age}a, OVR ${regen.overall}, POT ${regen.potential})`);
            return regen;
        }

        if (nuevoOvr !== jugador.overall) {
            reportes.push({
                nombre: jugador.name,
                pos: jugador.position,
                viejo: jugador.overall,
                nuevo: nuevoOvr,
                diff: nuevoOvr - jugador.overall
            });
        }

        return { ...jugador, age: nuevaEdad, overall: nuevoOvr };
    });

    return { plantelModificado, reportes, retirados };
}




export function revalorizarPlantelCPU(plantel: Player[]): { plantelModificado: Player[], retirados: string[] } {
    const teamAvgOvr = plantel.reduce((sum, p) => sum + p.overall, 0) / plantel.length;
    const retirados: string[] = [];

    const plantelModificado = plantel.map(jugador => {
        const gap = jugador.potential - jugador.overall;
        let cambio = 0;

        if (jugador.age < 27 && gap > 0) {
            let factor = 0;
            if (jugador.age <= 19) factor = 0.35;      
            else if (jugador.age <= 23) factor = 0.20; 
            else if (jugador.age <= 26) factor = 0.10; 

            const growth = gap * factor;
            cambio = Math.round(randomGauss(growth, 1.2)); 
            cambio = Math.max(0, Math.min(cambio, gap));   
        } else if (jugador.age >= 31) {
            const decline = jugador.age >= 34 ? -2 : -1;
            cambio = Math.round(randomGauss(decline, 0.5));
            cambio = Math.min(0, cambio);
        }

        let nuevoOvr = jugador.overall + cambio;
        nuevoOvr = Math.min(jugador.potential, nuevoOvr);
        nuevoOvr = Math.max(45, nuevoOvr);
        const nuevaEdad = jugador.age + 1;

        const regen = procesarRetiro(jugador, nuevaEdad, nuevoOvr, teamAvgOvr);
        if (regen) {
            retirados.push(`🚪 ${jugador.name} (${nuevaEdad}a, OVR ${nuevoOvr}) colgó los botines. Nació su regen: 👶 ${regen.name} (${regen.age}a, OVR ${regen.overall}, POT ${regen.potential})`);
            return regen;
        }

        return { ...jugador, age: nuevaEdad, overall: nuevoOvr };
    });

    return { plantelModificado, retirados };
}