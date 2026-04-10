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
      className={`${CARD} bg-gradient-to-br from-indigo-50/80 via-white to-white`}
      aria-label="Today’s date"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
        Today
      </p>
      <p className="mt-2 break-words text-xl font-semibold tracking-tight text-slate-900">
        {todayParts()}
      </p>
      <p className="mt-3 hyphens-auto break-words text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere]">
        Use the date field when adding an expense so monthly views stay
        accurate. The donut shows how your total splits across categories.
      </p>
    </section>
  );
}
