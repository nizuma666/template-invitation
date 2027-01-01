"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
  const [titleStartY, setTitleStartY] = useState(0);
  const coverTitleRef = useRef<HTMLDivElement>(null);
  const openTitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const to = new URLSearchParams(window.location.search).get("to");
    if (to) setGuestName(to);
  }, []);

  const handleOpenInvite = () => {
    if (isCoverOpen) return;

    const coverRect = coverTitleRef.current?.getBoundingClientRect();
    const openRect = openTitleRef.current?.getBoundingClientRect();

    if (coverRect && openRect) {
      const isVisible = coverRect.bottom > 0 && coverRect.top < window.innerHeight;
      setTitleStartY(isVisible ? coverRect.top - openRect.top : 16);
    } else {
      setTitleStartY(16);
    }

    setIsCoverOpen(true);
    onOpen();
  };

  const scrollToNext = () => {
    document.getElementById("couple")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const easeOut = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="hero" className="relative w-full overflow-hidden bg-bluenara-overlay">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 h-dvh">
        <PhotoBackdrop />
      </div>

      {/* Opened hero */}
      <div className="relative flex min-h-[100dvh] w-full flex-col justify-between">
        <div className="relative z-10 flex flex-col items-center px-10 flex-1 justify-center">
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.86 }}
            animate={isCoverOpen ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.86 }}
            transition={
              isCoverOpen ? { duration: 0.8, ease: easeOut, delay: 0.1 } : { duration: 0.2 }
            }
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Monogram initials={content.initials} />
            </motion.div>
          </motion.div>

          <motion.div
            ref={openTitleRef}
            initial="closed"
            animate={isCoverOpen ? "open" : "closed"}
            custom={titleStartY}
            variants={{
              closed: { opacity: 0, y: 0, transition: { duration: 0.2 } },
              open: (startY: number) => ({
                opacity: 1,
                y: [startY, 0],
                transition: {
                  opacity: { duration: 0.2, ease: "easeOut", delay: 0.03 },
                  y: { duration: 0.8, ease: easeOut, delay: 0.03 },
                },
              }),
            }}
            className="mt-[39px] flex w-full max-w-[332px] flex-col items-center gap-2 text-center text-white"
          >
            <p className="font-akatab text-[18px] font-normal leading-[22px]">{content.title}</p>
            <h1 className="font-charmonman text-[36px] font-bold leading-[55px]">{content.name}</h1>
            <p className="font-alice text-[24px] font-normal leading-[27.4px]">{content.dateShort}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isCoverOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={isCoverOpen ? { duration: 0.7, ease: easeOut, delay: 0.24 } : { duration: 0.2 }}
            className="mt-4"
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
          transition={isCoverOpen ? { duration: 0.55, ease: "easeOut", delay: 0.6 } : { duration: 0.2 }}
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
          initial={{ y: "100%" }}
          animate={isCoverOpen ? { y: "0%" } : { y: "100%" }}
          transition={isCoverOpen ? { duration: 0.8, ease: easeOut, delay: 0.34 } : { duration: 0 }}
          aria-hidden={!isCoverOpen}
          className="relative z-10 w-full bg-bluenara-navy px-6 py-4"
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
            exit={{ opacity: 0, transition: { duration: 0.42, ease: "easeInOut" } }}
            className="absolute inset-x-0 top-0 z-40 flex h-dvh flex-col items-center overflow-y-auto overscroll-contain px-6 pb-[clamp(24px,8.72dvh,80px)] pt-[clamp(20px,5.02dvh,46px)]"
          >
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ y: -14, transition: { duration: 0.42, ease: easeOut } }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative z-10 flex h-6 items-center justify-center"
            >
              <BrandMark brand={content.brand} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ scale: 0.86, y: -10, transition: { duration: 0.42, ease: easeOut } }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.15 }}
              className="relative z-10 mt-[clamp(24px,11.56dvh,106px)]"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image src={Rings} alt="Cincin pernikahan" width={106} height={111} priority />
              </motion.div>
            </motion.div>

            <motion.div
              ref={coverTitleRef}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.1, ease: "easeOut" } }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.3 }}
              className="relative z-10 mt-[clamp(16px,3.05dvh,28px)] flex w-full max-w-[332px] flex-col items-center gap-2 text-center text-white"
            >
              <p className="font-akatab text-[18px] font-normal leading-[22px]">{content.title}</p>
              <h1 className="font-charmonman text-[36px] font-bold leading-[55px]">{content.name}</h1>
              <p className="font-alice text-[24px] font-normal leading-[27.4px]">{content.dateShort}</p>
            </motion.div>

            <div aria-hidden="true" className="min-h-4 w-full flex-1" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ y: 20, transition: { duration: 0.42, ease: easeOut } }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.45 }}
              className="relative z-10 flex w-full max-w-[332px] flex-col items-center gap-[clamp(16px,3.49dvh,32px)]"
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
