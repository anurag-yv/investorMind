import { useState, useEffect } from 'react';

/**
 * Types out text character by character for a subtle loading effect.
 */
export function useTypewriter(text, speed = 30, enabled = true) {
  const [display, setDisplay] = useState('');

  useEffect(() => {
    if (!enabled || !text) {
      setDisplay(text || '');
      return;
    }

    setDisplay('');
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setDisplay(text.slice(0, index));
      if (index >= text.length) clearInterval(timer);
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, enabled]);

  return display;
}
