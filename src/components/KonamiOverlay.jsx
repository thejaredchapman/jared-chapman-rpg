import { useGame } from '../context/GameContext';

export default function KonamiOverlay() {
  const { konamiActive, setKonamiActive } = useGame();

  if (!konamiActive) return null;

  return (
    <div className="konami-overlay" onClick={() => setKonamiActive(false)}>
      <div className="konami-content">
        <div className="konami-title">🎮 CHEAT CODE ACTIVATED 🎮</div>
        <div className="konami-ascii">
{`
  ╔══════════════════════════════════╗
  ║   SECRET CHARACTER UNLOCKED!    ║
  ╠══════════════════════════════════╣
  ║                                  ║
  ║   Dr. "Pugsley" Bikini          ║
  ║   Class: Good Boy               ║
  ║   Level: ∞                      ║
  ║   Special: Unconditional Love   ║
  ║   Weakness: Treats              ║
  ║                                  ║
  ║   🐶 woof woof 🐶              ║
  ║                                  ║
  ║   Stats:                        ║
  ║   Cuteness ████████████ 999     ║
  ║   Loyalty  ████████████ 999     ║
  ║   Napping  ████████████ 999     ║
  ║   Zoomies  ████████████ 999     ║
  ║                                  ║
  ╚══════════════════════════════════╝
`}
        </div>
        <div className="konami-hint">Click anywhere to close</div>
      </div>
    </div>
  );
}
