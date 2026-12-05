"use client";
import { motion } from "motion/react";
import { MapPin, CalendarBlank } from "@phosphor-icons/react";

interface EventCardProps {
  title: string;
  date: string;
  time: string;
  address: string;
  city: string;
  mapLink?: string;
}

export default function EventCard({ title, date, time, address, city, mapLink }: EventCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-bluenara via-bluenara to-bluenara-dark text-white p-6 shadow-lg"
    >
      <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-white/10" />
      <div className="absolute -left-8 -bottom-10 w-24 h-24 rounded-full bg-white/5" />

      <p className="font-corsiva text-2xl text-bluenara-cream">{title}</p>

      <div className="mt-3 flex items-center gap-2 text-white/90 text-sm">
        <CalendarBlank size={18} weight="fill" />
        <span>{date}</span>
      </div>
      <p className="mt-1 text-white/70 text-sm">{time}</p>

      <div className="mt-4 border-t border-white/20 pt-4">
        <div className="flex items-start gap-2 text-sm">
          <MapPin size={18} weight="fill" className="mt-0.5 shrink-0" />
          <div>
            <p className="text-white/90 leading-snug">{address}</p>
            <p className="text-white/60 text-xs mt-0.5">{city}</p>
          </div>
        </div>

        {mapLink ? (
          <a
            href={mapLink}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/95 text-bluenara-dark px-4 py-2 text-xs font-semibold hover:bg-white transition-colors"
          >
            <MapPin size={14} weight="fill" />
            Lihat Lokasi
          </a>
        ) : null}
      </div>
    </motion.div>
  );
}