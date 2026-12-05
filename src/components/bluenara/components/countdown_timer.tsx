"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface CountdownTimerProps {
  targetDate: string | Date;
}

const computeTimeLeft = (targetDate: string | Date) => {
  const difference = +new Date(targetDate) - +new Date();
  let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return timeLeft;
};

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const items = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-2.5 justify-center w-full">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
          className="flex flex-col items-center justify-center w-[64px] py-3 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/40 text-white"
        >
          <span className="text-xl font-semibold leading-none font-manrope">
            {String(item.value).padStart(2, "0")}
          </span>
          <span className="text-[11px] mt-1.5 text-white/80">{item.label}</span>
        </motion.div>
      ))}
    </div>
  );
}