"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import SectionHeading from "./components/section_heading";
import Button from "./components/button";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section8({ content, greeting }: { content: any; greeting?: any[] }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [formData, setFormData] = useState({ nama: "", kehadiran: "", pesan: "" });

  const messages = greeting ?? [];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.kehadiran) {
      alert("Silakan pilih kehadiran!");
      return;
    }
    setIsDrawerOpen(false);
    console.log("Data terkirim:", formData);
    alert("Terima kasih!");
    setFormData({ nama: "", kehadiran: "", pesan: "" });
  };

  const options = content?.form?.attendance?.options ?? [
    { label: "Ya, hadir", value: "Hadir" },
    { label: "Tidak hadir", value: "Tidak" },
  ];

  return (
    <section id="rsvp" className="w-full bg-white py-16 px-6 flex flex-col items-center overflow-hidden">
      <SectionHeading
        kicker={content?.kicker ?? "Kehadiran"}
        title={content?.title ?? "Konfirmasi Kehadiran"}
        description={content?.desc}
        className="mb-10"
      />

      <div className="w-full max-w-[360px] flex flex-col gap-3">
        {messages.length > 0 ? (
          messages.slice(0, 3).map((item: any, i: number) => (
            <div key={i} className="border border-bluenara-light/40 rounded-xl p-4 bg-white shadow-sm">
              <div className="flex justify-between items-center mb-1">
                <p className="font-semibold text-bluenara-dark text-sm">{item.name ?? item.nama}</p>
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-bluenara-background text-bluenara">
                  {item.attendance ?? item.kehadiran ?? "Hadir"}
                </span>
              </div>
              <p className="text-sm text-neutral-text4 leading-relaxed">{item.message ?? item.pesan}</p>
            </div>
          ))
        ) : (
          <div className="border border-dashed border-bluenara-light rounded-xl p-5 text-center text-sm text-neutral-text4">
            {content?.emptyText ?? "Jadilah yang pertama mengirim ucapan."}
          </div>
        )}

        <Button onClick={() => setIsDrawerOpen(true)} className="w-full mt-2">
          {content?.button ?? "Konfirmasi Kehadiran"}
        </Button>
      </div>

      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-[9999] flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-white rounded-t-[32px] p-6 w-full max-w-md mx-auto max-h-[90dvh] overflow-auto z-[10000]"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />

              <div className="mb-6">
                <p className="font-corsiva text-bluenara text-2xl">{content?.kicker ?? "Kehadiran"}</p>
                <h2 className="font-playfair text-bluenara-dark text-2xl font-semibold">
                  {content?.title ?? "Konfirmasi Kehadiran"}
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-neutral-text4">
                    {content?.form?.name?.label ?? "Nama"}
                  </label>
                  <input
                    type="text"
                    name="nama"
                    value={formData.nama}
                    onChange={handleChange}
                    placeholder={content?.form?.name?.placeholder ?? "Nama Anda"}
                    className="w-full border border-bluenara-light/60 rounded-xl px-4 py-3 text-sm focus:border-bluenara outline-none transition-all"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-neutral-text4">
                    {content?.form?.attendance?.label ?? "Kehadiran"}
                  </label>
                  <div className="flex gap-3">
                    {options.map((opt: any) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setFormData({ ...formData, kehadiran: opt.value })}
                        className={`flex-1 py-3 rounded-xl border text-sm transition-all ${
                          formData.kehadiran === opt.value
                            ? "bg-bluenara-background border-bluenara text-bluenara-dark font-medium"
                            : "border-bluenara-light/60 text-neutral-text4"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-neutral-text4">
                    {content?.form?.message?.label ?? "Pesan"}
                  </label>
                  <textarea
                    name="pesan"
                    rows={4}
                    value={formData.pesan}
                    onChange={handleChange}
                    placeholder={content?.form?.message?.placeholder ?? "Tulis ucapan dan doa"}
                    className="w-full border border-bluenara-light/60 rounded-xl px-4 py-3 text-sm focus:border-bluenara outline-none transition-all resize-none"
                  />
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <Button type="submit" className="w-full">
                    {content?.form?.button ?? "Kirim Pesan"}
                  </Button>
                  <button
                    type="button"
                    onClick={() => setIsDrawerOpen(false)}
                    className="text-sm text-neutral-text4 py-2 hover:text-bluenara-dark"
                  >
                    Batal
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}