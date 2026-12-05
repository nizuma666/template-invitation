"use client";
import Image from "next/image";
import Rings from "!/bluenara/rings_home.svg";
import Button from "./components/button";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section1({
  content,
  onOpen,
  audioRef,
}: {
  content: any;
  onOpen: () => void;
  audioRef: any;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleOpenInvite = () => {
    setIsOpen(true);
    onOpen();
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "unset" : "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <div className="w-full relative min-h-[100dvh] bg-bluenara-background overflow-hidden">
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-0 z-[100] flex flex-col items-center justify-center px-6 py-10 bg-gradient-to-b from-bluenara-background via-bluenara-cream to-bluenara-light/40 overflow-y-auto"
          >
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-bluenara/10" />
            <div className="absolute -bottom-28 -left-20 w-80 h-80 rounded-full bg-bluenara/10" />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative z-10 flex flex-col items-center"
            >
              <Image src={Rings} alt="Bluenara" width={96} height={100} className="drop-shadow-sm" />
              <p className="mt-6 font-corsiva text-bluenara text-subheading2">{content?.title}</p>
              <h1 className="font-playfair text-bluenara-dark text-[42px] leading-tight text-center mt-1">
                {content?.name}
              </h1>
              <p className="mt-3 font-quicksand text-neutral-text4 text-bodytext2">{content?.date}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              className="relative z-10 mt-8 w-[220px] h-[260px] rounded-[28px] overflow-hidden border-4 border-white shadow-xl"
            >
              <Image src="/bluenara/brideGroom.png" alt="Mempelai" fill className="object-cover" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="relative z-10 mt-10 flex flex-col items-center w-full max-w-[300px]"
            >
              <p className="text-center text-neutral-text4 text-sm">
                {content?.inviteTo}{" "}
                <span className="font-semibold text-bluenara-dark">{content?.inviteName}</span>
              </p>
              <div className="mt-6 w-full">
                <Button onClick={handleOpenInvite} className="w-full">
                  Buka Undangan
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center px-6 pt-16 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <Image src={Rings} alt="Bluenara" width={80} height={84} />
          <p className="mt-5 font-corsiva text-bluenara text-subheading2">{content?.title}</p>
          <h1 className="font-playfair text-bluenara-dark text-[40px] leading-tight text-center">
            {content?.name}
          </h1>
          <p className="mt-2 font-quicksand text-neutral-text4 text-bodytext2">{content?.dateShort}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
          className="mt-10 w-[260px] h-[320px] rounded-[28px] overflow-hidden border-4 border-white shadow-xl"
        >
          <Image src="/bluenara/brideGroom.png" alt="Mempelai" fill className="object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 flex flex-col items-center"
        >
          <button
            type="button"
            onClick={togglePlay}
            className="mb-6 flex items-center gap-2 rounded-full border border-bluenara/40 px-4 py-2 text-xs font-medium text-bluenara-dark"
          >
            <span className={`inline-block h-2 w-2 rounded-full ${isPlaying ? "bg-bluenara" : "bg-neutral-text4"}`} />
            {isPlaying ? "Musik Menyala" : "Putar Musik"}
          </button>

          <div className="flex flex-col items-center gap-3">
            <div className="w-[45px] h-[60px] border-2 border-bluenara/50 rounded-full flex flex-col items-center pt-2.5 gap-1">
              <div className="w-1.5 h-1.5 bg-bluenara rounded-full" />
              <div className="w-1.5 h-1.5 bg-bluenara rounded-full" />
            </div>
            <p className="font-quicksand text-xs text-neutral-text4">Geser ke bawah</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}