import { Team, Position, Player } from './types';

export type FormationName = '4-3-3' | '4-4-2' | '3-5-2' | '4-2-3-1' | '4-3-1-2' | '5-3-2' | '3-4-3' | '4-1-4-1';
export type FormationSlot = { id: string; position: Position; x: number; y: number; };

export const positionLabels: Record<string, string> = { 
    GK: 'ARQ', CB: 'DFC', LB: 'LI', RB: 'LD', LWB: 'CAI', RWB: 'CAD', 
    CDM: 'MCD', CM: 'MC', CAM: 'MCO', LM: 'MI', RM: 'MD', 
    LW: 'EI', RW: 'ED', CF: 'SD', ST: 'DC' 
}; //? hace falta?

export const NEIGHBORS: Record<Position, Position[]> = {
    GK: [],
    CB: ['LB', 'RB', 'CDM'],
    LB: ['LWB', 'CB'],
    RB: ['RWB', 'CB'],
    LWB: ['LB', 'LM'],
    RWB: ['RB', 'RM'],
    CDM: ['CM', 'CB'],
    CM: ['CDM', 'CAM', 'LM', 'RM'],
    CAM: ['CM', 'CF'],
    LM: ['LWB', 'CM', 'LW'],
    RM: ['RWB', 'CM', 'RW'],
    LW: ['LM', 'CF', 'ST'],
    RW: ['RM', 'CF', 'ST'],
    CF: ['CAM', 'ST', 'LW', 'RW'],
    ST: ['CF', 'LW', 'RW']
};

const FAMILIES: Record<Position, Position[]> = {
    GK: [],
    CB: ['CDM'],
    LB: ['RB', 'LWB'],
    RB: ['LB', 'RWB'],
    LWB: ['RWB', 'LM', 'LB'],
    RWB: ['RB', 'LWB', 'RM'],
    CDM: ['CM', 'CB'],
    CM: ['CDM', 'CAM'],
    CAM: ['CM', 'CF'],
    LM: ['RM', 'LWB', 'LW'],
    RM: ['LM', 'RWB', 'RW'],
    LW: ['RW', 'LM'],
    RW: ['LW', 'RM'],
    CF: ['CAM', 'ST'],
    ST: ['CF']
};

const LINES: Record<string, Position[]> = {
    DEF: ['CB', 'LB', 'RB', 'LWB', 'RWB'],
    MID: ['CDM', 'CM', 'CAM', 'LM', 'RM'],
    FWD: ['LW', 'RW', 'CF', 'ST']
};

export function getEffectiveOvr(player: Player, targetPos: Position): number {
    if (player.position === targetPos || player.secondaryPositions.includes(targetPos)) return player.overall;
    if (player.position === 'GK' || targetPos === 'GK') return Math.floor(player.overall * 0.15); 
    if (FAMILIES[player.position].includes(targetPos)) return Math.floor(player.overall * 0.85);

    const playerLine = Object.keys(LINES).find(k => LINES[k].includes(player.position))!;
    const targetLine = Object.keys(LINES).find(k => LINES[k].includes(targetPos))!;
    if (
        (playerLine === 'DEF' && targetLine === 'MID') ||
        (playerLine === 'MID' && (targetLine === 'DEF' || targetLine === 'FWD')) ||
        (playerLine === 'FWD' && targetLine === 'MID')
    ) return Math.floor(player.overall * 0.70);

    return Math.floor(player.overall * 0.50); 
}

export const formations: Record<FormationName, FormationSlot[]> = {
  '4-3-3': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lb', position: 'LB', x: 14, y: 69 }, { id: 'lcb', position: 'CB', x: 38, y: 74 },
    { id: 'rcb', position: 'CB', x: 62, y: 74 }, { id: 'rb', position: 'RB', x: 86, y: 69 },
    { id: 'lcm', position: 'CM', x: 25, y: 46 }, { id: 'cm', position: 'CM', x: 50, y: 53 },
    { id: 'rcm', position: 'CM', x: 75, y: 46 },
    { id: 'lw', position: 'LW', x: 20, y: 20 }, { id: 'st', position: 'ST', x: 50, y: 13 },
    { id: 'rw', position: 'RW', x: 80, y: 20 },
  ],
  '4-4-2': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lb', position: 'LB', x: 14, y: 69 }, { id: 'lcb', position: 'CB', x: 38, y: 74 },
    { id: 'rcb', position: 'CB', x: 62, y: 74 }, { id: 'rb', position: 'RB', x: 86, y: 69 },
    { id: 'lm', position: 'LM', x: 15, y: 44 }, { id: 'lcm', position: 'CM', x: 38, y: 49 },
    { id: 'rcm', position: 'CM', x: 62, y: 49 }, { id: 'rm', position: 'RM', x: 85, y: 44 },
    { id: 'lst', position: 'ST', x: 37, y: 17 }, { id: 'rst', position: 'ST', x: 63, y: 17 },
  ],
  '3-5-2': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lcb', position: 'CB', x: 25, y: 70 }, { id: 'cb', position: 'CB', x: 50, y: 76 },
    { id: 'rcb', position: 'CB', x: 75, y: 70 },
    { id: 'lwb', position: 'LM', x: 12, y: 44 }, { id: 'lcm', position: 'CM', x: 34, y: 49 },
    { id: 'cam', position: 'CAM', x: 50, y: 36 }, { id: 'rcm', position: 'CM', x: 66, y: 49 },
    { id: 'rwb', position: 'RM', x: 88, y: 44 },
    { id: 'lst', position: 'ST', x: 37, y: 16 }, { id: 'rst', position: 'ST', x: 63, y: 16 },
  ],
  '4-2-3-1': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lb', position: 'LB', x: 14, y: 69 }, { id: 'lcb', position: 'CB', x: 38, y: 74 },
    { id: 'rcb', position: 'CB', x: 62, y: 74 }, { id: 'rb', position: 'RB', x: 86, y: 69 },
    { id: 'ldm', position: 'CDM', x: 38, y: 55 }, { id: 'rdm', position: 'CDM', x: 62, y: 55 },
    { id: 'lam', position: 'CAM', x: 20, y: 34 }, { id: 'cam', position: 'CAM', x: 50, y: 31 },
    { id: 'ram', position: 'CAM', x: 80, y: 34 }, { id: 'st', position: 'ST', x: 50, y: 12 },
  ],
  '4-3-1-2': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lb', position: 'LB', x: 14, y: 69 }, { id: 'lcb', position: 'CB', x: 38, y: 74 },
    { id: 'rcb', position: 'CB', x: 62, y: 74 }, { id: 'rb', position: 'RB', x: 86, y: 69 },
    { id: 'lcm', position: 'CM', x: 28, y: 50 }, { id: 'cdm', position: 'CDM', x: 50, y: 55 },
    { id: 'rcm', position: 'CM', x: 72, y: 50 }, { id: 'cam', position: 'CAM', x: 50, y: 36 },
    { id: 'lst', position: 'ST', x: 37, y: 16 }, { id: 'rst', position: 'ST', x: 63, y: 16 },
  ],
  '5-3-2': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lwb', position: 'LWB', x: 12, y: 62 }, { id: 'lcb', position: 'CB', x: 30, y: 75 },
    { id: 'cb', position: 'CB', x: 50, y: 77 }, { id: 'rcb', position: 'CB', x: 70, y: 75 },
    { id: 'rwb', position: 'RWB', x: 88, y: 62 },
    { id: 'lcm', position: 'CM', x: 30, y: 48 }, { id: 'cm', position: 'CM', x: 50, y: 52 },
    { id: 'rcm', position: 'CM', x: 70, y: 48 },
    { id: 'lst', position: 'ST', x: 37, y: 16 }, { id: 'rst', position: 'ST', x: 63, y: 16 },
  ],
  '3-4-3': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lcb', position: 'CB', x: 25, y: 74 }, { id: 'cb', position: 'CB', x: 50, y: 77 },
    { id: 'rcb', position: 'CB', x: 75, y: 74 },
    { id: 'lm', position: 'LM', x: 15, y: 48 }, { id: 'lcm', position: 'CM', x: 35, y: 52 },
    { id: 'rcm', position: 'CM', x: 65, y: 52 }, { id: 'rm', position: 'RM', x: 85, y: 48 },
    { id: 'lw', position: 'LW', x: 20, y: 20 }, { id: 'st', position: 'ST', x: 50, y: 14 },
    { id: 'rw', position: 'RW', x: 80, y: 20 },
  ],
  '4-1-4-1': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lb', position: 'LB', x: 14, y: 69 }, { id: 'lcb', position: 'CB', x: 38, y: 74 },
    { id: 'rcb', position: 'CB', x: 62, y: 74 }, { id: 'rb', position: 'RB', x: 86, y: 69 },
    { id: 'cdm', position: 'CDM', x: 50, y: 58 },
    { id: 'lm', position: 'LM', x: 18, y: 38 }, { id: 'lcm', position: 'CM', x: 38, y: 42 },
    { id: 'rcm', position: 'CM', x: 62, y: 42 }, { id: 'rm', position: 'RM', x: 82, y: 38 },
    { id: 'st', position: 'ST', x: 50, y: 14 },
  ],
};

export function calculateBest11(team: Team): { formation: FormationName, poderEfectivo: number } {
    let bestPoder = 0;
    let bestFormation: FormationName = '4-3-3';
    
    for (const fName of Object.keys(formations) as FormationName[]) {
        const slots = formations[fName];
        let currentPoderSum = 0;
        const usedIndices = new Set<number>();

        const sortedSlots = [...slots].sort((a, b) => {
            const isSpineA = ['GK','CB','CDM','CM','CAM','ST'].includes(a.position) ? 1 : 0;
            const isSpineB = ['GK','CB','CDM','CM','CAM','ST'].includes(b.position) ? 1 : 0;
            return isSpineB - isSpineA;
        });

        for (const slot of sortedSlots) {
            let bestEfectivo = -1;
            let bestIdx = -1;

            for (let i = 0; i < team.players.length; i++) {
                if (usedIndices.has(i)) continue;
                const efectivo = getEffectiveOvr(team.players[i], slot.position);
                if (efectivo > bestEfectivo) {
                    bestEfectivo = efectivo;
                    bestIdx = i;
                }
            }
            currentPoderSum += bestEfectivo;
            usedIndices.add(bestIdx);
        }

        const avgPoder = currentPoderSum / 11;
        if (avgPoder > bestPoder) {
            bestPoder = avgPoder;
            bestFormation = fName;
        }
    }
    return { formation: bestFormation, poderEfectivo: bestPoder };
}