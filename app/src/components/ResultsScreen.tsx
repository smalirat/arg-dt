import { Trophy } from 'lucide-react';
import type { SimulationResult, Team } from '../engine/types';
import { positionLabels } from '../engine/tactics';
import './ResultsScreen.css'

interface ResultsScreenProps {
  result: SimulationResult;
  team: Team;
  elapsed: number | null;
  onViewSquad: () => void;
  onNewGame: () => void;
}

function Standings({ title, rows, userTeam }: { title: string; rows: SimulationResult['tablaZonaA']; userTeam: string }) {
  return (
    <div className="panel standings">
      <div className="section-title">
        <div><small>FASE DE GRUPOS</small><h2>{title}</h2></div>
      </div>
      <div className="standing-head"><span>#</span><span>Club</span><span>PJ</span><span>DG</span><span>PTS</span></div>
      {rows.map((row, index) => (
        <div className={`standing-row ${row.nombre === userTeam ? 'selected' : ''}`} key={row.nombre}>
          <span>{index + 1}</span>
          <span><strong>{row.nombre}</strong></span>
          <span>{row.pj}</span>
          <span>{row.dif > 0 ? '+' : ''}{row.dif}</span>
          <strong>{row.pts}</strong>
        </div>
      ))}
    </div>
  );
}

export default function ResultsScreen({ result, team, elapsed, onViewSquad, onNewGame }: ResultsScreenProps) {
  return (
    <section className="page results-page">
      <div className="result-hero panel">
        <div>
          <span className="eyebrow"><Trophy size={14} /> Torneo finalizado</span>
          <h1>{result.campeon}</h1>
          <p>Campeón de esta simulación</p>
        </div>
        <div className="performance">
          <strong>{elapsed?.toFixed(2)} ms</strong>
          <span>tiempo de cálculo en el navegador</span>
        </div>
      </div>
      
<div className="results-grid">
        {(() => {
          if (result.formato === 'liga') {
            return (
              <div style={{ gridColumn: '1 / -1' }}>
                <Standings title="Tabla de Posiciones" rows={result.tablaZonaA} userTeam={team.nombre} />
              </div>
            );
          } 
          if (result.formato === 'copa_de_la_liga') {
            return (
              <>
                <Standings title="Zona A" rows={result.tablaZonaA} userTeam={team.nombre} />
                <Standings title="Zona B" rows={result.tablaZonaB} userTeam={team.nombre} />
              </>
            );
          }
          throw new Error(`Error formato de torneo ('${result.formato}')`);
        })()}
      </div>
      
      <div className="results-grid lower">
        <div className="panel rankings">
          <div className="section-title">
            <div><small>TU PLANTEL</small><h2>Rendimiento</h2></div>
            <span>{result.historialUsuario.length} partidos</span>
          </div>
          {result.promediosTorneo.slice(0, 12).map((player, index) => (
            <div className="ranking-row" key={player.jugador}>
              <span className="rank">{index + 1}</span>
              <span><strong>{player.jugador}</strong><small>{positionLabels[player.pos]} · {player.partidos} PJ</small></span>
              <strong className="score">{player.promedio.toFixed(2)}</strong>
            </div>
          ))}
        </div>
        <div className="panel rankings">
          <div className="section-title">
            <div><small>EVOLUCIÓN</small><h2>Revalorización</h2></div>
            <span>{result.revalorizacion.length} cambios</span>
          </div>
          {result.revalorizacion.length ? result.revalorizacion.map(player => (
            <div className="ranking-row" key={player.nombre}>
              <span className={`change ${player.diff > 0 ? 'up' : 'down'}`}>{player.diff > 0 ? '+' : ''}{player.diff}</span>
              <span><strong>{player.nombre}</strong><small>{positionLabels[player.pos]}</small></span>
              <strong>{player.viejo} → {player.nuevo}</strong>
            </div>
          )) : <p className="empty-state">Ningún jugador cambió su valoración.</p>}
        </div>
        {result.retirados && result.retirados.length > 0 && (
          <div className="panel rankings" style={{ gridColumn: '1 / -1' }}>
            <div className="section-title">
              <div><small>NOTICIAS</small><h2>Movimientos del Club</h2></div>
              <span>{result.retirados.length} jugadores</span>
            </div>
            {result.retirados.map((noticia, index) => (
              <div className="ranking-row" key={index} style={{ gridTemplateColumns: '1fr', padding: '16px 8px' }}>
                <span style={{ fontSize: '13px', lineHeight: '1.6', color: '#c7c2d6' }}>
                  {noticia}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="bottom-actions">
        <button className="ghost-button" onClick={onViewSquad}>Ver plantel</button>
        <button className="primary-button" onClick={onNewGame}>Generar otra partida</button>
      </div>
    </section>
  );
}