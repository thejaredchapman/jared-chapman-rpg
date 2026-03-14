import { useState, useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { STATS } from '../data/gameData';

const CATEGORIES = [
  { key: 'all', label: 'All', icon: '🌟' },
  { key: 'language', label: 'Languages', icon: '💬' },
  { key: 'framework', label: 'Frameworks', icon: '🔧' },
  { key: 'special', label: 'AI/ML', icon: '🧠' },
  { key: 'data', label: 'Data', icon: '📊' },
  { key: 'legendary', label: 'Legendary', icon: '🎭' },
];

export default function SkillTree() {
  const { visitSection, unlock } = useGame();
  const [activeCategory, setActiveCategory] = useState('all');
  const [isVisible, setIsVisible] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({});
  const [viewedCategories, setViewedCategories] = useState(new Set(['all']));
  const sectionRef = useRef(null);

  const filteredStats = activeCategory === 'all'
    ? STATS
    : STATS.filter((s) => s.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          visitSection('skills');
          // Animate stats in
          STATS.forEach((stat, i) => {
            setTimeout(() => {
              setAnimatedStats((prev) => ({ ...prev, [stat.name]: stat.value }));
            }, i * 80);
          });
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [visitSection]);

  const handleCategoryClick = (key) => {
    setActiveCategory(key);
    setViewedCategories((prev) => {
      const next = new Set(prev);
      next.add(key);
      if (next.size >= CATEGORIES.length) {
        unlock('stats');
      }
      return next;
    });
  };

  const getStatColor = (value) => {
    if (value >= 90) return 'stat-legendary';
    if (value >= 80) return 'stat-epic';
    if (value >= 70) return 'stat-rare';
    return 'stat-common';
  };

  return (
    <section id="skills" ref={sectionRef} className={`skill-tree ${isVisible ? 'visible' : ''}`}>
      <div className="section-header">
        <div className="pixel-border" />
        <h2 className="section-title">
          <span className="title-icon">⚔️</span> Skill Tree
        </h2>
        <div className="pixel-border" />
      </div>

      <div className="category-tabs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            className={`category-tab ${activeCategory === cat.key ? 'active' : ''}`}
            onClick={() => handleCategoryClick(cat.key)}
          >
            <span className="cat-icon">{cat.icon}</span>
            <span className="cat-label">{cat.label}</span>
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {filteredStats.map((stat, i) => (
          <div
            key={stat.name}
            className={`skill-card ${getStatColor(stat.value)}`}
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className="skill-header">
              <span className="skill-icon">{stat.icon}</span>
              <span className="skill-name">{stat.name}</span>
              <span className="skill-level">{animatedStats[stat.name] || 0}</span>
            </div>
            <div className="skill-bar-container">
              <div
                className="skill-bar-fill"
                style={{
                  width: `${animatedStats[stat.name] || 0}%`,
                  transitionDelay: `${i * 0.08}s`,
                }}
              />
              <div className="skill-bar-segments">
                {Array.from({ length: 10 }).map((_, j) => (
                  <div key={j} className="segment" />
                ))}
              </div>
            </div>
            <div className="skill-rank">
              {stat.value >= 90 ? '★ Mastered' : stat.value >= 80 ? '◆ Advanced' : stat.value >= 70 ? '● Proficient' : '○ Skilled'}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
