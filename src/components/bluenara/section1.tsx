"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail } from "lucide-react";
import Rings from "!/bluenara/rings_home.svg";
import ScrollDown from "!/bluenara/scroll-down.svg";
import ArunaraLogo from "!/bluenara/arunara-logo.svg";
import Button from "./components/button";
import CountdownTimer from "./components/countdown_timer";
import IndicatorDots from "./components/indicator_dots";
import Monogram from "./components/monogram";

interface Section1Content {
  brand: string;
  title: string;
  name: string;
  date: string;
  dateShort: string;
  countdownDate: string;
  initials: string[];
  quote: string;
  inviteTo: string;
  inviteName: string;
  inviteDisclaimer: string;
  button: string;
}

interface Section1Props {
  content: Section1Content;
  onOpen: () => void;
}

function BrandMark({ brand }: { brand: string }) {
  return (
    <div className="flex items-center gap-[11px]">
      <svg width="12" height="11" viewBox="0 0 12 11" fill="none" aria-hidden="true">
        <path
          d="M1.5 1.5L5.5 5.5L1.5 9.5M6.5 1.5L10.5 5.5L6.5 9.5"
          stroke="white"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <Image
        src={ArunaraLogo}
        alt={brand}
        width={178}
        height={65}
        priority
        className="h-auto w-[87px]"
      />
      <svg width="12" height="11" viewBox="0 0 12 11" fill="none" aria-hidden="true" className="scale-x-[-1]">
        <path
          d="M1.5 1.5L5.5 5.5L1.5 9.5M6.5 1.5L10.5 5.5L6.5 9.5"
          stroke="white"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function PhotoBackdrop() {
  return (
    <div className="absolute inset-0">
      <Image
        src="/bluenara/cover.webp"
        alt=""
        fill
        priority
        sizes="(max-width: 412px) 100vw, 412px"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,12,52,0.5)_0%,rgba(13,12,52,0.5)_30.77%,rgba(13,12,52,0.8)_79.33%,rgba(13,12,52,1)_100%)]" />
    </div>
  );
}

export default function Section1({ content, onOpen }: Section1Props) {
  const [isCoverOpen, setIsCoverOpen] = useState(false);
  const [guestName, setGuestName] = useState(content.inviteName);

  useEffect(() => {
    const to = new URLSearchParams(window.location.search).get("to");
    if (to) setGuestName(to);
  }, []);

  const handleOpenInvite = () => {
    setIsCoverOpen(true);
    onOpen();
  };

  const scrollToNext = () => {
    document.getElementById("couple")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const easeOut = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="hero" className="relative w-full overflow-hidden">
      {/* Opened hero */}
      <div className="relative flex min-h-[100dvh] w-full flex-col">
        <PhotoBackdrop />

        <div className="relative z-10 flex flex-col items-center px-10 pt-[148px]">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={isCoverOpen ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.35 }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Monogram initials={content.initials} />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isCoverOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.5 }}
            className="mt-[39px] flex w-full max-w-[332px] flex-col items-center gap-2 text-center text-white"
          >
            <p className="font-akatab text-[18px] font-normal leading-[22px]">{content.title}</p>
            <h1 className="font-charmonman text-[36px] font-bold leading-[55px]">{content.name}</h1>
            <p className="font-alice text-[24px] font-normal leading-[27.4px]">{content.dateShort}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isCoverOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.7 }}
            className="mt-10"
          >
            <CountdownTimer targetDate={content.countdownDate} />
          </motion.div>
        </div>

        <motion.button
          type="button"
          onClick={scrollToNext}
          aria-label="Geser ke bagian mempelai"
          initial={{ opacity: 0 }}
          animate={isCoverOpen ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 1.05 }}
          className="absolute right-[10px] top-[390px] z-20 cursor-pointer"
        >
          <motion.span
            className="block"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image src={ScrollDown} alt="" width={40} height={40} />
          </motion.span>
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isCoverOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: easeOut, delay: 0.85 }}
          className="relative z-10 mt-auto w-full bg-bluenara-navy px-6 py-4"
        >
          <div className="flex flex-col gap-4">
            <IndicatorDots align="left" />
            <p className="whitespace-pre-line font-akatab text-[16px] font-normal leading-[21.9px] text-white">
              {content.quote}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Closed cover */}
      <AnimatePresence>
        {!isCoverOpen && (
          <motion.div
            key="cover"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-0 z-40 flex flex-col items-center overflow-y-auto px-10 pb-20 pt-[46px]"
          >
            <PhotoBackdrop />

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative z-10 flex h-6 items-center justify-center"
            >
              <BrandMark brand={content.brand} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.15 }}
              className="relative z-10 mt-[106px]"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image src={Rings} alt="Cincin pernikahan" width={106} height={111} priority />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.3 }}
              className="relative z-10 mt-[28px] flex w-full max-w-[332px] flex-col items-center gap-2 text-center text-white"
            >
              <p className="font-akatab text-[18px] font-normal leading-[22px]">{content.title}</p>
              <h1 className="font-charmonman text-[36px] font-bold leading-[55px]">{content.name}</h1>
              <p className="font-alice text-[24px] font-normal leading-[27.4px]">{content.dateShort}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.45 }}
              className="relative z-10 mt-auto flex w-full max-w-[332px] flex-col items-center gap-8"
            >
              <div className="flex w-full flex-col items-center gap-2 text-center text-white">
                <p className="font-akatab text-[16px] font-semibold leading-[22px]">{content.inviteTo}</p>
                <p className="font-akatab text-[28px] font-bold leading-[38.4px]">{guestName}</p>
                <p className="max-w-[300px] font-akatab text-[14px] font-normal leading-[19.2px]">
                  {content.inviteDisclaimer}
                </p>
              </div>

              <Button
                variant="white"
                size="sm"
                onClick={handleOpenInvite}
                icon={<Mail size={16} strokeWidth={2} aria-hidden="true" />}
                className="min-w-[179px]"
              >
                {content.button}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
