'use client';
import { useEffect, useState } from 'react';

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

export default function CountdownTimer({
  unlockAt,
  onUnlocked,
}: {
  unlockAt: Date;
  onUnlocked?: () => void;
}) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const calc = () => {
      const diff = unlockAt.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        onUnlocked?.();
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [unlockAt, onUnlocked]);

  if (!timeLeft) return null;

  const units = [
    { value: timeLeft.days, label: '天' },
    { value: timeLeft.hours, label: '时' },
    { value: timeLeft.minutes, label: '分' },
    { value: timeLeft.seconds, label: '秒' },
  ];

  return (
    <div className="flex gap-3 justify-center">
      {units.map(({ value, label }) => (
        <div key={label} className="flex flex-col items-center">
          <div
            className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-xl text-2xl sm:text-3xl font-bold"
            style={{
              background: 'rgba(245,200,66,0.12)',
              border: '1px solid rgba(245,200,66,0.3)',
              color: '#f5c842',
              fontFamily: 'var(--font-noto), monospace',
            }}
          >
            {String(value).padStart(2, '0')}
          </div>
          <span className="mt-1 text-xs" style={{ color: 'rgba(245,200,66,0.6)' }}>{label}</span>
        </div>
      ))}
    </div>
  );
}
