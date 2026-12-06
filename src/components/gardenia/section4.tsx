"use client"
import Image from "next/image"
import { useState } from "react"
import { motion } from "motion/react"
import { Swiper, SwiperSlide } from "swiper/react"
import type { Swiper as SwiperType } from "swiper"
import "swiper/css"
import Reveal from "@/components/javanera/components/reveal"

const photos = ["/gardenia/Foto.svg", "/gardenia/Foto_3.svg", "/gardenia/Foto_2.svg", "/gardenia/Foto_4.svg"]

export default function Section4() {
    const [active, setActive] = useState(0)
    const [swiper, setSwiper] = useState<SwiperType | null>(null)

    return (
        <section id="3" className="relative min-h-[100dvh] py-14 flex flex-col items-center justify-center font-akatab bg-[#FAFAF8]/85 overflow-hidden">
            <motion.div
                initial={{ opacity: 0, scale: 0, rotate: -20 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
                <Image src="/gardenia/gallery_bagde.svg" alt="" width={117} height={54} />
            </motion.div>
            <Reveal delay={0.3}>
                <h2 className="font-labrada font-semibold text-[32px] leading-[38px] text-[#212121] text-center mt-4">Our Gallery</h2>
            </Reveal>

            <Reveal from="zoom" delay={0.4} className="w-[calc(100%+40px)] mt-8">
                <Swiper slidesPerView={2} spaceBetween={16} loop onSwiper={setSwiper} onSlideChange={(s) => setActive(s.realIndex)}>
                    {photos.map((src, i) => (
                        <SwiperSlide key={src}>
                            <div className="relative w-full aspect-[5/9] rounded-[20px] overflow-hidden">
                                <Image src={src} alt={`Foto galeri ${i + 1}`} fill sizes="(max-width: 448px) 50vw, 220px" className="object-cover" />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Reveal>

            <div className="flex gap-2 mt-4">
                {photos.map((src, i) => (
                    <button
                        key={src}
                        onClick={() => swiper?.slideToLoop(i)}
                        aria-label={`Lihat foto ${i + 1}`}
                        className={`size-2.5 rounded-full transition-colors cursor-pointer ${active === i ? "bg-gardenia" : "bg-[#D9D9D9]"}`}
                    />
                ))}
            </div>
        </section>
    )
}
