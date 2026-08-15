"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";

const skills = [
  {
    name: "JavaScript",
    logo: "https://cdn.simpleicons.org/javascript/F7DF1E",
  },
  {
    name: "React",
    logo: "https://cdn.simpleicons.org/react/61DAFB",
  },
  {
    name: "Next.js",
    logo: "https://cdn.simpleicons.org/nextdotjs/FFFFFF",
  },
  {
    name: "TypeScript",
    logo: "https://cdn.simpleicons.org/typescript/3178C6",
  },
  {
    name: "Tailwind",
    logo: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
  },
  {
    name: "Node.js",
    logo: "https://cdn.simpleicons.org/nodedotjs/5FA04E",
  },
  {
    name: "Git",
    logo: "https://cdn.simpleicons.org/git/F05032",
  },
  {
    name: "GitHub",
    logo: "https://cdn.simpleicons.org/github/FFFFFF",
  },
];

export default function Skills() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame;

    const animate = () => {
      setProgress((prev) => (prev + 0.15) % 100);
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <Reveal className="mb-16">
          <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-gray-600">
            01 — Expertise
          </p>

          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            Things I{" "}
            <span className="text-gray-600">
              build with.
            </span>
          </h2>
        </Reveal>

        {/* Skill system */}
        <Reveal direction="zoom" className="relative h-[500px] overflow-hidden rounded-[2rem] border border-white/[0.07] bg-[#0D0D0D]">

          {/* Top label */}
          <div className="absolute left-7 top-7 z-20 flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />

            <span className="text-[9px] uppercase tracking-[0.3em] text-gray-600">
              Interactive stack
            </span>
          </div>

          {/* Center */}
          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">

            <div className="
              relative flex h-36 w-36
              items-center justify-center
              rounded-full
              border border-white/[0.08]
              bg-[#0A0A0A]
            ">

              {/* Ring */}
              <div className="
                absolute inset-[-14px]
                rounded-full
                border border-dashed
                border-white/[0.05]
                animate-[spin_20s_linear_infinite]
              " />

              <div className="text-center">
                <p className="font-mono text-2xl font-semibold">
                  {"</>"}
                </p>

                <p className="
                  mt-2 text-[8px]
                  uppercase tracking-[0.35em]
                  text-gray-600
                ">
                  Developer
                </p>
              </div>
            </div>

          </div>

          {/* Path */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 1000 500"
            preserveAspectRatio="none"
          >
            <path
              d="
                M 40 250
                C 200 70,
                  300 70,
                  500 250
                C 700 430,
                  800 430,
                  960 250
              "
              fill="none"
              stroke="white"
              strokeOpacity="0.05"
              strokeWidth="1"
            />

            <path
              d="
                M 40 250
                C 200 70,
                  300 70,
                  500 250
                C 700 430,
                  800 430,
                  960 250
              "
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="3 12"
            />
          </svg>

          {/* Moving skills */}
          {skills.map((skill, index) => {

            const offset =
              (progress + index * 12.5) % 100;

            const angle =
              (offset / 100) * Math.PI * 2;

            const radiusX = 390;
            const radiusY = 170;

            const x =
              50 +
              Math.cos(angle) * (radiusX / 10);

            const y =
              50 +
              Math.sin(angle) * (radiusY / 10);

            return (
              <button
                key={skill.name}
                onMouseEnter={() => setActive(index)}
                className={`
                  absolute z-30
                  flex items-center gap-2
                  rounded-full
                  border
                  px-3 py-2
                  text-xs
                  transition-all
                  duration-500
                  ${
                    active === index
                      ? "scale-110 border-blue-500/40 bg-blue-500/[0.08] text-white"
                      : "border-white/[0.07] bg-[#111]/90 text-gray-500"
                  }
                `}
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <img
                  src={skill.logo}
                  alt={skill.name}
                  className="h-4 w-4 object-contain"
                  draggable="false"
                />

                <span>{skill.name}</span>
              </button>
            );
          })}

          {/* Bottom info */}
          <div className="
            absolute bottom-7 left-7 right-7
            flex items-end justify-between
          ">
            <div>
              <p className="text-[8px] uppercase tracking-[0.3em] text-gray-700">
                Currently focused
              </p>

              <p className="mt-2 text-sm text-gray-400">
                {skills[active].name}
              </p>
            </div>

            <div className="font-mono text-[10px] text-gray-700">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(skills.length).padStart(2, "0")}
            </div>
          </div>
        </Reveal>

        {/* Footer */}
        <Reveal className="mt-7 flex items-center gap-3">
          <span className="h-px w-8 bg-blue-500/[0.08]" />

          <span className="text-[9px] uppercase tracking-[0.3em] text-gray-700">
            Learning never stops
          </span>
        </Reveal>
      </div>
    </section>
  );
}