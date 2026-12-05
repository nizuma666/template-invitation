"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import SectionHeading from "./components/section_heading";

import "swiper/css";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section6({ content }: { content: any }) {
  const gallery = content?.gallery ?? [];

  return (
    <section id="gallery" className="w-full py-16 px-6 bg-white overflow-hidden">
      <div className="max-w-md mx-auto">
        <SectionHeading
          kicker={content?.kicker ?? "Momen"}
          title={content?.title ?? "Galeri Kenangan"}
          description={content?.desc}
          className="mb-10"
        />

        <div className="flex justify-end gap-2 mb-6">
          <button
            type="button"
            aria-label="Sebelumnya"
            className="swiper-prev-btn w-10 h-10 rounded-full border border-bluenara flex items-center justify-center text-bluenara transition-all active:scale-90 disabled:opacity-40"
          >
            <CaretLeftIcon size={20} weight="bold" />
          </button>
          <button
            type="button"
            aria-label="Berikutnya"
            className="swiper-next-btn w-10 h-10 rounded-full border border-bluenara flex items-center justify-center text-bluenara transition-all active:scale-90 disabled:opacity-40"
          >
            <CaretRightIcon size={20} weight="bold" />
          </button>
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={16}
          slidesPerView={1.15}
          navigation={{
            prevEl: ".swiper-prev-btn",
            nextEl: ".swiper-next-btn",
          }}
          className="gallery-swiper !overflow-visible"
        >
          {gallery.map((item: any, index: number) => (
            <SwiperSlide key={index}>
              <div className="bg-white p-3 rounded-2xl shadow-lg shadow-bluenara/10 border border-bluenara-light/30">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl">
                  <Image src={item.src} alt={`Gallery ${index + 1}`} fill className="object-cover" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}