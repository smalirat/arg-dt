import json
import random
import math
import itertools
from calificaciones import simular_calificaciones_partido_con_seleccion, calcular_valoracion_anual

ARCHIVO_SEMILLA = "seed_lpf_v8.json"
EQUIPO_USUARIO = "River Plate"

def get_goles_poisson(esperanza_gol):
    L = math.exp(-esperanza_gol)
    k = 0
    p = 1.0
    while p > L:
        k += 1
        p *= random.random()
    return k - 1

def simular_partido(eq_local, eq_visitante, es_playoff=False):
    poder_local = eq_local['poder'] + 1.5 
    poder_visitante = eq_visitante['poder']
    diferencia = poder_local - poder_visitante
    
    if es_playoff:
        diferencia *= 0.4  
        
    esperanza_local = max(0.2, 1.3 + (diferencia * 0.12))
    esperanza_visitante = max(0.2, 1.3 - (diferencia * 0.12))
    
    gl = get_goles_poisson(esperanza_local)
    gv = get_goles_poisson(esperanza_visitante)
    return gl, gv

def cargar_equipos(filename):
    with open(filename, 'r', encoding='utf-8') as f:
        liga = json.load(f)
        
    equipos = []
    for team in liga:
        plantel_completo = team['players']
        poder_real = sum(p['overall'] for p in plantel_completo) / len(plantel_completo)
        equipos.append({
            "nombre": team['team_name'], 
            "poder": poder_real,
            "players": plantel_completo
        })
        
    equipos.sort(key=lambda x: x['poder'], reverse=True)
    return equipos

def seleccionar_plantel_usuario(plantel, nombre_torneo):
    print(f"\n{'='*65}")
    print(f"📋 CARGANDO ALINEACIÓN AUTOMÁTICA PARA EL {nombre_torneo.upper()}")
    print(f"{'='*65}")
    
    titulares = [0, 3, 4, 5, 6, 11, 12, 13, 19, 20, 22]
    suplentes = [1, 7, 14, 18, 21, 23, 24]
    
    print("✅ ¡11 titular y suplentes cargados con éxito!")
    return titulares, suplentes

def imprimir_tabla(titulo, lista_tabla):
    print(f"\n{titulo}")
    print(f"{'POS':<3} | {'EQUIPO':<25} | {'OVR':<4} | {'PTS':<3} | {'PJ':<2} | {'PG':<2} | {'PE':<2} | {'PP':<2} | {'GF':<3} | {'GC':<3} | {'DIF':<3}")
    print("-" * 79)
    for i, eq in enumerate(lista_tabla):
        ovr_promedio = round(eq['objeto']['poder'], 1)
        print(f"{i+1:<3} | {eq['nombre']:<25} | {ovr_promedio:<4} | {eq['pts']:<3} | {eq['pj']:<2} | {eq['pg']:<2} | {eq['pe']:<2} | {eq['pp']:<2} | {eq['gf']:<3} | {eq['gc']:<3} | {eq['dif']:<3}")

def simular_torneo_grupos(grupo, equipo_usuario_obj, t_idx, s_idx, historial_usuario):
    tabla = {eq['nombre']: {"pts": 0, "pj": 0, "pg": 0, "pe": 0, "pp": 0, "gf": 0, "gc": 0, "objeto": eq} for eq in grupo}
    cruces = list(itertools.combinations(grupo, 2))
    
    for partido in cruces:
        local, visitante = random.sample(partido, 2)
        gl, gv = simular_partido(local, visitante, es_playoff=False)
        
        tabla[local['nombre']]["pj"] += 1
        tabla[visitante['nombre']]["pj"] += 1
        tabla[local['nombre']]["gf"] += gl
        tabla[local['nombre']]["gc"] += gv
        tabla[visitante['nombre']]["gf"] += gv
        tabla[visitante['nombre']]["gc"] += gl
        
        # Si juega el usuario en fase de grupos, registramos sus calificaciones anuales
        if local['nombre'] == EQUIPO_USUARIO:
            partido_notas = simular_calificaciones_partido_con_seleccion(local['players'], gl, gv, t_idx, s_idx)
            historial_usuario.append(partido_notas)
        elif visitante['nombre'] == EQUIPO_USUARIO:
            partido_notas = simular_calificaciones_partido_con_seleccion(visitante['players'], gv, gl, t_idx, s_idx)
            historial_usuario.append(partido_notas)
            
        if gl > gv:
            tabla[local['nombre']]["pts"] += 3
            tabla[local['nombre']]["pg"] += 1
            tabla[visitante['nombre']]["pp"] += 1
        elif gv > gl:
            tabla[visitante['nombre']]["pts"] += 3
            tabla[visitante['nombre']]["pg"] += 1
            tabla[local['nombre']]["pp"] += 1
        else:
            tabla[local['nombre']]["pts"] += 1
            tabla[local['nombre']]["pe"] += 1
            tabla[visitante['nombre']]["pts"] += 1
            tabla[visitante['nombre']]["pe"] += 1

    lista_tabla = []
    for nombre, stats in tabla.items():
        stats["nombre"] = nombre
        stats["dif"] = stats["gf"] - stats["gc"]
        lista_tabla.append(stats)
        
    lista_tabla.sort(key=lambda x: (x['pts'], x['dif'], x['gf']), reverse=True)
    return lista_tabla

def simular_mata_mata(eq1, eq2, t_idx, s_idx, historial_usuario):
    gl, gv = simular_partido(eq1, eq2, es_playoff=True)
    
    if eq1['nombre'] == EQUIPO_USUARIO:
        partido_notas = simular_calificaciones_partido_con_seleccion(eq1['players'], gl, gv, t_idx, s_idx)
        historial_usuario.append(partido_notas)
    elif eq2['nombre'] == EQUIPO_USUARIO:
        partido_notas = simular_calificaciones_partido_con_seleccion(eq2['players'], gv, gl, t_idx, s_idx)
        historial_usuario.append(partido_notas)
        
    if gl > gv: return eq1, f"{gl}-{gv}"
    elif gv > gl: return eq2, f"{gl}-{gv}"
    else: return (eq1 if random.random() < 0.5 else eq2), f"{gl}-{gv} (Penales)"

def simular_copa_liga(equipos, año, semestre, historial_usuario):
    print(f"\n{'='*75}")
    print(f"🏆 INICIANDO COPA DE LA LIGA - AÑO {año} ({semestre.upper()})")
    print(f"{'='*75}")
    
    # Buscar el objeto del equipo usuario para el selector
    eq_usuario_obj = next(eq for eq in equipos if eq['nombre'] == EQUIPO_USUARIO)
    t_idx, s_idx = seleccionar_plantel_usuario(eq_usuario_obj['players'], semestre)
    
    grupo_a = [equipos[i] for i in range(len(equipos)) if i % 2 == 0]
    grupo_b = [equipos[i] for i in range(len(equipos)) if i % 2 != 0]
    
    tabla_a = simular_torneo_grupos(grupo_a, eq_usuario_obj, t_idx, s_idx, historial_usuario)
    tabla_b = simular_torneo_grupos(grupo_b, eq_usuario_obj, t_idx, s_idx, historial_usuario)
    
    imprimir_tabla("TABLA ZONA A (Clasifican los 8 primeros)", tabla_a)
    imprimir_tabla("TABLA ZONA B (Clasifican los 8 primeros)", tabla_b)
    
    octavos = [
        (tabla_a[0]["objeto"], tabla_b[7]["objeto"]), (tabla_b[3]["objeto"], tabla_a[4]["objeto"]), 
        (tabla_a[2]["objeto"], tabla_b[5]["objeto"]), (tabla_b[1]["objeto"], tabla_a[6]["objeto"]), 
        (tabla_b[0]["objeto"], tabla_a[7]["objeto"]), (tabla_a[3]["objeto"], tabla_b[4]["objeto"]), 
        (tabla_b[2]["objeto"], tabla_a[5]["objeto"]), (tabla_a[1]["objeto"], tabla_b[6]["objeto"])
    ]
    
    print("\n--- PLAYOFFS COPA DE LA LIGA ---")
    cuartos = []
    for l, v in octavos:
        ganador, res = simular_mata_mata(l, v, t_idx, s_idx, historial_usuario)
        cuartos.append(ganador)
        
    semis = []
    for i in range(0, 8, 2):
        ganador, res = simular_mata_mata(cuartos[i], cuartos[i+1], t_idx, s_idx, historial_usuario)
        semis.append(ganador)
        
    finalistas = []
    for i in range(0, 4, 2):
        ganador, res = simular_mata_mata(semis[i], semis[i+1], t_idx, s_idx, historial_usuario)
        finalistas.append(ganador)
        
    campeon, res_final = simular_mata_mata(finalistas[0], finalistas[1], t_idx, s_idx, historial_usuario)
    subcampeon = finalistas[1] if finalistas[0]['nombre'] == campeon['nombre'] else finalistas[0]
    
    print(f"\n⭐ FINAL: {campeon['nombre']} venció a {subcampeon['nombre']} por {res_final}")
    return campeon['nombre']

if __name__ == "__main__":
    try:
        equipos = cargar_equipos(ARCHIVO_SEMILLA)
        palmares = []
        historial_anual_usuario = []
        
        # Simulamos los dos torneos del año (Apertura y Clausura)
        for año in range(1, 2):
            for semestre in ["Apertura", "Clausura"]:
                campeon = simular_copa_liga(equipos, año, semestre, historial_anual_usuario)
                palmares.append(f"Año {año} - {semestre}: {campeon}")
            
        print("\n=======================================================")
        print(" 📜 RESUMEN DE CAMPEONES")
        print("=======================================================")
        for titulo in palmares:
            print(titulo)
            
        # Reporte de Valoraciones Anuales del Plantel del Usuario
        ranking_anual = calcular_valoracion_anual(historial_anual_usuario)
        print(f"\n=======================================================")
        print(f" ⭐ VALORACIONES ANUALES DEL PLANTEL: {EQUIPO_USUARIO.upper()}")
        print(f"=======================================================")
        print(f"{'POS':<4} | {'JUGADOR':<25} | {'PJ':<4} | {'PROM. AÑAL'}")
        print("-" * 45)
        for r in ranking_anual:
            print(f"{r['pos']:<4} | {r['jugador']:<25} | {r['partidos']:<4} | {r['promedio']}")
            
    except FileNotFoundError:
        print(f"❌ Error: No se encontró '{ARCHIVO_SEMILLA}'. Ejecutá primero el generador de la semilla.")