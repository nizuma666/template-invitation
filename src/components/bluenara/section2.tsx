"use client";
import Image from "next/image";
import { Fragment } from "react";
import { motion } from "motion/react";
import FloralLeft from "!/bluenara/floral-left.png";
import FloralRight from "!/bluenara/floral-right.png";
import IndicatorDots from "./components/indicator_dots";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section2({ content }: { content: any }) {
  const couple = content?.couple ?? [];

  return (
    <section id="couple" className="flex w-full flex-col items-center overflow-hidden bg-white py-[60px]">
      <div className="flex w-full max-w-[412px] flex-col items-center gap-4 px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-charmonman text-[24px] font-bold leading-[30px] text-neutral-text5"
        >
          {content?.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="max-w-[364px] font-akatab text-[16px] font-normal leading-[21.9px] text-neutral-text4"
        >
          {String(content?.desc ?? "").replaceAll("/", "/\u200b")}
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <IndicatorDots />
        </motion.div>
      </div>

      <div className="mt-4 flex w-full max-w-[412px] flex-col items-center">
        {couple.map((person: any, index: number) => (
          <Fragment key={person.name ?? index}>
            {index > 0 ? (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
                className="my-4 font-charmonman text-[64px] font-bold leading-[121.6px] text-bluenara-blue"
              >
                &amp;
              </motion.span>
            ) : null}

            <div className="relative flex h-[342px] w-full items-start justify-center overflow-hidden">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute bottom-0 left-0 z-0"
              >
                <Image src={FloralLeft} alt="" className="h-[182px] w-auto" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
                className="pointer-events-none absolute bottom-0 right-0 z-0"
              >
                <Image src={FloralRight} alt="" className="h-[182px] w-auto" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="relative z-10 h-[320px] w-[253px] overflow-hidden rounded-t-[300px] border-4 border-white bg-bluenara-pale shadow-[0_0_15px_rgba(0,0,0,0.08)]"
              >
                <Image
                  src={person.img}
                  alt={person.name}
                  fill
                  sizes="253px"
                  className="object-cover"
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="flex w-full flex-col items-center gap-2 px-6 text-center"
            >
              <h3 className="font-charmonman text-[24px] font-bold leading-[30px] text-neutral-text5">
                {person.name}
              </h3>
              <p className="font-akatab text-[16px] font-normal leading-[21.9px] text-neutral-text4">
                {person.ref} {person.parents}
              </p>
            </motion.div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
