import IndicatorDots from "./indicator_dots";

interface SectionHeadingProps {
  title: string;
  showIndicator?: boolean;
  compact?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  showIndicator = true,
  compact = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={`flex w-full flex-col items-center ${compact ? "gap-4" : "gap-6"} ${className ?? ""}`}>
      {showIndicator ? <IndicatorDots /> : null}
      <h2 className="w-full text-center font-charmonman text-[24px] font-bold leading-[30px] text-neutral-text5">
        {title}
      </h2>
    </div>
  );
}
