import { ChevronLeft, ChevronRight, Users, X } from 'lucide-react';
import type { Team } from '../engine/types';
import { formations, positionLabels, type FormationName } from '../engine/tactics';
import './SquadScreen.css'

interface SquadScreenProps {
  team: Team;
  formation: FormationName;
  startersBySlot: Record<string, number>;
  bench: number[];
  activeSlotId: string | null;
  starters: number[];
  squadComplete: boolean;
  onFormationChange: (f: FormationName) => void;
  onSlotClick: (id: string | null) => void;
  onAssignPlayer: (index: number) => void;
  onRemoveFromBench: (index: number) => void;
  onAddToBench: (index: number) => void;
  onSimulate: () => void;
  onChangeTeam: () => void;
}

function shortName(name: string) {
  const parts = name.split(' ');
  return parts.length > 1 ? `${parts[0][0]}. ${parts.slice(1).join(' ')}` : name;
}

export default function SquadScreen({
  team, formation, startersBySlot, bench, activeSlotId, starters, squadComplete,
  onFormationChange, onSlotClick, onAssignPlayer, onRemoveFromBench, onAddToBench, onSimulate, onChangeTeam
}: SquadScreenProps) {
  
  const activeSlot = formations[formation].find(slot => slot.id === activeSlotId) ?? null;

  return (
    <section className="page">
      <div className="page-title">
        <div>
          <span className="eyebrow"><Users size={14} /> Gestión del plantel</span>
          <h1>{team.nombre}</h1>
          <p>Elegí una formación, completá los once puestos y convocá exactamente 12 suplentes.</p>
        </div>
        <div className="selection-counter">
          <strong>{starters.length}/11</strong><span>titulares</span>
          <strong>{bench.length}/12</strong><span>suplentes</span>
        </div>
      </div>

      <div className="formation-bar panel">
        <div><small>FORMACIÓN</small><strong>{formation}</strong></div>
        <div className="formation-options">
          {(Object.keys(formations) as FormationName[]).map(name => (
            <button key={name} className={formation === name ? 'active' : ''} onClick={() => onFormationChange(name)}>{name}</button>
          ))}
        </div>
      </div>

      <div className="squad-editor">
        <div className="pitch-panel panel">
          <div className="pitch">
            <div className="pitch-line halfway" /><div className="center-circle" /><div className="box top" /><div className="box bottom" />
            {formations[formation].map(slot => {
              const playerIndex = startersBySlot[slot.id];
              const player = playerIndex !== undefined ? team.players[playerIndex] : null;
              return (
                <button
                  key={slot.id}
                  className={`pitch-player ${activeSlotId === slot.id ? 'active' : ''} ${player ? '' : 'empty'}`}
                  style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
                  onClick={() => onSlotClick(slot.id)}
                >
                  <span className={`shirt ${slot.position}`}>{player?.overall ?? '+'}</span>
                  <strong>{player ? shortName(player.name) : positionLabels[slot.position]}</strong>
                  <small>{positionLabels[slot.position]}</small>
                </button>
              );
            })}
          </div>
          <p className="pitch-help">Seleccioná un jugador de la cancha para reemplazarlo. Solo aparecen futbolistas de su misma posición.</p>
        </div>

        <aside className="squad-sidebar">
          {activeSlot ? (
            <div className="panel player-picker">
              <div className="picker-heading">
                <div><small>REEMPLAZAR PUESTO</small><h3>{positionLabels[activeSlot.position]}</h3></div>
                <button onClick={() => onSlotClick(null)}><X size={18} /></button>
              </div>
              <div className="candidate-list">
                {team.players.map((player, index) => ({ player, index }))
                  .filter(({ player }) => player.position === activeSlot.position)
                  .sort((a, b) => b.player.overall - a.player.overall)
                  .map(({ player, index }) => (
                    <button key={`${player.name}-${index}`} className={`candidate ${starters.includes(index) ? 'used' : ''}`} onClick={() => onAssignPlayer(index)}>
                      <span><strong>{player.name}</strong><small>{player.age} años · POT {player.potential}</small></span>
                      <b>{player.overall}</b>
                    </button>
                  ))}
              </div>
            </div>
          ) : (
            <div className="panel bench-panel">
              <div className="section-title">
                <div><small>CONVOCATORIA</small><h2>Banco</h2></div>
                <span className={bench.length === 12 ? 'complete' : ''}>{bench.length}/12</span>
              </div>
              <div className="bench-list">
                {bench.map((index, order) => {
                  const player = team.players[index];
                  return (
                    <div className="bench-player" key={`${player.name}-${index}`}>
                      <span className="bench-number">{order + 1}</span>
                      <span><strong>{player.name}</strong><small>{positionLabels[player.position]} · {player.age} años</small></span>
                      <b>{player.overall}</b>
                      <button onClick={() => onRemoveFromBench(index)}><X size={15} /></button>
                    </div>
                  );
                })}
              </div>

              {bench.length < 12 && (
                <div className="available-players">
                  <small>AGREGAR AL BANCO</small>
                  {team.players.map((player, index) => ({ player, index }))
                    .filter(({ index }) => !starters.includes(index) && !bench.includes(index))
                    .sort((a, b) => b.player.overall - a.player.overall)
                    .map(({ player, index }) => (
                      <button key={`${player.name}-${index}`} onClick={() => onAddToBench(index)}>
                        <span>{player.name}<small>{positionLabels[player.position]}</small></span>
                        <b>+ {player.overall}</b>
                      </button>
                    ))}
                </div>
              )}
            </div>
          )}

          <div className="panel summary-panel">
            <div className="metric"><span>Promedio titulares</span><strong>{starters.length ? (starters.reduce((sum, index) => sum + team.players[index].overall, 0) / starters.length).toFixed(1) : '—'}</strong></div>
            <div className="metric"><span>Formación</span><strong>{formation}</strong></div>
            <div className="metric"><span>Convocatoria</span><strong>{starters.length + bench.length}/23</strong></div>
            {!squadComplete && <p className="validation-message">Completá los 11 titulares y los 12 suplentes para continuar.</p>}
            <button className="primary-button" disabled={!squadComplete} onClick={onSimulate}>Simular torneo <ChevronRight size={17} /></button>
            <button className="text-button" onClick={onChangeTeam}><ChevronLeft size={15} /> Cambiar club</button>
          </div>
        </aside>
      </div>
    </section>
  );
}