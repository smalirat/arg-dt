import { useMemo, useState, useEffect } from 'react';
import { Sparkles, Shield, Dices, ChevronDown, ChevronUp } from 'lucide-react';
import { LEAGUES_DB } from '../leagues';
import type { Team } from '../engine/types';
import './StartScreen.css'; 

interface StartScreenProps {
  league: Team[];
  activeLeagueId: string;
  onLeagueChange: (leagueId: string) => void;
  onSelectTeam: (teamName: string) => void;
}

export default function StartScreen({ league, activeLeagueId, onLeagueChange, onSelectTeam }: StartScreenProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const countries = useMemo(() => Array.from(new Set(Object.values(LEAGUES_DB).map(l => l.country))), []);
  
  const [selectedCountry, setSelectedCountry] = useState(LEAGUES_DB[activeLeagueId].country);

  const availableLeagues = useMemo(() => {
    return Object.entries(LEAGUES_DB).filter(([_, l]) => l.country === selectedCountry);
  }, [selectedCountry]);

  function handleCountryChange(newCountry: string) {
    setSelectedCountry(newCountry);
    const firstLeagueIdForCountry = Object.entries(LEAGUES_DB).find(([_, l]) => l.country === newCountry)?.[0];
    if (firstLeagueIdForCountry) {
      onLeagueChange(firstLeagueIdForCountry);
    }
  }

  const sortedLeague = useMemo(() => {
    return [...league].sort((a, b) => a.nombre.localeCompare(b.nombre));
  }, [league]);

  function selectRandomTeam() {
    const randomIndex = Math.floor(Math.random() * league.length);
    onSelectTeam(league[randomIndex].nombre);
    setIsDropdownOpen(false);
  }

  return (
    <section className="page start-page">
      <div className="hero-copy">
        <span className="eyebrow"><Sparkles size={14} /> Mundo generado en memoria</span>
        <h1>Elegí un club.<br />Armá el equipo.<br /><em>Simulá el torneo.</em></h1>
        <p>Cada partida genera una liga nueva completa. Al cerrar la pestaña o recargar, la partida desaparece.</p>
      </div>

      <div className="team-picker panel">
        <div className="panel-heading" style={{ marginBottom: '24px' }}>
          <div><small>NUEVA PARTIDA</small><h2>Seleccioná tu club</h2></div>
          <Shield />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
          <div className="custom-select-container" style={{ marginTop: 0 }}>
            <label className="select-label">PAÍS</label>
            <select
              className="custom-select-trigger"
              value={selectedCountry}
              onChange={(e) => handleCountryChange(e.target.value)}
              style={{ width: '100%', appearance: 'none' }}
            >
              {countries.map(c => (
                <option key={c} value={c}>{c === 'Argentina' ? '🇦🇷' : '🏴󠁧󠁢󠁥󠁮󠁧󠁿'} {c}</option>
              ))}
            </select>
          </div>

          <div className="custom-select-container" style={{ marginTop: 0 }}>
            <label className="select-label">LIGA</label>
            <select
              className="custom-select-trigger"
              value={activeLeagueId}
              onChange={(e) => onLeagueChange(e.target.value)}
              style={{ width: '100%', appearance: 'none' }}
            >
              {availableLeagues.map(([id, l]) => (
                <option key={id} value={id}>{l.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="custom-select-container" style={{ marginTop: 0 }}>
          <label className="select-label">EQUIPO</label>

          <button
            className={`custom-select-trigger ${isDropdownOpen ? 'open' : ''}`}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <Dices size={18} />
            <span>Elegir equipo...</span>
            {isDropdownOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {isDropdownOpen && (
            <div className="custom-select-dropdown">
              <button className="dropdown-item random-item" onClick={selectRandomTeam}>
                <Dices size={18} />
                <span>Al azar</span>
              </button>

              {sortedLeague.map(item => (
                <button
                  key={item.nombre}
                  className="dropdown-item"
                  onClick={() => onSelectTeam(item.nombre)}
                >
                  <img
                    src={`/${item.nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "")}.png`}
                    alt={item.nombre}
                    className="dropdown-badge"
                  />
                  <span>{item.nombre}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}