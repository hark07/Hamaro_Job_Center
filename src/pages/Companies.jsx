import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Building2,
  MapPin,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const companies = [
  {
    id: 1,
    name: "Tech Nepal",
    category: "IT & Software",
    location: "Kathmandu",
    logo: "💻",
    jobs: 8,
  },
  {
    id: 2,
    name: "Cloud Factory",
    category: "Technology",
    location: "Lalitpur",
    logo: "☁️",
    jobs: 5,
  },
  {
    id: 3,
    name: "Growth Nepal",
    category: "Marketing",
    location: "Pokhara",
    logo: "📈",
    jobs: 4,
  },
  {
    id: 4,
    name: "Himalayan Group",
    category: "Finance",
    location: "Kathmandu",
    logo: "🏔️",
    jobs: 6,
  },
  {
    id: 5,
    name: "Digital Nepal",
    category: "Software",
    location: "Remote",
    logo: "🚀",
    jobs: 3,
  },
  {
    id: 6,
    name: "Everest Solutions",
    category: "Human Resources",
    location: "Bhaktapur",
    logo: "🏢",
    jobs: 2,
  },
];

export default function Companies() {
  const [search, setSearch] = useState("");

  const filtered = companies.filter((company) =>
    `${company.name} ${company.category} ${company.location}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <main className="min-h-screen bg-[#e9edf3] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="rounded-3xl bg-[#17191f] px-6 py-12 text-white sm:px-12">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-300">
            Discover Employers
          </p>
          <h1 className="mt-4 text-3xl font-bold sm:text-5xl">
            Explore Top Companies
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
            Discover organizations, learn about their industries and explore
            available career opportunities.
          </p>
          <div className="mt-8 flex max-w-xl items-center gap-3 rounded-xl bg-white px-4">
            <Search size={19} className="text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search company or industry..."
              className="w-full py-4 text-sm text-slate-900 outline-none"
            />
          </div>
        </section>

        <div className="mb-6 mt-10 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Featured Companies
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {filtered.length} companies found
            </p>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((company) => (
              <article
                key={company.id}
                className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-3xl">
                    {company.logo}
                  </div>
                  <CheckCircle2 size={19} className="text-green-500" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {company.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {company.category}
                </p>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-xs text-slate-500">
                  <p className="flex items-center gap-2">
                    <MapPin size={15} /> {company.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <Building2 size={15} /> {company.jobs} sample job openings
                  </p>
                </div>

                <Link
                  to="/jobs"
                  className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-black p-3 text-sm font-semibold text-white transition hover:bg-blue-600"
                >
                  Explore Jobs <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-white p-16 text-center">
            <Building2 className="mx-auto text-slate-300" size={40} />
            <h3 className="mt-4 font-bold text-slate-900">
              No Companies Found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another company name.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
