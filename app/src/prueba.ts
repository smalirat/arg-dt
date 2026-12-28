import { generateWorld, generarAgentesLibres } from './engine/generador';
import { simularTemporadaGlobal } from './engine/liga';
import { ejecutarMercadoDePases, OpcionFichaje } from './engine/mercado';
import { autoSelect } from './engine/tactics';

async function runAutomatedSimulations() {
    console.log("==========================================================");
    console.log("   POTRERO LAB - SIMULACIÓN AUTOMATIZADA (20 MERCADOS)  ");
    console.log("==========================================================\n");

    const equiposAProbar = ["River Plate", "Aldosivi"];
    const miLiga = "arg_lpf";

    for (const miEquipo of equiposAProbar) {
        console.log(`\n\n🚀 INICIANDO SIMULACIÓN INDEPENDIENTE PARA: ${miEquipo}`);
        console.log("==========================================================");

        // Reiniciamos el mundo para cada equipo
        let mundo = generateWorld();
        let libres = generarAgentesLibres();

        for (let temporada = 1; temporada <= 20; temporada++) {
            console.log(`\n==========================================================`);
            console.log(`🏆 TEMPORADA ${temporada} | CLUB: ${miEquipo}`);
            
            // 1. Auto-armar titulares
            const equipoRef = mundo[miLiga].find(e => e.nombre === miEquipo)!;
            const tactica = autoSelect(equipoRef, '4-3-3');
            const titulares = Object.values(tactica.startersBySlot);
            const suplentes = tactica.bench;

            // 2. Simular Torneo
            const resultado = simularTemporadaGlobal(mundo, libres, miLiga, miEquipo, titulares, suplentes);
            mundo = resultado.mundoActualizado;
            libres = resultado.libresActualizados;

            if (resultado.retirados.length > 0) {
                console.log(`\n🚪 RETIROS EN EL CLUB:`);
                resultado.retirados.forEach(r => console.log(r));
            }

            // 3. Lógica Automática de Ventas: Elegimos a los 5 de PEOR OVR
            const plantelActual = mundo[miLiga].find(e => e.nombre === miEquipo)!.players;
            const nombresAVender = [...plantelActual]
                .sort((a, b) => a.overall - b.overall)
                .slice(0, 5)
                .map(p => p.name);

            // 4. Lógica Automática de Compras: Elegimos al de MEJOR OVR
            const elegirRefuerzo = async (pos: string, opciones: OpcionFichaje[]): Promise<OpcionFichaje> => {
                const mejorOpcion = opciones.sort((a, b) => 
                    (b.jugador.overall - a.jugador.overall) || (b.jugador.potential - a.jugador.potential)
                )[0];
                return mejorOpcion;
            };

            // 5. Ejecutar Mercado
            const mercadoResult = await ejecutarMercadoDePases(mundo, libres, miEquipo, nombresAVender, elegirRefuerzo);
            mundo = mercadoResult.mundoActualizado;
            libres = mercadoResult.libresActualizados;

            // 6. Calcular Promedios Post-Mercado
            const nuevoPlantel = mundo[miLiga].find(e => e.nombre === miEquipo)!.players;
            const promedioPlantel = nuevoPlantel.reduce((sum, p) => sum + p.overall, 0) / nuevoPlantel.length;
            
            const top11 = [...nuevoPlantel].sort((a, b) => b.overall - a.overall).slice(0, 11);
            const promedioTop11 = top11.reduce((sum, p) => sum + p.overall, 0) / top11.length;

            // 7. Imprimir Resumen del Mercado y Métricas
            console.log("\n📋 NOTICIAS DE TRANSFERENCIAS:");
            if (mercadoResult.noticiasUsuario.length > 0) {
                mercadoResult.noticiasUsuario.forEach(n => console.log(n));
            } else {
                console.log("No hubo movimientos destacados.");
            }
            
            console.log(`\n📊 RENDIMIENTO DEL EQUIPO POST-MERCADO:`);
            console.log(`   ⭐ Promedio del Plantel (30 jug): ${promedioPlantel.toFixed(2)}`);
            console.log(`   🔥 Promedio del Mejor 11: ${promedioTop11.toFixed(2)}`);
        }
    }
    console.log("\n🏁 SIMULACIONES AUTOMATIZADAS FINALIZADAS.");
}

runAutomatedSimulations();