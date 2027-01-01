import Image from "next/image";
import CoverInitial from "!/bluenara/cover-initial.png";

interface MonogramProps {
  initials?: string[];
}

export default function Monogram({ initials = ["A", "B"] }: MonogramProps) {
  const [first, second] = initials;

  return (
    <div className="relative h-[144px] w-[138px] shrink-0 select-none" aria-hidden="true">
      <Image
        src={CoverInitial}
        alt=""
        width={138}
        height={144}
        priority
        className="absolute inset-0 h-full w-full object-contain"
      />

      <span className="absolute left-[42px] top-[20px] font-charmonman text-[36px] font-bold leading-[55px] text-white">
        {first}
      </span>
      <span className="absolute left-[51px] top-[79px] font-charmonman text-[36px] font-bold leading-[55px] text-white">
        {second}
      </span>
    </div>
  );
}
