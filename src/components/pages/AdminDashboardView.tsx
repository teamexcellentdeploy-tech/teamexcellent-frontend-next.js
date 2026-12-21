"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Users,
  FileText,
  MessageSquare,
  Briefcase,
  Calendar,
  MapPin,
  ArrowRight,
  Clock,
  Plus,
  ExternalLink,
  PhoneCall,
  Award,
  RefreshCw,
} from "lucide-react";
import { fetchEnrollments } from "@/lib/enrollmentApi";
import { fetchAllBlogs } from "@/lib/blogApi";
import { fetchAllReviewsAdmin } from "@/lib/reviewApi";
import { fetchAllCareers } from "@/lib/careerApi";
import { fetchCounselingRequests } from "@/lib/counselingApi";
import AdminNav from "@/components/AdminNav";
import AdminEnrollmentsView from "@/components/pages/AdminEnrollmentsView";
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({
    leadsTotal: 0,
    leadsToday: 0,
    blogsTotal: 0,
    reviewsTotal: 0,
    reviewsPending: 0,
    careersTotal: 0,
    counselingTotal: 0,
    counselingPending: 0,
  });
  const [recentLeads, setRecentLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      toast.error("Please login as admin");
      router.push("/admin-login");
      return;
    }
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [leadsData, blogsData, reviewsData, careersData, counselingData] =
        await Promise.all([
          fetchEnrollments().catch(() => ({ enrollments: [] })),
          fetchAllBlogs(1, 100).catch(() => ({ blogs: [], totalBlogs: 0 })),
          fetchAllReviewsAdmin().catch(() => ({ success: false, reviews: [] })),
          fetchAllCareers().catch(() => []),
          fetchCounselingRequests().catch(() => ({ success: false, data: [] })),
        ]);

      const leads = leadsData.enrollments || [];
      const blogsCount =
        blogsData.totalBlogs || (blogsData.blogs ? blogsData.blogs.length : 0);
      const reviews = reviewsData.reviews || [];
      const pendingReviews = reviews.filter((r: any) => !r.isApproved).length;
      const careersCount = careersData.length;
      const counselingRequests = counselingData.data || [];
      const pendingCounseling = counselingRequests.filter(
        (r: any) => r.status === "Pending"
      ).length;

      const today = new Date().toDateString();
      const todayLeads = leads.filter(
        (e: any) => new Date(e.createdAt).toDateString() === today
      ).length;

      setStats({
        leadsTotal: leads.length,
        leadsToday: todayLeads,
        blogsTotal: blogsCount,
        reviewsTotal: reviews.length,
        reviewsPending: pendingReviews,
        careersTotal: careersCount,
        counselingTotal: counselingRequests.length,
        counselingPending: pendingCounseling,
      });
      setRecentLeads(leads.slice(0, 6));
    } catch (error) {
      console.error("Error loading dashboard data:", error);
      toast.error("Failed to load dashboard statistics");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const quickActions = [
    {
      href: "/admin/enrollments",
      title: "Enrollments & Leads",
      desc: "View and follow up on student inquiries",
      icon: Users,
    },
    {
      href: "/admin/counseling",
      title: "Counseling Requests",
      desc: "Manage callback & counseling tickets",
      icon: PhoneCall,
    },
    {
      href: "/admin/marks",
      title: "Marks & Scorecards",
      desc: "Upload Excel or edit student test marks",
      icon: Award,
    },
    {
      href: "/admin/blogs",
      title: "Blogs & Articles",
      desc: "Write, edit, and publish exam guides",
      icon: FileText,
    },
    {
      href: "/admin/reviews",
      title: "Student Reviews",
      desc: "Approve testimonials shown on site",
      icon: MessageSquare,
    },
    {
      href: "/admin/careers",
      title: "Careers & Openings",
      desc: "Manage faculty and staff job posts",
      icon: Briefcase,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F8FA] flex flex-col lg:flex-row">
      <AdminNav />
      <main className="flex-1 min-w-0 lg:ml-64 p-4 sm:p-6 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#522871]">
                Team Excellent · Patna
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] tracking-tight mt-0.5">
                Admin Dashboard
              </h1>
              <p className="text-sm text-zinc-500 mt-1">
                Student inquiries, counseling queue, marks, and site content in one place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={loadDashboardData}
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 bg-white hover:border-[#522871] text-xs font-semibold text-zinc-700 transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                Refresh
              </button>
              <Link
                href="/admin/marks"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-purple-200 bg-[#F4F2F8] hover:bg-purple-100 text-xs font-semibold text-[#522871] transition-colors"
              >
                <Award size={14} />
                Manage Marks
              </Link>
              <Link
                href="/admin/blogs/new"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#522871] hover:bg-[#3f1d58] text-xs font-semibold text-white transition-colors"
              >
                <Plus size={14} />
                New Article
              </Link>
            </div>
          </div>

          <AdminEnrollmentsView temat />

          {loading ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div
                    key={n}
                    className="h-28 rounded-2xl bg-white border border-zinc-200 animate-pulse p-5"
                  />
                ))}
              </div>
              <div className="h-64 rounded-2xl bg-white border border-zinc-200 animate-pulse" />
            </div>
          ) : (
            <div className="space-y-8">
              {/* KPI Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-zinc-200 flex items-start justify-between">
                  <div>
                    <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                      Total Leads
                    </p>
                    <p className="text-3xl font-bold text-[#1E1B4B] mt-2 tabular-nums">
                      {stats.leadsTotal}
                    </p>
                    <p className="text-xs text-emerald-700 font-semibold mt-1.5">
                      +{stats.leadsToday} today
                    </p>
                  </div>
                  <div className="p-2.5 bg-[#F4F2F8] text-[#522871] rounded-xl">
                    <Users size={20} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-zinc-200 flex items-start justify-between">
                  <div>
                    <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                      Counseling
                    </p>
                    <p className="text-3xl font-bold text-[#1E1B4B] mt-2 tabular-nums">
                      {stats.counselingTotal}
                    </p>
                    <p
                      className={`text-xs font-semibold mt-1.5 ${
                        stats.counselingPending > 0
                          ? "text-amber-700"
                          : "text-zinc-500"
                      }`}
                    >
                      {stats.counselingPending > 0
                        ? `${stats.counselingPending} pending`
                        : "All processed"}
                    </p>
                  </div>
                  <div className="p-2.5 bg-[#F4F2F8] text-[#522871] rounded-xl">
                    <PhoneCall size={20} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-zinc-200 flex items-start justify-between">
                  <div>
                    <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                      Blog Articles
                    </p>
                    <p className="text-3xl font-bold text-[#1E1B4B] mt-2 tabular-nums">
                      {stats.blogsTotal}
                    </p>
                    <Link
                      href="/admin/blogs/new"
                      className="text-xs text-[#522871] hover:underline font-semibold mt-1.5 inline-flex items-center gap-1"
                    >
                      <Plus size={12} /> Write post
                    </Link>
                  </div>
                  <div className="p-2.5 bg-[#F4F2F8] text-[#522871] rounded-xl">
                    <FileText size={20} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-zinc-200 flex items-start justify-between">
                  <div>
                    <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                      Reviews
                    </p>
                    <p className="text-3xl font-bold text-[#1E1B4B] mt-2 tabular-nums">
                      {stats.reviewsTotal}
                    </p>
                    <p
                      className={`text-xs font-semibold mt-1.5 ${
                        stats.reviewsPending > 0
                          ? "text-amber-700"
                          : "text-zinc-500"
                      }`}
                    >
                      {stats.reviewsPending > 0
                        ? `${stats.reviewsPending} awaiting approval`
                        : "All approved"}
                    </p>
                  </div>
                  <div className="p-2.5 bg-[#F4F2F8] text-[#522871] rounded-xl">
                    <MessageSquare size={20} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-zinc-200 flex items-start justify-between">
                  <div>
                    <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                      Careers
                    </p>
                    <p className="text-3xl font-bold text-[#1E1B4B] mt-2 tabular-nums">
                      {stats.careersTotal}
                    </p>
                    <p className="text-xs text-zinc-500 font-medium mt-1.5">
                      Open roles listed
                    </p>
                  </div>
                  <div className="p-2.5 bg-[#F4F2F8] text-[#522871] rounded-xl">
                    <Briefcase size={20} />
                  </div>
                </div>
              </div>

              {/* Workspace Tools + Recent Leads */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left: Modules */}
                <div className="lg:col-span-5 space-y-4">
                  <h2 className="text-lg font-bold text-[#1E1B4B]">
                    Workspace Modules
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                    {quickActions.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group bg-white p-4 rounded-xl border border-zinc-200 hover:border-[#522871] transition-colors flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className="p-2.5 bg-[#F4F2F8] text-[#522871] group-hover:bg-[#522871] group-hover:text-white rounded-xl transition-colors shrink-0">
                              <Icon size={18} />
                            </div>
                            <div className="min-w-0">
                              <h3 className="font-bold text-sm text-[#1E1B4B] truncate">
                                {item.title}
                              </h3>
                              <p className="text-xs text-zinc-500 truncate">
                                {item.desc}
                              </p>
                            </div>
                          </div>
                          <ArrowRight
                            size={16}
                            className="text-zinc-400 group-hover:text-[#522871] group-hover:translate-x-0.5 transition-all shrink-0"
                          />
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Recent Leads */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#1E1B4B]">
                      Latest Student Leads
                    </h2>
                    <Link
                      href="/admin/enrollments"
                      className="text-xs font-semibold text-[#522871] hover:underline inline-flex items-center gap-1"
                    >
                      View all leads <ExternalLink size={12} />
                    </Link>
                  </div>

                  <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
                    {recentLeads.length === 0 ? (
                      <div className="py-14 text-center text-zinc-500">
                        <Clock size={36} className="mx-auto mb-2.5 text-zinc-300" />
                        <p className="text-sm font-medium">No leads submitted yet.</p>
                      </div>
                    ) : (
                      <div className="divide-y divide-zinc-100">
                        {recentLeads.map((e) => (
                          <div
                            key={e._id}
                            className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-zinc-50/70 transition-colors"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-bold text-[#1E1B4B] text-sm">
                                  {e.fullName}
                                </span>
                                <span className="text-[11px] px-2.5 py-0.5 bg-[#F4F2F8] text-[#522871] font-semibold rounded-full">
                                  {e.course}
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500 mt-1.5">
                                <span className="inline-flex items-center gap-1">
                                  <Calendar size={12} /> {formatDate(e.createdAt)}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <MapPin size={12} /> {e.city}
                                </span>
                              </div>
                            </div>

                            <span
                              className={`self-start sm:self-center px-3 py-1 rounded-full text-xs font-semibold border ${
                                !e.status || e.status.toLowerCase() === "pending"
                                  ? "bg-amber-50 text-amber-800 border-amber-200"
                                  : "bg-emerald-50 text-emerald-800 border-emerald-200"
                              }`}
                            >
                              {e.status || "Pending"}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
