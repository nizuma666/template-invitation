"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import SectionHeading from "./components/section_heading";
import useDragScroll from "./components/use_drag_scroll";

interface Story {
  title: string;
  description: string;
  imageUrl: string;
}

interface Section5Content {
  title?: string;
  stories?: Story[];
}

interface Section5Props {
  content: Section5Content;
}

// Posisi kartu di belakang kartu aktif, mengikuti geometri stack desain Bluenara.
const backPoses = [
  { x: 9.5, y: -19, rotate: 4.14, scaleX: 315 / 288, scaleY: 402 / 382 },
  { x: 25, y: -9, rotate: 5.98, scaleX: 326 / 288, scaleY: 410 / 382 },
  { x: -18, y: -11.5, rotate: -3.94, scaleX: 314 / 288, scaleY: 401 / 382 },
];

const poseOf = (rank: number) => {
  if (rank === 0) return { x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1 };
  return {
    ...backPoses[Math.min(rank, backPoses.length) - 1],
    opacity: rank > backPoses.length ? 0 : 1,
  };
};

export default function Section5({ content }: Section5Props) {
  const stories = content?.stories ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref: storyListRef, ...storyListDragProps } = useDragScroll();

  const go = (index: number) => {
    if (stories.length === 0) return;
    setActiveIndex(Math.min(Math.max(index, 0), stories.length - 1));
  };

  useEffect(() => {
    if (stories.length === 0) return;
    const scroller = storyListRef.current;
    if (!scroller) return;

    const buttons = scroller.querySelectorAll<HTMLElement>("[data-story-index]");
    const activeButton = buttons[activeIndex];
    if (!activeButton) return;

    const scrollerRect = scroller.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();
    if (buttonRect.left >= scrollerRect.left && buttonRect.right <= scrollerRect.right) return;

    const targetLeft =
      scroller.scrollLeft +
      buttonRect.left -
      scrollerRect.left -
      (scrollerRect.width - buttonRect.width) / 2;
    scroller.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeIndex, stories.length, storyListRef]);

  return (
    <section id="story" className="flex w-full flex-col items-center overflow-hidden bg-white px-6 py-[60px]">
      <div className="w-full max-w-[364px]">
        <SectionHeading title={content?.title ?? "Our Story"} />
      </div>

      <div className="relative mt-6 flex h-[382px] w-full max-w-[364px] items-center justify-center">
        <div className="relative h-[382px] w-[288px]">
          {stories.map((story, index) => {
            const rank = (index - activeIndex + stories.length) % stories.length;

            return (
              <motion.article
                key={`${story.title ?? "story"}-${index}`}
                initial={false}
                animate={poseOf(rank)}
                transition={{ type: "spring", stiffness: 160, damping: 20 }}
                drag={rank === 0 ? "x" : false}
                dragSnapToOrigin
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(activeIndex + 1);
                  else if (info.offset.x > 60) go(activeIndex - 1);
                }}
                style={{
                  zIndex: 10 - rank,
                  pointerEvents: rank === 0 ? "auto" : "none",
                  touchAction: "pan-y",
                }}
                aria-hidden={rank !== 0}
                className="absolute inset-0 cursor-grab overflow-hidden rounded-[16px] border border-white bg-bluenara-pale shadow-[0_0_15px_rgba(0,0,0,0.10)] active:cursor-grabbing"
              >
                <Image
                  src={story.imageUrl}
                  alt={rank === 0 ? story.title : ""}
                  fill
                  sizes="288px"
                  draggable={false}
                  className="pointer-events-none object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-white/85" />

                <div
                  className={`relative z-10 flex h-full flex-col p-4 transition-opacity duration-300 ${
                    rank === 0 ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <p className="font-akatab text-[16px] font-semibold leading-[21.9px] text-neutral-text5">
                      Cerita Manis Kami
                    </p>
                    {rank === 0 ? (
                      <motion.button
                        type="button"
                        onClick={() => go(activeIndex + 1)}
                        aria-label="Lihat cerita berikutnya"
                        whileTap={{ scale: 0.88 }}
                        className="flex size-[28px] shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.4px] border-white bg-neutral-text5 text-white transition-colors hover:bg-bluenara-blue"
                      >
                        <ChevronDown size={16} strokeWidth={1.6} aria-hidden="true" />
                      </motion.button>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex size-[28px] shrink-0 items-center justify-center rounded-full border-[1.4px] border-white bg-neutral-text5 text-white"
                      >
                        <ChevronDown size={16} strokeWidth={1.6} />
                      </span>
                    )}
                  </div>

                  <div className="mt-[95px] flex flex-col gap-2">
                    <h3 className="font-akatab text-[24px] font-bold leading-[30px] text-neutral-text5">
                      {story.title}
                    </h3>
                    <p className="font-akatab text-[16px] font-normal leading-[21.9px] text-neutral-text4">
                      {story.description}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute bottom-4 left-4 flex size-20 items-center justify-center rounded-[16px] bg-neutral-text5"
                  >
                    <span className="font-ceviche text-[64px] leading-[30px] text-white">{index + 1}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <div
        ref={storyListRef}
        {...storyListDragProps}
        className="-mb-[9px] mt-6 w-full max-w-[364px] cursor-grab touch-pan-x select-none overflow-x-auto overscroll-x-contain pb-[9px] active:cursor-grabbing [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-max min-w-full items-start justify-center gap-[13.7px]">
          {stories.map((story, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={`${story.title ?? "story"}-${index}`}
                type="button"
                data-story-index={index}
                onClick={() => go(index)}
                aria-label={`Cerita ${index + 1}: ${story.title}`}
                aria-pressed={isActive}
                className="relative flex shrink-0 cursor-pointer flex-col items-center"
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-[13.7px] bg-neutral-text5 text-white transition-colors duration-300 ${
                    isActive ? "hover:bg-bluenara-blue" : "hover:bg-bluenara-navy"
                  }`}
                >
                  <span className="font-ceviche text-[54.86px] leading-[25.7px]">{index + 1}</span>
                </span>
                <span
                  className={`absolute -bottom-[9px] left-1/2 block h-[3px] w-[29px] -translate-x-1/2 rounded-full bg-bluenara-sky transition-all duration-300 ${
                    isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
