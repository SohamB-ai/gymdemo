import React, { useState, useEffect } from 'react';

export default function Typewriter({ text, speed = 60, className = '', delay = 500 }) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    if (displayed.length >= text.length) {
      // blink cursor a few times then hide
      const t = setTimeout(() => setShowCursor(false), 2000);
      return () => clearTimeout(t);
    }
    const timer = setTimeout(() => {
      setDisplayed(text.slice(0, displayed.length + 1));
    }, speed);
    return () => clearTimeout(timer);
  }, [started, displayed, text, speed]);

  return (
    <span className={className}>
      {displayed}
      {showCursor && <span className="typewriter-cursor">|</span>}
    </span>
  );
}
