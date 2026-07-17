import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

const getTimeParts = (endTime) => {
  const diff = Math.max(0, endTime - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
};

const FlashSaleCountdown = ({ endTime }) => {
  const [time, setTime] = useState(() => getTimeParts(endTime));

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeParts(endTime)), 1000);
    return () => clearInterval(timer);
  }, [endTime]);

  return (
    <div className="flex items-center gap-2 text-white">
      <Clock size={16} className="text-gold-400" />
      <div className="flex gap-1.5 text-sm font-mono">
        {[['d', time.days], ['h', time.hours], ['m', time.minutes], ['s', time.seconds]].map(([label, value]) => (
          <span key={label} className="bg-white/10 rounded px-2 py-1">
            {String(value).padStart(2, '0')}{label}
          </span>
        ))}
      </div>
    </div>
  );
};

export default FlashSaleCountdown;
