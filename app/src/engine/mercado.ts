import { Player, Team } from './types';
import { generatePlayer } from './generador';

export type OpcionFichaje = { jugador: Player; origen: string };

function shuffleArray<T>(array: T[]): T[] {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

export async function ejecutarMercadoDePases(
    mundo: Record<string, Team[]>,
    agentesLibres: Player[],
    equipoUsuarioNombre: string,
    jugadoresVentaUsuario: string[], 
    elegirRefuerzoCallback: (pos: string, opciones: OpcionFichaje[]) => Promise<OpcionFichaje>
): Promise<{ mundoActualizado: Record<string, Team[]>, libresActualizados: Player[], noticiasUsuario: string[] }> {
    const mercadoDePases: { p: Player, origen: string }[] = [];
    const necesidadesEquipos: { equipoRef: Team; necesidades: string[] }[] = [];
    const noticiasUsuario: string[] = []; 

    Object.values(mundo).forEach(equiposLiga => {
        equiposLiga.forEach(equipo => {
            const necesidades: string[] = [];
            let indicesParaIrse: number[] = [];
            if (equipo.nombre === equipoUsuarioNombre) {
                indicesParaIrse = equipo.players
                    .map((p, i) => jugadoresVentaUsuario.includes(p.name) ? i : -1)
                    .filter(i => i !== -1);
            } else {
                indicesParaIrse = shuffleArray(Array.from({length: 30}, (_, i) => i)).slice(0, 5);
            }
            equipo.players = equipo.players.filter((p, i) => {
                if (indicesParaIrse.includes(i)) {
                    necesidades.push(p.position);
                    mercadoDePases.push({ p, origen: equipo.nombre });
                    return false; 
                }
                return true; 
            });
            necesidadesEquipos.push({ equipoRef: equipo, necesidades });
        });
    });

    const equiposMezclados = shuffleArray(necesidadesEquipos);

    for (const { equipoRef, necesidades } of equiposMezclados) {
        const targetPoder = equipoRef.poder;
        for (const pos of necesidades) {
            const poolDisponible: OpcionFichaje[] = [
                ...mercadoDePases.map(item => ({ jugador: item.p, origen: item.origen })),
                ...agentesLibres.map(p => ({ jugador: p, origen: 'Agente Libre' }))
            ].filter(opt => opt.jugador.position === pos);

            poolDisponible.sort((a, b) => Math.abs(a.jugador.overall - targetPoder) - Math.abs(b.jugador.overall - targetPoder));

            let fichado: OpcionFichaje;

            if (equipoRef.nombre === equipoUsuarioNombre) {
                let opciones = poolDisponible.slice(0, 3);
                while (opciones.length < 3) {
                    opciones.push({ jugador: generatePlayer(pos, targetPoder, 20, 'Argentina'), origen: 'Inferiores/Scouting' });
                }
                fichado = await elegirRefuerzoCallback(pos, opciones);
                noticiasUsuario.push(`📈 ENTRADA: ${fichado.jugador.name} (${fichado.jugador.position}, OVR ${fichado.jugador.overall}) proveniente de ${fichado.origen}.`);

            } else {
                if (poolDisponible.length > 0) {
                    fichado = poolDisponible[0];
                } else {
                    fichado = { jugador: generatePlayer(pos, targetPoder, 20, 'Argentina'), origen: 'Inferiores' };
                }
            }

            equipoRef.players.push(fichado.jugador);

            if (fichado.origen === equipoUsuarioNombre && equipoRef.nombre !== equipoUsuarioNombre) {
                noticiasUsuario.push(`📉 SALIDA (Venta): ${fichado.jugador.name} (${fichado.jugador.position}, OVR ${fichado.jugador.overall}) fue transferido a ${equipoRef.nombre}.`);
            }

            if (fichado.origen === 'Agente Libre') {
                const idx = agentesLibres.findIndex(p => p.name === fichado.jugador.name);
                if (idx !== -1) agentesLibres.splice(idx, 1);
            } else if (fichado.origen !== 'Inferiores' && fichado.origen !== 'Inferiores/Scouting') {
                const idx = mercadoDePases.findIndex(item => item.p.name === fichado.jugador.name);
                if (idx !== -1) mercadoDePases.splice(idx, 1);
            }
        }

        const posOrder: Record<string, number> = { "GK": 1, "DF": 2, "MF": 3, "FW": 4 };
        equipoRef.players.sort((a, b) => posOrder[a.position] - posOrder[b.position] || b.overall - a.overall);
        equipoRef.poder = equipoRef.players.reduce((sum, p) => sum + p.overall, 0) / equipoRef.players.length;
    }

    mercadoDePases.forEach(m => {
        if (m.origen === equipoUsuarioNombre) {
            noticiasUsuario.push(`📉 SALIDA (Libre): ${m.p.name} (${m.p.position}, OVR ${m.p.overall}) no consiguió club y quedó como Agente Libre.`);
        }
    });

    agentesLibres.push(...mercadoDePases.map(m => m.p));

    return { mundoActualizado: mundo, libresActualizados: agentesLibres, noticiasUsuario };
}