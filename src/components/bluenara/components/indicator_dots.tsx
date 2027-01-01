interface IndicatorDotsProps {
  align?: "left" | "center";
  className?: string;
}

const dotColors = ["bg-bluenara-blue", "bg-bluenara-sky", "bg-bluenara-pale"];

export default function IndicatorDots({ align = "center", className }: IndicatorDotsProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-2 ${align === "center" ? "justify-center" : ""} ${className ?? ""}`}
    >
      {dotColors.map((color) => (
        <span key={color} className={`block size-4 shrink-0 rounded-[40px] ${color}`} />
      ))}
    </div>
  );
}
