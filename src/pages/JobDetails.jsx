import { useParams, Link } from "react-router-dom";
import { jobs } from "../data/jobs";
import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  Wallet,
  ArrowLeft,
  CheckCircle2,
  Bookmark,
} from "lucide-react";

export default function JobDetails() {
  const { id } = useParams();
  const job = jobs.find((item) => item.id === Number(id));

  if (!job) {
    return (
      <main className="min-h-screen bg-[#e9edf3] p-10">
        <div className="mx-auto max-w-xl rounded-3xl bg-white p-10 text-center">
          <h2 className="text-2xl font-bold">Job Not Found</h2>
          <Link to="/jobs" className="mt-5 inline-block text-blue-600">
            Back to Jobs
          </Link>
        </div>
      </main>
    );
  }

  const overview = [
    [Wallet, "Salary", job.salary],
    [MapPin, "Location", job.location],
    [BriefcaseBusiness, "Job Type", job.type],
    [Clock, "Experience", job.experience],
  ];

  return (
    <main className="min-h-screen bg-[#e9edf3] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/jobs"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft size={17} /> Back to Jobs
        </Link>

        <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-9">
            <div className="flex flex-wrap items-start gap-5">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-slate-100 text-3xl">
                {job.logo}
              </div>

              <div className="min-w-0 flex-1">
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                  {job.title}
                </h1>
                <p className="mt-2 font-semibold text-slate-500">
                  {job.company}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  Posted {job.posted}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {[job.type, job.category, job.experience].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700"
                >
                  {item}
                </span>
              ))}
            </div>

            <hr className="my-8 border-slate-100" />

            <h2 className="text-lg font-bold text-slate-900">
              Job Description
            </h2>
            <p className="mt-4 text-sm leading-8 text-slate-600">
              {job.description}
            </p>

            <h2 className="mt-9 text-lg font-bold text-slate-900">
              Required Skills
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>

            <h2 className="mt-9 text-lg font-bold text-slate-900">
              Job Requirements
            </h2>
            <ul className="mt-4 space-y-4 text-sm text-slate-600">
              {[
                "Relevant education and experience.",
                "Good communication and teamwork skills.",
                "Ability to work independently.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 size={18} className="shrink-0 text-blue-600" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <aside className="h-fit rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Job Overview</h2>

            <div className="mt-7 space-y-6">
              {overview.map(([Icon, label, value]) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon size={20} className="text-blue-600" />
                  <div>
                    <p className="text-xs text-slate-400">{label}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/login"
              className="mt-8 block rounded-xl bg-black p-4 text-center text-sm font-bold text-white transition hover:bg-blue-600"
            >
              Apply For This Job
            </Link>

            <p className="mt-4 text-center text-xs text-slate-400">
              Login is required to apply.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
