"use client"
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "motion/react"

type BottomSheetProps = {
    open: boolean
    onClose: () => void
    children: React.ReactNode
}

export default function BottomSheet({ open, onClose, children }: BottomSheetProps) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        if (!open) return
        document.body.style.overflowY = "hidden"
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
        window.addEventListener("keydown", onKey)
        return () => {
            document.body.style.overflowY = ""
            window.removeEventListener("keydown", onKey)
        }
    }, [open, onClose])

    // Portal so the fixed sheet escapes transformed (animated) ancestors
    if (!mounted) return null
    return createPortal(
        <AnimatePresence>
            {open && (
                <div className="fixed inset-0 flex items-end justify-center font-akatab" style={{ zIndex: 99999 }}>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="relative bg-[#E9EBE6] rounded-t-[32px] p-6 w-full max-w-md max-h-[90dvh] overflow-auto shadow-2xl"
                    >
                        <div className="w-12 h-1.5 bg-gardenia/20 rounded-full mx-auto mb-6" />
                        {children}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    )
}
