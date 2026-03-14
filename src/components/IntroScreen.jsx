import { useState, useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';

const BOOT_LINES = [
  { text: '> BOOTING JAREDCHAPMAN_OS v3.0...', delay: 0 },
  { text: '> Loading personality modules...', delay: 400 },
  { text: '  [████████████████████] 100% — Extrovert module loaded', delay: 800 },
  { text: '  [████████████████████] 100% — Comedy subroutines online', delay: 1200 },
  { text: '  [████████████████████] 100% — AI/ML neural pathways synced', delay: 1600 },
  { text: '> Checking sense of humor... OPERATIONAL', delay: 2200 },
  { text: '> Importing life experiences from Atlanta → Chicago → LA...', delay: 2800 },
  { text: '> Dr. Pugsley Bikini says: "woof"', delay: 3200 },
  { text: '> All systems nominal. Welcome, adventurer.', delay: 3800 },
  { text: '', delay: 4200 },
  { text: '  PRESS START', delay: 4400 },
];

export default function IntroScreen() {
  const { setGameStarted, unlock } = useGame();
  const [visibleLines, setVisibleLines] = useState([]);
  const [ready, setReady] = useState(false);
  const [flicker, setFlicker] = useState(false);
  const timerRef = useRef([]);

  useEffect(() => {
    unlock('visitor');
    BOOT_LINES.forEach((line, i) => {
      const t = setTimeout(() => {
        setVisibleLines((prev) => [...prev, line.text]);
        if (i === BOOT_LINES.length - 1) {
          setReady(true);
        }
      }, line.delay);
      timerRef.current.push(t);
    });
    return () => timerRef.current.forEach(clearTimeout);
  }, [unlock]);

  useEffect(() => {
    if (!ready) return;
    const interval = setInterval(() => setFlicker((f) => !f), 530);
    return () => clearInterval(interval);
  }, [ready]);

  const handleStart = () => {
    if (!ready) return;
    setGameStarted(true);
  };

  return (
    <div className="intro-screen" onClick={handleStart}>
      <div className="scanlines" />
      <div className="intro-content">
        <div className="ascii-art">
{`
     ██╗ ██████╗
     ██║██╔════╝
     ██║██║
██   ██║██║
╚█████╔╝╚██████╗
 ╚════╝  ╚═════╝
`}
        </div>
        <div className="boot-lines">
          {visibleLines.map((line, i) => (
            <div
              key={i}
              className={`boot-line ${line === '  PRESS START' ? 'press-start' : ''} ${
                line === '  PRESS START' && !flicker ? 'blink-off' : ''
              }`}
            >
              {line}
            </div>
          ))}
        </div>
        {ready && <div className="intro-hint">Click anywhere or press any key</div>}
      </div>
      <div className="intro-particles">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
