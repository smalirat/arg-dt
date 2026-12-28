export const EUROPE_LEAGUES: Record<string, { country: string, name: string, formato: string, teams: [string, number][] }> = {
    'eng_pl': {
        country: 'Inglaterra',
        name: 'Premier League',
        formato: 'liga',
        teams: [
            ["Arsenal", 84], ["Liverpool", 84], ["Manchester City", 84],
            ["Aston Villa", 81], ["Chelsea", 81], ["Newcastle United", 81],
            ["Manchester United", 80], ["Tottenham Hotspur", 80], ["Crystal Palace", 79],
            ["Nottingham Forest", 79], ["Everton", 78], ["Brighton & Hove Albion", 78],
            ["Brentford", 78], ["Fulham FC", 78], ["AFC Bournemouth", 78],
            ["West Ham United", 77], ["Sunderland", 77], ["Leeds United", 76],
            ["Burnley", 75], ["Wolverhampton Wanderers", 75]
        ]
    },
    'esp_laliga': {
        country: 'España',
        name: 'La Liga',
        formato: 'liga',
        teams: [
            ["Real Madrid", 85], ["Barcelona", 83], ["Atlético de Madrid", 81],
            ["Real Sociedad", 79], ["Athletic Club", 79], ["Villarreal", 78],
            ["Real Betis", 78], ["Girona", 77], ["Sevilla", 77],
             ["Getafe", 74], ["Mallorca", 74], ["Rayo Vallecano", 74],
            ["Alavés", 73], ["Las Palmas", 73], ["Leganés", 72],
            ["Real Valladolid", 72], ["Espanyol", 72]
        ]
    },
    'ita_seriea': {
        country: 'Italia',
        name: 'Serie A',
        formato: 'liga',
        teams: [
            ["Inter", 83], ["Juventus", 81], ["AC Milan", 81],
            ["Napoli", 80], ["Atalanta", 80], ["Lazio", 78],
            ["Roma", 78], ["Fiorentina", 77], ["Bologna", 76],
            ["Torino", 75], ["Monza", 74], ["Genoa", 74],
            ["Udinese", 73], ["Lecce", 73], ["Verona", 73],
            ["Cagliari", 72], ["Empoli", 72], ["Parma", 72],
            ["Como", 71], ["Venezia", 71]
        ]
    },
    'ger_bundesliga': {
        country: 'Alemania',
        name: 'Bundesliga',
        formato: 'liga',
        teams: [
            ["Bayern München", 84], ["Bayer Leverkusen", 83], ["Borussia Dortmund", 81],
            ["RB Leipzig", 81], ["VfB Stuttgart", 78], ["Eintracht Frankfurt", 77],
            ["VfL Wolfsburg", 76], ["SC Freiburg", 76], ["TSG Hoffenheim", 75],
            ["Borussia Mönchengladbach", 75], ["Werder Bremen", 74], ["FC Augsburg", 74],
            ["Mainz 05", 74], ["1. FC Heidenheim", 73], ["Union Berlin", 73],
            ["FC St. Pauli", 72], ["Holstein Kiel", 71], ["VfL Bochum", 73]
        ]
    },
    'fra_ligue1': {
        country: 'Francia',
        name: 'Ligue 1',
        formato: 'liga',
        teams: [
            ["Paris Saint-Germain", 84], ["AS Monaco", 79], ["Olympique de Marseille", 78],
            ["Lille OSC", 78], ["OGC Nice", 77], ["Stade Rennais", 76],
            ["Olympique Lyonnais", 76], ["RC Lens", 76], ["Stade Brestois", 75],
            ["Stade de Reims", 74], ["RC Strasbourg", 74], ["Toulouse FC", 73],
            ["Montpellier", 73], ["FC Nantes", 72], ["Le Havre AC", 71],
            ["AJ Auxerre", 71], ["Angers SCO", 70], ["AS Saint-Étienne", 71]
        ]
    },
    'ned_eredivisie': {
        country: 'Países Bajos',
        name: 'Eredivisie',
        formato: 'liga',
        teams: [
            ["Ajax", 77], ["PSV", 79], ["Feyenoord", 78],
            ["AZ Alkmaar", 75], ["FC Twente", 74], ["FC Utrecht", 73],
            ["Vitesse", 71], ["Heerenveen", 71], ["NEC Nijmegen", 70],
            ["Go Ahead Eagles", 70], ["Fortuna Sittard", 69], ["Heracles Almelo", 69],
            ["PEC Zwolle", 69], ["Excelsior", 68], ["RKC Waalwijk", 68],
            ["Almere City", 68], ["Volendam", 67], ["Sparta Rotterdam", 71]
        ]
    },
    'por_liga': {
        country: 'Portugal',
        name: 'Liga Portugal',
        formato: 'liga',
        teams: [
            ["Benfica", 79], ["Sporting CP", 79], ["Porto", 79],
            ["Braga", 76], ["Vitória Guimarães", 73], ["Arouca", 71],
            ["Gil Vicente", 70], ["Famalicação", 70], ["Casa Pia", 69],
            ["Rio Ave", 69], ["Boavista", 69], ["Estoril", 68],
            ["Portimonense", 68], ["Moreirense", 69], ["Farense", 68],
            ["Estrela Amadora", 67], ["Vizela", 67], ["Chaves", 67]
        ]
    },
    'tur_superlig': {
        country: 'Turquía',
        name: 'Süper Lig',
        formato: 'liga',
        teams: [
            ["Galatasaray", 78], ["Fenerbahçe", 78], ["Beşiktaş", 76],
            ["Trabzonspor", 75], ["İstanbul Başakşehir", 73], ["Adana Demirspor", 72],
            ["Alanyaspor", 71], ["Antalyaspor", 71], ["Kayserispor", 70],
            ["Kasımpaşa", 70], ["Sivasspor", 70], ["Gaziantep", 69],
            ["Konyaspor", 69], ["Hatayspor", 69], ["Samsunspor", 68],
            ["Çaykur Rizespor", 68], ["Pendikspor", 67], ["Ankaragücü", 70],
            ["İstanbulspor", 67], ["Fatih Karagümrük", 70]
        ]
    }
};