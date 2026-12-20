import { GraduationCap, Award, Building2 } from "lucide-react";

export default function Strip() {
  const items = [
    {
      icon: <GraduationCap className="w-4 h-4 shrink-0" />,
      text: "Admissions Open for 2026–27 Batches",
    },
    {
      icon: <Award className="w-4 h-4 shrink-0" />,
      text: "Up to 100% Scholarship via TE-MAT Test",
    },
    {
      icon: <Building2 className="w-4 h-4 shrink-0" />,
      text: "Hostel, Library & 1-on-1 Mentoring Support",
    },
  ];

  return (
    <div className="w-full bg-[#522871] text-white overflow-hidden border-b border-[#3f1d58]">
      <div className="flex whitespace-nowrap py-3 animate-marquee">
        {[...items, ...items].map((item, idx) => (
          <span
            key={idx}
            aria-hidden={idx >= items.length}
            className="mx-10 inline-flex items-center gap-2 text-sm font-medium tracking-wide"
          >
            {item.icon}
            <span>{item.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
