"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const EnrollmentForm = dynamic(() => import("./EnrollmentForm"), {
  ssr: false,
});

interface EnrollModalButtonProps {
  label: string;
  initialCourse: string;
  className?: string;
}

export default function EnrollModalButton({
  label,
  initialCourse,
  className = "w-full py-3 bg-[#522871] hover:bg-[#3f1d58] text-white font-bold rounded-xl text-sm transition-colors",
}: EnrollModalButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={className}
      >
        {label}
      </button>

      {isOpen && (
        <EnrollmentForm
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          initialCourse={initialCourse}
        />
      )}
    </>
  );
}
