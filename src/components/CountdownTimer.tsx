import { useEffect, useState } from 'react';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  eventDate: Date;
}

export function CountdownTimer({ eventDate }: CountdownTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = new Date();
      const difference = eventDate.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeRemaining({ days, hours, minutes, seconds });
      } else {
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 1000);

    return () => clearInterval(interval);
  }, [eventDate]);

  const TimerCard = ({ value, label, bgGradient }: { value: number; label: string; bgGradient: string }) => (
    <div className={`bg-gradient-to-br ${bgGradient} rounded-2xl p-4 md:p-6 shadow-lg transform transition-transform hover:scale-105 duration-300`}>
      <div className="text-3xl md:text-5xl font-bold text-white mb-1 tabular-nums">
        {String(value).padStart(2, '0')}
      </div>
      <div className="text-xs md:text-sm text-white/90 uppercase tracking-wider font-semibold">
        {label}
      </div>
    </div>
  );

  return (
    <div className="text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
        Festival Begins In
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 max-w-2xl mx-auto">
        <TimerCard
          value={timeRemaining.days}
          label="Days"
          bgGradient="from-orange-400 to-orange-600"
        />
        <TimerCard
          value={timeRemaining.hours}
          label="Hours"
          bgGradient="from-amber-400 to-amber-600"
        />
        <TimerCard
          value={timeRemaining.minutes}
          label="Minutes"
          bgGradient="from-yellow-400 to-yellow-600"
        />
        <TimerCard
          value={timeRemaining.seconds}
          label="Seconds"
          bgGradient="from-red-400 to-red-600"
        />
      </div>
    </div>
  );
}
