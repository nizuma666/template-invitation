interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  className?: string;
}

export default function SectionHeading({ kicker, title, description, className }: SectionHeadingProps) {
  return (
    <div className={`flex flex-col items-center text-center ${className ?? ""}`}>
      <p className="font-corsiva text-bluenara text-subheading1">{kicker}</p>
      <h2 className="font-playfair text-bluenara-dark text-heading1 font-semibold leading-tight">{title}</h2>
      {description ? (
        <p className="font-quicksand text-bodytext2 text-neutral-text4 mt-3 max-w-[300px] leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
