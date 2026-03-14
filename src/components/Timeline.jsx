import { useEffect, useRef, useState } from 'react';
import { useGame } from '../context/GameContext';
import { TIMELINE } from '../data/gameData';

export default function Timeline() {
  const { visitSection, unlock } = useGame();
  const [visibleItems, setVisibleItems] = useState(new Set());
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const sectionObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          visitSection('timeline');
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) sectionObs.observe(sectionRef.current);

    const itemObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.dataset.index);
            setVisibleItems((prev) => {
              const next = new Set(prev);
              next.add(idx);
              if (next.size === TIMELINE.length) {
                unlock('timeline');
              }
              return next;
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) itemObs.observe(ref);
    });

    return () => {
      sectionObs.disconnect();
      itemObs.disconnect();
    };
  }, [visitSection, unlock]);

  const getTypeColor = (type) => {
    switch (type) {
      case 'education': return 'timeline-education';
      case 'work': return 'timeline-work';
      case 'comedy': return 'timeline-comedy';
      default: return '';
    }
  };

  return (
    <section id="timeline" ref={sectionRef} className={`timeline-section ${isVisible ? 'visible' : ''}`}>
      <div className="section-header">
        <div className="pixel-border" />
        <h2 className="section-title">
          <span className="title-icon">🗺️</span> The Journey
        </h2>
        <div className="pixel-border" />
      </div>

      <div className="timeline-container">
        <div className="timeline-line" />

        {TIMELINE.map((item, i) => (
          <div
            key={i}
            ref={(el) => (itemRefs.current[i] = el)}
            data-index={i}
            className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'} ${getTypeColor(item.type)} ${
              visibleItems.has(i) ? 'revealed' : ''
            }`}
          >
            <div className="timeline-node">
              <span className="node-icon">{item.icon}</span>
            </div>
            <div className="timeline-card">
              <div className="timeline-year">{item.year}</div>
              <h3 className="timeline-title">{item.title}</h3>
              <div className="timeline-subtitle">{item.subtitle}</div>
              <p className="timeline-desc">{item.description}</p>
              <div className={`timeline-type-badge ${item.type}`}>
                {item.type === 'education' ? '📚 Education' : item.type === 'work' ? '💼 Career' : '🎭 Comedy'}
              </div>
            </div>
          </div>
        ))}

        <div className={`timeline-item center ${visibleItems.has(TIMELINE.length - 1) ? 'revealed' : ''}`}>
          <div className="timeline-continue">
            <div className="continue-dots">
              <span>.</span><span>.</span><span>.</span>
            </div>
            <div className="continue-text">The quest continues...</div>
          </div>
        </div>
      </div>
    </section>
  );
}
