"use client"
import Image from "next/image"
import { motion } from "motion/react"
import Reveal from "@/components/javanera/components/reveal"
import CoupleCard from "./components/couple_card"

export default function Section2() {
    return (
        <section id="1" className="relative min-h-[100dvh] px-6 pt-[150px] pb-14 font-akatab overflow-hidden">
            {/* bouquet hangs from the section's top edge; overflow-hidden crops its upper part, as in Figma */}
            <motion.div
                initial={{ opacity: 0, y: -40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -top-[120px] left-6 -right-10 pointer-events-none"
            >
                <Image src="/gardenia/bunga_atas.svg" alt="" width={484} height={394} className="w-full h-auto rotate-180" />
            </motion.div>

            <Reveal from="left" className="relative">
                <h2 className="font-labrada italic font-medium text-[32px] leading-[36px] text-black">
                    Meet
                    <br />
                    the Couple
                </h2>
                <p className="font-labrada text-[18px] text-[#212121] mt-3">Assalamualaikum Wr. Wb.</p>
                <p className="text-sm text-[#757575] leading-relaxed mt-2">
                    Dengan memohon Rahmat dan Ridho Allah SWT, Kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir dalam pernikahan kami
                </p>
            </Reveal>

            <div className="flex flex-col gap-4 mt-6">
                <CoupleCard img="/gardenia/pasangan_prempuan.svg" name="Amara Andini Sejati" parents="Putri Kedua dari Bapak H. Ahmad Fauzi dan Ibu Hj. Nurhayati" from="left" />
                <CoupleCard img="/gardenia/pasangan_laki_laki.svg" name="Bayu Aji Baskara" parents="Putra Kedua dari Bapak H. Ahmad Fauzi dan Ibu Hj. Nurhayati" from="right" />
            </div>
        </section>
    )
}
