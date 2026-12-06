"use client"
import Image from "next/image"
import { motion } from "motion/react"
import { MapPinIcon } from "@phosphor-icons/react"
import Reveal from "@/components/javanera/components/reveal"
import CoupleNames from "./components/couple_names"

const address = "Jl Pemuda No 28 RT 10 RW 10 Kel. Serdang, Kec. Kemayoran, Jakarta Pusat, Indonesia"
const mapLink = "https://maps.app.goo.gl/8w6CskV7inVUunUv8"

const events = [
    { badge: "/gardenia/akad_nikah_bagde.svg", title: "Akad Nikah", date: "25 Desember 2027", time: "08:00 WIB - 18:00 WIB" },
    { badge: "/gardenia/resepsi_bagde.svg", title: "Resepsi", date: "25 Desember 2027", time: "08:00 WIB - 18:00 WIB" },
]

export default function Section3() {
    return (
        <section id="2" className="relative min-h-[100dvh] flex flex-col justify-center px-6 pt-10 pb-[220px] font-akatab overflow-hidden">
            {/* mask fades the image's top edge so it blends into the page background instead of showing a hard line */}
            <div className="absolute inset-x-0 bottom-0 pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_45%)]">
                <Image src="/gardenia/footer.png" alt="" width={824} height={924} sizes="448px" className="w-full h-auto" />
            </div>
            <motion.div
                initial={{ opacity: 0, x: 40, y: -40 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -top-10 -right-12 w-[240px] pointer-events-none"
            >
                <Image src="/gardenia/bunga_atas.svg" alt="" width={484} height={394} className="w-full h-auto" />
            </motion.div>
            <Reveal from="left" className="relative">
                <CoupleNames size={64} />
            </Reveal>
            <Reveal delay={0.2} className="relative">
                <h2 className="font-labrada font-semibold text-[32px] leading-[38px] text-[#212121] text-center mt-6">Save The Date</h2>
            </Reveal>

            <div className="relative flex flex-col gap-4 mt-6">
                {events.map((event, i) => (
                    <Reveal key={event.title} delay={0.3 + i * 0.25}>
                        <div className="rounded-2xl border border-white/30 bg-gardenia/70 backdrop-blur-sm p-4 text-white">
                            <div className="flex items-center gap-3">
                                <Image src={event.badge} alt="" width={44} height={44} className="rounded-xl border border-white/40" />
                                <div>
                                    <p className="text-xs text-white/80">{event.title}</p>
                                    <p className="text-[18px] font-semibold leading-tight">{event.date}</p>
                                    <p className="text-xs">{event.time}</p>
                                </div>
                            </div>
                            <motion.div
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                                className="h-px bg-white/40 my-3 origin-left"
                            />
                            <p className="text-xs leading-relaxed">{address}</p>
                            <motion.a
                                href={mapLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.97 }}
                                className="mt-3 w-full bg-white/80 text-[#212121] rounded-lg py-2 flex items-center justify-center gap-2 text-sm font-medium"
                            >
                                <MapPinIcon size={16} weight="fill" /> Buka Maps
                            </motion.a>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    )
}
