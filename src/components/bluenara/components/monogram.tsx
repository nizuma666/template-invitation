import Image from "next/image";
import Sprig from "!/bluenara/sprig.svg";

interface MonogramProps {
  initials?: string[];
}

export default function Monogram({ initials = ["A", "B"] }: MonogramProps) {
  const [first, second] = initials;

  return (
    <div className="relative h-[143px] w-[138px] shrink-0 select-none" aria-hidden="true">
      <svg
        viewBox="0 0 138 143"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="69" cy="70" r="61" stroke="white" strokeWidth="1.25" />
        <path d="M89 49L35 97" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
      </svg>

      {/* Right sprig */}
      <Image
        src={Sprig}
        alt=""
        className="absolute right-[-2px] top-[8px] h-[118px] w-auto rotate-[28deg]"
      />

      {/* Left sprig */}
      <Image
        src={Sprig}
        alt=""
        className="absolute bottom-[2px] left-[1px] h-[84px] w-auto -rotate-[24deg] -scale-x-100"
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
