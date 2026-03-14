import { useState, useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { QUESTS } from '../data/gameData';

export default function QuestBoard() {
  const { visitSection, unlock } = useGame();
  const [selectedQuest, setSelectedQuest] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [filter, setFilter] = useState('all');
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          visitSection('quests');
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [visitSection]);

  const handleQuestClick = (quest) => {
    setSelectedQuest(selectedQuest?.name === quest.name ? null : quest);
    unlock('quest_click');
  };

  const allTech = [...new Set(QUESTS.flatMap((q) => q.tech))];
  const filteredQuests = filter === 'all'
    ? QUESTS
    : QUESTS.filter((q) => q.tech.includes(filter));

  return (
    <section id="quests" ref={sectionRef} className={`quest-board ${isVisible ? 'visible' : ''}`}>
      <div className="section-header">
        <div className="pixel-border" />
        <h2 className="section-title">
          <span className="title-icon">📜</span> Quest Board
        </h2>
        <div className="pixel-border" />
      </div>

      <p className="quest-intro">
        Completed quests from across the realm. Each project forged in the fires of curiosity.
      </p>

      <div className="quest-filters">
        <button
          className={`quest-filter ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Quests
        </button>
        {allTech.map((tech) => (
          <button
            key={tech}
            className={`quest-filter ${filter === tech ? 'active' : ''}`}
            onClick={() => setFilter(tech)}
          >
            {tech}
          </button>
        ))}
      </div>

      <div className="quest-grid">
        {filteredQuests.map((quest, i) => (
          <div
            key={quest.name}
            className={`quest-card ${selectedQuest?.name === quest.name ? 'expanded' : ''}`}
            style={{ animationDelay: `${i * 0.1}s` }}
            onClick={() => handleQuestClick(quest)}
          >
            <div className="quest-card-inner">
              <div className="quest-icon-big">{quest.icon}</div>
              <div className="quest-info">
                <h3 className="quest-name">{quest.name}</h3>
                <p className="quest-description">{quest.description}</p>
                <div className="quest-difficulty">{quest.difficulty}</div>
              </div>
              <div className="quest-status-badge">
                <span className="status-dot" />
                COMPLETED
              </div>
            </div>

            {selectedQuest?.name === quest.name && (
              <div className="quest-details">
                <div className="quest-tech-list">
                  {quest.tech.map((t) => (
                    <span key={t} className="quest-tech-tag">{t}</span>
                  ))}
                </div>
                <a
                  href={quest.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quest-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  🌐 Visit Quest →
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
