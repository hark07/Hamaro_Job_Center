import { Link } from "react-router-dom";
import { Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid min-h-[65vh] place-items-center bg-[#e9edf3] px-4 py-16">
      <div className="text-center">
        <Search size={48} className="mx-auto text-blue-600" />
        <h1 className="mt-5 text-6xl font-black text-slate-900">404</h1>
        <h2 className="mt-3 text-xl font-bold">Page Not Found</h2>
        <p className="mt-2 text-sm text-slate-500">
          The page you are looking for does not exist.
        </p>
        <Link
          to="/"
          className="mt-7 inline-block rounded-xl bg-black px-7 py-3 text-sm font-bold text-white hover:bg-blue-600"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
