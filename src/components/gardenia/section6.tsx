"use client"
import { useRef, useState } from "react"
import { motion, useInView } from "motion/react"
import Reveal from "@/components/javanera/components/reveal"
import BottomSheet from "./components/bottom_sheet"
import DebitCard from "./components/debit_card"

const cards = [
    { bank: "BCA", name: "Amara Andini Sejati", rekening: "1234 5678 9876 5431" },
    { bank: "BRI", name: "Bayu Aji Baskara", rekening: "9876 5432 1234 5678" },
]

export default function Section6() {
    const [isOpen, setIsOpen] = useState(false)
    const ref = useRef(null)
    // CSS backgrounds aren't lazy-loaded by the browser; attach it only when the section nears the viewport
    const nearView = useInView(ref, { once: true, margin: "300px" })

    return (
        <section id="4" ref={ref} className="relative px-6 pb-14 font-akatab">
            <Reveal className={`relative w-full rounded-2xl overflow-hidden bg-cover bg-center p-6 flex flex-col text-white ${nearView ? "bg-[url(/gardenia/gift_card.png)]" : "bg-gardenia"}`}>
                <div className="absolute inset-0 bg-gardenia/75" />
                <h3 className="relative font-labrada text-[32px] leading-[38px]">Kirim Hadiah</h3>
                <p className="relative text-base leading-snug mt-2">Pilih opsi pengiriman dan kirimkan hadiah untuk pasangan pengantin</p>
                <motion.button
                    onClick={() => setIsOpen(true)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="relative mt-4 w-full bg-white text-gardenia rounded-lg py-2 text-base font-quicksand font-medium cursor-pointer"
                >
                    Kirim Hadiah Sekarang
                </motion.button>
            </Reveal>

            <BottomSheet open={isOpen} onClose={() => setIsOpen(false)}>
                <p className="font-labrada italic font-medium text-[32px] leading-[36px] text-gardenia mb-2">Wedding Gift</p>
                <h3 className="font-labrada text-[20px] text-[#212121] mb-6">Doa restu Anda adalah hadiah terindah bagi kami.</h3>
                <div className="space-y-4">
                    {cards.map((card) => (
                        <DebitCard key={card.bank} {...card} />
                    ))}
                </div>
                <button onClick={() => setIsOpen(false)} className="w-full mt-8 py-3 bg-gardenia text-white rounded-lg font-bold cursor-pointer">
                    Tutup
                </button>
            </BottomSheet>
        </section>
    )
}
