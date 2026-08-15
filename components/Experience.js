"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const experience = [
  {
    number: "01",
    role: "Frontend Developer",
    company: "Food-Furti",
    period: "2026 — Present",
    type: "Web Application",
    points: [
      "Built and developed the frontend experience for the food ordering platform.",
      "Created responsive interfaces and interactive components using React and Tailwind CSS.",
    ],
    technologies: ["React", "Tailwind CSS", "JavaScript"],
  },
  {
    number: "02",
    role: "Frontend Developer",
    company: "Skyloure",
    period: "2026 — Present",
    type: "E-Commerce",
    points: [
      "Developed the frontend experience for an e-commerce platform.",
      "Worked on responsive layouts, product interfaces and reusable UI components.",
    ],
    technologies: ["React", "Tailwind CSS", "API"],
  },
];

export default function Experience() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="experience"
      className="relative overflow-hidden px-6 py-24 text-white"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.025] blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Header */}
        <Reveal className="mb-16">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-blue-500" />

                <span className="text-[10px] uppercase tracking-[0.35em] text-gray-600">
                  Career
                </span>
              </div>

              <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
                Where I&apos;ve{" "}
                <span className="text-gray-600">
                  worked.
                </span>
              </h2>
            </div>

            <p className="max-w-xs text-xs leading-5 text-gray-600">
              A timeline of the projects and teams I&apos;ve worked with.
            </p>
          </div>
        </Reveal>

        {/* Timeline */}
        <div className="relative">

          {/* Main timeline */}
          <div className="
            absolute left-[18px] top-0
            h-full w-px
            bg-white/[0.07]
            sm:left-1/2
            sm:-translate-x-1/2
          " />

          {experience.map((job, index) => {
            const isActive = active === index;

            return (
              <Reveal
                as="article"
                key={job.number}
                onMouseEnter={() => setActive(index)}
                delay={index * 150}
                className={`
                  relative mb-12 last:mb-0
                  pl-12
                  sm:w-1/2
                  sm:pl-0
                  ${
                    index % 2 === 0
                      ? "sm:pr-12"
                      : "sm:ml-auto sm:pl-12"
                  }
                `}
              >

                {/* Timeline dot */}
                <div
                  className={`
                    absolute left-[10px] top-8
                    flex h-[17px] w-[17px]
                    items-center justify-center
                    rounded-full
                    border
                    bg-[#0A0A0A]
                    transition-all duration-700
                    sm:left-auto
                    ${
                      index % 2 === 0
                        ? "sm:-right-[8px]"
                        : "sm:-left-[8px]"
                    }
                    ${
                      isActive
                        ? "scale-125 border-blue-500"
                        : "border-white/[0.12]"
                    }
                  `}
                >
                  <span
                    className={`
                      h-1.5 w-1.5 rounded-full
                      bg-blue-500
                      transition-all duration-500
                      ${
                        isActive
                          ? "scale-100 opacity-100"
                          : "scale-75 opacity-30"
                      }
                    `}
                  />
                </div>

                {/* Card */}
                <div
                  className={`
                    group relative overflow-hidden
                    rounded-2xl
                    border
                    p-6
                    transition-all duration-700
                    ease-[cubic-bezier(.16,1,.3,1)]
                    ${
                      isActive
                        ? "translate-y-[-4px] border-white/[0.14] bg-white/[0.035]"
                        : "border-white/[0.07] bg-white/[0.015]"
                    }
                  `}
                >

                  {/* Top */}
                  <div className="mb-7 flex items-start justify-between gap-4">

                    <div>
                      <span
                        className={`
                          font-mono text-[9px]
                          transition-colors duration-500
                          ${
isActive
                              ? "text-blue-400"
                              : "text-gray-700"
                          }
                        `}
                      >
                        {job.number}
                      </span>

                      <h3 className="mt-3 text-xl font-semibold tracking-tight">
                        {job.role}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {job.company}
                      </p>
                    </div>

                    {/* Period */}
                    <span className="
                      whitespace-nowrap
                      rounded-full
                      border border-white/[0.07]
                      bg-white/[0.02]
                      px-3 py-1.5
                      text-[9px]
                      text-gray-600
                    ">
                      {job.period}
                    </span>
                  </div>

                  {/* Type */}
                  <div className="mb-5">
                    <span className="
                      text-[9px]
                      uppercase
                      tracking-[0.25em]
                      text-gray-700
                    ">
                      {job.type}
                    </span>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-3">
                    {job.points.map((point, pointIndex) => (
                      <li
                        key={point}
                        className={`
                          flex gap-3
                          text-sm leading-6
                          text-gray-500
                          transition-all duration-500
                          ${
                            isActive
                              ? "translate-x-1 text-gray-400"
                              : ""
                          }
                        `}
                      >
                        <span
                          className={`
                            mt-[9px]
                            h-1 w-1 shrink-0
                            rounded-full
                            bg-blue-500
                            transition-all duration-500
                            ${
                              isActive
                                ? "scale-125 opacity-100"
                                : "opacity-30"
                            }
                          `}
                        />

                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {job.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="
                          rounded-lg
                          border border-white/[0.06]
                          bg-black/20
                          px-2.5 py-1.5
                          text-[8px]
                          uppercase
                          tracking-[0.1em]
                          text-gray-600
                          transition-colors
                          duration-300
                          group-hover:text-gray-400
                        "
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Active bottom line */}
                  <div
                    className={`
                      absolute bottom-0 left-0
                      h-px bg-blue-500
                      transition-all duration-700
                      ${
                        isActive
                          ? "w-full opacity-70"
                          : "w-0 opacity-0"
                      }
                    `}
                  />

                  {/* Corner number */}
                  <div className="
                    pointer-events-none
                    absolute bottom-5 right-6
                    font-mono text-[32px]
                    font-bold
                    text-white/[0.025]
                  ">
                    {job.number}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Footer */}
        <Reveal className="mt-14 flex items-center justify-between border-t border-white/[0.06] pt-5">
          <span className="text-[9px] uppercase tracking-[0.3em] text-gray-700">
            Experience timeline
          </span>

          <span className="font-mono text-[10px] text-gray-700">
            {String(experience.length).padStart(2, "0")} positions
          </span>
        </Reveal>
      </div>
    </section>
  );
}