"use client";
import Image from "next/image";
import ArunaraLogo from "!/bluenara/arunara-logo.svg";
import Leaf from "!/bluenara/leaf.png";

interface OutsideProps {
  name?: string;
  date?: string;
}

const Outside = ({ name, date }: OutsideProps) => {
  const dateText = (date ?? "12.12.2026").replace(/[.\/-]/g, " ");

  return (
    <aside
      aria-hidden="true"
      className="relative hidden h-dvh flex-1 shrink-0 select-none overflow-hidden bg-white lg:sticky lg:top-0 lg:block"
    >
      <div className="absolute inset-0 bg-bluenara-navy/30" />

      {/* Top ellipse */}
      <div className="absolute left-1/2 top-[-52%] h-[79%] aspect-[1094/724] -translate-x-1/2 rounded-full bg-white/50" />

      {/* Bottom ellipses */}
      <div className="absolute left-1/2 top-[85.5%] h-[61.7%] aspect-square -translate-x-1/2 rounded-full bg-white/50" />
      <div className="absolute left-1/2 top-[78.95%] h-[61.7%] aspect-square -translate-x-1/2 rounded-full bg-white/50" />

      {/* Logo circle */}
      <div className="absolute left-1/2 top-[19.63%] flex h-[13.08%] aspect-square -translate-x-1/2 items-center justify-center rounded-full bg-bluenara-blue">
        <Image src={ArunaraLogo} alt="" width={94} height={34} className="h-auto w-[78%]" />
      </div>

      {/* Couple name & date */}
      <div className="absolute left-1/2 top-[46.46%] flex -translate-x-1/2 flex-col items-center">
        <p className="whitespace-nowrap text-center font-allura text-[50.57px] font-normal leading-[40.5px] text-neutral-text5">
          {name ?? "Aruna & Bara"}
        </p>
        <div className="flex items-center justify-center gap-[19px]">
          <span className="block size-[7px] rounded-full bg-neutral-text5" />
          <span className="whitespace-nowrap text-center font-quicksand text-[17px] font-medium leading-[23.7px] text-neutral-text5">
            {dateText}
          </span>
          <span className="block size-[7px] rounded-full bg-neutral-text5" />
        </div>
      </div>

      {/* Leaf ornament */}
      <div className="absolute left-1/2 top-[73.83%] h-[27.15%] aspect-[120/249] -translate-x-1/2">
        <Image src={Leaf} alt="" fill sizes="120px" className="object-contain object-top" />
      </div>
    </aside>
  );
};

export default Outside;
