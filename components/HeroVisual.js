"use client";

import { useEffect, useState } from "react";

const codeLines = [
  { text: "const developer = {", indent: 0, color: "text-blue-400" },
  { text: "name: 'Mohammed Ullah Sadib',", indent: 1, color: "text-green-400" },
  { text: "role: 'Web Developer',", indent: 1, color: "text-green-400" },
  { text: "focus: ['React', 'Next.js', 'TypeScript'],", indent: 1, color: "text-amber-400" },
  { text: "design: ['Focused', 'Interactive', 'Polished'],", indent: 1, color: "text-amber-400" },
  { text: "available: true,", indent: 1, color: "text-purple-400" },
  { text: "};", indent: 0, color: "text-blue-400" },
  { text: "", indent: 0, color: "" },
  { text: "developer.ship('amazing', 'products');", indent: 0, color: "text-cyan-400" },
];

const badges = [
  {
    label: "React",
    position: "left-[-18px] top-10",
    className: "hero-badge",
    delay: "0ms",
  },
  {
    label: "Next.js",
    position: "right-[-14px] top-16",
    className: "hero-badge-2",
    delay: "250ms",
  },
  {
    label: "TypeScript",
    position: "left-[-10px] bottom-14",
    className: "hero-badge-3",
    delay: "450ms",
  },
  {
    label: "Tailwind",
    position: "right-[-6px] bottom-20",
    className: "hero-badge",
    delay: "650ms",
  },
];

export default function HeroVisual() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const revealLines = (index) => {
      if (cancelled) return;

      setVisibleLines(index + 1);

      if (index < codeLines.length - 1) {
        setTimeout(() => revealLines(index + 1), 180);
      }
    };

    const timer = setTimeout(() => revealLines(0), 500);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const total =
      codeLines[codeLines.length - 1]?.text.length ?? 0;

    if (typed >= total) return;

    const timer = setTimeout(() => {
      setTyped((value) => value + 1);
    }, 35);

    return () => clearTimeout(timer);
  }, [typed]);

  return (
    <div className="relative mx-auto hidden w-full max-w-md lg:block">
      {/* Spinning decorative ring */}
      <div
        className="pointer-events-none absolute -inset-10 rounded-full border border-white/[0.05]"
        style={{ animation: "heroRingSpin 24s linear infinite" }}
      />
      <div
        className="pointer-events-none absolute -inset-4 rounded-full border border-dashed border-blue-500/15"
        style={{ animation: "heroRingSpin 18s linear infinite reverse" }}
      />

      {/* Glow behind card */}
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.08] blur-[90px]" />

      {/* Code card */}
      <div className="hero-card relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D0D0D] shadow-2xl shadow-blue-950/40">
        {/* Window top bar */}
        <div className="relative flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />

          <span className="ml-3 flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-gray-600">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" />
            developer.ts
          </span>
        </div>

        {/* Code body */}
        <div className="relative space-y-1.5 p-5 font-mono text-[12px] sm:text-[13px]">
          {codeLines.map((line, index) => {
            const isShown = index < visibleLines;
            const isLast = index === codeLines.length - 1;

            return (
              <div key={index} className="flex gap-4">
                <span className="select-none w-4 text-right text-gray-800">
                  {index + 1}
                </span>

                <pre className="leading-6">
                  {isShown ? (
                    <>
                      <span className="text-gray-600">{"  ".repeat(line.indent)}</span>
                      <span className={line.color || "text-gray-400"}>
                        {!isLast
                          ? line.text
                          : line.text.slice(0, typed)}
                      </span>

                      {!isLast ? (
                        <span className="text-gray-700">_</span>
                      ) : (
                        <span className="hero-caret ml-0.5 inline-block h-3.5 w-[7px] translate-y-[2px] bg-blue-400" />
                      )}
                    </>
                  ) : (
                    <span className="text-gray-700">{"  ".repeat(line.indent)}...</span>
                  )}
                </pre>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating badges */}
      {badges.map((badge) => (
        <div
          key={badge.label}
          className={`${badge.className} ${badge.position} absolute rounded-full border border-white/[0.09] bg-[#111]/95 px-3.5 py-2 text-[11px] font-medium text-gray-300 shadow-xl shadow-black/30`}
          style={{ transitionDelay: badge.delay, animationDelay: badge.delay }}
        >
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
          {badge.label}
        </div>
      ))}

      {/* Corner label */}
      <div className="mt-5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.25em] text-gray-700">
        <span>~/developer</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-green-400" />
          01
        </span>
      </div>
    </div>
  );
}