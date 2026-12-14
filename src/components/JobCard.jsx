import { Link } from "react-router-dom";
import { Bookmark, MapPin, CheckCircle2 } from "lucide-react";

export default function JobCard({ job, dark = false, saved = false, onSave }) {
  return (
    <article
      className={`group rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        dark
          ? "bg-[#202124] text-white"
          : "border border-slate-100 bg-white text-slate-900"
      }`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`grid h-12 w-12 place-items-center rounded-full text-2xl ${
            dark ? "bg-white text-black" : "bg-slate-100"
          }`}
        >
          {job.logo || "💼"}
        </div>

        <button
          onClick={onSave}
          aria-label={saved ? "Remove saved job" : "Save job"}
          className={`rounded-full p-3 transition ${
            saved
              ? "bg-blue-600 text-white"
              : dark
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-slate-50 text-slate-700 hover:bg-slate-200"
          }`}
        >
          <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <h3 className="text-sm font-bold">{job.company}</h3>
        <CheckCircle2 size={15} className="text-green-500" />
      </div>

      <h2 className="mt-2 min-h-12 text-lg font-bold leading-snug">
        {job.title}
      </h2>

      <div
        className={`mt-4 flex flex-wrap gap-2 text-[11px] ${
          dark ? "text-slate-300" : "text-slate-400"
        }`}
      >
        <span>{job.type}</span>
        <span>{job.experience}</span>
        <span>{job.category}</span>
      </div>

      <p
        className={`mt-3 text-xs ${dark ? "text-slate-300" : "text-slate-500"}`}
      >
        {job.salary}
      </p>

      <div className="mt-5 flex items-center justify-between gap-2">
        <span
          className={`flex items-center gap-1 text-xs ${
            dark ? "text-slate-300" : "text-slate-500"
          }`}
        >
          <MapPin size={14} />
          {job.location}
        </span>

        <Link
          to={`/jobs/${job.id}`}
          className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${
            dark
              ? "bg-white text-black hover:bg-blue-500 hover:text-white"
              : "bg-black text-white hover:bg-blue-600"
          }`}
        >
          Details
        </Link>
      </div>
    </article>
  );
}
