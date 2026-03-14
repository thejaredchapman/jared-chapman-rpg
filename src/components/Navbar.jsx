import { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { CHARACTER } from '../data/gameData';

const NAV_ITEMS = [
  { id: 'character', label: 'Character', icon: '👤' },
  { id: 'skills', label: 'Skills', icon: '⚔️' },
  { id: 'timeline', label: 'Journey', icon: '🗺️' },
  { id: 'quests', label: 'Quests', icon: '📜' },
  { id: 'achievements', label: 'Trophies', icon: '🏆' },
  { id: 'contact', label: 'Contact', icon: '💌' },
];

export default function Navbar() {
  const { currentSection, achievements } = useGame();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <div className="nav-brand" onClick={() => scrollTo('character')}>
          <span className="nav-avatar">JC</span>
          <span className="nav-name">{CHARACTER.name}</span>
          <span className="nav-level">LVL {CHARACTER.level}</span>
        </div>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${currentSection === item.id ? 'active' : ''}`}
              onClick={() => scrollTo(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
          <div className="nav-achievement-count">
            🏆 {achievements.length}/10
          </div>
        </div>
      </div>
    </nav>
  );
}
