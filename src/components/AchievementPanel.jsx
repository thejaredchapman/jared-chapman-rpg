import { useEffect, useRef, useState } from 'react';
import { useGame } from '../context/GameContext';
import { ACHIEVEMENTS } from '../data/gameData';

export default function AchievementPanel() {
  const { achievements, visitSection } = useGame();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          visitSection('achievements');
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [visitSection]);

  return (
    <section id="achievements" ref={sectionRef} className={`achievement-panel ${isVisible ? 'visible' : ''}`}>
      <div className="section-header">
        <div className="pixel-border" />
        <h2 className="section-title">
          <span className="title-icon">🏆</span> Achievement Hall
        </h2>
        <div className="pixel-border" />
      </div>

      <p className="achievement-intro">
        Explore the site to unlock achievements. Can you find them all?
      </p>

      <div className="achievement-progress">
        <div className="achievement-progress-bar">
          <div
            className="achievement-progress-fill"
            style={{ width: `${(achievements.length / ACHIEVEMENTS.length) * 100}%` }}
          />
        </div>
        <span className="achievement-count">{achievements.length}/{ACHIEVEMENTS.length} Unlocked</span>
      </div>

      <div className="achievement-grid">
        {ACHIEVEMENTS.map((ach) => {
          const unlocked = achievements.includes(ach.id);
          return (
            <div
              key={ach.id}
              className={`achievement-card ${unlocked ? 'unlocked' : 'locked'}`}
            >
              <div className="achievement-icon">
                {unlocked ? ach.icon : (ach.secret ? '❓' : '🔒')}
              </div>
              <div className="achievement-info">
                <div className="achievement-name">
                  {unlocked ? ach.name : (ach.secret ? '???' : ach.name)}
                </div>
                <div className="achievement-desc">
                  {unlocked ? ach.desc : (ach.secret ? 'Secret achievement' : ach.desc)}
                </div>
              </div>
              {unlocked && <div className="achievement-check">✓</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
