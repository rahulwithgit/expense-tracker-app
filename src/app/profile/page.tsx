import type { Metadata } from "next";
import { CARD } from "@/lib/ui-classes";

export const metadata: Metadata = {
  title: "Profile | Expense Tracker",
};

export default function ProfilePage() {
  return (
    <div className="min-w-0 space-y-8">
      <header className="min-w-0 border-b border-slate-200/80 pb-6">
        <h1 className="break-words text-3xl font-bold tracking-tight text-slate-900">
          Profile
        </h1>
        <p className="mt-2 hyphens-auto break-words text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere]">
          Your account overview (demo — connect auth when you’re ready).
        </p>
      </header>

      <div className={`${CARD} max-w-lg`}>
        <div className="flex min-w-0 items-center gap-4">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-xl font-bold text-indigo-700"
            aria-hidden
          >
            You
          </div>
          <div className="min-w-0 flex-1">
            <p className="break-words font-semibold text-slate-900">Demo user</p>
            <p className="mt-0.5 hyphens-auto break-all text-sm text-slate-500">
              you@example.com
            </p>
          </div>
        </div>
        <dl className="mt-8 space-y-4 border-t border-slate-100 pt-6 text-sm">
          <div className="flex min-w-0 justify-between gap-4">
            <dt className="shrink-0 text-slate-500">Currency</dt>
            <dd className="min-w-0 break-words text-right font-medium text-slate-900">
              INR (₹)
            </dd>
          </div>
          <div className="flex min-w-0 justify-between gap-4">
            <dt className="shrink-0 text-slate-500">Region</dt>
            <dd className="min-w-0 break-words text-right font-medium text-slate-900">
              India
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
