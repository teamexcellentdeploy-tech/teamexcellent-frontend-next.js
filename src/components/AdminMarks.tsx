"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { LogOut, Eye, EyeOff, Lock, Mail, ArrowLeft } from "lucide-react";
import * as XLSX from "xlsx";
import { authAPI, marksAPI } from "@/lib/api";
import TeamExcellent from "@/assets/TeamExcellent.webp";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import AdminNav from "@/components/AdminNav";

const formatDate = (dateStr: any) => {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const day = String(d.getUTCDate()).padStart(2, "0");
    const month = String(d.getUTCMonth() + 1).padStart(2, "0");
    const year = d.getUTCFullYear();
    return `${day}-${month}-${year}`;
  } catch (e) {
    return dateStr;
  }
};

const parseDDMMYYYY = (str) => {
  if (!str) return null;
  const cleanStr = String(str).replace(/\//g, "-").trim();

  // If already in YYYY-MM-DD format
  if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(cleanStr)) {
    const [year, month, day] = cleanStr.split("-");
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  const parts = cleanStr.split("-");
  if (parts.length === 3) {
    let part1 = parts[0].trim();
    let part2 = parts[1].trim();
    let part3 = parts[2].trim();

    // If DD-MM-YYYY
    if (part3.length === 4) {
      return `${part3}-${part2.padStart(2, "0")}-${part1.padStart(2, "0")}`;
    }
    // If YYYY-MM-DD
    if (part1.length === 4) {
      return `${part1}-${part2.padStart(2, "0")}-${part3.padStart(2, "0")}`;
    }
  }

  const d = new Date(str);
  if (!isNaN(d.getTime())) {
    return d.toISOString().split("T")[0];
  }

  return null;
};

// ----------------- UI Components -----------------
const Button = ({ children, className = "", ...props }: any) => (
  <button
    className={`px-4 py-2.5 bg-[#522871] hover:bg-[#3f1d58] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:opacity-50 ${className}`}
    {...props}
  >
    {children}
  </button>
);

const Input = (props: any) => (
  <input
    className="w-full border border-zinc-300 px-3.5 py-2.5 rounded-xl text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#522871]/20 focus:border-[#522871]"
    {...props}
  />
);

const Label = ({ children }: any) => (
  <label className="block text-xs font-semibold text-zinc-700 mb-1.5">{children}</label>
);

const Card = ({ children, className = "" }: any) => (
  <div className={`bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm ${className}`}>{children}</div>
);

// ----------------- Main Component -----------------
const AdminMarks = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [marks, setMarks] = useState<any[]>([]);
  const [editingMark, setEditingMark] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleAuthChange = () => {
      setIsLoggedIn(!!localStorage.getItem("adminToken"));
    };

    handleAuthChange();
    window.addEventListener("forceLogout", handleAuthChange);
    window.addEventListener("storage", handleAuthChange);

    return () => {
      window.removeEventListener("forceLogout", handleAuthChange);
      window.removeEventListener("storage", handleAuthChange);
    };
  }, []);

  useEffect(() => {
    if (isLoggedIn) loadMarks();
  }, [isLoggedIn]);

  const loadMarks = async () => {
    try {
      setIsLoading(true);
      const response = await marksAPI.getAll();
      const data = Array.isArray(response.data) ? response.data : [];
      setMarks(
        data.sort((a, b) =>
          a.createdAt && b.createdAt
            ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            : b._id.localeCompare(a._id)
        )
      );
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to load marks";
      toast.error(msg);
      setMarks([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const { data } = await authAPI.login({
        email: loginForm.email.trim(),
        password: loginForm.password,
      });
      if (data?.token) {
        localStorage.setItem("adminToken", data.token);
        setIsLoggedIn(true);
        toast.success("Login successful!");
        if (pathname === "/admin-login") {
          router.push("/admin");
        }
      } else {
        toast.error("Login failed");
      }
    } catch (error) {
      const msg = error.response?.data?.message || "Invalid credentials";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setIsLoggedIn(false);
    setMarks([]);
    setEditingMark(null);
    toast.success("Logged out successfully");
  };

  const handleSubmitMark = async (formData) => {
    try {
      setIsLoading(true);
      if (editingMark) {
        const response = await marksAPI.update(editingMark._id, formData);
        setMarks((prev) =>
          prev.map((m) => (m._id === editingMark._id ? response.data : m))
        );
        setEditingMark(null);
        toast.success("Marks updated successfully");
      } else {
        await marksAPI.create(formData);
        await loadMarks();
        toast.success("Marks added successfully");
      }
    } catch (error) {
      const msg = error.response?.data?.message || error.response?.data?.error || "Failed to submit marks";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteMark = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try {
      setIsLoading(true);
      await marksAPI.delete(id);
      setMarks((prev) => prev.filter((m) => m._id !== id));
      toast.success("Record deleted");
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to delete";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportToExcel = () => {
    if (!marks.length) return toast.error("No data to export");
    const worksheet = XLSX.utils.json_to_sheet(marks);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Marks");
    XLSX.writeFile(workbook, "MarksData.xlsx");
    toast.success("Exported successfully");
  };

  const recentMarks = marks.slice(0, 2);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#F8F8FA] flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-2xl border border-zinc-200 border-t-4 border-t-[#522871] shadow-sm p-7 sm:p-9">
          <div className="flex flex-col items-center text-center mb-7">
            <img
              src={TeamExcellent.src}
              alt="Team Excellent Career Institute"
              className="h-11 w-auto object-contain mb-4"
            />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#522871] bg-[#F4F2F8] px-3 py-1 rounded-full mb-2">
              Staff &amp; Admin Portal
            </span>
            <h1 className="text-2xl font-bold text-[#1E1B4B] tracking-tight">
              Sign in to Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Manage student marks, leads, counseling, and website content.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-zinc-700 mb-1.5"
              >
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={loginForm.email}
                  onChange={(e) =>
                    setLoginForm((p) => ({ ...p, email: e.target.value }))
                  }
                  required
                  placeholder="teamexcellentadmin@gmail.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#522871]/20 focus:border-[#522871]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-zinc-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm((p) => ({ ...p, password: e.target.value }))
                  }
                  required
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#522871]/20 focus:border-[#522871]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 p-1 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl bg-[#522871] hover:bg-[#3f1d58] text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-60 mt-2"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-medium text-zinc-600 hover:text-[#522871] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </Link>
            <span>Saketpuri, Patna</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F8FA] flex flex-col lg:flex-row">
      <AdminNav />
      <main className="flex-1 min-w-0 lg:ml-64 p-4 sm:p-6 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#522871]">
                Admin Workspace
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] tracking-tight mt-0.5">
                Marks &amp; Scorecards
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                onClick={() => router.push("/admin")}
                className="!bg-white !text-zinc-700 border border-zinc-300 hover:!border-[#522871]"
              >
                Back to Overview
              </Button>
              <Button
                type="button"
                onClick={handleExportToExcel}
              >
                Export to Excel
              </Button>
              <Button
                type="button"
                onClick={handleLogout}
                className="!bg-rose-600 hover:!bg-rose-700"
              >
                <LogOut className="mr-1.5 h-4 w-4 inline" /> Sign Out
              </Button>
            </div>
          </div>

          <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Total Student Records
              </p>
              <h2 className="text-2xl font-bold text-[#1E1B4B] tabular-nums mt-0.5">
                {marks.length}
              </h2>
            </div>
            <div className="w-full sm:w-72">
              <Label>Search by Contact Number</Label>
              <Input
                type="text"
                placeholder="Enter contact number"
                value={search}
                onChange={(e: any) => setSearch(e.target.value)}
              />
            </div>
          </Card>

          <Card>
            <MarksForm
              onSubmit={handleSubmitMark}
              editingMark={editingMark}
              onCancel={() => setEditingMark(null)}
            />
          </Card>

          <Card>
            <h2 className="text-lg font-bold text-[#1E1B4B] mb-3">Recently Added Students</h2>
            {recentMarks.length ? (
              <div className="divide-y divide-zinc-100">
                {recentMarks.map((r) => (
                  <div key={r._id} className="py-3 text-sm grid grid-cols-2 sm:grid-cols-4 gap-2 text-zinc-700">
                    <p><strong className="text-[#1E1B4B]">Name:</strong> {r.studentName}</p>
                    <p><strong className="text-[#1E1B4B]">Class:</strong> {r.className}</p>
                    <p><strong className="text-[#1E1B4B]">School:</strong> {r.schoolName}</p>
                    <p><strong className="text-[#1E1B4B]">Father:</strong> {r.fatherName}</p>
                    <p><strong className="text-[#1E1B4B]">Contact:</strong> {r.contactNumber}</p>
                    <p><strong className="text-[#1E1B4B]">DOB:</strong> {formatDate(r.dateofBirth)}</p>
                    <p><strong className="text-[#522871]">Total:</strong> {r.total}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-zinc-500">No recent entries</p>
            )}
          </Card>

          <div>
            <MarksList
              marks={marks.filter((m) =>
                m.contactNumber?.toString().includes(search.trim())
              )}
              onEdit={setEditingMark}
              onDelete={handleDeleteMark}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

// ----------------- Marks Form -----------------
const MarksForm = ({ onSubmit, editingMark, onCancel }) => {
  const [formData, setFormData] = useState(
    editingMark || {
      studentName: "",
      className: "",
      schoolName: "",
      fatherName: "",
      dateofBirth: "",
      contactNumber: "",
      physics: "",
      chemistry: "",
      maths: "",
      biology: "",
      aptitude: "",
      total: "",
    }
  );

  useEffect(() => {
    if (editingMark) {
      setFormData({
        ...editingMark,
        dateofBirth: formatDate(editingMark.dateofBirth)
      });
    }
  }, [editingMark]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      updated.total =
        Number(updated.physics || 0) +
        Number(updated.chemistry || 0) +
        Number(updated.maths || 0) +
        Number(updated.biology || 0) +
        Number(updated.aptitude || 0);
      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const normalizedDate = parseDDMMYYYY(formData.dateofBirth);
    if (!normalizedDate) {
      toast.error("Please enter Date of Birth in DD-MM-YYYY format!");
      return;
    }

    const parsedData = {
      ...formData,
      dateofBirth: normalizedDate
    };

    onSubmit(parsedData);
    setFormData({
      studentName: "",
      className: "",
      schoolName: "",
      fatherName: "",
      dateofBirth: "",
      contactNumber: "",
      physics: "",
      chemistry: "",
      maths: "",
      biology: "",
      aptitude: "",
      total: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <h2 className="text-lg font-bold text-[#1E1B4B]">
        {editingMark ? "Edit Student Marks" : "Add Student Marks"}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {[
        { name: "studentName", label: "Student Name" },
        { name: "className", label: "Class" },
        { name: "schoolName", label: "School Name" },
        { name: "fatherName", label: "Father Name" },
        { name: "contactNumber", label: "Contact Number" },
      ].map((field) => (
        <div key={field.name}>
          <Label>{field.label}</Label>
          <Input
            name={field.name}
            value={formData[field.name]}
            onChange={handleChange}
            required
            placeholder={field.label}
          />
        </div>
      ))}
      <div>
        <Label>Date of Birth (DD-MM-YYYY)</Label>
        <Input
          type="text"
          name="dateofBirth"
          value={formData.dateofBirth}
          onChange={handleChange}
          required
          placeholder="DD-MM-YYYY"
        />
      </div>
      {["physics", "chemistry", "maths", "biology", "aptitude"].map((subj) => (
        <div key={subj}>
          <Label>{subj[0].toUpperCase() + subj.slice(1)}</Label>
          <Input
            type="number"
            name={subj}
            value={formData[subj]}
            onChange={handleChange}
            required
            placeholder={subj[0].toUpperCase() + subj.slice(1)}
            min="0"
            max="10"
          />
        </div>
      ))}
      <div>
        <Label>Total Score</Label>
        <Input type="number" name="total" value={formData.total} readOnly />
      </div>
      </div>
      <div className="flex gap-3 pt-2">
        <Button type="submit">{editingMark ? "Update" : "Add"} Marks</Button>
        {editingMark && (
          <Button
            type="button"
            onClick={onCancel}
            className="!bg-white !text-zinc-700 border border-zinc-300 hover:!border-[#522871]"
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};

// ----------------- Marks List -----------------
const ITEMS_PER_PAGE = 10;

const MarksList = ({ marks = [], onEdit, onDelete }: { marks: any[]; onEdit: any; onDelete: any }) => {
  const [currentPage, setCurrentPage] = useState(1);

  if (!marks.length) return <p className="text-gray-500">No marks found</p>;

  const totalPages = Math.ceil(marks.length / ITEMS_PER_PAGE);
  const currentMarks = marks.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Using global formatDate helper to format date of birth

  return (
    <div className="space-y-4">
      {currentMarks.map((mark) => (
        <Card key={mark._id}>
          <div>
            <p><strong>{mark.studentName}</strong> ({mark.contactNumber})</p>
            <p>Class: {mark.className}</p>
            <p>School: {mark.schoolName}</p>
            <p>Father: {mark.fatherName}</p>
            <p>DOB: {formatDate(mark.dateofBirth)}</p>
            <p>
              Physics: {mark.physics}, Chemistry: {mark.chemistry}, Maths: {mark.maths},
              Biology: {mark.biology}, Aptitude: {mark.aptitude}
            </p>
            <p><strong>Total: {mark.total}</strong></p>
          </div>

          <div className="flex gap-2 mt-2">
            <Button onClick={() => onEdit(mark)}>Edit</Button>
            <Button
              onClick={() => onDelete(mark._id)}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </Button>
          </div>
        </Card>
      ))}

      <div className="flex justify-between items-center mt-4">
        <Button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
          className="bg-gray-500"
        >
          Prev
        </Button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <Button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default AdminMarks;
