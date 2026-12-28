import { Player, Team } from './types';
import { randomGauss } from './utils';
import { LEAGUES_DB } from '../leagues';

const FIRST_NAMES_ARG = [
    "Juan", "Carlos", "José", "Jorge", "Luis", "Miguel", "Marcelo", "Alejandro", 
    "Fernando", "Daniel", "Eduardo", "Martín", "Roberto", "Rubén", "Francisco", 
    "Julio", "Pedro", "Pablo", "Guillermo", "Gustavo", "Gabriel", "Ramón", 
    "Enrique", "Osvaldo", "Víctor", "Diego", "Mario", "Sergio",
    "Nicolás", "Matías", "Mathías", "Federico", "Lucas", "Tomás", "Thomas", "Agustín", 
    "Facundo", "Santiago", "Ignacio", "Franco", "Ezequiel", "Exequiel", "Maximiliano", 
    "Gastón", "Sebastián", "Leandro", "Jonathan", "Jonatan", "Cristian", "Christian", 
    "Hernán", "Mariano", "Rodrigo", "Emanuel", "Manuel", "Ariel", "Darío", "Iván", 
    "Patricio", "Mauro", "Ramiro", "Alan", "Fabián", "Mauricio", "Néstor", "Héctor", 
    "Horacio", "Raúl", "Alberto", "Marcos", "Hugo", "Oscar", "Javier",
    "Mateo", "Thiago", "Bautista", "Lautaro", "Enzo", "Julián", "Emiliano", "Lisandro", 
    "Gonzalo", "Valentín", "Brian", "Braian", "Brayan", "Kevin", "Joaquín", "Felipe", 
    "Jeremías", "Ian", "Gino", "Renzo", "Leonel", "Milton", "Nahuel", "Ciro", "Milo", 
    "Benjamín", "Alejo", "Ulises", "Máximo", "Simón", "Lorenzo", "Santino", "Vicente", "Amadeo", "Demian", "Nehuén", "Uriel", "Tiziano", "Teo", "Vito", "Cruz", 
    "Segundo", "Rufino", "Silvestre", "Baltazar", "Damián", "Esequiel", "Félix", 
    "Germán", "Ismael", "Tobías", "Fausto", "Gerónimo", "Camilo", "Elías", "Cristhian", 
    "Cristobal", "Juan Martín", "Juan Ignacio", "Juan Cruz", "Juan Manuel", "Juan Pablo", "Juan José", "Juan Sebastián", "Juan Bautista", 
    "Juan Nicolás",
    "Pipi", "Papu", "Cholo", "Burrito", "Muñeco", "Piojo", "Rolfi", "Licha", "Cuchu",
    "Fideo", "Kily", "Beto", "Coco", "Pepe", "Tito", "Toto", "Lulo", "Nacho",
    "Lucho", "Cata", "Pato", "Gato", "Mono", "Flaco", "Gordo", "Chino", "Loco", "Ruso",
    "Tucu", "Tano", "Polaco", "Gallego", "Vasco", "Pupi", "Chelo", "Mudo", "Cebolla",
    "Pintita", "Cacho", "Pampa", "Chapu", "Huevo", "Laucha", "Cuti", "Kun", "Guille",
    "Bichi", "Puma", "Tigre", "Rulo", "Pampa", "Pulga", "Trapito", "Malevo", "Galgo"
];

const APELLIDOS_ARG_COMUNES = [
    "González", "Gonzáles", "Rodríguez", "Gómez", "Fernández", "López", "Díaz", 
    "Martínez", "Pérez", "Romero", "Sánchez", "García", "Sosa", "Benítez", "Ramírez", 
    "Torres", "Ruiz", "Flores", "Álvarez", "Acosta", "Rojas", "Medina", "Roldán", 
    "Cabrera", "Cruz", "Quiroga", "Suárez", "Giménez", "Jiménez", "Silva", "Navarro",
    "Domínguez", "Mansilla", "Ríos", "Blanco", "Guzmán", "Mendoza", "Aguilar", 
    "Castillo", "Delgado", "Vega", "Ledesma", "Alarcón", "Soto", "Figueroa", "Coronel", 
    "Moreno", "Cáceres", "Paz", "Peralta", "Escobar", "Farias", "Valdés", "Valdez", 
    "Villar", "Iglesias", "Gallo", "Rubio", "Marín", "Arce", "Beltrán", "Menéndez", 
    "Ponce", "Zárate", "Bustos", "Chávez", "Gutiérrez", "Aguirre", "Villalba", "Godoy", 
    "Méndez", "Pino", "Luna", "Palacios", "Mercado", "Maidana", "Barco", "Carrizo"
];

const APELLIDOS_ARG_INTERMEDIOS = [
    "Mac Allister", "Ferrari", "Russo", "Rossi", "Bianchi", "Villanueva", "Montes", 
    "Orellana", "Pacheco", "Santillán", "Correa", "Almada", "Barrios", "Ceballos", 
    "Gimeno", "Salinas", "Herrera", "Vázquez", "Basile", "Paredes",
    "De Elía", "De la Cruz", "Di Yorio", "Del Valle", "Etcheverry", "Pueyrredón", 
    "Alzamora", "Arruabarrena", "Goycochea", "Irigoyen", "Zelaya", "Borda", "Bu", 
    "Lombardo", "Coria", "Ahumada", "Bogado", "Ocampos", "Pochettino", "Almirón", "Gallardo",
    "Alonso", "Cavallaro", "Cavallo", "Palavecino", "Villagra"
];

const APELLIDOS_ARG_ICONICOS = [
    "Riquelme", "Palermo", "Maradona", "Messi", "Kempes", "Passarella", "Gareca", 
    "Zanetti", "Mascherano", "Di María", "Agüero", "Higuaín", 
    "Tévez", "Rojo", "Otamendi", "De Paul", "Armani", "Tagliafico", "Pezzella", 
    "Montiel", "Lo Celso", "Dybala", "Acuña", "Foyth", "Musso", "Rulli", "Senesi", 
    "Buendía", "Alario", "Simeone", "Crespo", "Batistuta", 
    "Verón", "Ruggeri", "Caniggia", "Burruchaga", "Valdano", "Bochini", 
    "Francescoli", "Ortega", "Aimar", "Saviola", "Sorín", "Ayala", "Samuel", "Milito", 
    "Cambiasso", "Abbondanzieri", "Schiavi", "Ibarra", "Clemente", "Battaglia", 
    "Gago", "Banega", "Lavezzi", "Heinze", "Zabaleta", "Andújar", "Quint", "Massa", "Macri"
];

const FIRST_NAMES_ENG = ["Harry", "Jack", "Oliver", "Charlie", "Jacob", "Thomas", "George", "Ethan", "James", "William", "Marcus", "Raheem", "Phil", "John", "Kyle", "Mason", "Declan", "Ben", "Trent", "Jude", "Bukayo", "Callum", "Luke", "Jordan"];
const APELLIDOS_ENG = ["Smith", "Jones", "Taylor", "Brown", "Williams", "Wilson", "Johnson", "Davies", "Robinson", "Wright", "Thompson", "Evans", "Walker", "White", "Roberts", "Green", "Hall", "Wood", "Jackson", "Clarke", "Kane", "Sterling", "Foden", "Stones", "Mount", "Rice", "Chilwell", "Saka"];

function sample<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

function weightedChoice<T>(items: T[], weights: number[]): T {
    let sum = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * sum;
    for (let i = 0; i < items.length; i++) {
        r -= weights[i];
        if (r <= 0) return items[i];
    }
    return items[items.length - 1];
}

export function generarNombreJugador(country: string = 'Argentina'): string {
    if (country === 'Inglaterra') {
        return `${sample(FIRST_NAMES_ENG)} ${sample(APELLIDOS_ENG)}`;
    }

    const nombre = sample(FIRST_NAMES_ARG);
    const categoria = weightedChoice(["comun", "intermedio", "iconico"], [0.68, 0.30, 0.02]);
    let apellido = "";
    if (categoria === "comun") apellido = sample(APELLIDOS_ARG_COMUNES);
    else if (categoria === "intermedio") apellido = sample(APELLIDOS_ARG_INTERMEDIOS);
    else apellido = sample(APELLIDOS_ARG_ICONICOS);
    
    return `${nombre} ${apellido}`;
}

export function generatePlayer(position: string, teamBaseRating: number, age: number, country: string): Player {
    let ageModifier = 0;
    if (age <= 19) {
        ageModifier = Math.floor(Math.random() * (-6 - (-12) + 1)) - 12; 
        if (Math.random() < 0.08) ageModifier = Math.floor(Math.random() * (1 - (-2) + 1)) - 2;
    } else if (age >= 20 && age <= 23) {
        ageModifier = Math.floor(Math.random() * (-1 - (-5) + 1)) - 5;
    } else if (age >= 24 && age <= 29) {
        ageModifier = Math.floor(Math.random() * (3 - (-1) + 1)) - 1;
    } else {
        const minMod = age >= 35 ? -8 : -6;
        ageModifier = Math.floor(Math.random() * (0 - minMod + 1)) + minMod;
    }

    const roll = Math.random();
    let varietyModifier = 0;
    if (roll < 0.15) varietyModifier = Math.floor(Math.random() * (6 - 3 + 1)) + 3;
    else if (roll < 0.35) varietyModifier = Math.floor(Math.random() * (-4 - (-7) + 1)) - 7;
    else varietyModifier = Math.round(randomGauss(0, 2));

    let rawRating = teamBaseRating + ageModifier + varietyModifier;
    

    const softRatingCap = teamBaseRating + 4; 
    if (rawRating > softRatingCap) {
        rawRating = softRatingCap + Math.floor((rawRating - softRatingCap) * 0.35);
    }
    
    const rating = Math.max(45, Math.min(99, rawRating)); 
    let potential = rating;
    
    if (age < 27) {
        const yearsToPeak = 27 - age;
        const baseGrowth = Math.pow(yearsToPeak, 1.25) * 0.6;
        const sigma = baseGrowth * 0.2;
        let growth = Math.round(randomGauss(baseGrowth, sigma));
        
        const absoluteMax = Math.floor(yearsToPeak * 1.8);
        growth = Math.min(absoluteMax, growth);
        growth = Math.max(Math.floor(yearsToPeak * 0.3), growth);
        
        let rawPotential = rating + growth;
 
        const softPotentialCap = teamBaseRating + 9;
        if (rawPotential > softPotentialCap) {
            rawPotential = softPotentialCap + Math.floor((rawPotential - softPotentialCap) * 0.4);
        }

        potential = Math.max(rating, Math.min(99, rawPotential));
    }

    return {
        name: generarNombreJugador(country),
        position,
        age,
        overall: rating,
        potential
    };
}

export function generateLeague(leagueId: string = 'arg_lpf'): Team[] {
    const leagueData = LEAGUES_DB[leagueId];
    if (!leagueData) throw new Error("Liga no encontrada");

    const leagueSquads: Team[] = [];
    const posOrder: Record<string, number> = { "GK": 1, "DF": 2, "MF": 3, "FW": 4 };
    
    leagueData.teams.forEach(([teamName, baseOvr]) => {
        const numU20 = weightedChoice([3, 4, 5], [1, 2, 1]); 
        let ages: number[] = [];
        
        for (let i = 0; i < numU20; i++) ages.push(weightedChoice([16, 17, 18, 19], [1, 2, 4, 6]));
        
        const adultAges = [20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40];
        const adultWeights = [8, 9, 10, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1];
        
        const targetSquadSize = 28; // Tamaño estándar optimizado para cualquier liga
        for (let i = 0; i < targetSquadSize - numU20; i++) ages.push(weightedChoice(adultAges, adultWeights));
        ages.sort(() => Math.random() - 0.5);
        
        const squad: Player[] = [];
        for (let i = 0; i < 3; i++) squad.push(generatePlayer("GK", baseOvr as number, ages.pop()!, leagueData.country));
        for (let i = 0; i < 10; i++) squad.push(generatePlayer("DF", baseOvr as number, ages.pop()!, leagueData.country));
        for (let i = 0; i < 10; i++) squad.push(generatePlayer("MF", baseOvr as number, ages.pop()!, leagueData.country));
        for (let i = 0; i < 7; i++) squad.push(generatePlayer("FW", baseOvr as number, ages.pop()!, leagueData.country));
            
        squad.sort((a, b) => posOrder[a.position] - posOrder[b.position] || b.overall - a.overall);
        
        leagueSquads.push({ nombre: teamName as string, poder: baseOvr as number, players: squad });
    });

    leagueSquads.sort((a, b) => b.poder - a.poder || a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' }));
    return leagueSquads;
}

export function generateWorld(): Record<string, Team[]> {
    const world: Record<string, Team[]> = {};
    
    Object.keys(LEAGUES_DB).forEach(leagueId => {
        world[leagueId] = generateLeague(leagueId);
    });

    return world;
}

export function generarAgentesLibres(): Player[] {
    const libres: Player[] = [];
    const config = [
        { pos: 'GK', count: 60 },
        { pos: 'DF', count: 200 },
        { pos: 'MF', count: 200 },
        { pos: 'FW', count: 140 }
    ];

    config.forEach(({ pos, count }) => {
        for (let i = 0; i < count; i++) {
            // Base media variada para que haya cracks libres y también relleno
            const baseRating = Math.floor(Math.random() * 25) + 60; 
            const age = Math.floor(Math.random() * 17) + 18;
            libres.push(generatePlayer(pos, baseRating, age, 'Argentina'));
        }
    });

    return libres;
}