import { CARD } from "@/lib/ui-classes";

function todayParts() {
  const now = new Date();
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);
}

export function DateBanner() {
  return (
    <section
      className={`${CARD} relative overflow-hidden bg-gradient-to-br from-indigo-50/95 via-white to-violet-50/40`}
      aria-label="Today’s date"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-indigo-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-10 h-32 w-32 rounded-full bg-violet-400/10 blur-2xl" />
      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
          Today
        </p>
        <p className="mt-2 break-words text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {todayParts()}
        </p>
        <p className="mt-3 hyphens-auto break-words text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere]">
          Set the <strong className="font-semibold text-slate-800">spent-on</strong> date when you add an expense so monthly views stay accurate. The donut reflects your category mix.
        </p>
      </div>
    </section>
  );
}
