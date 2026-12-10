import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 Page Not Found | Team Excellent Career Institute",
  description:
    "The page you are looking for could not be found. Explore IIT-JEE, NEET, and Foundation coaching programs at Team Excellent Career Institute, Patna.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[75vh] bg-gray-50 flex flex-col items-center justify-center px-4 py-16 text-center">
      <span className="text-sm font-bold uppercase tracking-widest text-[#9333ea] mb-2">
        404 Error
      </span>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1e1b4b] mb-4">
        Page Not Found
      </h1>
      <p className="text-slate-600 max-w-lg mb-8">
        The page you requested may have been moved or does not exist. Explore our
        IIT-JEE, NEET, and Class 6–10 Foundation programs in Patna below.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          href="/"
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#5B2D7C] to-[#8424bd] text-white font-bold shadow-md hover:opacity-95 transition"
        >
          Back to Home
        </Link>
        <Link
          href="/best-jee-coaching-in-patna"
          className="px-6 py-3 rounded-xl border border-purple-200 bg-white text-[#522871] font-bold hover:bg-purple-50 transition"
        >
          JEE Coaching
        </Link>
        <Link
          href="/best-neet-coaching-in-patna"
          className="px-6 py-3 rounded-xl border border-purple-200 bg-white text-[#522871] font-bold hover:bg-purple-50 transition"
        >
          NEET Coaching
        </Link>
      </div>
    </div>
  );
}
