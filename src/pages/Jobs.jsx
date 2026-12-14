import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, MapPin, X } from "lucide-react";
import { jobs, categories } from "../data/jobs";
import JobCard from "../components/JobCard";
import FilterSidebar from "../components/FilterSidebar";

export default function Jobs() {
  const [params] = useSearchParams();

  const [keyword, setKeyword] = useState(params.get("keyword") || "");
  const [location, setLocation] = useState(params.get("location") || "");
  const [category, setCategory] = useState(params.get("category") || "All");
  const [type, setType] = useState("All");

  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("savedJobs")) || [];
    } catch {
      return [];
    }
  });

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const text =
        `${job.title} ${job.company} ${job.skills.join(" ")}`.toLowerCase();

      const matchesKeyword = text.includes(keyword.toLowerCase());
      const matchesLocation = job.location
        .toLowerCase()
        .includes(location.toLowerCase());
      const matchesCategory = category === "All" || job.category === category;
      const matchesType =
        type === "All" || job.type.toLowerCase() === type.toLowerCase();

      return (
        matchesKeyword && matchesLocation && matchesCategory && matchesType
      );
    });
  }, [keyword, location, category, type]);

  const resetFilters = () => {
    setKeyword("");
    setLocation("");
    setCategory("All");
    setType("All");
  };

  const toggleSave = (id) => {
    const updated = savedJobs.includes(id)
      ? savedJobs.filter((item) => item !== id)
      : [...savedJobs, id];

    setSavedJobs(updated);
    localStorage.setItem("savedJobs", JSON.stringify(updated));
  };

  return (
    <main className="min-h-screen bg-[#e9edf3] px-3 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1450px] overflow-hidden rounded-[28px] bg-[#f8f9fb] shadow-sm">
        <section className="px-5 pb-7 pt-9 sm:px-10 lg:px-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
            Career Opportunities
          </p>
          <h1 className="mt-3 text-3xl font-light tracking-tight text-slate-900 sm:text-5xl">
            Find your next opportunity.
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Discover jobs, connect with employers and grow your career.
          </p>
        </section>

        {/* SEARCH */}
        <section className="mx-4 rounded-3xl bg-white p-5 shadow-sm sm:mx-8 sm:p-7 lg:mx-14">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.2fr_1fr_1fr_auto]">
            <div>
              <label className="mb-2 block text-xs font-bold">
                Job Title / Keywords
              </label>
              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3">
                <Search size={17} className="text-slate-400" />
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="e.g. UI Designer"
                  className="w-full bg-transparent p-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold">Location</label>
              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3">
                <MapPin size={17} className="text-slate-400" />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Kathmandu"
                  className="w-full bg-transparent p-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold">
                Experience Level
              </label>
              <select
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none"
                onChange={(e) => {
                  const value = e.target.value;
                  setKeyword(value === "All" ? "" : value);
                }}
              >
                <option value="All">All Experience</option>
                <option value="Entry Level">Entry Level</option>
                <option value="Junior Level">Junior Level</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior Level">Senior Level</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {}}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-black p-3.5 text-sm font-semibold text-white transition hover:bg-blue-600"
              >
                <Search size={17} /> Search
              </button>
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section className="grid gap-6 px-4 py-8 sm:px-8 lg:grid-cols-[250px_1fr] lg:px-14">
          <FilterSidebar
            categories={categories}
            category={category}
            setCategory={setCategory}
            type={type}
            setType={setType}
            resetFilters={resetFilters}
          />

          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Recommended Jobs
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {filteredJobs.length} opportunities found
                </p>
              </div>
              <button
                onClick={resetFilters}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Clear Filters <X size={14} />
              </button>
            </div>

            {filteredJobs.length ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredJobs.map((job, index) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    dark={index % 3 === 1}
                    saved={savedJobs.includes(job.id)}
                    onSave={() => toggleSave(job.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl bg-white px-5 py-20 text-center">
                <Search size={40} className="mx-auto text-slate-300" />
                <h3 className="mt-5 text-lg font-bold">No Jobs Found</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Try changing your search or filters.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-5 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-blue-600"
                >
                  Reset Search
                </button>
              </div>
            )}
          </div>
        </section>

        <footer className="border-t border-slate-200 px-5 py-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Hamro Job Center. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
