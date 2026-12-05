"use client";
import Image from "next/image";
import { motion } from "motion/react";
import SectionHeading from "./components/section_heading";
import { InstagramLogoIcon } from "@phosphor-icons/react";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section2({ content }: { content: any }) {
  const couple = content?.couple ?? [];

  return (
    <section id="couple" className="w-full bg-white py-16 px-6 flex flex-col items-center overflow-hidden">
      <SectionHeading
        kicker={content?.kicker ?? "Mempelai"}
        title={content?.title ?? "Dua Insan, Satu Cinta"}
        description={content?.desc}
        className="mb-12"
      />

      {couple.map((person: any, index: number) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: index % 2 === 0 ? 60 : -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={`flex flex-col items-center ${index > 0 ? "mt-16" : ""}`}
        >
          <div className="bg-white p-3 rounded-[28px] shadow-xl shadow-bluenara/10 border border-bluenara-light/40">
            <div className="relative w-[240px] h-[280px] overflow-hidden rounded-[20px]">
              <Image src={person.img} alt={person.name} fill className="object-cover" />
            </div>
          </div>

          <h3 className="mt-6 font-playfair text-bluenara-dark text-[26px] font-semibold text-center">
            {person.name}
          </h3>
          <p className="font-corsiva text-bluenara text-lg">{person.ref}</p>
          <p className="font-quicksand text-neutral-text4 text-sm font-medium text-center max-w-[280px]">
            {person.parents}
          </p>

          {person.ig ? (
            <a
              href={`https://instagram.com/${person.ig}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-bluenara text-xs font-medium"
            >
              <InstagramLogoIcon size={16} />
              @{person.ig}
            </a>
          ) : null}
        </motion.div>
      ))}
    </section>
  );
}