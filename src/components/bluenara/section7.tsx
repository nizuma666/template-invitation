"use client";
import { motion } from "motion/react";
import { Gift } from "lucide-react";
import SectionHeading from "./components/section_heading";
import DebitCard from "./components/debit_card";
import useDragScroll from "./components/use_drag_scroll";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section7({ content }: { content: any }) {
  const cards = content?.cards ?? [];
  const gift = content?.gift;
  const dragScrollProps = useDragScroll();

  return (
    <section id="gift" className="flex w-full flex-col items-center overflow-hidden bg-white px-6 py-[60px]">
      <div className="flex w-full max-w-[364px] flex-col items-center gap-6">
        <SectionHeading title={content?.title ?? "Wedding Gift"} />

        <div className="flex w-full flex-col gap-2">
          <h3 className="font-akatab text-[16px] font-semibold leading-[22px] text-neutral-text5">
            {content?.rekeningLabel ?? "Rekening"}
          </h3>

          <motion.div
            {...dragScrollProps}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="-mr-6 flex w-[calc(100%+24px)] cursor-grab touch-pan-x select-none gap-6 overflow-x-auto overscroll-x-contain active:cursor-grabbing [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {cards.map((card: any, index: number) => (
              <DebitCard
                key={card.rekening ?? index}
                bank={card.bank}
                name={card.name}
                rekening={card.rekening}
                copyLabel={content?.copyLabel}
                copiedLabel={content?.copiedLabel}
              />
            ))}
          </motion.div>
        </div>

        <div className="flex w-full flex-col gap-2">
          <h3 className="font-akatab text-[16px] font-semibold leading-[22px] text-neutral-text5">
            {content?.addressLabel ?? "Alamat Pengiriman"}
          </h3>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full flex-col gap-4 rounded-[8px] bg-bluenara-charcoal px-4 py-6 text-white"
          >
            <div className="flex items-center gap-[9px]">
              <Gift size={28} strokeWidth={2.3} aria-hidden="true" />
              <p className="font-quicksand text-[16px] font-semibold leading-[22px]">
                {gift?.title ?? "Kirim Hadiah"}
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <p className="font-akatab text-[14px] font-medium leading-[19.2px]">
                {gift?.recipientLabel ?? "Nama Penerima"}
              </p>
              <p className="font-akatab text-[16px] font-bold leading-[21.9px]">{gift?.recipient}</p>
            </div>

            <div className="flex flex-col gap-1">
              <p className="font-akatab text-[14px] font-medium leading-[19.2px]">
                {gift?.addressLabel ?? "Alamat"}
              </p>
              <p className="font-akatab text-[16px] font-bold leading-[21.9px]">{gift?.address}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
