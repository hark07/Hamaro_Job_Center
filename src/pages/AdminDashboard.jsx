import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Users,
  Building2,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ArrowUpRight,
  TrendingUp,
  UserRound,
  CheckCircle2,
  Clock,
  MoreHorizontal,
  Plus,
  Eye,
  ShieldCheck,
} from "lucide-react";

import { jobs } from "../data/jobs";

const recentUsers = [
  {
    id: 1,
    name: "Ram Sharma",
    email: "ram@example.com",
    role: "Job Seeker",
    status: "Active",
    avatar: "RS",
  },
  {
    id: 2,
    name: "Sita Thapa",
    email: "sita@example.com",
    role: "Employer",
    status: "Active",
    avatar: "ST",
  },
  {
    id: 3,
    name: "Hari Karki",
    email: "hari@example.com",
    role: "Job Seeker",
    status: "Pending",
    avatar: "HK",
  },
  {
    id: 4,
    name: "Anita Gurung",
    email: "anita@example.com",
    role: "Employer",
    status: "Active",
    avatar: "AG",
  },
];

const menuItems = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Manage Jobs", path: "/admin/jobs", icon: BriefcaseBusiness },
  { label: "Manage Users", path: "/admin/users", icon: Users },
];

const stats = [
  {
    label: "Total Users",
    value: "1,250",
    change: "+12.5%",
    icon: Users,
    color: "blue",
  },
  {
    label: "Total Jobs",
    value: "120",
    change: "+8.2%",
    icon: BriefcaseBusiness,
    color: "violet",
  },
  {
    label: "Companies",
    value: "45",
    change: "+5.4%",
    icon: Building2,
    color: "orange",
  },
  {
    label: "Applications",
    value: "850",
    change: "+18.7%",
    icon: FileText,
    color: "green",
  },
];

const colorClasses = {
  blue: "bg-blue-50 text-blue-600",
  violet: "bg-violet-50 text-violet-600",
  orange: "bg-orange-50 text-orange-600",
  green: "bg-green-50 text-green-600",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  const admin = (() => {
    try {
      return JSON.parse(localStorage.getItem("demoUser"));
    } catch {
      return null;
    }
  })();

  const logout = () => {
    localStorage.removeItem("demoUser");
    navigate("/login");
  };

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.company}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="min-h-screen bg-[#f4f6fa] text-slate-800">
      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[#17191f] text-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-[78px] items-center justify-between border-b border-white/10 px-6">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600">
              <BriefcaseBusiness size={21} />
            </span>
            <span className="text-lg font-black">
              Hamro<span className="text-blue-400">Jobs</span>
            </span>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="px-5 pt-8">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            Main Menu
          </p>

          <nav className="mt-4 space-y-2">
            {menuItems.map(({ label, path, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  path === "/admin"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-9 px-5">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            Other
          </p>

          <nav className="mt-4 space-y-2">
            <Link
              to="/admin"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <Settings size={19} /> Settings
            </Link>
            <Link
              to="/"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <Eye size={19} /> View Website
            </Link>
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-blue-600 font-bold">
              AD
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">
                {admin?.name || "Administrator"}
              </p>
              <p className="truncate text-xs text-slate-400">Admin Panel</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="mt-4 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="min-h-screen lg:ml-[260px]">
        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <div>
              <h1 className="text-lg font-bold text-slate-900">Dashboard</h1>
              <p className="hidden text-xs text-slate-400 sm:block">
                Welcome to your admin workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 md:flex">
              <Search size={17} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search jobs..."
                className="w-36 bg-transparent py-2.5 text-xs outline-none"
              />
            </div>

            <button
              aria-label="Notifications"
              className="relative rounded-xl bg-slate-100 p-3 text-slate-600 hover:bg-slate-200"
            >
              <Bell size={18} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="grid h-10 w-10 place-items-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
              AD
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] p-4 sm:p-7 lg:p-9">
          {/* WELCOME */}
          <section className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-gradient-to-r from-[#17191f] to-[#263d69] p-6 text-white sm:p-9">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
                <ShieldCheck size={16} />
                ADMINISTRATION PANEL
              </div>

              <h2 className="mt-4 text-2xl font-black sm:text-3xl">
                Hello, {admin?.name || "Administrator"}!
              </h2>

              <p className="mt-2 text-sm text-slate-300">
                Here's what's happening with your job portal today.
              </p>
            </div>

            <Link
              to="/admin/jobs"
              className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-blue-100"
            >
              <Plus size={17} /> Manage Jobs
            </Link>
          </section>

          {/* STATISTICS */}
          <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ label, value, change, icon: Icon, color }) => (
              <div
                key={label}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`grid h-12 w-12 place-items-center rounded-xl ${colorClasses[color]}`}
                  >
                    <Icon size={22} />
                  </div>
                  <span className="flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-[11px] font-bold text-green-600">
                    <TrendingUp size={13} /> {change}
                  </span>
                </div>

                <p className="mt-5 text-3xl font-black text-slate-900">
                  {value}
                </p>
                <p className="mt-1 text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </section>

          {/* QUICK ACTIONS */}
          <section className="mt-8">
            <h2 className="text-lg font-bold text-slate-900">Quick Actions</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[
                {
                  title: "Manage Jobs",
                  description: "Review and manage job listings.",
                  path: "/admin/jobs",
                  icon: BriefcaseBusiness,
                },
                {
                  title: "Manage Users",
                  description: "Review registered platform users.",
                  path: "/admin/users",
                  icon: Users,
                },
                {
                  title: "View Website",
                  description: "Visit the public job portal.",
                  path: "/",
                  icon: Building2,
                },
              ].map(({ title, description, path, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon size={21} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={19}
                    className="text-slate-400 transition group-hover:text-blue-600"
                  />
                </Link>
              ))}
            </div>
          </section>

          {/* RECENT JOBS AND USERS */}
          <section className="mt-8 grid items-start gap-6 xl:grid-cols-[1.5fr_1fr]">
            {/* RECENT JOBS */}
            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <h2 className="font-bold text-slate-900">Recent Jobs</h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Latest sample job listings
                  </p>
                </div>
                <Link
                  to="/admin/jobs"
                  className="text-xs font-bold text-blue-600"
                >
                  View All
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {filteredJobs.slice(0, 5).map((job) => (
                  <div
                    key={job.id}
                    className="flex items-center gap-3 p-4 transition hover:bg-slate-50 sm:px-5"
                  >
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-xl">
                      {job.logo}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {job.title}
                      </p>
                      <p className="mt-1 truncate text-xs text-slate-500">
                        {job.company} · {job.location}
                      </p>
                    </div>

                    <Link
                      to={`/jobs/${job.id}`}
                      className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      aria-label={`View ${job.title}`}
                    >
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                ))}

                {filteredJobs.length === 0 && (
                  <p className="p-8 text-center text-sm text-slate-500">
                    No matching jobs found.
                  </p>
                )}
              </div>
            </div>

            {/* RECENT USERS */}
            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <h2 className="font-bold text-slate-900">Recent Users</h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Sample registered accounts
                  </p>
                </div>
                <Link
                  to="/admin/users"
                  className="text-xs font-bold text-blue-600"
                >
                  View All
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {recentUsers.map((user) => (
                  <div key={user.id} className="flex items-center gap-3 p-4">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                      {user.avatar}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-slate-400">
                        {user.role}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                        user.status === "Active"
                          ? "bg-green-50 text-green-600"
                          : "bg-orange-50 text-orange-600"
                      }`}
                    >
                      {user.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* APPLICATION SUMMARY */}
          <section className="mt-7 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">
                  Application Overview
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Illustrative application status summary
                </p>
              </div>
              <FileText className="text-blue-600" size={22} />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                [CheckCircle2, "Accepted", "320", "bg-green-50 text-green-600"],
                [Clock, "Pending", "410", "bg-orange-50 text-orange-600"],
                [UserRound, "Reviewed", "120", "bg-blue-50 text-blue-600"],
              ].map(([Icon, label, value, style]) => (
                <div key={label} className="rounded-xl bg-slate-50 p-4">
                  <div className={`inline-flex rounded-lg p-2 ${style}`}>
                    <Icon size={19} />
                  </div>
                  <p className="mt-3 text-2xl font-black text-slate-900">
                    {value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </section>

          <footer className="py-8 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} Hamro Job Center · Admin Dashboard
          </footer>
        </div>
      </div>
    </main>
  );
}
