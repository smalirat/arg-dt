import { Team } from './types';

export type Position = 'GK' | 'DF' | 'MF' | 'FW';
export type FormationName = '4-3-3' | '4-4-2' | '3-5-2' | '4-2-3-1' | '4-3-1-2' | '5-3-2' | '3-4-3' | '4-1-4-1';
export type FormationSlot = { id: string; position: Position; x: number; y: number; };

export const positionLabels: Record<string, string> = { GK: 'ARQ', DF: 'DEF', MF: 'MED', FW: 'DEL' };

export const formations: Record<FormationName, FormationSlot[]> = {
  '4-3-3': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lb', position: 'DF', x: 14, y: 69 }, { id: 'lcb', position: 'DF', x: 38, y: 74 },
    { id: 'rcb', position: 'DF', x: 62, y: 74 }, { id: 'rb', position: 'DF', x: 86, y: 69 },
    { id: 'lcm', position: 'MF', x: 25, y: 46 }, { id: 'cm', position: 'MF', x: 50, y: 53 },
    { id: 'rcm', position: 'MF', x: 75, y: 46 },
    { id: 'lw', position: 'FW', x: 20, y: 20 }, { id: 'st', position: 'FW', x: 50, y: 13 },
    { id: 'rw', position: 'FW', x: 80, y: 20 },
  ],
  '4-4-2': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lb', position: 'DF', x: 14, y: 69 }, { id: 'lcb', position: 'DF', x: 38, y: 74 },
    { id: 'rcb', position: 'DF', x: 62, y: 74 }, { id: 'rb', position: 'DF', x: 86, y: 69 },
    { id: 'lm', position: 'MF', x: 15, y: 44 }, { id: 'lcm', position: 'MF', x: 38, y: 49 },
    { id: 'rcm', position: 'MF', x: 62, y: 49 }, { id: 'rm', position: 'MF', x: 85, y: 44 },
    { id: 'lst', position: 'FW', x: 37, y: 17 }, { id: 'rst', position: 'FW', x: 63, y: 17 },
  ],
  '3-5-2': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lcb', position: 'DF', x: 25, y: 70 }, { id: 'cb', position: 'DF', x: 50, y: 76 },
    { id: 'rcb', position: 'DF', x: 75, y: 70 },
    { id: 'lwb', position: 'MF', x: 12, y: 44 }, { id: 'lcm', position: 'MF', x: 34, y: 49 },
    { id: 'cam', position: 'MF', x: 50, y: 36 }, { id: 'rcm', position: 'MF', x: 66, y: 49 },
    { id: 'rwb', position: 'MF', x: 88, y: 44 },
    { id: 'lst', position: 'FW', x: 37, y: 16 }, { id: 'rst', position: 'FW', x: 63, y: 16 },
  ],
  '4-2-3-1': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lb', position: 'DF', x: 14, y: 69 }, { id: 'lcb', position: 'DF', x: 38, y: 74 },
    { id: 'rcb', position: 'DF', x: 62, y: 74 }, { id: 'rb', position: 'DF', x: 86, y: 69 },
    { id: 'ldm', position: 'MF', x: 38, y: 55 }, { id: 'rdm', position: 'MF', x: 62, y: 55 },
    { id: 'lam', position: 'MF', x: 20, y: 34 }, { id: 'cam', position: 'MF', x: 50, y: 31 },
    { id: 'ram', position: 'MF', x: 80, y: 34 }, { id: 'st', position: 'FW', x: 50, y: 12 },
  ],
  '4-3-1-2': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lb', position: 'DF', x: 14, y: 69 }, { id: 'lcb', position: 'DF', x: 38, y: 74 },
    { id: 'rcb', position: 'DF', x: 62, y: 74 }, { id: 'rb', position: 'DF', x: 86, y: 69 },
    { id: 'lcm', position: 'MF', x: 28, y: 50 }, { id: 'cdm', position: 'MF', x: 50, y: 55 },
    { id: 'rcm', position: 'MF', x: 72, y: 50 }, { id: 'cam', position: 'MF', x: 50, y: 36 },
    { id: 'lst', position: 'FW', x: 37, y: 16 }, { id: 'rst', position: 'FW', x: 63, y: 16 },
  ],
  '5-3-2': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lwb', position: 'DF', x: 12, y: 62 }, { id: 'lcb', position: 'DF', x: 30, y: 75 },
    { id: 'cb', position: 'DF', x: 50, y: 77 }, { id: 'rcb', position: 'DF', x: 70, y: 75 },
    { id: 'rwb', position: 'DF', x: 88, y: 62 },
    { id: 'lcm', position: 'MF', x: 30, y: 48 }, { id: 'cm', position: 'MF', x: 50, y: 52 },
    { id: 'rcm', position: 'MF', x: 70, y: 48 },
    { id: 'lst', position: 'FW', x: 37, y: 16 }, { id: 'rst', position: 'FW', x: 63, y: 16 },
  ],
  '3-4-3': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lcb', position: 'DF', x: 25, y: 74 }, { id: 'cb', position: 'DF', x: 50, y: 77 },
    { id: 'rcb', position: 'DF', x: 75, y: 74 },
    { id: 'lm', position: 'MF', x: 15, y: 48 }, { id: 'lcm', position: 'MF', x: 35, y: 52 },
    { id: 'rcm', position: 'MF', x: 65, y: 52 }, { id: 'rm', position: 'MF', x: 85, y: 48 },
    { id: 'lw', position: 'FW', x: 20, y: 20 }, { id: 'st', position: 'FW', x: 50, y: 14 },
    { id: 'rw', position: 'FW', x: 80, y: 20 },
  ],
  '4-1-4-1': [
    { id: 'gk', position: 'GK', x: 50, y: 89 },
    { id: 'lb', position: 'DF', x: 14, y: 69 }, { id: 'lcb', position: 'DF', x: 38, y: 74 },
    { id: 'rcb', position: 'DF', x: 62, y: 74 }, { id: 'rb', position: 'DF', x: 86, y: 69 },
    { id: 'cdm', position: 'MF', x: 50, y: 58 },
    { id: 'lm', position: 'MF', x: 18, y: 38 }, { id: 'lcm', position: 'MF', x: 38, y: 42 },
    { id: 'rcm', position: 'MF', x: 62, y: 42 }, { id: 'rm', position: 'MF', x: 82, y: 38 },
    { id: 'st', position: 'FW', x: 50, y: 14 },
  ],
};

export function autoSelect(team: Team, formation: FormationName) {
  const used = new Set<number>();
  const startersBySlot: Record<string, number> = {};

  formations[formation].forEach(slot => {
    const candidate = team.players
      .map((player, index) => ({ player, index }))
      .filter(({ player, index }) => player.position === slot.position && !used.has(index))
      .sort((a, b) => b.player.overall - a.player.overall)[0];

    if (candidate) {
      startersBySlot[slot.id] = candidate.index;
      used.add(candidate.index);
    }
  });

  const bench = team.players
    .map((player, index) => ({ player, index }))
    .filter(({ index }) => !used.has(index))
    .sort((a, b) => b.player.overall - a.player.overall)
    .slice(0, 12)
    .map(({ index }) => index);

  return { startersBySlot, bench };
}