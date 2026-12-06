"use client"
import Image from "next/image"
import { motion } from "motion/react"
import Reveal from "@/components/javanera/components/reveal"

const stories = [
    { judul: "The First Meeting", cerita: "What started as a brief meeting slowly unfolded into meaningful conversations." },
    { judul: "Getting Closer", cerita: "Days became weeks, and every shared moment made us walk the same path." },
    { judul: "Growing Together", cerita: "Love grew not from perfection, but from patience and shared dreams." },
    { judul: "The Proposal", cerita: "With a full heart, one simple question changed everything into forever." },
    { judul: "Forever Begins", cerita: "Now we stand hand in hand, ready to begin our most beautiful chapter." },
]

const bloom = (delay: number) => ({
    initial: { opacity: 0, scale: 0, rotate: -15 },
    whileInView: { opacity: 1, scale: 1, rotate: 0 },
    viewport: { once: true },
    transition: { duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export default function Section5() {
    return (
        <section className="relative min-h-[100dvh] px-6 py-10 font-akatab overflow-hidden">
            <Reveal from="left">
                <h2 className="font-labrada font-semibold text-[32px] leading-[38px] text-[#212121]">
                    Our
                    <br />
                    Journey
                </h2>
            </Reveal>

            <div className="flex flex-col mt-6">
                {stories.map((story, i) => (
                    <div key={story.judul} className="flex gap-3">
                        <div className="flex flex-col items-center">
                            <motion.span
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ type: "spring", stiffness: 160, damping: 14 }}
                                className="size-8 shrink-0 mt-4 rounded-full bg-gardenia text-white font-semibold flex items-center justify-center"
                            >
                                {i + 1}
                            </motion.span>
                            {i < stories.length - 1 && (
                                <motion.span
                                    initial={{ scaleY: 0 }}
                                    whileInView={{ scaleY: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, delay: 0.3 }}
                                    className="w-0.5 flex-1 bg-[#BDBDBD] origin-top my-2"
                                />
                            )}
                        </div>

                        <Reveal from="right" delay={0.15} className="relative flex-1 mt-7 mb-7 rounded-2xl border border-white bg-white/60 backdrop-blur-sm px-4 pt-7 pb-6">
                            <h3 className="font-labrada font-semibold text-[18px] leading-[24px] text-[#212121]">{story.judul}</h3>
                            <p className="text-sm leading-snug text-[#212121] mt-1.5">{story.cerita}</p>
                            {/* 155x154 frames with the bouquet off-center inside; offsets put the visible flowers on the card corners */}
                            <motion.div {...bloom(0.4)} className="absolute -left-9 -top-[73px] w-[155px] pointer-events-none">
                                <Image src="/gardenia/card-atas-kiri.svg" alt="" width={155} height={154} className="w-full h-auto" />
                            </motion.div>
                            <motion.div {...bloom(0.6)} className="absolute -right-[35px] -bottom-[71px] w-[155px] pointer-events-none">
                                <Image src="/gardenia/card-bawah-kanan.svg" alt="" width={155} height={154} className="w-full h-auto" />
                            </motion.div>
                        </Reveal>
                    </div>
                ))}
            </div>
        </section>
    )
}
