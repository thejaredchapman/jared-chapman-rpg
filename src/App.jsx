import { useCallback, useEffect } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { useKonamiCode } from './hooks/useKonamiCode';
import IntroScreen from './components/IntroScreen';
import Navbar from './components/Navbar';
import CharacterSheet from './components/CharacterSheet';
import SkillTree from './components/SkillTree';
import Timeline from './components/Timeline';
import QuestBoard from './components/QuestBoard';
import AchievementPanel from './components/AchievementPanel';
import ContactScroll from './components/ContactScroll';
import Footer from './components/Footer';
import AchievementToast from './components/AchievementToast';
import KonamiOverlay from './components/KonamiOverlay';
import ParticleBackground from './components/ParticleBackground';
import './App.css';

function GameContent() {
  const { gameStarted, setGameStarted, unlock, setKonamiActive } = useGame();

  const handleKonami = useCallback(() => {
    unlock('konami');
    setKonamiActive(true);
  }, [unlock, setKonamiActive]);

  useKonamiCode(handleKonami);

  // Allow keyboard/click to start game
  useEffect(() => {
    if (gameStarted) return;
    const handler = (e) => {
      if (e.type === 'keydown' && e.key !== 'Escape') {
        setGameStarted(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [gameStarted, setGameStarted]);

  if (!gameStarted) {
    return <IntroScreen />;
  }

  return (
    <div className="game-world">
      <ParticleBackground />
      <Navbar />
      <main className="game-main">
        <CharacterSheet />
        <SkillTree />
        <Timeline />
        <QuestBoard />
        <AchievementPanel />
        <ContactScroll />
      </main>
      <Footer />
      <AchievementToast />
      <KonamiOverlay />
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
}
