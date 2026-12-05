"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Gift } from "lucide-react";
import SectionHeading from "./components/section_heading";
import DebitCard from "./components/debit_card";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section7({ content }: { content: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const cards = content?.card ?? [];

  return (
    <section id="gift" className="w-full bg-bluenara-background py-16 px-6 flex flex-col items-center overflow-hidden">
      <SectionHeading
        kicker={content?.kicker ?? "Tanda Kasih"}
        title={content?.title ?? "Wedding Gift"}
        description={content?.desc}
        className="mb-10"
      />

      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-[360px] rounded-3xl bg-gradient-to-br from-bluenara via-bluenara to-bluenara-dark text-white px-6 py-8 flex flex-col items-center gap-3 shadow-lg"
      >
        <Gift size={30} />
        <p className="font-corsiva text-2xl text-bluenara-cream">Berikan Hadiah</p>
        <p className="text-center text-sm text-white/80 max-w-[260px]">
          Dukungan dan doa Anda adalah hadiah terindah. Bila ingin berbagi kasih, silakan buka opsi di bawah.
        </p>
        <span className="mt-2 rounded-full bg-white text-bluenara-dark px-6 py-2 text-sm font-semibold">
          Lihat Opsi Hadiah
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[9999] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-white rounded-t-[32px] p-6 w-full max-w-md max-h-[90dvh] overflow-auto shadow-2xl z-[10000]"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />

              <div className="text-center mb-6">
                <p className="font-corsiva text-bluenara text-3xl">Wedding Gift</p>
                <h3 className="font-playfair text-bluenara-dark text-xl font-semibold mt-1">
                  {content?.sheetTitle ?? "Dengan penuh rasa syukur"}
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                {cards.map((item: any, index: number) => (
                  <DebitCard key={index} bank={item.bank} name={item.name} rekening={item.rekening} />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-full mt-8 py-3.5 rounded-full bg-bluenara text-white font-semibold hover:bg-bluenara-dark transition-colors"
              >
                Tutup
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}