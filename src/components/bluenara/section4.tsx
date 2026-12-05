"use client";
import { motion } from "motion/react";
import SectionHeading from "./components/section_heading";
import CountdownTimer from "./components/countdown_timer";
import EventCard from "./components/event_card";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section4({ content }: { content: any }) {
  const events = content?.events ?? [];

  return (
    <section id="acara" className="w-full bg-white py-16 px-6 flex flex-col items-center overflow-hidden">
      <SectionHeading
        kicker={content?.kicker ?? "Save The Date"}
        title={content?.title ?? "Rangkaian Acara"}
        description={content?.desc}
        className="mb-10"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-[360px] rounded-3xl bg-gradient-to-br from-bluenara to-bluenara-dark px-5 py-6 mb-10"
      >
        <p className="text-center font-corsiva text-bluenara-cream text-xl mb-4">Menghitung Hari</p>
        <CountdownTimer targetDate={content?.countdownDate ?? "2026-12-12T08:00:00"} />
      </motion.div>

      <div className="w-full max-w-[360px] flex flex-col gap-6">
        {events.map((event: any, index: number) => (
          <EventCard
            key={index}
            title={event.title}
            date={event.date}
            time={event.time}
            address={event.address}
            city={event.city}
            mapLink={event.mapLink}
          />
        ))}
      </div>
    </section>
  );
}