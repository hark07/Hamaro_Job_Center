import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Users,
  Building2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { jobs, categories } from "../data/jobs";
import JobCard from "../components/JobCard";

export default function Home() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const searchJobs = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("keyword", keyword);
    if (location.trim()) params.set("location", location);
    navigate(`/jobs?${params.toString()}`);
  };

  const featuredJobs = jobs.slice(0, 6);

  return (
    <main className="min-h-screen bg-[#e9edf3]">
      <section className="px-4 py-12 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#17191f] px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-blue-200">
              <Sparkles size={15} /> Your Career Starts Here
            </span>

            <h1 className="mt-7 text-4xl font-black leading-tight sm:text-6xl">
              Find your dream
              <span className="block text-blue-400">job in Nepal.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">
              Explore thousands of career opportunities and connect with
              companies that help you grow.
            </p>

            <form
              onSubmit={searchJobs}
              className="mt-9 grid gap-3 rounded-2xl bg-white p-3 sm:grid-cols-[1fr_1fr_auto]"
            >
              <div className="flex items-center gap-3 px-3">
                <Search className="text-blue-600" size={19} />
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Job title or keyword"
                  className="w-full py-3 text-sm text-slate-900 outline-none"
                />
              </div>

              <div className="flex items-center gap-3 border-slate-200 px-3 sm:border-l">
                <MapPin className="text-blue-600" size={19} />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location"
                  className="w-full py-3 text-sm text-slate-900 outline-none"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-black px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-600"
              >
                Find Jobs
              </button>
            </form>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-5 border-t border-white/10 pt-8 sm:grid-cols-4">
            {[
              [BriefcaseBusiness, `${jobs.length}+`, "Sample Jobs"],
              [Building2, "24+", "Companies"],
              [Users, "1,200+", "Job Seekers"],
              [Sparkles, "AI", "Smart Matching"],
            ].map(([Icon, value, label]) => (
              <div key={label}>
                <Icon size={20} className="text-blue-400" />
                <p className="mt-3 text-2xl font-bold">{value}</p>
                <p className="mt-1 text-xs text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Explore Categories
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              Find jobs by industry
            </h2>
          </div>
          <Link
            to="/jobs"
            className="flex items-center gap-2 text-sm font-bold text-blue-600"
          >
            All Jobs <ArrowRight size={17} />
          </Link>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Link
              key={category}
              to={`/jobs?category=${encodeURIComponent(category)}`}
              className="group rounded-2xl border border-slate-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <BriefcaseBusiness size={21} />
              </div>
              <h3 className="mt-4 font-bold text-slate-900">{category}</h3>
              <p className="mt-1 text-xs text-slate-400">
                Explore opportunities
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Latest Opportunities
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              Featured Jobs
            </h2>
          </div>
          <Link to="/jobs" className="text-sm font-bold text-blue-600">
            View all jobs →
          </Link>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {featuredJobs.map((job, index) => (
            <JobCard key={job.id} job={job} dark={index % 3 === 1} />
          ))}
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-blue-600 p-8 text-white sm:flex-row sm:items-center sm:p-12">
          <div>
            <h2 className="text-2xl font-bold">Are you hiring?</h2>
            <p className="mt-2 text-sm text-blue-100">
              Find the right people for your company.
            </p>
          </div>
          <Link
            to="/register"
            className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-700 transition hover:bg-slate-100"
          >
            Post a Job
          </Link>
        </div>
      </section>
    </main>
  );
}
