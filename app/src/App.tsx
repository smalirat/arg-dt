import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { generateWorld, generarAgentesLibres } from './engine/generador';
import { simularTemporadaGlobal } from './engine/liga';
import { autoSelect, type FormationName } from './engine/tactics';
import type { Player, SimulationResult, Team } from './engine/types';

import StartScreen from './components/StartScreen';
import SquadScreen from './components/SquadScreen';
import ResultsScreen from './components/ResultsScreen';

type Screen = 'start' | 'squad' | 'results';

export default function App() {
  const [world, setWorld] = useState<Record<string, Team[]>>(() => generateWorld());
  const [freeAgents, setFreeAgents] = useState<Player[]>(() => generarAgentesLibres());
  const [activeLeagueId, setActiveLeagueId] = useState('arg_lpf');
  
  const league = world[activeLeagueId];
  
  const [screen, setScreen] = useState<Screen>('start');
  const [teamName, setTeamName] = useState('');
  
  const [formation, setFormation] = useState<FormationName>('4-3-3');
  const [startersBySlot, setStartersBySlot] = useState<Record<string, number>>({});
  const [bench, setBench] = useState<number[]>([]);
  const [activeSlotId, setActiveSlotId] = useState<string | null>(null);
  
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [elapsed, setElapsed] = useState<number | null>(null);

  const team = useMemo(() => league.find(item => item.nombre === teamName) ?? null, [league, teamName]);
  const starters = useMemo(() => Object.values(startersBySlot), [startersBySlot]);
  const squadComplete = starters.length === 11 && bench.length === 12;

  function newGame() {
    setWorld(generateWorld());
    setFreeAgents(generarAgentesLibres());
    setTeamName('');
    setFormation('4-3-3');
    setStartersBySlot({});
    setBench([]);
    setActiveSlotId(null);
    setResult(null);
    setElapsed(null);
    setScreen('start');
  }

  function handleLeagueChange(leagueId: string) {
    setActiveLeagueId(leagueId);
    setTeamName('');
    setFormation('4-3-3');
    setStartersBySlot({});
    setBench([]);
    setActiveSlotId(null);
    setResult(null);
    setElapsed(null);
  }

  function handleTeamSelect(name: string) {
    const selected = league.find(item => item.nombre === name)!;
    const selection = autoSelect(selected, formation);
    setTeamName(name);
    setStartersBySlot(selection.startersBySlot);
    setBench(selection.bench);
    setScreen('squad');
  }

  function changeFormation(nextFormation: FormationName) {
    if (!team) return;
    const selection = autoSelect(team, nextFormation);
    setFormation(nextFormation);
    setStartersBySlot(selection.startersBySlot);
    setBench(selection.bench);
    setActiveSlotId(null);
  }

  function assignPlayerToSlot(playerIndex: number) {
    if (!activeSlotId || !team) return;
    const player = team.players[playerIndex];
    if (!player) return;

    setStartersBySlot(current => {
      const next = { ...current };
      const previousSlot = Object.keys(next).find(slotId => next[slotId] === playerIndex);
      const displaced = next[activeSlotId];

      if (previousSlot === activeSlotId) return current;

      if (previousSlot) {
        next[previousSlot] = displaced;
        next[activeSlotId] = playerIndex;
        return next;
      }

      next[activeSlotId] = playerIndex;
      setBench(currentBench => {
        const benchPosition = currentBench.indexOf(playerIndex);
        if (benchPosition === -1) return currentBench;
        const updatedBench = [...currentBench];
        updatedBench[benchPosition] = displaced;
        return updatedBench;
      });
      return next;
    });
    setActiveSlotId(null);
  }

  function simulate() {
    if (!team || !squadComplete) return;
    const started = performance.now();
    
    const simulation = simularTemporadaGlobal(world, freeAgents, activeLeagueId, team.nombre, starters, bench);
    setElapsed(performance.now() - started);
    
    setWorld(simulation.mundoActualizado);
    setFreeAgents(simulation.libresActualizados); 
    setResult(simulation);
    setScreen('results');
}

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">P</span>
          <div><strong>POTRERO LAB</strong><small>Prototipo de simulación</small></div>
        </div>
        <button className="ghost-button" onClick={newGame}>
          <RefreshCw size={16} /> Nueva partida
        </button>
      </header>

      {screen === 'start' && (
        <StartScreen 
          league={league} 
          activeLeagueId={activeLeagueId}
          onLeagueChange={handleLeagueChange}
          onSelectTeam={handleTeamSelect} 
        />
      )}

      {screen === 'squad' && team && (
        <SquadScreen 
          team={team}
          formation={formation}
          startersBySlot={startersBySlot}
          bench={bench}
          activeSlotId={activeSlotId}
          starters={starters}
          squadComplete={squadComplete}
          onFormationChange={changeFormation}
          onSlotClick={setActiveSlotId}
          onAssignPlayer={assignPlayerToSlot}
          onRemoveFromBench={(index) => setBench(curr => curr.filter(i => i !== index))}
          onAddToBench={(index) => {
            if (bench.length < 12 && !starters.includes(index)) setBench([...bench, index]);
          }}
          onSimulate={simulate}
          onChangeTeam={() => setScreen('start')}
        />
      )}

      {screen === 'results' && result && team && (
        <ResultsScreen 
          result={result}
          team={team}
          elapsed={elapsed}
          onViewSquad={() => setScreen('squad')}
          onNewGame={newGame}
        />
      )}
    </main>
  );
}