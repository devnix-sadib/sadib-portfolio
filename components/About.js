import Image from "next/image";
import dp from "@/public/Images/dp.png";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-24 text-white"
    >
      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Heading */}
        <Reveal className="mb-14">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-blue-500" />

            <span className="text-[10px] uppercase tracking-[0.35em] text-gray-600">
              About Me
            </span>
          </div>

          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            A developer who
            <br />
            <span className="text-gray-600">loves building things.</span>
          </h2>
        </Reveal>

        {/* Main Card */}
        <Reveal
          direction="zoom"
          className="grid overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.015] lg:grid-cols-[0.8fr_1.2fr]"
        >

          {/* Profile */}
          <div className="relative flex flex-col items-center justify-center border-b border-white/[0.07] p-10 lg:border-b-0 lg:border-r">
            
            {/* Image */}
            <div className="relative">
              <div className="absolute -inset-3 rounded-full border border-blue-500/10" />

              <Image
                src={dp}
                alt="DevNix Sadib"
                width={180}
                height={180}
                className="
                  relative
                  rounded-full
                  border
                  border-blue-500/30
                  object-cover
                  p-1
                  shadow-[0_0_50px_rgba(59,130,246,0.12)]
                "
              />
            </div>

            <h3 className="mt-7 text-xl font-semibold">
              DevNix Sadib
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Web Developer
            </p>

            {/* Status */}
            <div className="mt-6 flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.02] px-4 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                Available
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 sm:p-10">

            <p className="max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              I’m a passionate web developer and student who enjoys turning
              ideas into modern, interactive, and user-friendly web
              experiences.
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
              I work mainly with modern frontend technologies and enjoy
              learning new tools, solving problems, and building projects
              that are useful in the real world.
            </p>

            {/* Info */}
            <div className="mt-10 grid gap-3 sm:grid-cols-2">

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-5">
                <p className="text-[9px] uppercase tracking-[0.25em] text-gray-700">
                  Focus
                </p>

                <p className="mt-2 text-sm text-gray-400">
                  Web Development
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-5">
                <p className="text-[9px] uppercase tracking-[0.25em] text-gray-700">
                  Currently
                </p>

                <p className="mt-2 text-sm text-gray-400">
                  Learning & Building
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-5">
                <p className="text-[9px] uppercase tracking-[0.25em] text-gray-700">
                  Stack
                </p>

                <p className="mt-2 text-sm text-gray-400">
                  React · Next.js · JavaScript
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-5">
                <p className="text-[9px] uppercase tracking-[0.25em] text-gray-700">
                  Goal
                </p>

                <p className="mt-2 text-sm text-gray-400">
                  Build meaningful products
                </p>
              </div>

            </div>

          </div>
        </Reveal>

        {/* Bottom line */}
        <Reveal className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5">
          <span className="text-[9px] uppercase tracking-[0.3em] text-gray-700">
            About / DevNix
          </span>

          <span className="font-mono text-[10px] text-gray-700">
            01
          </span>
        </Reveal>

      </div>
    </section>
  );
}