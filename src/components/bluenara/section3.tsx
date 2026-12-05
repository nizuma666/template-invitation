"use client";
import Image from "next/image";
import { motion } from "motion/react";
import Rings from "!/bluenara/rings_home.svg";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section3({ content }: { content: any }) {
  return (
    <section className="w-full bg-gradient-to-b from-bluenara-background to-white py-20 px-6 flex flex-col items-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Image src={Rings} alt="Bluenara" width={72} height={76} className="opacity-80" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        className="mt-6 font-playfair text-bluenara-dark text-2xl leading-relaxed text-center max-w-[340px]"
      >
        &ldquo;{content?.desc}&rdquo;
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="mt-5 font-corsiva text-bluenara text-subheading2"
      >
        {content?.source}
      </motion.p>
    </section>
  );
}