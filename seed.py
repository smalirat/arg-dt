import random
import json

TEAMS_DATA = [
    ("River Plate", 76), ("Boca Juniors", 75), ("Racing Club", 74), 
    ("Estudiantes de La Plata", 73), ("Vélez Sarsfield", 73), ("Rosario Central", 73), 
    ("Lanús", 72), ("Argentinos Juniors", 72), ("Independiente", 71), 
    ("Talleres", 71), ("Belgrano de Córdoba", 71), ("Platense", 70), 
    ("Defensa y Justicia", 70), ("Huracán", 70), ("Independiente Rivadavia", 70), 
    ("San Lorenzo de Almagro", 70), ("Atlético Tucumán", 69), ("Tigre", 69), 
    ("Club Atlético Unión", 69), ("Instituto Atlético Central Córdoba", 69), 
    ("Barracas Central", 69), ("Newell's Old Boys", 68), ("CA Banfield", 68), 
    ("Club Atlético Sarmiento", 68), ("CA Aldosivi", 68), 
    ("Gimnasia y Esgrima La Plata", 68), ("Godoy Cruz", 67), 
    ("Central Cordoba SdE", 66), ("Deportivo Riestra", 65), ("Club Atlético San Martín", 63)
]

FIRST_NAMES = [
    # Históricos y masivos (Todas las épocas)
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
    "Juan Nicolás"
]

# Apellidos divididos en tres categorías según su frecuencia real
APELLIDOS_COMUNES = [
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
]

APELLIDOS_INTERMEDIOS = [
    "Mac Allister", "Ferrari", "Russo", "Rossi", "Bianchi", "Villanueva", "Montes", 
    "Orellana", "Pacheco", "Santillán", "Correa", "Almada", "Barrios", "Ceballos", 
    "Gimeno", "Salinas", "Herrera", "Vázquez", "Basile", "Paredes",
    "De Elía", "De la Cruz", "Di Yorio", "Del Valle", "Etcheverry", "Pueyrredón", 
    "Alzamora", "Arruabarrena", "Goycochea", "Irigoyen", "Zelaya", "Borda", "Bu", 
    "Lombardo", "Coria", "Ahumada", "Bogado", "Ocampos", "Pochettino", "Almirón", "Gallardo",
    "Alonso", "Cavallaro", "Cavallo", "Palavecino", "Villagra"
]

APELLIDOS_ICONICOS = [
    "Riquelme", "Palermo", "Maradona", "Messi", "Kempes", "Passarella", "Gareca", 
    "Zanetti", "Mascherano", "Di María", "Agüero", "Higuaín", 
    "Tévez", "Rojo", "Otamendi", "De Paul", "Armani", "Tagliafico", "Pezzella", 
    "Montiel", "Lo Celso", "Dybala", "Acuña", "Foyth", "Musso", "Rulli", "Senesi", 
    "Buendía", "Alario", "Simeone", "Crespo", "Batistuta", 
    "Verón", "Ruggeri", "Caniggia", "Burruchaga", "Valdano", "Bochini", 
    "Francescoli", "Ortega", "Aimar", "Saviola", "Sorín", "Ayala", "Samuel", "Milito", 
    "Cambiasso", "Abbondanzieri", "Schiavi", "Ibarra", "Clemente", "Battaglia", 
    "Gago", "Banega", "Lavezzi", "Heinze", "Zabaleta", "Andújar", "Quint", "Massa", "Macri"
]

def generar_nombre_jugador():
    """Genera un nombre completo combinando nombres y apellidos con distribución lógica."""
    nombre = random.choice(FIRST_NAMES)
    
    # Sistema de pesos: 65% Comunes, 28% Intermedios/Compuestos, 7% Icónicos
    categoria_apellido = random.choices(
        ["comun", "intermedio", "iconico"], 
        weights=[0.67, 0.31, 0.02], 
        k=1
    )[0]
    
    if categoria_apellido == "comun":
        apellido = random.choice(APELLIDOS_COMUNES)
    elif categoria_apellido == "intermedio":
        apellido = random.choice(APELLIDOS_INTERMEDIOS)
    else:
        apellido = random.choice(APELLIDOS_ICONICOS)
        
    return f"{nombre} {apellido}"

def generate_player(position, team_base_rating, age):
    # 1. Modificador de Overall Base por Edad
    if age <= 19:
        age_modifier = random.randint(-12, -6)
        if random.random() < 0.08: age_modifier = random.randint(-2, +1) 
    elif 20 <= age <= 23:
        age_modifier = random.randint(-5, -1)
    elif 24 <= age <= 29:
        age_modifier = random.randint(-1, +3) 
    else: 
        min_mod = -8 if age >= 35 else -6
        age_modifier = random.randint(min_mod, 0)

    # 2. Roles ocultos para asimetría del plantel
    roll = random.random()
    if roll < 0.15:
        variety_modifier = random.randint(3, 6)   
    elif roll < 0.35:
        variety_modifier = random.randint(-7, -4) 
    else:
        variety_modifier = int(random.gauss(0, 2)) 

    raw_rating = team_base_rating + age_modifier + variety_modifier
    
    if raw_rating > 79:
        raw_rating = 79 + int((raw_rating - 79) * 0.35) 
        
    rating = max(45, min(82, raw_rating))

    # 3. SISTEMA DE POTENCIAL ORGÁNICO
    if age >= 27:
        potential = rating
    else:
        years_to_peak = 27 - age
        base_growth = (years_to_peak ** 1.25) * 0.6
        sigma = base_growth * 0.2
        growth = int(random.gauss(base_growth, sigma))
        
        absolute_max = int(years_to_peak * 1.8)
        growth = min(absolute_max, growth)
        
        growth = max(int(years_to_peak * 0.3), growth)
        raw_potential = rating + growth
        
        if raw_potential > 85:
            raw_potential = 85 + int((raw_potential - 85) * 0.4)
            
        potential = max(rating, min(92, raw_potential))

    return {
        "name": generar_nombre_jugador(),
        "position": position,
        "age": age,
        "overall": rating,
        "potential": potential
    }

def generate_league(teams_data):
    league_squads = []
    pos_order = {"GK": 1, "DF": 2, "MF": 3, "FW": 4}
    
    for team_name, oa in teams_data:
        # Generación de juveniles: 3 a 5 pibes por equipo garantizados
        num_u20 = random.randint(3, 5) 
        ages = random.choices(range(16, 20), weights=[1, 2, 4, 6], k=num_u20)
        
        # Resto del plantel (Ampliando distribución para 30 jugadores)
        adult_weights = [8, 9, 10, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1] 
        ages += random.choices(range(20, 41), weights=adult_weights, k=30 - num_u20)
        random.shuffle(ages)
        
        squad = []
        # Plantel ampliado a 30: 3 GK, 10 DF, 10 MF, 7 FW
        for _ in range(3): squad.append(generate_player("GK", oa, ages.pop()))
        for _ in range(10): squad.append(generate_player("DF", oa, ages.pop()))
        for _ in range(10): squad.append(generate_player("MF", oa, ages.pop()))
        for _ in range(7): squad.append(generate_player("FW", oa, ages.pop()))
            
        squad.sort(key=lambda x: (pos_order[x['position']], -x['overall']))
        
        league_squads.append({
            "team_name": team_name,
            "team_overall_base": oa,
            "players": squad
        })
    return league_squads

if __name__ == "__main__":
    generated_league = generate_league(TEAMS_DATA)
    
    with open("seed_lpf_v8.json", "w", encoding="utf-8") as f:
        json.dump(generated_league, f, indent=4, ensure_ascii=False)
    
    river_plate = next(team for team in generated_league if team["team_name"] == "River Plate")
    
    print(f"\n=======================================================")
    print(f" PLANTEL DE {river_plate['team_name'].upper()} (Base: {river_plate['team_overall_base']})")
    print(f"=======================================================")
    print(f"{'POS':<4} | {'JUGADOR':<25} | {'EDAD':<4} | {'OVR':<4} | {'POT'}")
    print("-" * 55)
    
    for p in river_plate['players']:
        growth_indicator = f"(+{p['potential'] - p['overall']})" if p['potential'] > p['overall'] else ""
        print(f"{p['position']:<4} | {p['name']:<25} | {p['age']:<4} | {p['overall']:<4} | {p['potential']} {growth_indicator}")