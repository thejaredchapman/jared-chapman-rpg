import { useEffect, useRef } from 'react';

const KONAMI = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'KeyB', 'KeyA',
];

export function useKonamiCode(callback) {
  const index = useRef(0);

  useEffect(() => {
    function handler(e) {
      if (e.code === KONAMI[index.current]) {
        index.current++;
        if (index.current === KONAMI.length) {
          callback();
          index.current = 0;
        }
      } else {
        index.current = 0;
      }
    }
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [callback]);
}
