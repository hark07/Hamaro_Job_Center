import { Link } from "react-router-dom";
import { jobs } from "../data/jobs";
import { ArrowLeft, BriefcaseBusiness, MapPin } from "lucide-react";

export default function AdminJobs() {
  return (
    <main className="min-h-screen bg-[#e9edf3] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600"
        >
          <ArrowLeft size={17} /> Back to Admin
        </Link>

        <section className="rounded-3xl bg-white p-7 shadow-sm">
          <div className="flex items-center gap-3">
            <BriefcaseBusiness className="text-blue-600" size={25} />
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Manage Jobs</h1>
              <p className="mt-1 text-sm text-slate-500">
                {jobs.length} sample job listings
              </p>
            </div>
          </div>

          <div className="mt-7 overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="p-4">Job Title</th>
                  <th className="p-4">Company</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Job Type</th>
                  <th className="p-4">Details</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id} className="border-b border-slate-100">
                    <td className="p-4 font-semibold text-slate-900">
                      {job.title}
                    </td>
                    <td className="p-4 text-slate-600">{job.company}</td>
                    <td className="p-4 text-slate-600">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} /> {job.location}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">{job.type}</td>
                    <td className="p-4">
                      <Link
                        to={`/jobs/${job.id}`}
                        className="font-semibold text-blue-600"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
