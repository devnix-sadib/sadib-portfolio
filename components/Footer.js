export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] text-white">
      <div className="mx-auto max-w-6xl px-6 py-8">

        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">

          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] font-mono text-xs text-blue-400">
              S
            </span>

            <div>
              <p className="text-sm font-medium text-zinc-300">
                Sadib
              </p>

              <p className="text-[10px] text-zinc-600">
                Frontend Developer
              </p>
            </div>
          </div>

          {/* Center */}
          <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-700">
            Designed & Built with Code
          </p>

          {/* Copyright */}
          <p className="text-[10px] text-zinc-600">
            © {new Date().getFullYear()} Sadib
          </p>

        </div>

        {/* Bottom line */}
        <div className="mt-7 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-white/[0.06]" />

          <span className="text-[9px] tracking-[0.3em] text-zinc-800">
            2026
          </span>

          <span className="h-px w-8 bg-white/[0.06]" />
        </div>

      </div>
    </footer>
  );
}