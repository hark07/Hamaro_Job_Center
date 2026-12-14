import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#17191f] px-5 py-12 text-white sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-black">
              <BriefcaseBusiness size={21} />
            </span>
            <span className="text-xl font-black">
              Hamro<span className="text-blue-400">Jobs</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
            Connecting talented people with great career opportunities across
            Nepal.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Linkedin].map((Icon, index) => (
              <span
                key={index}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-slate-300"
              >
                <Icon size={17} />
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold">For Job Seekers</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <Link to="/jobs" className="hover:text-white">
              Find Jobs
            </Link>
            <Link to="/companies" className="hover:text-white">
              Explore Companies
            </Link>
            <Link to="/dashboard" className="hover:text-white">
              My Dashboard
            </Link>
            <Link to="/register" className="hover:text-white">
              Create Account
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">For Employers</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <Link to="/register" className="hover:text-white">
              Register Company
            </Link>
            <Link to="/employer-dashboard" className="hover:text-white">
              Employer Dashboard
            </Link>
            <Link to="/jobs" className="hover:text-white">
              Browse Jobs
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Contact Us</h3>
          <div className="mt-5 space-y-4 text-sm text-slate-400">
            <p className="flex items-center gap-3">
              <MapPin size={17} /> Nepal
            </p>
            <p className="flex items-center gap-3">
              <Mail size={17} /> info@hamrojobs.example
            </p>
            <p className="flex items-center gap-3">
              <Phone size={17} /> +977-9862460586
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Hamro Job Center. All rights reserved.
      </div>
    </footer>
  );
}
