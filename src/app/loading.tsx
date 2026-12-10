import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
      <Loader2 className="w-10 h-10 animate-spin text-[#522871]" />
      <span className="text-gray-500 font-medium animate-pulse">Loading...</span>
    </div>
  );
}
