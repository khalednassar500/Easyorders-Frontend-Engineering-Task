import { useEffect, useState } from 'react';

export function useCountdown(startSeconds: number): string {
  const [remaining, setRemaining] = useState(startSeconds);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining((value) => (value <= 1 ? startSeconds : value - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [startSeconds]);

  const minutes = String(Math.floor(remaining / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}
