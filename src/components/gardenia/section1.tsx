"use client"
import Image from "next/image"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { EnvelopeSimpleIcon } from "@phosphor-icons/react"
import CountdownTimer from "./components/countdown_timer"
import CoupleNames from "./components/couple_names"

const ease = [0.22, 1, 0.36, 1] as const

export default function Section1({ onOpen }: { onOpen?: () => void }) {
    const [isOpened, setIsOpened] = useState(false)

    const handleOpen = () => {
        setIsOpened(true)
        onOpen?.()
    }

    return (
        <div className="w-full relative z-10 min-h-[100dvh] font-akatab">
            <AnimatePresence mode="wait">
                {!isOpened ? (
                    <motion.div
                        key="cover"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ y: "-100vh", opacity: 0 }}
                        transition={{ duration: 1.4, ease: "easeInOut" }}
                        className="relative w-full min-h-[100dvh] overflow-hidden bg-[url(/gardenia/background.svg)] bg-cover bg-center"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: 60, y: -60 }}
                            animate={{ opacity: 1, x: 0, y: 0, rotate: [0, -2, 0, 2, 0] }}
                            transition={{
                                opacity: { duration: 1.8 },
                                x: { duration: 1.8, ease },
                                y: { duration: 1.8, ease },
                                rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                            }}
                            style={{ transformOrigin: "top right" }}
                            className="absolute -top-[90px] -right-[70px] w-[360px] pointer-events-none"
                        >
                            <Image src="/gardenia/bunga_atas.svg" alt="" width={484} height={394} className="w-full h-auto" priority />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 80 }}
                            animate={{ opacity: 1, y: 0, rotate: [0, 1, 0, -1, 0] }}
                            transition={{
                                opacity: { duration: 1.8, delay: 1.2 },
                                y: { duration: 1.8, delay: 1.2, ease },
                                rotate: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 3 },
                            }}
                            style={{ transformOrigin: "bottom center" }}
                            className="absolute -bottom-[30px] -left-[40px] -right-[40px] pointer-events-none"
                        >
                            <Image src="/gardenia/bunga_bawah.svg" alt="" width={750} height={435} className="w-full h-auto" priority />
                        </motion.div>

                        <div className="relative z-10 flex flex-col min-h-[100dvh] px-6 pt-[150px] pb-10">
                            <motion.p
                                initial={{ x: -40, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 1.2, ease, delay: 0.6 }}
                                className="font-labrada italic font-medium text-[32px] leading-[36px] text-black"
                            >
                                The
                                <br />
                                Wedding
                                <br />
                                of
                            </motion.p>

                            <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, ease, delay: 0.9 }} className="mt-12">
                                <CoupleNames />
                            </motion.div>

                            <motion.div
                                initial={{ x: 40, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 1.2, ease, delay: 1.2 }}
                                className="self-end flex items-stretch gap-1.5 -mt-1 mr-10 font-labrada italic font-medium text-black"
                            >
                                <p className="text-[32px] leading-[36px] text-right">
                                    25
                                    <br />
                                    Des
                                    <br />
                                    2027
                                </p>
                                <span className="w-px bg-black" />
                                <p className="text-[20px] leading-[18px] flex flex-col items-center">
                                    {"Sabtu".split("").map((c, i) => <span key={i}>{c}</span>)}
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 1.2, ease, delay: 1.6 }}
                                className="mt-auto mx-auto w-full max-w-[340px] rounded-2xl border border-white/70 bg-white/40 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.08)] px-6 py-5 flex flex-col items-center text-center"
                            >
                                <p className="font-labrada text-xs text-[#212121]">Kepada Yth. Bapak/Ibu/Saudara/i</p>
                                <p className="font-labrada font-semibold text-[22px] leading-[30px] text-[#212121] mt-1 mb-3">Ferdian Septiawan</p>
                                <motion.button
                                    onClick={handleOpen}
                                    animate={{ y: [0, -4, 0] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                    whileTap={{ scale: 0.95 }}
                                    className="bg-gardenia text-white font-quicksand font-medium text-sm rounded-lg px-4 py-2 flex items-center gap-2 cursor-pointer"
                                >
                                    <EnvelopeSimpleIcon size={16} weight="bold" />
                                    Buka Undangan
                                </motion.button>
                            </motion.div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div key="hero" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="relative w-full min-h-[100dvh] overflow-hidden flex flex-col items-center pt-24">
                        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.5, ease }} className="self-start ml-6">
                            <CoupleNames />
                        </motion.div>

                        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, ease, delay: 0.5 }} className="relative mt-14 text-[20px] text-[#212121]">
                            Wedding Day
                        </motion.p>
                        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, ease, delay: 0.8 }} className="relative font-labrada font-semibold text-[24px] leading-[30px] text-[#212121]">
                            25.12.2027
                        </motion.p>

                        <div className="relative mt-4">
                            <CountdownTimer targetDate="2027-12-25T08:00:00" />
                        </div>

                        <div className="relative w-full mt-auto pt-8 flex flex-col items-center">
                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 1.2, ease, delay: 1.8 }}
                                className="relative z-10 mx-6 rounded-2xl border border-white/30 bg-gardenia/70 backdrop-blur-sm p-4 text-white text-sm leading-relaxed"
                            >
                                <p>
                                    Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.
                                </p>
                                <p className="mt-4">(QS. Ar-Rum: 21)</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 60 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1.5, ease, delay: 2.2 }}
                                className="-mt-[140px] w-[130%] pointer-events-none"
                            >
                                <Image src="/gardenia/bunga_bawah.svg" alt="" width={750} height={435} className="w-full h-auto" />
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
