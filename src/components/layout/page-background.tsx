/** Soft gradient mesh + grid — purely decorative */
export function PageBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-slate-100"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-15%,rgba(99,102,241,0.18),transparent_55%)]" />
      <div className="absolute -left-32 -top-32 h-[420px] w-[420px] animate-blob rounded-full bg-indigo-400/25 blur-3xl" />
      <div className="absolute -bottom-40 -right-24 h-[380px] w-[380px] animate-blob-slow rounded-full bg-violet-400/20 blur-3xl [animation-delay:400ms]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.07)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent)] bg-[size:32px_32px]" />
    </div>
  );
}
