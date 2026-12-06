// Figma: Qwigley 128px / line-height 36px, "Amara" rotated 14°, "Bayu" 18°. Positions are in em so one `size` scales the whole lockup.
export default function CoupleNames({ size = 128, className = "" }: { size?: number; className?: string }) {
    return (
        <div className={`relative font-qwigley text-gardenia-dark leading-[0.28] ${className}`} style={{ fontSize: size, width: "1.95em", height: "1em" }}>
            <span className="absolute left-0 top-[0.3em] -rotate-[14deg] origin-left whitespace-nowrap">Amara</span>
            <span className="absolute left-[0.42em] top-[0.72em] -rotate-[18deg] origin-left whitespace-nowrap">Bayu</span>
            <span className="absolute left-[100%] top-[2%] text-[0.75em] text-gardenia-sage">&amp;</span>
        </div>
    )
}
