export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-8">
      <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-teal-600">
        {eyebrow}
      </p>

      <h2 className="text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}
