"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileText,
  MessageSquare,
  Briefcase,
  LogOut,
  Menu,
  X,
  Award,
  ClipboardList,
  PhoneCall,
  ExternalLink,
} from "lucide-react";
import toast from "react-hot-toast";
import TeamExcellent from "@/assets/TeamExcellent.webp";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/enrollments", label: "Enrollments", icon: Users, exact: false },
  { href: "/admin#ads-leads", label: "Ads Leads", icon: ClipboardList, exact: false },
  { href: "/admin/counseling", label: "Counseling", icon: PhoneCall, exact: false },
  { href: "/admin/marks", label: "Marks & Results", icon: Award, exact: false },
  { href: "/admin/blogs", label: "Blogs", icon: FileText, exact: false },
  { href: "/admin/reviews", label: "Reviews", icon: MessageSquare, exact: false },
  { href: "/admin/careers", label: "Careers", icon: Briefcase, exact: false },
];

export default function AdminNav() {
  const router = useRouter();
  const pathname = usePathname() || "";
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    toast.success("Logged out successfully");
    router.push("/admin-login");
  };

  const linkClass = (href: string, exact = false) => {
    const isActive = exact ? pathname === href : pathname.startsWith(href);
    return `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
      isActive
        ? "bg-[#F4F2F8] text-[#522871] border border-purple-200/80"
        : "text-zinc-600 hover:bg-zinc-100 hover:text-[#1E1B4B]"
    }`;
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between py-6 px-4 bg-white text-zinc-900">
      <div className="space-y-6">
        <div className="flex flex-col items-start gap-2 px-3 py-3 bg-[#F8F8FA] rounded-xl border border-zinc-200/80">
          <img
            src={TeamExcellent.src}
            alt="Team Excellent Logo"
            className="h-9 object-contain w-auto"
          />
          <span className="text-[10px] text-[#522871] uppercase tracking-widest font-bold">
            Admin Workspace
          </span>
        </div>

        <nav aria-label="Admin navigation" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={linkClass(item.href, item.exact)}
                onClick={() => setIsOpen(false)}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-zinc-200 pt-4 space-y-1.5">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-zinc-600 hover:bg-zinc-100 hover:text-[#1E1B4B] transition-colors"
        >
          <span>View Public Site</span>
          <ExternalLink size={14} />
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
        >
          <LogOut size={17} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white text-zinc-900 flex items-center justify-between px-4 z-40 border-b border-zinc-200">
        <div className="flex items-center gap-2.5">
          <img
            src={TeamExcellent.src}
            alt="Team Excellent Logo"
            className="h-8 object-contain w-auto"
          />
          <span className="font-bold text-[11px] tracking-wider text-[#522871] bg-[#F4F2F8] px-2 py-0.5 rounded uppercase">
            Admin
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="p-2 hover:bg-zinc-100 rounded-lg text-zinc-700"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <aside className="hidden lg:block fixed top-0 left-0 bottom-0 w-64 z-50 border-r border-zinc-200 bg-white">
        {sidebarContent}
      </aside>

      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-zinc-900/40 transition-opacity"
            onClick={() => setIsOpen(false)}
          />
          <aside className="relative flex-1 flex flex-col max-w-xs w-full bg-white pt-16 border-r border-zinc-200">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
