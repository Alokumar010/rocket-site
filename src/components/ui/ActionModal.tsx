"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

type ActionModalProps = {
  open: boolean;
  title: string;
  description: string;
  onClose: () => void;
};

export default function ActionModal({
  open,
  title,
  description,
  onClose,
}: ActionModalProps) {
  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-5 py-8 backdrop-blur-md"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="action-modal-title"
        className="relative w-full max-w-lg border border-white/15 bg-[#080b12] p-8 shadow-2xl sm:p-10"
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className="absolute right-5 top-5 text-white/60 transition-colors hover:text-white"
        >
          <X size={18} />
        </button>
        <p className="mb-5 text-[9px] uppercase tracking-[0.3em] text-white/45">
          RAYARC · Aerospace
        </p>
        <h2
          id="action-modal-title"
          className="display-heading pr-5 text-3xl text-white"
        >
          {title}
        </h2>
        <p className="mt-5 text-sm leading-7 text-slate-300/80">
          {description}
        </p>
        <button type="button" onClick={onClose} className="ghost-button mt-8">
          Close
        </button>
      </section>
    </div>
  );
}
