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
    if goles_a_favor > goles_en_contra:
        estado_partido = "gano"
    elif goles_a_favor == goles_en_contra:
        estado_partido = "empato"
    else:
        estado_partido = "perdio"
        
    # Separar arqueros y jugadores de campo
    arq_indices = [i for i, p in enumerate(plantel) if p['position'] == "GK"]
    campo_indices = [i for i, p in enumerate(plantel) if p['position'] != "GK"]
    
    # Regla de arqueros: rotación mínima del titular al suplente
    if arq_indices:
        arq_titular = next((i for i in arq_indices if i in titulares_idx), arq_indices[0])
        arq_suplentes = [i for i in arq_indices if i != arq_titular]
        
        if arq_suplentes and random.random() < 0.015:
            portero_elegido = random.choice(arq_suplentes)
        else:
            portero_elegido = arq_titular
    else:
        portero_elegido = None

    # Pesos tácticos para jugadores de campo
    pesos_campo = []
    for idx in campo_indices:
        if idx in titulares_idx:
            peso = 0.92  # Titulares habituales
        elif idx in suplentes_idx:
            peso = 0.40  # Jugadores del banco (12 disponibles)
        else:
            peso = 0.02  # Colgados / Reserva fuera de convocatoria
        pesos_campo.append(peso)
        
    necesita_campo = 10 if portero_elegido is not None else 11
    titulares_campo = random.choices(campo_indices, weights=pesos_campo, k=necesita_campo)
    while len(set(titulares_campo)) < necesita_campo:
        titulares_campo = random.choices(campo_indices, weights=pesos_campo, k=necesita_campo)
        
    titulares_indices = list(set(titulares_campo))
    if portero_elegido is not None:
        titulares_indices.append(portero_elegido)
        
    # De los 12 suplentes en el banco, exactamente 5 ingresan a la cancha por partido
    convocados_banco = [i for i in suplentes_idx if i in campo_indices and i not in titulares_indices]
    if not convocados_banco:
        convocados_banco = [i for i in campo_indices if i not in titulares_indices]
        
    suplentes_ingresados = random.sample(convocados_banco, min(5, len(convocados_banco)))
    
    calificaciones_partido = {}
    
    for idx in titulares_indices:
        p = plantel[idx]
        nota = calcular_puntaje_jugador(p['overall'], estado_partido)
        calificaciones_partido[p['name']] = {"pos": p['position'], "nota": nota, "partidos": 1}
        
    for idx in suplentes_ingresados:
        p = plantel[idx]
        nota = calcular_puntaje_jugador(p['overall'] - 0.4, estado_partido)
        calificaciones_partido[p['name']] = {"pos": p['position'], "nota": nota, "partidos": 1}
        
    return calificaciones_partido

def calcular_valoracion_anual(historial_partidos_plantel, plantel_completo):
    acumulador = {}
    
    for p in plantel_completo:
        acumulador[p['name']] = {"pos": p['position'], "suma_notas": 0.0, "partidos": 0}
    
    for partido in historial_partidos_plantel:
        for nombre, datos in partido.items():
            if nombre in acumulador:
                acumulador[nombre]["suma_notas"] += datos["nota"]
                acumulador[nombre]["partidos"] += datos["partidos"]
            
    ranking_anual = []
    for nombre, data in acumulador.items():
        if data["partidos"] > 0:
            promedio = round(data["suma_notas"] / data["partidos"], 2)
        else:
            promedio = 0.0 
            
        ranking_anual.append({
            "jugador": nombre,
            "pos": data["pos"],
            "partidos": data["partidos"],
            "promedio": promedio
        })
        
    ranking_anual.sort(key=lambda x: (x['promedio'], x['partidos']), reverse=True)
    return ranking_anual