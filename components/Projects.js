"use client";

import Link from "next/link";
import { useState } from "react";
import Reveal from "./Reveal";

const projects = [
  {
    number: "01",
    title: "Food Furti",
    description:
      "A modern food ordering platform designed to connect customers with food sellers through a simple and intuitive experience.",
    tag: "Web Application",
    status: "Live",
    link: "https://foodfurti.com",
    technologies: ["React", "Tailwind CSS", "Node.js"],
  },
  {
    number: "02",
    title: "Skyloure",
    description:
      "An elegant e-commerce platform focused on creating a smooth shopping experience for modern fashion products.",
    tag: "E-Commerce",
    status: "Live",
    link: "https://skyloure.pro.bd",
    technologies: ["React", "Tailwind CSS", "API"],
  },
];

export default function Projects() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-6 py-24 text-white"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.025] blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Header */}
        <Reveal className="mb-14">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-blue-500" />

                <span className="text-[10px] uppercase tracking-[0.35em] text-gray-600">
                  Selected Work
                </span>
              </div>

              <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
                Things I{" "}
                <span className="text-gray-600">
                  built.
                </span>
              </h2>
            </div>

            <p className="max-w-xs text-xs leading-5 text-gray-600">
              A collection of projects where ideas turned into real,
              working products.
            </p>
          </div>
        </Reveal>

        {/* Projects */}
        <div className="space-y-5">
          {projects.map((project, index) => {
            const isActive = active === index;

            return (
              <Reveal key={project.title} delay={index * 100}>
                <article
                  onMouseEnter={() => setActive(index)}
                className={`
                  group relative overflow-hidden
                  rounded-3xl border
                  transition-all duration-700
                  ease-[cubic-bezier(.16,1,.3,1)]
                  ${
                    isActive
                      ? "border-white/[0.14] bg-white/[0.035]"
                      : "border-white/[0.07] bg-white/[0.015]"
                  }
                `}
              >
                {/* Project number */}
                <div className="absolute left-6 top-6 z-20">
                  <span
                    className={`
                      font-mono text-[10px]
                      transition-colors duration-500
                      ${
isActive
                          ? "text-blue-400"
                          : "text-gray-700"
                      }
                    `}
                  >
                    {project.number}
                  </span>
                </div>

                <div className="grid min-h-[360px] lg:grid-cols-[1fr_1.1fr]">

                  {/* Left */}
                  <div className="relative flex flex-col justify-between p-8 pt-16 sm:p-10 sm:pt-16">

                    <div>
                      {/* Tag */}
                      <div className="mb-6 flex items-center gap-3">
                        <span className="
                          rounded-full
                          border border-white/[0.08]
                          bg-blue-600/[0.025]
                          px-3 py-1.5
                          text-[9px]
                          uppercase
                          tracking-[0.2em]
                          text-gray-500
                        ">
                          {project.tag}
                        </span>

                        <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-gray-600">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                          {project.status}
                        </span>
                      </div>

                      {/* Title */}
                      <h3
                        className={`
                          text-4xl font-semibold tracking-tight
                          transition-transform duration-700
                          sm:text-5xl
                          ${
                            isActive
                              ? "translate-x-2"
                              : ""
                          }
                        `}
                      >
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="
                        mt-5 max-w-md
                        text-sm leading-6
                        text-gray-500
                      ">
                        {project.description}
                      </p>
                    </div>

                    {/* Bottom */}
                    <div className="mt-10">

                      {/* Technologies */}
                      <div className="mb-7 flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="
                              rounded-lg
                              border border-white/[0.06]
                              bg-black/20
                              px-3 py-1.5
                              text-[9px]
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

                      {/* Link */}
                      <Link
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex
                          items-center gap-3
                          text-xs
                          font-medium
                          text-gray-400
                          transition-colors
                          duration-300
                          hover:text-white
                        "
                      >
                        <span>
                          View live project
                        </span>

                        <span
                          className="
                            flex h-8 w-8
                            items-center justify-center
                            rounded-full
                            border border-white/[0.08]
                            transition-all
                            duration-500
                            group-hover:translate-x-1
                            group-hover:border-blue-500/30
                            group-hover:bg-blue-500/10
                          "
                        >
                          ↗
                        </span>
                      </Link>
                    </div>
                  </div>

                  {/* Right Preview */}
                  <div className="
                    relative
                    min-h-[300px]
                    overflow-hidden
                    border-t border-white/[0.06]
                    bg-[#0C0C0C]
                    lg:border-l lg:border-t-0
                  ">

                    {/* Glow */}
                    <div
                      className={`
                        absolute left-1/2 top-1/2
                        h-40 w-40
                        -translate-x-1/2
                        -translate-y-1/2
                        rounded-full
                        bg-blue-500/[0.07]
                        blur-[80px]
                        transition-all duration-1000
                        ${
                          isActive
                            ? "scale-150 opacity-100"
                            : "scale-100 opacity-40"
                        }
                      `}
                    />

                    {/* Fake Browser */}
                    <div
                      className={`
                        absolute left-[12%] top-[16%]
                        w-[76%]
                        overflow-hidden
                        rounded-xl
                        border border-white/[0.1]
                        bg-[#111]
                        shadow-2xl
                        transition-all duration-700
                        ease-[cubic-bezier(.16,1,.3,1)]
                        ${
                          isActive
                            ? "translate-y-[-8px] rotate-[1deg] scale-[1.03]"
                            : "translate-y-0 rotate-0"
                        }
                      `}
                    >

                      {/* Browser top */}
                      <div className="
                        flex h-8
                        items-center
                        gap-1.5
                        border-b border-white/[0.06]
                        bg-white/[0.02]
                        px-3
                      ">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/10" />

                        <div className="
                          ml-4 h-3 w-32
                          rounded-sm
                          bg-white/[0.04]
                        " />
                      </div>

                      {/* Website preview */}
                      <div className="p-5">

                        <div className="mb-5 flex items-center justify-between">
                          <div className="h-3 w-16 rounded bg-white/[0.08]" />

                          <div className="flex gap-2">
                            <div className="h-2 w-8 rounded bg-white/[0.04]" />
                            <div className="h-2 w-8 rounded bg-white/[0.04]" />
                            <div className="h-2 w-8 rounded bg-blue-500/20" />
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          <div className="h-24 rounded-lg bg-white/[0.035]" />
                          <div className="h-24 rounded-lg bg-blue-500/[0.07]" />
                          <div className="h-24 rounded-lg bg-white/[0.035]" />
                        </div>

                        <div className="mt-4 flex gap-3">
                          <div className="h-2 w-24 rounded bg-white/[0.05]" />
                          <div className="h-2 w-14 rounded bg-white/[0.03]" />
                        </div>

                      </div>
                    </div>

                    {/* Corner label */}
                    <div className="
                      absolute
                      bottom-5
                      right-5
                      font-mono
                      text-[8px]
                      uppercase
                      tracking-[0.25em]
                      text-gray-700
                    ">
                      Project_{project.number}
                    </div>
                  </div>
                </div>

                {/* Active line */}
                <div
                  className={`
                    absolute bottom-0 left-0 h-px
                    bg-blue-500
                    transition-all duration-700
                    ${
                      isActive
                        ? "w-full opacity-70"
                        : "w-0 opacity-0"
                    }
                  `}
                />
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Footer */}
        <Reveal className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5">
          <span className="text-[9px] uppercase tracking-[0.3em] text-gray-700">
            Selected projects
          </span>

          <span className="font-mono text-[10px] text-gray-700">
            {String(projects.length).padStart(2, "0")} projects
          </span>
        </Reveal>
      </div>
    </section>
  );
}