"use client";
import Section1 from "@/components/bluenara/section1";
import Section2 from "@/components/bluenara/section2";
import Section3 from "@/components/bluenara/section3";
import Section4 from "@/components/bluenara/section4";
import Section5 from "@/components/bluenara/section5";
import Section6 from "@/components/bluenara/section6";
import Section7 from "@/components/bluenara/section7";
import Section8 from "@/components/bluenara/section8";
import Outside from "@/components/bluenara/outside";
import MenuFloat from "@/components/bluenara/components/menu_float";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import onMusic from "!/bluenara/music-on.svg";
import offMusic from "!/bluenara/music-off.svg";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import content from "./content.json";

export default function Bluenara() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const audio = new Audio("/music/backsound.mp3");
    audio.loop = true;
    audioRef.current = audio;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        console.warn("Autoplay diblokir browser, tunggu interaksi user.");
        setIsPlaying(false);
      }
    };
    playAudio();

    const handleVisibilityChange = () => {
      if (document.hidden && audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      audio.pause();
      audio.currentTime = 0;
      audioRef.current = null;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isOpen]);

  const handleToggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh w-full bg-white lg:flex">
        <Outside name={content?.section1?.name} date={content?.section1?.dateShort} />

        <main className="relative mx-auto w-full max-w-[412px] shrink-0 lg:mx-0 lg:w-[412px]">
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 2.5 }}
                className="pointer-events-none fixed inset-x-0 bottom-40 z-[99] flex justify-center lg:justify-end"
              >
                <div className="w-full max-w-[412px] px-5">
                  <motion.button
                    type="button"
                    onClick={handleToggleMusic}
                    aria-label={isPlaying ? "Matikan musik" : "Putar musik"}
                    whileTap={{ scale: 0.9 }}
                    whileHover={{ scale: 1.08 }}
                    className="pointer-events-auto cursor-pointer rounded-full shadow-lg transition-transform"
                  >
                    <AnimatePresence mode="wait">
                      {isPlaying ? (
                        <motion.div
                          key="onMusic"
                          initial={{ opacity: 0, scale: 0.8, rotate: -45 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ opacity: 0, scale: 0.8, rotate: 45 }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                        >
                          <Image src={onMusic} alt="" width={40} height={40} className="animate-spin-slow" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="offMusic"
                          initial={{ opacity: 0, scale: 0.8, rotate: 45 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ opacity: 0, scale: 0.8, rotate: -45 }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                        >
                          <Image src={offMusic} alt="" width={40} height={40} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Section1 content={content.section1} onOpen={() => setIsOpen(true)} />
          <Section2 content={content.section2} />
          <Section3 content={content.section3} />
          <Section4 content={content.section4} />
          <Section5 content={content.section5} />
          <Section6 content={content.section6} />
          <Section7 content={content.section7} />
          <Section8 content={content.section8} />
          <div aria-hidden="true" className="h-[104px] w-full bg-bluenara-navy" />

          {isOpen && <MenuFloat />}
        </main>
      </div>
    </MotionConfig>
  );
}
