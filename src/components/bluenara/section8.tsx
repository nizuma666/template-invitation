"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { Globe, Instagram } from "lucide-react";
import Logo from "!/bluenara/arunara-logo.svg";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section8({ content }: { content: any }) {
  return (
    <section
      id="closing"
      className="flex w-full flex-col items-center gap-10 overflow-hidden bg-bluenara-navy px-6 py-10 text-center text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full max-w-[370px] flex-col items-center gap-4"
      >
        <p className="font-allison text-[22px] font-normal leading-[30px] text-white">
          {content?.kicker ?? "See You There"}
        </p>
        <h2 className="font-bluenara-sans text-[22px] font-semibold leading-[30px] text-white">
          {content?.title ?? "With Love & Gratitude"}
        </h2>
        <p className="font-bluenara-sans text-[16px] font-normal leading-[22px] text-white">
          {content?.desc}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="flex h-8 w-[176px] items-center justify-center">
          <Image
            src={Logo}
            alt={content?.brand ?? "Arunara"}
            width={178}
            height={65}
            className="h-auto w-[176px] shrink-0"
          />
        </div>

        <p className="font-quicksand text-[16px] font-normal leading-[22px] text-white">
          {content?.tagline ?? "The Dawn of Every Beautiful Moment"}
        </p>

        <div className="flex items-center justify-center gap-4">
          <a
            href={content?.instagramUrl ?? "https://instagram.com/arunara.undangan"}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-7 items-center justify-center gap-1 rounded-[16px] bg-white px-2 py-1 font-quicksand text-[14px] font-semibold leading-[16px] text-bluenara-blue transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <Instagram size={20} strokeWidth={1.67} aria-hidden="true" />
            {content?.instagram ?? "arunara"}
          </a>
          <a
            href={content?.websiteUrl ?? "https://arunara.id"}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-7 items-center justify-center gap-1 rounded-[16px] bg-white px-2 py-1 font-quicksand text-[14px] font-semibold leading-[16px] text-bluenara-blue transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <Globe size={20} strokeWidth={1.8} aria-hidden="true" />
            {content?.website ?? "arunara.id"}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
