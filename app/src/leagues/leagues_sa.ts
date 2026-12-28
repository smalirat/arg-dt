export const SOUTH_AMERICA_LEAGUES: Record<string, { country: string, name: string, formato: string, teams: [string, number][] }> = {
    'arg_lpf': {
        country: 'Argentina',
        name: 'Primera División',
        formato: 'copa_de_la_liga',
        teams: [
            ["River Plate", 76], ["Boca Juniors", 75], ["Racing Club", 74], 
            ["Estudiantes de La Plata", 73], ["Vélez Sarsfield", 73], ["Rosario Central", 73], 
            ["Lanús", 72], ["Argentinos Juniors", 72], ["Independiente", 71], 
            ["Talleres", 71], ["Belgrano de Córdoba", 71], ["Platense", 70], 
            ["Defensa y Justicia", 70], ["Huracán", 70], ["Independiente Rivadavia", 70], 
            ["San Lorenzo de Almagro", 70], ["Atlético Tucumán", 69], ["Tigre", 69], 
            ["Club Atlético Unión", 69], ["Instituto Atlético Central Córdoba", 69], 
            ["Barracas Central", 69], ["Newell's Old Boys", 68], ["Banfield", 68], 
            ["Sarmiento", 68], ["Aldosivi", 68], 
            ["Gimnasia y Esgrima de La Plata", 68], ["Deportivo Riestra", 67], ["Central Córdoba SdE", 66], 
            ["Gimnasia y Esgrima de Mendoza", 63], ["Estudiantes de Río Cuarto", 63]
        ]
    },
    'bra_seria': {
        country: 'Brasil',
        name: 'Brasileirão Série A',
        formato: 'liga',
        teams: [
            ["Flamengo", 79], ["Palmeiras", 79], ["Atlético Mineiro", 76], 
            ["São Paulo", 75], ["Fluminense", 75], ["Internacional", 74], 
            ["Grêmio", 74], ["Botafogo", 74], ["Corinthians", 73], 
            ["Athletico Paranaense", 73], ["Cruzeiro", 72], ["Red Bull Bragantino", 72], 
            ["Bahia", 71], ["Fortaleza", 71], ["Vasco da Gama", 70], 
            ["Santos", 70], ["Cuiabá", 69], ["Juventude", 68], 
            ["Atlético Goianiense", 68], ["Vitória", 68]
        ]
    },
    'uru_primera': {
        country: 'Uruguay',
        name: 'Primera División',
        formato: 'liga',
        teams: [
            ["Peñarol", 71], ["Nacional", 71], ["Liverpool Montevideo", 68], 
            ["Defensor Sporting", 67], ["Boston River", 66], ["Danubio", 66], 
            ["Wanderers", 65], ["Cerro Largo", 64], ["Fénix", 64], 
            ["Deportivo Maldonado", 63], ["River Plate Montevideo", 63], ["Cerro", 63], 
            ["Racing Montevideo", 63], ["Progreso", 62], ["Rampla Juniors", 61], ["Atenas", 60]
        ]
    },
    'col_primera': {
        country: 'Colombia',
        name: 'Liga BetPlay',
        formato: 'liga',
        teams: [
            ["Millonarios", 71], ["Junior de Barranquilla", 71], ["Atlético Nacional", 70], 
            ["Independiente Medellín", 70], ["América de Cali", 69], ["Santa Fe", 69], 
            ["Deportes Tolima", 69], ["Once Caldas", 68], ["Deportivo Cali", 68], 
            ["Águilas Doradas", 67], ["La Equidad", 67], ["Deportivo Pereira", 67], 
            ["Bucaramanga", 66], ["Pastoca", 65], ["Envigado", 64], ["Boyacá Chicó", 64],
            ["Jaguares de Córdoba", 63], ["Patriotas", 63], ["Alianza FC", 63], ["Fortaleza CEIF", 63]
        ]
    },
    'chi_primera': {
        country: 'Chile',
        name: 'Primera División',
        formato: 'liga',
        teams: [
            ["Colo-Colo", 71], ["Universidad de Chile", 70], ["Universidad Católica", 70], 
            ["Palestino", 68], ["Huachipato", 67], ["Unión Española", 67], 
            ["Everton de Viña del Mar", 66], ["Coquimbo Unido", 66], ["Audax Italiano", 65], 
            ["O'Higgins", 65], ["Cobresal", 65], ["La Serena", 64], 
            ["Unión La Calera", 64], ["Ñublense", 64], ["Deportes Iquique", 63], ["Cobreloa", 63]
        ]
    },
    'ecu_primera': {
        country: 'Ecuador',
        name: 'Liga Pro',
        formato: 'liga',
        teams: [
            ["Independiente del Valle", 72], ["LDU Quito", 72], ["Barcelona SC", 71], 
            ["Emelec", 70], ["Universidad Católica Ecuador", 67], ["Aucas", 67], 
            ["Deportivo Cuenca", 65], ["Macará", 64], ["Mushuc Runa", 64], 
            ["Delfín", 64], ["Telnorte", 63], ["Imbabura", 63], 
            ["Orense", 63], ["Libertad", 62], ["Cumbayá", 62], ["El Nacional", 65]
        ]
    },
    'par_primera': {
        country: 'Paraguay',
        name: 'División Profesional',
        formato: 'liga',
        teams: [
            ["Olimpia", 71], ["Cerro Porteño", 71], ["Libertad", 71], 
            ["Guaraní", 67], ["Sportivo Luqueño", 65], ["Nacional Asunción", 65], 
            ["General Caballero JLM", 63], ["Tacuary", 63], ["Ameliano", 64], 
            ["Sol de América", 63], ["2 de Mayo", 62], ["Trinidense", 63]
        ]
    },
    'per_primera': {
        country: 'Perú',
        name: 'Liga 1',
        formato: 'liga',
        teams: [
            ["Universitario de Deportes", 70], ["Alianza Lima", 70], ["Sporting Cristal", 70], 
            ["Melgar", 68], ["Cienciano", 66], ["Sport Huancayo", 65], 
            ["ADT", 64], ["César Vallejo", 64], ["UTC Cajamarca", 63], 
            ["Deportivo Garcilaso", 63], ["Alianza Atlético", 62], ["Sport Boys", 62], 
            ["Los Chankas", 61], ["Comerciantes Unidos", 61], ["Cusco FC", 64], 
            ["Mannucci", 62], ["Unión Comercio", 60], ["Ayacucho FC", 60]
        ]
    },
    'ven_primera': {
        country: 'Venezuela',
        name: 'FUTVE',
        formato: 'liga',
        teams: [
            ["Deportivo Táchira", 67], ["Caracas FC", 67], ["Metropolitanos", 65], 
            ["Monagas", 64], ["Academia Puerto Cabello", 64], ["Universidad Central", 63], 
            ["Estudiantes de Mérida", 63], ["Portuguesa", 62], ["Zamora", 62], 
            ["Hermanos Colmenárez", 61], ["Angostura", 61], ["Carabobo", 64], ["Danz", 61]
        ]
    },
    'bol_primera': {
        country: 'Bolivia',
        name: 'División Profesional',
        formato: 'liga',
        teams: [
            ["Bolívar", 70], ["The Strongest", 69], ["Always Ready", 67], 
            ["Wilstermann", 65], ["Blooming", 64], ["Oriente Petrolero", 64], 
            ["Royal Pari", 63], ["Nacional Potosí", 64], ["Aurora", 63], 
            ["Guabirá", 62], ["Real Tomayapo", 62], ["San Antonio Bulo Bulo", 62],
            ["Independiente Petrolero", 62], ["Aurora", 62], ["The Strongest", 68]
        ]
    }
};