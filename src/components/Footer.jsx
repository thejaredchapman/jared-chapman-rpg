import { useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { CHARACTER } from '../data/gameData';

export default function Footer() {
  const { unlock } = useGame();
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          unlock('scroll');
        }
      },
      { threshold: 0.5 }
    );
    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, [unlock]);

  return (
    <footer ref={footerRef} className="game-footer">
      <div className="footer-content">
        <div className="footer-pixel-art">
          {'< '}⚔️ {CHARACTER.name} — {new Date().getFullYear()}{' >'}
        </div>
        <div className="footer-subtitle">
          Built with React, creativity, and a questionable amount of coffee.
        </div>
        <div className="footer-links">
          <a href={CHARACTER.website} target="_blank" rel="noopener noreferrer">🌐 Website</a>
          <span className="footer-sep">|</span>
          <a href={CHARACTER.socials.github} target="_blank" rel="noopener noreferrer">⚙️ GitHub</a>
          <span className="footer-sep">|</span>
          <a href={CHARACTER.socials.linkedin} target="_blank" rel="noopener noreferrer">🛡️ LinkedIn</a>
        </div>
        <div className="footer-secret">
          Psst... try the Konami Code.
        </div>
      </div>
    </footer>
  );
}
