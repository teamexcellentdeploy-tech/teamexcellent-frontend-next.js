"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import TematRegistrationFields from "./TematRegistrationFields";

export default function TematEnrollmentForm({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="te-mat-registration-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { top, bottom, left, right } = event.currentTarget.getBoundingClientRect();
        if (
          event.clientY < top || event.clientY > bottom ||
          event.clientX < left || event.clientX > right
        ) {
          event.currentTarget.close();
        }
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-zinc-200 bg-white p-0 text-zinc-900 shadow-2xl backdrop:bg-[#20172a]/55"
    >
      <div className="relative">
        <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white px-4 py-3.5 pr-14 sm:px-7 sm:py-5 sm:pr-16">
          <button
            type="button"
            aria-label="Close TE-MAT registration"
            onClick={() => dialogRef.current?.close()}
            className="absolute right-2 top-2 inline-flex size-11 items-center justify-center rounded-full text-zinc-600 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-[#522871] sm:right-4 sm:top-4"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <h2 id="te-mat-registration-title" className="text-lg font-bold tracking-tight text-[#522871] sm:text-2xl">
            TE-MAT Scholarship Test
          </h2>
          <p className="mt-1 text-sm leading-snug text-zinc-600">
            Free registration. Up to 100% off tuition.
          </p>
        </header>

        {submitted ? (
          <div className="space-y-4 px-5 py-6 sm:px-7">
            <div role="status">
              <h3 className="text-lg font-semibold">Registration confirmed</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                Our admissions team will contact you with the test date and reporting time.
              </p>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-lg bg-[#522871] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#43205d]"
            >
              Done
            </button>
          </div>
        ) : (
          <TematRegistrationFields
            className="space-y-3 px-4 py-4 sm:space-y-4 sm:px-7 sm:py-5"
            onSuccess={() => setSubmitted(true)}
            source="Popup"
          />
        )}
      </div>
    </dialog>
  );
}
