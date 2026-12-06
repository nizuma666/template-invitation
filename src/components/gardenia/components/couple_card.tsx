"use client"
import Image from "next/image"
import { motion } from "motion/react"
import Reveal from "@/components/javanera/components/reveal"

type CoupleCardProps = {
    img: string
    name: string
    parents: string
    from: "left" | "right"
}

const bloom = (delay: number) => ({
    initial: { opacity: 0, scale: 0, rotate: -20 },
    whileInView: { opacity: 1, scale: 1, rotate: 0 },
    viewport: { once: true },
    transition: { duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export default function CoupleCard({ img, name, parents, from }: CoupleCardProps) {
    return (
        <Reveal from={from} className="relative w-full aspect-[5/6] rounded-2xl overflow-hidden border-2 border-white/80 shadow-md">
            <Image src={img} alt={name} fill sizes="(max-width: 448px) 90vw, 400px" className="object-cover" />
            <div className="absolute inset-x-3 bottom-3">
                <div className="relative rounded-xl bg-white/70 backdrop-blur-sm px-4 py-3 text-center">
                    <h3 className="font-labrada font-semibold text-base text-[#212121]">{name}</h3>
                    <p className="font-akatab text-xs text-[#212121] leading-snug mt-1 mx-auto max-w-[180px]">{parents}</p>
                </div>
                {/* outer div mirrors/positions, inner motion.div animates, so the two transforms don't fight */}
                <div className="absolute -left-4 -top-7 w-[86px] -scale-x-100 pointer-events-none">
                    <motion.div {...bloom(0.6)} style={{ transformOrigin: "center" }}>
                        <Image src="/gardenia/bunga_atas.svg" alt="" width={484} height={394} className="w-full h-auto" />
                    </motion.div>
                </div>
                <div className="absolute -right-4 -bottom-5 w-[86px] pointer-events-none">
                    <motion.div {...bloom(0.8)} style={{ transformOrigin: "center" }}>
                        <Image src="/gardenia/bunga_atas.svg" alt="" width={484} height={394} className="w-full h-auto" />
                    </motion.div>
                </div>
            </div>
        </Reveal>
    )
}
