"use client";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Clock, SquarePen, User } from "lucide-react";
import SectionHeading from "./components/section_heading";
import Button from "./components/button";

/* eslint-disable @typescript-eslint/no-explicit-any */
interface Section6Props {
  content: any;
}

export default function Section6({ content }: Section6Props) {
  const formConfig = content?.form;
  const options: { label: string; value: string }[] = formConfig?.attendance?.options ?? [
    { label: "Yes, I will attend", value: "Hadir" },
    { label: "Sorry, I can’t attend", value: "Tidak Hadir" },
  ];

  const [greetings, setGreetings] = useState<any[]>(() => content?.greetings ?? []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    attendance: options[0]?.value ?? "",
    message: "",
  });
  const [error, setError] = useState("");
  const [thumbTop, setThumbTop] = useState(0);
  const chatRef = useRef<HTMLDivElement | null>(null);

  const updateThumb = () => {
    const el = chatRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const ratio = maxScroll > 0 ? el.scrollTop / maxScroll : 0;
    setThumbTop(ratio * (418 - 93));
  };

  useEffect(() => {
    updateThumb();
  }, [greetings.length]);

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const openModal = () => {
    setError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setError("");
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      setError("Silakan isi nama Anda terlebih dahulu.");
      return;
    }

    if (!formData.attendance) {
      setError("Silakan pilih kehadiran terlebih dahulu.");
      return;
    }

    setGreetings((prev) => [
      {
        name: formData.name.trim(),
        time: "Baru saja",
        attendance: formData.attendance,
        message: formData.message.trim() || "Selamat atas hari bahagianya!",
      },
      ...prev,
    ]);

    setFormData({ name: "", attendance: options[0]?.value ?? "", message: "" });
    setError("");
    setIsModalOpen(false);
  };

  return (
    <section id="rsvp" className="flex w-full flex-col items-center overflow-hidden bg-white py-[60px] px-6">
      <div className="flex w-full max-w-[364px] flex-col items-center gap-6">
        <SectionHeading title={content?.title ?? "RSVP"} />

        <div className="flex h-[450px] w-full gap-2">
          <div
            ref={chatRef}
            onScroll={updateThumb}
            className="flex h-full min-w-0 flex-1 flex-col gap-6 overflow-y-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {greetings.map((item: any, index: number) => {
              const avatarRight = index % 2 === 1;
              const avatar = (
                <span
                  aria-hidden="true"
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                    avatarRight ? "bg-bluenara-navy" : "bg-bluenara-sky"
                  }`}
                >
                  <User size={15} strokeWidth={1.8} className="text-white" />
                </span>
              );

              return (
                <motion.div
                  key={`${item.name}-${item.time}-${index}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
                  className="flex shrink-0 items-center gap-2"
                >
                  {!avatarRight ? avatar : null}

                  <div className="flex min-w-0 flex-1 flex-col gap-1 rounded-[8px] border border-bluenara-border bg-white p-4">
                    <p className="font-bluenara-sans text-[16px] font-semibold leading-[22px] text-neutral-text5">
                      {item.name}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-neutral-text3">
                      <span className="inline-flex items-center gap-1">
                        <Clock size={16} strokeWidth={1.5} aria-hidden="true" />
                        <span className="font-bluenara-sans text-[14px] font-light leading-[18.2px]">
                          {item.time ?? "2 hari lalu"}
                        </span>
                      </span>
                      {item.attendance ? (
                        <span className="font-bluenara-sans text-[14px] font-light leading-[18.2px] text-bluenara-sky">
                          • {item.attendance}
                        </span>
                      ) : null}
                    </div>
                    <p className="font-bluenara-sans text-[14px] font-light leading-[18.2px] text-neutral-text5">
                      {item.message}
                    </p>
                  </div>

                  {avatarRight ? avatar : null}
                </motion.div>
              );
            })}
          </div>

          <div
            aria-hidden="true"
            className="relative h-full w-3 shrink-0 rounded-full border border-bluenara-border bg-white"
          >
            <span
              className="absolute left-1/2 top-4 block h-[93px] w-1 rounded-full bg-[#d9d9d9] transition-transform duration-150"
              style={{ transform: `translateX(-50%) translateY(${thumbTop}px)` }}
            />
          </div>
        </div>

        <p className="text-center font-akatab text-[16px] font-normal leading-[21.9px] text-neutral-text4">
          {content?.desc}
        </p>

        <Button
          onClick={openModal}
          className="w-full"
          icon={<SquarePen size={16} strokeWidth={2} aria-hidden="true" />}
        >
          {content?.button ?? "Konfirmasi Kehadiran"}
        </Button>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[120] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-bluenara-overlay/60 backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="rsvp-modal-title"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 max-h-[92dvh] w-full max-w-[412px] overflow-y-auto rounded-t-[16px] bg-white px-6 py-10 shadow-2xl"
            >
              <div className="flex flex-col gap-6">
                <div className="relative h-[63px] w-full">
                  <p className="absolute left-[7px] top-0 font-allison text-[32px] font-normal leading-[40.6px] text-bluenara-blue">
                    {formConfig?.kicker ?? "Kehadiran"}
                  </p>
                  <h2
                    id="rsvp-modal-title"
                    className="absolute left-0 top-[21px] w-full text-left font-bluenara-sans text-[32px] font-semibold leading-[41.6px] text-neutral-text5"
                  >
                    {formConfig?.title ?? "Confirm Your Presence"}
                  </h2>
                </div>

                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="rsvp-name"
                        className="font-quicksand text-[14px] font-medium leading-[20px] text-neutral-text4"
                      >
                        {formConfig?.name?.label ?? "Name"}
                      </label>
                      <input
                        id="rsvp-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={formConfig?.name?.placeholder ?? "Contoh: John Doe"}
                        className="h-[44px] w-full rounded-[8px] border border-border-default bg-white px-4 py-3 font-quicksand text-[16px] font-medium leading-[20px] text-neutral-text5 placeholder:text-neutral-text3 focus:border-bluenara-blue focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="font-quicksand text-[14px] font-medium leading-[20px] text-neutral-text4">
                        {formConfig?.attendance?.label ?? "Attendance"}
                      </span>
                      <div className="flex items-center gap-2">
                        {options.map((option) => {
                          const selected = formData.attendance === option.value;

                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => {
                                setFormData((prev) => ({ ...prev, attendance: option.value }));
                                setError("");
                              }}
                              aria-pressed={selected}
                              className={`flex h-[36px] flex-1 cursor-pointer items-center justify-center rounded-[8px] border px-4 py-2 font-quicksand text-[14px] leading-[20px] transition-all duration-200 active:scale-[0.98] ${
                                selected
                                  ? "border-bluenara-blue bg-bluenara-blue/20 text-bluenara-blue"
                                  : "border-bluenara-border bg-white text-neutral-text4 hover:border-bluenara-blue/40"
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="rsvp-message"
                        className="font-quicksand text-[14px] font-medium leading-[20px] text-neutral-text4"
                      >
                        {formConfig?.message?.label ?? "Message / Wishes"}
                      </label>
                      <textarea
                        id="rsvp-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={
                          formConfig?.message?.placeholder ??
                          "Leave your wishes or prayers for the couple"
                        }
                        className="h-[96px] w-full resize-none rounded-[8px] border border-border-default bg-white px-4 py-3 font-quicksand text-[16px] font-medium leading-[20px] text-neutral-text5 placeholder:text-neutral-text3 focus:border-bluenara-blue focus:outline-none"
                      />
                    </div>

                    {error ? (
                      <p role="alert" className="font-bluenara-sans text-[12px] text-red-500">
                        {error}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-2">
                    <Button type="submit" size="lg" className="w-full">
                      {formConfig?.submit ?? "Kirim"}
                    </Button>
                    <Button type="button" variant="outline" size="lgSoft" onClick={closeModal} className="w-full">
                      {formConfig?.close ?? "Tutup"}
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
