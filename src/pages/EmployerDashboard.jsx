import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  Users,
  Eye,
  Plus,
  LogOut,
  Building2,
  ArrowUpRight,
  ClipboardList,
  Settings,
} from "lucide-react";
import { jobs } from "../data/jobs";

export default function EmployerDashboard() {
  const navigate = useNavigate();

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("demoUser"));
  } catch {
    user = null;
  }

  const logout = () => {
    localStorage.removeItem("demoUser");
    navigate("/login");
  };

  const employerJobs = useMemo(() => {
    if (!user) return [];

    return jobs.filter(
      (job) => job.employerEmail === user.email || job.company === user.company,
    );
  }, [user]);

  const stats = [
    {
      title: "Jobs Posted",
      value: employerJobs.length,
      icon: BriefcaseBusiness,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Applications",
      value: employerJobs.reduce(
        (total, job) => total + (job.applications || 0),
        0,
      ),
      icon: Users,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Job Views",
      value: employerJobs.reduce((total, job) => total + (job.views || 0), 0),
      icon: Eye,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  if (!user || user.role !== "Employer") {
    return (
      <main className="grid min-h-screen place-items-center bg-[#e9edf3] p-5">
        <div className="w-full max-w-md rounded-3xl bg-white p-10 text-center shadow-sm">
          <Building2 size={45} className="mx-auto text-blue-600" />
          <h2 className="mt-5 text-2xl font-bold text-slate-900">
            Employer Login Required
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Please login with your employer account to access this dashboard.
          </p>
          <Link
            to="/login"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700"
          >
            Login as Employer
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#e9edf3] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <section className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-[#17191f] p-7 text-white shadow-lg sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-blue-300">
              Employer Workspace
            </p>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              Welcome, {user.name || "Employer"}!
            </h1>

            <p className="mt-2 text-sm text-slate-300">{user.email}</p>

            <p className="mt-4 text-sm text-slate-400">
              Manage your job postings and find the right candidates.
            </p>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={17} />
            Logout
          </button>
        </section>

        {/* Statistics */}
        <section className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div
                  className={`grid size-12 place-items-center rounded-2xl ${stat.color}`}
                >
                  <Icon size={23} />
                </div>

                <p className="mt-5 text-3xl font-bold text-slate-900">
                  {stat.value}
                </p>

                <p className="mt-1 text-sm text-slate-500">{stat.title}</p>
              </div>
            );
          })}
        </section>

        {/* Quick Actions */}
        <section className="mt-7 grid gap-5 md:grid-cols-2">
          <Link
            to="/employer/jobs/new"
            className="group flex items-center justify-between rounded-3xl bg-blue-600 p-7 text-white transition hover:bg-blue-700"
          >
            <div>
              <p className="text-sm text-blue-100">Grow your team</p>
              <h2 className="mt-2 text-xl font-bold">Post a New Job</h2>
              <p className="mt-2 text-sm text-blue-100">
                Find qualified candidates for your company.
              </p>
            </div>

            <Plus size={35} className="transition group-hover:rotate-90" />
          </Link>

          <Link
            to="/employer/jobs"
            className="group flex items-center justify-between rounded-3xl bg-white p-7 shadow-sm transition hover:shadow-md"
          >
            <div>
              <p className="text-sm text-slate-500">Your workspace</p>
              <h2 className="mt-2 text-xl font-bold text-slate-900">
                Manage Your Jobs
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                View and manage your job postings.
              </p>
            </div>

            <ArrowUpRight
              size={28}
              className="text-blue-600 transition group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </section>

        {/* Job Management */}
        <section className="mt-7 rounded-3xl bg-white p-6 shadow-sm sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Your Job Postings
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Track and manage your company's job openings.
              </p>
            </div>

            <Link
              to="/employer/jobs/new"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              <Plus size={17} />
              Post Job
            </Link>
          </div>

          {employerJobs.length > 0 ? (
            <div className="mt-7 space-y-3">
              {employerJobs.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-100 p-5"
                >
                  <div>
                    <h3 className="font-bold text-slate-900">{job.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {job.company} · {job.location}
                    </p>
                  </div>

                  <Link
                    to={`/jobs/${job.id}`}
                    className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
                  >
                    View Job <ArrowUpRight size={16} />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-2xl bg-slate-50 px-5 py-12 text-center">
              <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <ClipboardList size={30} />
              </div>

              <h3 className="mt-4 font-bold text-slate-900">
                No Job Postings Yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
                You haven't posted any jobs yet. Start hiring by creating your
                first job vacancy.
              </p>

              <Link
                to="/employer/jobs/new"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
              >
                <Plus size={17} />
                Create Your First Job
              </Link>
            </div>
          )}
        </section>

        {/* Footer Links */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Settings size={17} />
            Employer Account
          </div>

          <Link
            to="/"
            className="text-sm font-bold text-blue-600 hover:text-blue-800"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
