"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { InstagramLogoIcon } from "@phosphor-icons/react";
import { Globe } from "lucide-react";
import Rings from "!/bluenara/rings_home.svg";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section9({ content }: { content: any }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full relative overflow-hidden bg-gradient-to-b from-bluenara to-bluenara-dark text-white py-16 px-6 flex flex-col items-center"
    >
      <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/5" />
      <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-white/5" />

      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center gap-4"
      >
        <Image src={Rings} alt="Bluenara" width={80} height={84} className="opacity-90" />
        <p className="font-corsiva text-bluenara-cream text-2xl">{content?.kicker ?? "See You There"}</p>
        <h2 className="font-playfair text-[28px] font-semibold leading-tight">
          {content?.title ?? "Terima Kasih"}
        </h2>
        <p className="font-quicksand text-sm max-w-[300px] leading-relaxed text-white/80">
          {content?.desc ??
            "Terima kasih atas doa, cinta, dan dukungan yang telah diberikan untuk kami."}
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0, scale: 0.96 }}
        animate={isInView ? { y: 0, opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="relative z-10 mt-10 flex flex-col items-center gap-4"
      >
        <p className="font-playfair text-2xl">{content?.couple ?? "Aruna & Bara"}</p>
        <div className="flex gap-3 items-center">
          <div className="bg-white flex gap-1.5 items-center text-bluenara-dark font-semibold px-3 py-1.5 rounded-full text-sm">
            <InstagramLogoIcon size={16} />
            {content?.instagram ?? "arunara"}
          </div>
          <div className="bg-white flex gap-1.5 items-center text-bluenara-dark font-semibold px-3 py-1.5 rounded-full text-sm">
            <Globe width={14} height={14} />
            {content?.website ?? "arunara.id"}
          </div>
        </div>
        <p className="mt-4 text-xs text-white/60">{content?.credit ?? "Dibuat dengan cinta oleh Arunara"}</p>
      </motion.div>
    </motion.section>
  );
}