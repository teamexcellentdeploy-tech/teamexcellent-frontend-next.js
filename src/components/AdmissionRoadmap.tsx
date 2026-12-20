import Link from "next/link";
import {
  FileText,
  Users,
  GraduationCap,
  ClipboardCheck,
  Play,
  BookOpen,
  ArrowRight,
} from "lucide-react";

export default function AdmissionRoadmap() {
  const steps = [
    {
      number: "01",
      title: "Online or Campus Enquiry",
      desc: "Submit your contact details online or visit our Saketpuri center in Patna to enquire about batch dates.",
      icon: <FileText className="w-5 h-5 text-[#522871]" />,
    },
    {
      number: "02",
      title: "Academic Counseling",
      desc: "Meet 1-on-1 with our faculty counselors to review your current syllabus level and target exam.",
      icon: <Users className="w-5 h-5 text-[#b72e2f]" />,
    },
    {
      number: "03",
      title: "TE-MAT Scholarship Test",
      desc: "Take the Team Excellent Mentorship & Admission Test to qualify for up to 100% tuition fee waivers.",
      icon: <GraduationCap className="w-5 h-5 text-[#522871]" />,
    },
    {
      number: "04",
      title: "Document Verification",
      desc: "Submit previous class mark sheets, Aadhaar ID, and photographs at the admission desk.",
      icon: <ClipboardCheck className="w-5 h-5 text-zinc-700" />,
    },
    {
      number: "05",
      title: "Batch Allocation & Kit",
      desc: "Receive your batch timetable, printed NCERT/DPP modules, and Student Portal credentials.",
      icon: <BookOpen className="w-5 h-5 text-[#b72e2f]" />,
    },
    {
      number: "06",
      title: "Classes & Weekly Testing",
      desc: "Begin daily classroom lectures with scheduled weekly tests and 1-on-1 doubt desks.",
      icon: <Play className="w-5 h-5 text-emerald-600" />,
    },
  ];

  return (
    <section className="w-full py-20 px-6 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
              Enrollment Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mt-2 tracking-tight">
              How to Take{" "}
              <span className="font-serif italic text-[#522871]">
                Admission
              </span>
            </h2>
          </div>
          <p className="text-zinc-600 text-sm sm:text-base max-w-md">
            Six straightforward steps from initial inquiry to your first
            classroom lecture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#F8F8FA] rounded-xl border border-zinc-200 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-zinc-200">
                    {item.icon}
                  </div>
                  <span className="text-sm font-bold text-zinc-600 tabular-nums">
                    {item.number}
                  </span>
                </div>

                <h3 className="font-bold text-zinc-900 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/admission"
            className="inline-flex items-center gap-2 rounded-lg bg-[#522871] hover:bg-[#3f1d58] px-6 py-3 text-sm font-semibold text-white transition-colors"
          >
            View Full Admission Guidelines
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
