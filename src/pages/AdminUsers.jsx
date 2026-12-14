import { Link } from "react-router-dom";
import { ArrowLeft, Users, UserRound } from "lucide-react";

const demoUsers = [
  { id: 1, name: "Ram Sharma", email: "ram@example.com", role: "Job Seeker" },
  { id: 2, name: "Sita Thapa", email: "sita@example.com", role: "Employer" },
  { id: 3, name: "Hari Karki", email: "hari@example.com", role: "Job Seeker" },
];

export default function AdminUsers() {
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
            <Users size={25} className="text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Manage Users
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Sample registered users
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {demoUsers.map((user) => (
              <article
                key={user.id}
                className="rounded-2xl border border-slate-100 p-5"
              >
                <div className="grid h-11 w-11 place-items-center rounded-full bg-blue-50 text-blue-600">
                  <UserRound size={22} />
                </div>
                <h3 className="mt-4 font-bold text-slate-900">{user.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{user.email}</p>
                <span className="mt-4 inline-block rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                  {user.role}
                </span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
