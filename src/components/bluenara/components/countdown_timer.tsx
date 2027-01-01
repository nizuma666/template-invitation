"use client";
import { useEffect, useState } from "react";

interface CountdownTimerProps {
  targetDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const emptyTimeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

const computeTimeLeft = (targetDate: string): TimeLeft => {
  const difference = +new Date(targetDate) - Date.now();

  if (difference <= 0) return emptyTimeLeft;

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
};

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(emptyTimeLeft);

  useEffect(() => {
    const update = () => setTimeLeft(computeTimeLeft(targetDate));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const items = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center justify-center gap-2" role="timer" aria-label="Hitung mundur acara">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex size-[58px] flex-col items-center justify-center rounded-full border border-bluenara-blue bg-bluenara-blue text-white"
        >
          <span className="font-akatab text-[24px] font-bold leading-[24px] tabular-nums">
            {String(item.value).padStart(2, "0")}
          </span>
          <span className="font-akatab text-[12px] font-medium leading-[16.4px]">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
