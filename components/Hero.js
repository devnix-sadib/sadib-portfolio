import Link from "next/link";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center overflow-hidden px-6 py-24 text-white"
    >
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Main glow */}
        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[420px]
            w-[420px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-blue-500/[0.05]
            blur-[120px]
            animate-pulse
          "
        />

        {/* Floating glow */}
        <div className="hero-orb absolute left-[15%] top-[25%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_25px_#3b82f6]" />

        <div className="hero-orb-delay absolute right-[18%] top-[35%] h-1.5 w-1.5 rounded-full bg-blue-300 shadow-[0_0_20px_#60a5fa]" />

        {/* Decorative lines */}
        <div className="absolute left-[8%] top-1/2 h-px w-24 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

        <div className="absolute right-[8%] top-[30%] h-px w-24 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">

          {/* Left column */}
          <div>

            {/* Small intro */}
            <div className="hero-fade mb-6 flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
              </span>

              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-gray-500">
                Hello, I&apos;m
              </p>
            </div>

            {/* Name */}
            <div className="relative inline-block">

              {/* Decorative circle */}
              <div
                className="
                  pointer-events-none
                  absolute
                  -right-5
                  -top-5
                  h-10
                  w-20
                  rounded-full
                  border
                  border-blue-500/20
                  animate-[spin_8s_linear_infinite]
                "
              />

              {/* Small square */}
              <div
                className="
                  absolute
                  -bottom-2
                  -left-4
                  h-2
                  w-2
                  bg-blue-500 shadow-[0_0_15px_#3b82f6]
                  animate-bounce
                "
              />

              <h1
                className="
                  hero-title
                  text-5xl
                  font-bold
                  leading-[0.95]
                  tracking-[-0.04em]
                  sm:text-7xl
                  lg:text-[5.5rem]
                "
              >
                Mohammed
                <br />

                <span
                  className="
                    text-gray-600
                    transition-colors
                    duration-500
                    hover:text-blue-500
                  "
                >
                  Ullah Sadib
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <div className="hero-fade-delay mt-8">

              <h2 className="text-xl font-medium text-gray-400 sm:text-3xl">
                I build things{" "}
                <span className="text-white">for the web.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                I&apos;m a passionate{" "}
                <span className="font-medium text-gray-300">
                  web developer & student
                </span>{" "}
                focused on creating modern, useful, and interactive digital
                experiences.
              </p>
            </div>

            {/* Buttons */}
            <div className="hero-fade-delay-2 mt-9 flex flex-wrap gap-3">

              <Link
                href="#projects"
                className="
                  group
                  flex
                  items-center
                  gap-4
                  rounded-full
                  bg-white
                  px-6
                  py-3
                  text-sm
                  font-medium
                  text-black
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-blue-500 hover:text-white hover:shadow-[0_10px_40px_rgba(59,130,246,0.2)]
                "
              >
                View My Work

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="#contact"
                className="
                  group
                  flex
                  items-center
                  gap-4
                  rounded-full
                  border
                  border-white/[0.1]
                  bg-white/[0.02]
                  px-6
                  py-3
                  text-sm
                  font-medium
                  text-gray-400
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-blue-500/30
                  hover:bg-blue-500/[0.05]
                  hover:text-white
                "
              >
                Get in Touch

                <span className="text-gray-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-blue-400">
                  ↗
                </span>
              </Link>
            </div>

            {/* Bottom information */}
            <div className="hero-fade-delay-3 mt-16 flex flex-wrap items-center gap-8">

              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-blue-500/50" />

                <span className="text-[9px] uppercase tracking-[0.25em] text-gray-700">
                  Frontend Developer
                </span>
              </div>

              <div className="h-1 w-1 rounded-full bg-gray-700" />

              <span className="text-[9px] uppercase tracking-[0.25em] text-gray-700">
                React · Next.js · JavaScript
              </span>
            </div>
          </div>

          {/* Right column — animated visual */}
          <HeroVisual />

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[8px] uppercase tracking-[0.3em] text-gray-700">
            Scroll
          </span>

          <div className="relative h-10 w-px overflow-hidden bg-white/[0.08]">
            <div className="absolute left-0 top-0 h-3 w-px animate-[heroScrollLine_1.8s_ease-in-out_infinite] bg-blue-500" />
          </div>
        </div>
      </div>
    </section>
  );
}