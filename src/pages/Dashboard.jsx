import { Link, useNavigate } from "react-router-dom";
import {
  Bookmark,
  BriefcaseBusiness,
  FileText,
  LogOut,
  UserRound,
  ArrowRight,
} from "lucide-react";
import { jobs } from "../data/jobs";

export default function Dashboard() {
  const navigate = useNavigate();

  let user = null;
  let savedIds = [];

  try {
    user = JSON.parse(localStorage.getItem("demoUser"));
    savedIds = JSON.parse(localStorage.getItem("savedJobs")) || [];
  } catch {
    user = null;
  }

  const savedJobs = jobs.filter((job) => savedIds.includes(job.id));

  const logout = () => {
    localStorage.removeItem("demoUser");
    navigate("/login");
  };

  if (!user) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#e9edf3] p-5">
        <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
          <UserRound className="mx-auto text-slate-400" size={40} />
          <h2 className="mt-4 text-xl font-bold">Login Required</h2>
          <p className="mt-2 text-sm text-slate-500">
            Please login to view your dashboard.
          </p>
          <Link
            to="/login"
            className="mt-5 inline-block rounded-xl bg-black px-6 py-3 text-sm font-bold text-white"
          >
            Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#e9edf3] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-[#17191f] p-7 text-white sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-300">
              Job Seeker Dashboard
            </p>
            <h1 className="mt-3 text-3xl font-bold">Welcome, {user.name}!</h1>
            <p className="mt-2 text-sm text-slate-300">{user.email}</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black hover:bg-blue-100"
          >
            <LogOut size={17} /> Logout
          </button>
        </section>

        <div className="mt-7 grid gap-5 sm:grid-cols-3">
          {[
            [Bookmark, savedJobs.length, "Saved Jobs"],
            [BriefcaseBusiness, "12", "Sample Opportunities"],
            [FileText, "0", "Applications"],
          ].map(([Icon, value, label]) => (
            <div key={label} className="rounded-3xl bg-white p-6 shadow-sm">
              <Icon size={23} className="text-blue-600" />
              <p className="mt-4 text-3xl font-bold text-slate-900">{value}</p>
              <p className="mt-1 text-sm text-slate-500">{label}</p>
            </div>
          ))}
        </div>

        <section className="mt-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Saved Jobs</h2>
              <p className="mt-1 text-sm text-slate-500">
                Jobs you bookmarked while browsing.
              </p>
            </div>
            <Link
              to="/jobs"
              className="flex items-center gap-2 text-sm font-bold text-blue-600"
            >
              Browse Jobs <ArrowRight size={16} />
            </Link>
          </div>

          {savedJobs.length ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {savedJobs.map((job) => (
                <article
                  key={job.id}
                  className="rounded-2xl bg-white p-5 shadow-sm"
                >
                  <p className="text-2xl">{job.logo}</p>
                  <h3 className="mt-3 font-bold text-slate-900">{job.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{job.company}</p>
                  <p className="mt-3 text-xs text-slate-500">
                    {job.location} · {job.type}
                  </p>
                  <Link
                    to={`/jobs/${job.id}`}
                    className="mt-5 inline-block text-sm font-bold text-blue-600"
                  >
                    View Details →
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-3xl bg-white p-12 text-center shadow-sm">
              <Bookmark className="mx-auto text-slate-300" size={38} />
              <h3 className="mt-4 font-bold text-slate-900">
                No Saved Jobs Yet
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Save jobs that interest you to find them here.
              </p>
              <Link
                to="/jobs"
                className="mt-5 inline-block rounded-xl bg-black px-5 py-3 text-sm font-bold text-white"
              >
                Explore Jobs
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
