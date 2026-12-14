import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BriefcaseBusiness, Menu, X, UserCircle } from "lucide-react";

const links = [
  { name: "Home", path: "/" },
  { name: "Find Jobs", path: "/jobs" },
  { name: "Companies", path: "/companies" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }) =>
    `rounded-full px-4 py-2.5 text-sm font-semibold transition ${
      isActive
        ? "bg-black text-white"
        : "text-slate-600 hover:bg-slate-100 hover:text-black"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-lg">
      <nav className="container-page flex min-h-[76px] items-center justify-between gap-5">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-black text-white">
            <BriefcaseBusiness size={20} />
          </span>
          <span className="text-lg font-black tracking-tight text-slate-900">
            Hamro<span className="text-blue-600">Jobs</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} className={navClass}>
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <UserCircle size={18} />
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Register
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white p-4 md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={navClass}
              >
                {link.name}
              </NavLink>
            ))}
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="rounded-full px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="rounded-full bg-black px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
