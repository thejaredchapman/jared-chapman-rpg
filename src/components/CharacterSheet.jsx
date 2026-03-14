import { useState, useEffect, useRef, useCallback } from 'react';
import { useGame } from '../context/GameContext';
import { CHARACTER, DIALOG_LINES } from '../data/gameData';

export default function CharacterSheet() {
  const { visitSection, unlock, dialogIndex, setDialogIndex } = useGame();
  const [hpAnimated, setHpAnimated] = useState(0);
  const [mpAnimated, setMpAnimated] = useState(0);
  const [xpAnimated, setXpAnimated] = useState(0);
  const [showDialog, setShowDialog] = useState(false);
  const [typing, setTyping] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const clickCount = useRef(0);
  const clickTimer = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          visitSection('character');
          // Animate bars
          setTimeout(() => setHpAnimated(CHARACTER.hp), 300);
          setTimeout(() => setMpAnimated(CHARACTER.mp), 500);
          setTimeout(() => setXpAnimated(CHARACTER.xp), 700);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [visitSection]);

  const handleAvatarClick = useCallback(() => {
    clickCount.current++;
    if (clickTimer.current) clearTimeout(clickTimer.current);
    clickTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, 2000);

    if (clickCount.current >= 10) {
      unlock('rapid_click');
      clickCount.current = 0;
    }

    // Show dialog
    setShowDialog(true);
    setTyping('');
    const line = DIALOG_LINES[dialogIndex % DIALOG_LINES.length];
    let i = 0;
    const typeInterval = setInterval(() => {
      setTyping(line.slice(0, i + 1));
      i++;
      if (i >= line.length) clearInterval(typeInterval);
    }, 30);
    setDialogIndex((prev) => prev + 1);

    setTimeout(() => setShowDialog(false), 4000);
  }, [dialogIndex, setDialogIndex, unlock]);

  return (
    <section id="character" ref={sectionRef} className={`character-sheet ${isVisible ? 'visible' : ''}`}>
      <div className="section-header">
        <div className="pixel-border" />
        <h2 className="section-title">
          <span className="title-icon">👤</span> Character Sheet
        </h2>
        <div className="pixel-border" />
      </div>

      <div className="character-grid">
        {/* Avatar Side */}
        <div className="character-avatar-area">
          <div className="avatar-frame" onClick={handleAvatarClick}>
            <div className="pixel-avatar">
              <div className="avatar-inner">
                <span className="avatar-emoji">🧙‍♂️</span>
              </div>
              <div className="avatar-glow" />
            </div>
            <div className="click-hint">Click me!</div>
          </div>

          {showDialog && (
            <div className="dialog-box">
              <div className="dialog-arrow" />
              <p className="dialog-text">{typing}<span className="cursor-blink">▊</span></p>
            </div>
          )}

          <div className="character-class">{CHARACTER.class}</div>
          <div className="character-guild">
            <span className="guild-icon">🏰</span> {CHARACTER.guild} — {CHARACTER.location}
          </div>
        </div>

        {/* Stats Side */}
        <div className="character-stats-area">
          <div className="stat-card name-card">
            <h3 className="character-name-display">{CHARACTER.name}</h3>
            <div className="character-title">{CHARACTER.title}</div>
          </div>

          <div className="stat-bars">
            <div className="stat-bar-group">
              <div className="stat-bar-label">
                <span>HP</span>
                <span className="stat-value">{CHARACTER.hp}/{CHARACTER.hp}</span>
              </div>
              <div className="stat-bar hp-bar">
                <div
                  className="stat-bar-fill hp-fill"
                  style={{ width: `${(hpAnimated / CHARACTER.hp) * 100}%` }}
                />
              </div>
            </div>

            <div className="stat-bar-group">
              <div className="stat-bar-label">
                <span>MP</span>
                <span className="stat-value">{CHARACTER.mp}/{CHARACTER.hp}</span>
              </div>
              <div className="stat-bar mp-bar">
                <div
                  className="stat-bar-fill mp-fill"
                  style={{ width: `${(mpAnimated / CHARACTER.hp) * 100}%` }}
                />
              </div>
            </div>

            <div className="stat-bar-group">
              <div className="stat-bar-label">
                <span>XP</span>
                <span className="stat-value">{CHARACTER.xp}%</span>
              </div>
              <div className="stat-bar xp-bar">
                <div
                  className="stat-bar-fill xp-fill"
                  style={{ width: `${xpAnimated}%` }}
                />
              </div>
            </div>
          </div>

          <div className="character-bio">
            <div className="bio-label">📖 Backstory</div>
            <p>{CHARACTER.bio}</p>
          </div>

          <div className="trait-tags">
            {CHARACTER.traits.map((trait) => (
              <span key={trait} className="trait-tag">{trait}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
