"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SectionHeading from "./components/section_heading";
import useDragScroll from "./components/use_drag_scroll";

interface GalleryItem {
  src: string;
  alt?: string;
}

interface Section4Content {
  title?: string;
  main?: string;
  gallery?: GalleryItem[];
}

interface Section4Props {
  content: Section4Content;
}

export default function Section4({ content }: Section4Props) {
  const main = content?.main ?? "/bluenara/gallery-main.webp";
  const gallery = content?.gallery ?? [];
  const images: GalleryItem[] = [
    { src: main, alt: "Momen utama pasangan" },
    ...gallery,
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex] ?? images[0];
  const dragScrollProps = useDragScroll();

  return (
    <section id="gallery" className="flex w-full flex-col items-center overflow-hidden bg-white px-6 py-[60px]">
      <div className="w-full max-w-[364px]">
        <SectionHeading title={content?.title ?? "Our Gallery"} compact />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-4 h-[400px] w-full max-w-[320px] overflow-hidden rounded-[16px] bg-bluenara-pale"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${active.src}-${activeIndex}`}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={active.src}
              alt={active.alt ?? "Galeri pernikahan"}
              fill
              sizes="320px"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {gallery.length > 0 ? (
        <motion.div
          {...dragScrollProps}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="-mx-6 mt-4 flex w-[calc(100%+48px)] shrink-0 cursor-grab touch-pan-x select-none gap-4 overflow-x-auto overscroll-x-contain px-[22px] active:cursor-grabbing [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {gallery.map((item, index) => {
            const imageIndex = index + 1;
            const isActive = activeIndex === imageIndex;

            return (
              <motion.button
                key={`${item.src ?? "gallery"}-${index}`}
                type="button"
                onClick={() => setActiveIndex(imageIndex)}
                aria-label={`Tampilkan foto ${index + 1}`}
                aria-pressed={isActive}
                whileTap={{ scale: 0.94 }}
                className="relative size-20 shrink-0 cursor-pointer overflow-hidden rounded-[16px] transition-opacity duration-300 hover:opacity-90"
              >
                <Image
                  src={item.src}
                  alt={item.alt ?? `Galeri ${index + 1}`}
                  fill
                  sizes="80px"
                  draggable={false}
                  className="object-cover"
                />
              </motion.button>
            );
          })}
        </motion.div>
      ) : null}
    </section>
  );
}
