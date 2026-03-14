import { useEffect, useRef, useState } from 'react';
import { useGame } from '../context/GameContext';
import { CHARACTER } from '../data/gameData';

export default function ContactScroll() {
  const { visitSection, unlock } = useGame();
  const [isVisible, setIsVisible] = useState(false);
  const [unrolled, setUnrolled] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          visitSection('contact');
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [visitSection]);

  const handleUnroll = () => {
    setUnrolled(true);
    unlock('contact');
  };

  return (
    <section id="contact" ref={sectionRef} className={`contact-section ${isVisible ? 'visible' : ''}`}>
      <div className="section-header">
        <div className="pixel-border" />
        <h2 className="section-title">
          <span className="title-icon">💌</span> Send a Scroll
        </h2>
        <div className="pixel-border" />
      </div>

      <div className="scroll-container">
        {!unrolled ? (
          <div className="scroll-closed" onClick={handleUnroll}>
            <div className="scroll-roll top" />
            <div className="scroll-body-preview">
              <span className="scroll-tap">Click to unroll the scroll</span>
            </div>
            <div className="scroll-roll bottom" />
          </div>
        ) : (
          <div className="scroll-open">
            <div className="scroll-roll top" />
            <div className="scroll-body">
              <div className="scroll-content">
                <div className="scroll-greeting">
                  Greetings, brave adventurer! 🗡️
                </div>
                <p className="scroll-text">
                  If you seek to form an alliance, embark on a quest together,
                  or simply share tales from your own adventures — reach out through
                  any of these magical portals:
                </p>

                <div className="contact-links">
                  <a href={`mailto:${CHARACTER.email}`} className="contact-link email">
                    <span className="contact-icon">📧</span>
                    <span className="contact-label">Send a Raven</span>
                    <span className="contact-value">{CHARACTER.email}</span>
                  </a>
                  <a href={CHARACTER.socials.github} target="_blank" rel="noopener noreferrer" className="contact-link github">
                    <span className="contact-icon">⚙️</span>
                    <span className="contact-label">GitHub Guild</span>
                    <span className="contact-value">thejaredchapman</span>
                  </a>
                  <a href={CHARACTER.socials.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link linkedin">
                    <span className="contact-icon">🛡️</span>
                    <span className="contact-label">LinkedIn Kingdom</span>
                    <span className="contact-value">thejaredchapman</span>
                  </a>
                  <a href={CHARACTER.socials.instagram} target="_blank" rel="noopener noreferrer" className="contact-link instagram">
                    <span className="contact-icon">🔮</span>
                    <span className="contact-label">Instagram Crystal Ball</span>
                    <span className="contact-value">thejaredchapman</span>
                  </a>
                  <a href={CHARACTER.socials.spotify} target="_blank" rel="noopener noreferrer" className="contact-link spotify">
                    <span className="contact-icon">🎵</span>
                    <span className="contact-label">Bard's Playlist</span>
                    <span className="contact-value">thejaredchapman</span>
                  </a>
                  <a href={CHARACTER.calendar} target="_blank" rel="noopener noreferrer" className="contact-link calendar">
                    <span className="contact-icon">📅</span>
                    <span className="contact-label">Book a Quest</span>
                    <span className="contact-value">Schedule a meeting</span>
                  </a>
                </div>

                <div className="scroll-seal">
                  <div className="seal-circle">JC</div>
                  <div className="seal-text">Sealed by Jared Chapman, Level {CHARACTER.level}</div>
                </div>
              </div>
            </div>
            <div className="scroll-roll bottom" />
          </div>
        )}
      </div>
    </section>
  );
}
