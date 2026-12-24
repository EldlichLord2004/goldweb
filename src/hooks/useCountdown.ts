import { useEffect, useState } from 'react';

export function useCountdown(initialSeconds: number) {
  const [end] = useState(() => Date.now() + initialSeconds * 1000);
  const [remaining, setRemaining] = useState(() => Math.ceil((end - Date.now()) / 1000));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(Math.max(0, Math.ceil((end - Date.now()) / 1000)));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [end]);

  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor(remaining / 60) % 60;
  const seconds = remaining % 60;

  return { hours, minutes, seconds, remaining };
}