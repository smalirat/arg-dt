import os
import requests
import json
import time

# La clave del dashboard de API-Football se lee de la variable de entorno
# API_FOOTBALL_KEY (no se guarda en el código)
API_KEY = os.getenv('API_FOOTBALL_KEY')
if not API_KEY:
    raise SystemExit("Falta la variable de entorno API_FOOTBALL_KEY (ver data/.env.example).")
headers = {
    'x-apisports-key': API_KEY
}

# 1. Parámetros de la liga y temporada
# El ID 128 es históricamente el asignado a la Primera División (Liga Profesional) de Argentina en API-Football.
league_id = 128
season = 2026

# 2. Obtener los equipos de esa liga y temporada
print(f"Obteniendo equipos para la liga {league_id} en la temporada {season}...")
teams_url = f"https://v3.football.api-sports.io/teams?league={league_id}&season={season}"
response = requests.get(teams_url, headers=headers)
teams_data = response.json()

teams = teams_data.get('response', [])
print(f"Se encontraron {len(teams)} equipos.")

# 3. Iterar por cada equipo y obtener su plantel completo (squad)
all_players = []

for team_obj in teams:
    team_id = team_obj['team']['id']
    team_name = team_obj['team']['name']
    
    # El endpoint /players/squads nos trae el plantel activo de un golpe
    squad_url = f"https://v3.football.api-sports.io/players/squads?team={team_id}"
    squad_response = requests.get(squad_url, headers=headers)
    squad_data = squad_response.json()
    
    players = squad_data.get('response', [])
    if players and len(players) > 0:
        team_players = players[0].get('players', [])
        
        # Le inyectamos el nombre del equipo a la data del jugador para saber dónde juega
        for p in team_players:
            p['team_name'] = team_name
            all_players.append(p)
            
    print(f"  - Plantel de {team_name} descargado: {len(team_players)} jugadores.")
    
    # IMPORTANTE: Pausa de 1 segundo entre requests para evitar el error 429 (Too Many Requests) de tu plan gratuito.
    time.sleep(1)

print(f"\n¡Proceso finalizado! Se encontraron {len(all_players)} jugadores en total en la liga.")

# 4. Guardar todo en un archivo JSON para tu juego
with open('jugadores_lpf_api.json', 'w', encoding='utf-8') as f:
    json.dump(all_players, f, indent=4, ensure_ascii=False)

print("Datos guardados exitosamente en 'jugadores_lpf_api.json'. Listo para usar en tu base de datos.")