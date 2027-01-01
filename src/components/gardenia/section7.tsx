"use client"
import { useRef } from "react"
import { useInView } from "motion/react"
import { Globe } from "lucide-react"
import { InstagramLogoIcon } from "@phosphor-icons/react"
import Reveal from "@/components/javanera/components/reveal"

export default function Section7() {
    const ref = useRef(null)
    const nearView = useInView(ref, { once: true, margin: "300px" })
    return (
        <footer ref={ref} className={`relative px-6 py-16 text-white text-center font-quicksand bg-cover bg-center overflow-hidden ${nearView ? "bg-[url(/gardenia/footer.png)]" : ""}`}>
            <div className="absolute inset-0 bg-gardenia/90" />
            <div className="relative flex flex-col items-center">
                <Reveal>
                    <p className="font-allison text-[22px]">See You There</p>
                </Reveal>
                <Reveal delay={0.25}>
                    <h2 className="text-[22px] font-bold mt-2">With Love & Gratitude</h2>
                </Reveal>
                <Reveal delay={0.5}>
                    <p className="text-sm leading-relaxed mt-3">We are deeply grateful for your love, blessings, and support as we begin this new chapter of our lives.</p>
                </Reveal>
                <Reveal from="zoom" delay={0.75}>
                    <p className="font-adelia text-[40px] mt-6 mb-3 leading-tight">Arunara</p>
                </Reveal>
                <Reveal delay={1}>
                    <p className="text-sm">The Dawn of Every Beautiful Moment</p>
                </Reveal>
                <Reveal delay={1.25} className="flex gap-3 mt-5">
                    <a
                        href="https://www.instagram.com/arunara.undangan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex gap-1.5 items-center bg-white text-gardenia rounded-full px-3 py-1.5 text-base font-medium hover:scale-105 transition cursor-pointer"
                    >
                        <InstagramLogoIcon size={20} />
                        arunara
                    </a>
                    <a
                        href="https://arunara.id"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex gap-1.5 items-center bg-white text-gardenia rounded-full px-3 py-1.5 text-base font-medium hover:scale-105 transition cursor-pointer"
                    >
                        <Globe width={20} height={20} />
                        arunara.id
                    </a>
                </Reveal>
            </div>
        </footer>
    )
}
