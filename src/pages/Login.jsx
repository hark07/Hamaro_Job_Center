import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("Job Seeker");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const user = {
      name: email.split("@")[0],
      email,
      role,
    };

    localStorage.setItem("demoUser", JSON.stringify(user));

    navigate(role === "Employer" ? "/employer-dashboard" : "/dashboard");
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

        <h1 className="mt-9 text-3xl font-bold text-slate-900">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-500">
          Login to continue to your account.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Account Type
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm outline-none focus:border-blue-500"
            >
              <option>Job Seeker</option>
              <option>Employer</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Password
            </label>
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-transparent p-3.5 text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
                className="text-slate-400"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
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
            Login to Account
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-slate-500">
          Don't have an account?{" "}
          <Link to="/register" className="font-bold text-blue-600">
            Register
          </Link>
        </p>

        <p className="mt-5 text-center text-xs text-slate-400">
          Demo frontend login only. No real authentication yet.
        </p>
      </div>
    </main>
  );
}
