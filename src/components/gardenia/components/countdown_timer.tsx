"use client"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"

const timeLeft = (target: string) => {
    const diff = Math.max(0, +new Date(target) - +new Date())
    return [
        { label: "Hari", value: Math.floor(diff / 86400000) },
        { label: "Jam", value: Math.floor(diff / 3600000) % 24 },
        { label: "Menit", value: Math.floor(diff / 60000) % 60 },
        { label: "Detik", value: Math.floor(diff / 1000) % 60 },
    ]
}

export default function CountdownTimer({ targetDate }: { targetDate: string }) {
    const [items, setItems] = useState(() => timeLeft(targetDate))

    useEffect(() => {
        const t = setInterval(() => setItems(timeLeft(targetDate)), 1000)
        return () => clearInterval(t)
    }, [targetDate])

    return (
        <div className="flex gap-2 justify-center font-akatab">
            {items.map((item, i) => (
                <motion.div
                    key={item.label}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.2 + i * 0.15, type: "spring", stiffness: 140, damping: 18 }}
                    className="bg-gardenia size-12 flex flex-col items-center justify-center rounded-full text-white overflow-hidden"
                >
                    <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                            key={item.value}
                            initial={{ y: -8, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 8, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-base font-semibold leading-none"
                        >
                            {String(item.value).padStart(2, "0")}
                        </motion.span>
                    </AnimatePresence>
                    <span className="text-[8px] leading-none mt-0.5">{item.label}</span>
                </motion.div>
            ))}
        </div>
    )
}
