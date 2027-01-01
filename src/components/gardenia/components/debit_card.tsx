"use client"
import { Copy, Check } from "lucide-react"
import { useState } from "react"

type DebitCardProps = {
    bank: string
    name: string
    rekening: string
}

export default function DebitCard({ bank, name, rekening }: DebitCardProps) {
    const [copied, setCopied] = useState(false)

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(rekening)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (err) {
            console.error("Copy failed", err)
        }
    }

    return (
        <div className="relative overflow-hidden rounded-2xl p-6 h-48 flex flex-col justify-between text-white bg-[url(/gardenia/gift_card.png)] bg-cover bg-center">
            <div className="absolute inset-0 bg-gardenia/60" />

            <p className="relative text-lg font-black tracking-tighter uppercase">{bank}</p>

            <div className="relative flex justify-between items-end">
                <div className="flex flex-col gap-1">
                    <p className="font-medium text-sm leading-none uppercase tracking-wide text-white/80">{name}</p>
                    <p className="font-bold text-lg tracking-wider">{rekening}</p>
                </div>

                <button
                    onClick={handleCopy}
                    className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold transition-all active:scale-90 cursor-pointer ${copied ? "bg-[#2D9E64] text-white" : "bg-white text-gardenia"}`}
                >
                    {copied ? <Check size={14} strokeWidth={3} /> : <Copy size={14} strokeWidth={3} />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                </button>
            </div>
        </div>
    )
}
