"use client";
import Image from "next/image";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import Chip from "!/bluenara/chip.svg";
import MasterCard from "!/bluenara/master-card.svg";

interface DebitCardProps {
  bank: string;
  name: string;
  rekening: string;
  copyLabel?: string;
  copiedLabel?: string;
}

export default function DebitCard({
  bank,
  name,
  rekening,
  copyLabel = "Copy",
  copiedLabel = "Tersalin",
}: DebitCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rekening);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.warn("Gagal menyalin nomor rekening");
    }
  };

  return (
    <div className="relative h-[181px] w-[312px] shrink-0 overflow-hidden rounded-[8px] bg-bluenara-navy text-white">
      <span className="pointer-events-none absolute left-[90px] top-[-72px] size-[330px] rounded-full bg-white/10" />
      <span className="pointer-events-none absolute left-[164px] top-[-35px] size-[256px] rounded-full bg-white/10" />

      <div className="relative z-10 flex h-full flex-col gap-[45px] px-4 py-6">
        <div className="flex h-10 items-center justify-between gap-2">
          <div className="flex items-center gap-[9px]">
            <span className="flex size-10 shrink-0 items-center justify-center">
              <Image src={Chip} alt="" width={32} height={25} draggable={false} />
            </span>
            <span className="font-quicksand text-[16px] font-semibold leading-[22px]">{bank}</span>
          </div>
          <Image src={MasterCard} alt="" width={40} height={40} draggable={false} />
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="font-quicksand text-[14px] font-medium uppercase leading-[22px]">{name}</p>
            <p className="font-quicksand text-[16px] font-bold leading-[22px] tracking-[0.02em]">{rekening}</p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Salin nomor rekening ${bank} ${name}`}
            className="flex shrink-0 cursor-pointer items-center gap-2 text-white transition-opacity hover:opacity-80 active:scale-95"
          >
            {copied ? (
              <Check size={18} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Copy size={18} strokeWidth={1.9} aria-hidden="true" />
            )}
            <span className="font-quicksand text-[14px] font-medium leading-[22px]">
              {copied ? copiedLabel : copyLabel}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
