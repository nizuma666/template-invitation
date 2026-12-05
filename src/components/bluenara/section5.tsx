"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import SectionHeading from "./components/section_heading";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section5({ content }: { content: any }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const stories = content?.stories ?? [];

  return (
    <section id="story" className="w-full bg-bluenara-background py-16 px-6 flex flex-col items-center overflow-hidden">
      <SectionHeading
        kicker={content?.kicker ?? "Kisah Kami"}
        title={content?.title ?? "Perjalanan Cinta"}
        description={content?.desc}
        className="mb-10"
      />

      <div className="w-full max-w-[360px] flex flex-col gap-5 relative">
        {stories.map((story: any, index: number) => {
          if (!isExpanded && index > 1) return null;

          return (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-full h-56 rounded-2xl overflow-hidden shadow-sm"
            >
              <Image src={story.imageUrl} alt={story.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-bluenara-dark/90 via-bluenara/40 to-transparent" />
              <div className="relative h-full flex flex-col justify-end p-5 text-white">
                <h4 className="font-playfair text-xl font-semibold leading-tight">{story.title}</h4>
                <p className="font-quicksand text-white/85 text-sm leading-snug mt-1">{story.description}</p>
              </div>
            </motion.div>
          );
        })}

        <AnimatePresence>
          {!isExpanded && stories.length > 2 && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsExpanded(true)}
              className="mx-auto mt-2 rounded-full border border-bluenara bg-white px-6 py-2 font-quicksand text-sm font-medium text-bluenara"
            >
              Lihat Selengkapnya
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}