def actualizar_plantel_por_torneo(plantel, ranking_torneo):
    """
    Actualiza el Overall (OVR) basándose puramente en el rendimiento del torneo actual.
    Ignora la edad, no se retira nadie, y nunca supera el potencial.
    """
    notas_dict = {item["jugador"]: item["promedio"] for item in ranking_torneo}
    cambios = []

    for jugador in plantel:
        nombre = jugador["name"]
        ovr_viejo = jugador["overall"]
        potencial = jugador["potential"]
        
        promedio = notas_dict.get(nombre, 6.5)
        
        # Sistema de evolución puramente por rendimiento del torneo
        if promedio >= 7.5:
            cambio = 2
        elif promedio >= 7.0:
            cambio = 1
        elif promedio <= 6.3:
            cambio = -1
        else:
            cambio = 0
            
        nuevo_ovr = ovr_viejo + cambio
        nuevo_ovr = min(potencial, nuevo_ovr)  # Techo: Nunca supera el potencial
        nuevo_ovr = max(45, nuevo_ovr)          # Piso mínimo
        
        jugador["overall"] = nuevo_ovr
        
        if nuevo_ovr != ovr_viejo:
            cambios.append({
                "nombre": nombre,
                "pos": jugador["position"],
                "viejo": ovr_viejo,
                "nuevo": nuevo_ovr,
                "diff": nuevo_ovr - ovr_viejo
            })
            
    return plantel, cambios