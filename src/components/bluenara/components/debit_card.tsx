"use client";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface DebitCardProps {
  bank: string;
  name: string;
  rekening: string;
}

export default function DebitCard({ bank, name, rekening }: DebitCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rekening);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl p-5 px-4 flex flex-col justify-between shadow-sm border border-bluenara-light/60 bg-gradient-to-br from-bluenara to-bluenara-dark text-white">
      <div className="flex justify-between items-start">
        <div className="bg-white/90 px-3 py-1 rounded-lg inline-block">
          <p className="text-xs font-bold text-bluenara-dark">{bank}</p>
        </div>
      </div>

      <div className="mt-6 flex justify-between items-end gap-3">
        <div>
          <p className="text-white/80 text-sm mb-1">{name}</p>
          <p className="font-manrope font-semibold text-lg tracking-wide">{rekening}</p>
        </div>

        <button
          onClick={handleCopy}
          type="button"
          className="flex items-center gap-2 border border-white/60 bg-white/10 px-3 py-2 rounded-lg text-xs transition-all active:scale-95"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
    </div>
  );
}