"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import IconRings from "!/bluenara/icon-rings.svg";
import IconCheers from "!/bluenara/icon-cheers.svg";

interface EventCardProps {
  title: string;
  icon?: string;
  date: string;
  time: string;
  address: string;
  mapLink?: string;
  buttonLabel?: string;
}

export default function EventCard({
  title,
  icon,
  date,
  time,
  address,
  mapLink,
  buttonLabel = "Buka Maps",
}: EventCardProps) {
  const iconSrc = icon === "cheers" ? IconCheers : IconRings;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="flex w-full flex-col items-center gap-4 rounded-[16px] bg-bluenara-blue px-4 py-6"
    >
      <div className="flex items-center justify-center gap-2">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white">
          <Image src={iconSrc} alt="" width={32} height={32} className="size-8" />
        </span>
        <h3 className="font-akatab text-[16px] font-semibold leading-[21.9px] text-white">{title}</h3>
      </div>

      <div className="h-px w-full bg-white" />

      <div className="flex flex-col items-center gap-2 text-center">
        <p className="font-akatab text-[24px] font-bold leading-[32.9px] text-white">{date}</p>
        <p className="font-akatab text-[16px] font-bold leading-[21.9px] text-white">{time}</p>
      </div>

      <p className="text-center font-akatab text-[16px] font-normal leading-[21.9px] text-white">{address}</p>

      {mapLink ? (
        <a
          href={mapLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-[38px] items-center justify-center gap-2 rounded-[8px] bg-white px-4 py-2 font-quicksand text-[16px] font-semibold leading-[22px] text-neutral-text5 transition-colors duration-200 hover:bg-bluenara-pale/40 active:scale-[0.97]"
        >
          <MapPin size={16} strokeWidth={2} aria-hidden="true" />
          {buttonLabel}
        </a>
      ) : null}
    </motion.div>
  );
}
