import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Job Seeker",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    const user = {
      name: form.name,
      email: form.email,
      role: form.role,
    };

    localStorage.setItem("demoUser", JSON.stringify(user));

    navigate(form.role === "Employer" ? "/employer-dashboard" : "/dashboard");
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[#e9edf3] px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-sm sm:p-10">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-black text-white">
            <BriefcaseBusiness size={22} />
          </span>
          <span className="text-xl font-black text-slate-900">
            Hamro<span className="text-blue-600">Jobs</span>
          </span>
        </Link>

        <h1 className="mt-9 text-3xl font-bold text-slate-900">
          Create Account
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Join Hamro Job Center and start your journey.
        </p>

        <form onSubmit={handleRegister} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Full Name
            </label>
            <input
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
              placeholder="At least 6 characters"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Register As
            </label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm outline-none focus:border-blue-500"
            >
              <option>Job Seeker</option>
              <option>Employer</option>
            </select>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-black p-4 text-sm font-bold text-white transition hover:bg-blue-600"
          >
            Create Account
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-slate-500">
          Already registered?{" "}
          <Link to="/login" className="font-bold text-blue-600">
            Login
          </Link>
        </p>

        <p className="mt-5 text-center text-xs text-slate-400">
          Demo registration only. Connect a secure backend before production.
        </p>
      </div>
    </main>
  );
}
