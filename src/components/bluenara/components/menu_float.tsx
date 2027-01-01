"use client";
import { motion } from "motion/react";
import { Calendar, Gift, Heart, Home, Image as ImageIcon, SquarePen } from "lucide-react";

const menuItems = [
  { id: "hero", label: "Beranda", Icon: Home },
  { id: "couple", label: "Mempelai", Icon: Heart },
  { id: "acara", label: "Acara", Icon: Calendar },
  { id: "gallery", label: "Galeri", Icon: ImageIcon },
  { id: "gift", label: "Hadiah", Icon: Gift },
  { id: "rsvp", label: "RSVP", Icon: SquarePen },
];

export default function MenuFloat() {
  const handleScroll = (id: string) => {
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[80] flex justify-center lg:justify-end"
    >
      <div className="w-full max-w-[412px] px-4 pb-10">
        <nav
          aria-label="Navigasi undangan"
          className="pointer-events-auto flex h-14 w-full items-center justify-between gap-1.5 rounded-[12px] bg-white px-2 py-2 shadow-[0_0_15px_rgba(0,0,0,0.10)] min-[412px]:h-16 min-[412px]:gap-3 min-[412px]:px-4"
        >
          {menuItems.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleScroll(id)}
              aria-label={label}
              title={label}
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-[2.4px] border-white bg-bluenara-blue text-white transition-all duration-200 hover:bg-bluenara-navy active:scale-90 min-[412px]:size-12"
            >
              <Icon
                size={22}
                strokeWidth={2}
                aria-hidden="true"
                className="size-[22px] min-[412px]:size-[27px]"
              />
            </button>
          ))}
        </nav>
      </div>
    </motion.div>
  );
}
