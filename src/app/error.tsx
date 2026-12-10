"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-gray-50">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#522871] mb-3">
        Something went wrong
      </h1>
      <p className="text-slate-600 max-w-md mb-6">
        We encountered an unexpected error while loading this page. Please try
        again or return to the homepage.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={() => reset()}
          className="px-6 py-2.5 rounded-xl bg-[#522871] text-white font-semibold hover:bg-[#3f1d58] transition"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-6 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold hover:bg-slate-100 transition"
        >
          Go to Homepage
        </Link>
      </div>
    </div>
  );
}
