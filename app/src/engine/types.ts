export type Position = 'GK' | 'CB' | 'LB' | 'RB' | 'LWB' | 'RWB' | 'CDM' | 'CM' | 'CAM' | 'LM' | 'RM' | 'LW' | 'RW' | 'CF' | 'ST';

export interface Player {
    name: string;
    position: Position;
    secondaryPositions: Position[];
    age: number;
    overall: number;
    potential: number;
}

export interface Team {
    nombre: string;
    poder: number;
    players: Player[];
}

export interface PlayerRating {
    jugador: string;
    pos: string;
    nota: number;
    partidos: number;
}

export interface AnnualRating extends PlayerRating {
    promedio: number;
}

export interface RevaluationReport {
    nombre: string;
    pos: string;
    viejo: number;
    nuevo: number;
    diff: number;
}

export interface TeamStats {
    nombre: string;
    pts: number;
    pj: number;
    pg: number;
    pe: number;
    pp: number;
    gf: number;
    gc: number;
    dif: number;
    poder: number;
}

export interface SimulationResult {
    campeon: string;
    formato: 'liga' | 'copa';
    tablaZonaA: TeamStats[];
    tablaZonaB: TeamStats[];
    historialUsuario: Record<string, PlayerRating>[];
    promediosTorneo: AnnualRating[];
    revalorizacion: RevaluationReport[];
    equiposActualizados: Team[];
    retirados: string[];
    mundoActualizado: Record<string, Team[]>;
    libresActualizados: Player[]; 
}