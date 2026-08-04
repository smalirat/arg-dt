def evaluar_dt(nombre_equipo, tabla_final, equipos_poder):
    """
    Evalúa la gestión del DT en una escala de 1.00 a 10.00 con dos decimales.
    - tabla_final: Lista ordenada con las estadísticas finales del torneo.
    - equipos_poder: Lista original de equipos con su "poder" promedio.
    """
    # 1. Calcular la Posición Esperada (Ranking de Plantel)
    equipos_ordenados = sorted(equipos_poder, key=lambda x: x['poder'], reverse=True)
    posicion_esperada = next(i for i, eq in enumerate(equipos_ordenados) if eq['nombre'] == nombre_equipo) + 1
    
    # 2. Obtener la Posición Real y Estadísticas
    stats_equipo = next((eq for eq in tabla_final if eq['nombre'] == nombre_equipo), None)
    posicion_real = tabla_final.index(stats_equipo) + 1
    
    pj = stats_equipo['pj']
    pts = stats_equipo['pts']
    ppm = pts / pj if pj > 0 else 0
    
    # Diferencia de posiciones (Positivo = Superaste las expectativas)
    dif_posiciones = posicion_esperada - posicion_real 
    
    # 3. Cálculo Matemático del Puntaje
    # Base: Un equipo con 2.00 PPM arranca con un 8.0 puro. Un 1.00 PPM arranca en 4.0.
    puntaje_base = (ppm / 2.5) * 10 
    
    # Ajuste por Expectativa: +0.35 por cada puesto que subas respecto a lo esperado
    ajuste_expectativa = dif_posiciones * 0.35 
    
    # 4. Modificadores por Hitos (Bonus / Penalidades)
    bonus = 0
    if posicion_real == 1:
        bonus += 1.5  # Premio gordo por salir campeón
    elif posicion_real <= 4:
        bonus += 0.5  # Entrar a Copas (Top 4)
        
    if posicion_real >= len(tabla_final) - 3:
        bonus -= 1.0  # Penalidad por pelear el descenso (Últimos 4 lugares)
        
    # Sumar todo y clipear para que no rompa la escala del 1 al 10
    puntaje_final = puntaje_base + ajuste_expectativa + bonus
    puntaje_final = max(1.0, min(10.0, puntaje_final))
    
    # Formateo y Resumen
    print(f"\n=======================================================")
    print(f" 📊 EVALUACIÓN DE LA DIRECTIVA: {nombre_equipo.upper()}")
    print(f"=======================================================")
    print(f"Posición Esperada (Por plantel): {posicion_esperada}º")
    print(f"Posición Final Obtenida:       {posicion_real}º")
    print(f"Puntos Por Partido (PPM):      {round(ppm, 2)}")
    print("-" * 55)
    
    if puntaje_final >= 8.5:
        veredicto = "🌟 ESTADO: Intocable. Los hinchas te aman."
    elif puntaje_final >= 6.0:
        veredicto = "✅ ESTADO: Gestión aprobada. Puesto seguro."
    elif puntaje_final >= 4.0:
        veredicto = "⚠️ ESTADO: En la cuerda floja. Se exigen resultados."
    else:
        veredicto = "❌ ESTADO: Crítico. Despido inminente."
        
    print(f"NOTA FINAL DEL TORNEO:         {round(puntaje_final, 2)} / 10.00")
    print(veredicto)
    
    return round(puntaje_final, 2)