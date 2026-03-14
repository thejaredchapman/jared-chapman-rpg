import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { ACHIEVEMENTS } from '../data/gameData';

const GameContext = createContext();

export function GameProvider({ children }) {
  const [achievements, setAchievements] = useState(() => {
    const saved = localStorage.getItem('jc-achievements');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentSection, setCurrentSection] = useState('intro');
  const [visitedSections, setVisitedSections] = useState(new Set());
  const [showAchievement, setShowAchievement] = useState(null);
  const [dialogIndex, setDialogIndex] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [konamiActive, setKonamiActive] = useState(false);

  useEffect(() => {
    localStorage.setItem('jc-achievements', JSON.stringify(achievements));
  }, [achievements]);

  const unlock = useCallback((id) => {
    setAchievements((prev) => {
      if (prev.includes(id)) return prev;
      const achievement = ACHIEVEMENTS.find((a) => a.id === id);
      if (achievement) {
        setShowAchievement(achievement);
        setTimeout(() => setShowAchievement(null), 3000);
      }
      return [...prev, id];
    });
  }, []);

  const visitSection = useCallback((section) => {
    setVisitedSections((prev) => {
      const next = new Set(prev);
      next.add(section);
      if (next.size >= 5) {
        unlock('explorer');
      }
      return next;
    });
  }, [unlock]);

  // Check for night owl
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 0 && hour < 5) {
      unlock('night');
    }
  }, [unlock]);

  return (
    <GameContext.Provider
      value={{
        achievements,
        unlock,
        currentSection,
        setCurrentSection,
        visitedSections,
        visitSection,
        showAchievement,
        dialogIndex,
        setDialogIndex,
        gameStarted,
        setGameStarted,
        konamiActive,
        setKonamiActive,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);
