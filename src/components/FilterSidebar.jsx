import { SlidersHorizontal, Sparkles } from "lucide-react";

export default function FilterSidebar({
  categories,
  category,
  setCategory,
  type,
  setType,
  resetFilters,
}) {
  return (
    <aside className="space-y-5">
      <div className="rounded-3xl bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <Sparkles size={20} className="text-blue-600" />
          <h2 className="font-bold text-slate-900">AI Job Matching</h2>
        </div>

        <p className="mt-2 text-xs leading-5 text-slate-500">
          Find jobs that match your skills and experience.
        </p>

        <div className="mt-4 grid h-28 place-items-center rounded-xl bg-slate-50 text-center">
          <div>
            <Sparkles className="mx-auto text-slate-400" size={25} />
            <p className="mt-2 text-xs text-slate-400">
              AI CV matching coming soon
            </p>
          </div>
        </div>

        <button
          disabled
          className="mt-3 w-full rounded-xl bg-black p-3 text-xs font-semibold text-white opacity-50"
        >
          Get Matched
        </button>
      </div>

      <div className="rounded-3xl bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-bold text-slate-900">
            <SlidersHorizontal size={17} />
            Filters
          </h2>
          <button
            onClick={resetFilters}
            className="text-xs font-semibold text-blue-600"
          >
            Reset
          </button>
        </div>

        <div className="mt-6">
          <label className="text-xs font-bold text-slate-800">
            Company / Industry
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs outline-none focus:border-blue-500"
          >
            <option value="All">All Industries</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6">
          <label className="text-xs font-bold text-slate-800">
            Work Schedule
          </label>
          <div className="mt-3 space-y-3">
            {[
              "All",
              "Full Time",
              "Part Time",
              "Remote",
              "Internship",
              "Contract",
            ].map((item) => (
              <label
                key={item}
                className="flex cursor-pointer items-center gap-3 text-xs text-slate-600"
              >
                <input
                  type="radio"
                  name="workSchedule"
                  checked={type === item}
                  onChange={() => setType(item)}
                  className="accent-black"
                />
                {item === "All" ? "Any Schedule" : item}
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
