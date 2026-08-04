import random

def calcular_puntaje_jugador(player_overall, equipo_gano):
    if equipo_gano == "gano":
        base_resultado = 7.1
    elif equipo_gano == "empato":
        base_resultado = 6.7
    else: 
        base_resultado = 6.2
        
    factor_calidad = (player_overall - 70) * 0.03
    rendimiento_partido = random.gauss(0, 0.65)
    puntaje_final = base_resultado + factor_calidad + rendimiento_partido
    
    return max(5.0, min(9.8, round(puntaje_final, 1)))

def simular_calificaciones_partido_con_seleccion(plantel, goles_a_favor, goles_en_contra, titulares_idx, suplentes_idx):
    """
    Selecciona 11 titulares y 5 relevos basándose en las preferencias del DT,
    pero permitiendo rotación orgánica por el sistema de porcentajes.
    """
    if goles_a_favor > goles_en_contra:
        estado_partido = "gano"
    elif goles_a_favor == goles_en_contra:
        estado_partido = "empato"
    else:
        estado_partido = "perdio"
        
    # Asignar chances de jugar según si el DT los eligió o no
    pesos = []
    for idx, p in enumerate(plantel):
        if idx in titulares_idx:
            peso = 0.85 # Alta chance de ser titular
        elif idx in suplentes_idx:
            peso = 0.50 # Media chance (entra desde el banco)
        else:
            peso = 0.10 # Baja chance (suplente colgado / reserva)
        pesos.append(peso)
        
    # Elegir 11 titulares del partido mediante sorteo ponderado
    titulares_indices = random.choices(range(len(plantel)), weights=pesos, k=11)
    while len(set(titulares_indices)) < 11:
        titulares_indices = random.choices(range(len(plantel)), weights=pesos, k=11)
        
    # Elegir 5 suplentes que ingresan entre los no titulares
    no_titulares = [i for i in range(len(plantel)) if i not in titulares_indices]
    suplentes_ingresados = random.sample(no_titulares, min(5, len(no_titulares)))
    
    calificaciones_partido = {}
    
    for idx in titulares_indices:
        p = plantel[idx]
        nota = calcular_puntaje_jugador(p['overall'], estado_partido)
        calificaciones_partido[p['name']] = {"pos": p['position'], "nota": nota, "jugados": 1}
        
    for idx in suplentes_ingresados:
        p = plantel[idx]
        nota = calcular_puntaje_jugador(p['overall'] - 0.5, estado_partido)
        calificaciones_partido[p['name']] = {"pos": p['position'], "nota": nota, "jugados": 1}
        
    return calificaciones_partido

def calcular_valoracion_anual(historial_partidos_plantel):
    """
    Calcula el promedio anual de calificaciones de cada jugador basándose 
    en todos los partidos en los que participó durante la temporada.
    """
    acumulador = {}
    
    for partido in historial_partidos_plantel:
        for nombre, datos in partido.items():
            if nombre not in acumulador:
                acumulador[nombre] = {"pos": datos["pos"], "suma_notas": 0.0, "partidos": 0}
            acumulador[nombre]["suma_notas"] += datos["nota"]
            acumulador[nombre]["partidos"] += 1
            
    ranking_anual = []
    for nombre, data in acumulador.items():
        promedio = round(data["suma_notas"] / data["partidos"], 2)
        ranking_anual.append({
            "jugador": nombre,
            "pos": data["pos"],
            "partidos": data["partidos"],
            "promedio": promedio
        })
        
    ranking_anual.sort(key=lambda x: x['promedio'], reverse=True)
    return ranking_anual