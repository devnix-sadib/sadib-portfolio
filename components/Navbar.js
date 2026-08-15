"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import dp from "@/public/Images/dp.png";

const navLinks = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Contact",
];

export default function Navbar() {
  const [live, setLive] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const timer = setTimeout(() => setLive(true), 50);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.toLowerCase()))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/20 bg-white/70 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/70">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="#home"
          className="group flex items-center gap-3 transition-transform duration-300 hover:scale-105"
        >
          <Image
            src={dp}
            alt="DevNix Sadib"
            width={48}
            height={40}
            className="rounded-full border-2 border-blue-500 object-cover p-1 shadow-lg shadow-blue-500/30 transition-all duration-300 group-hover:shadow-blue-500/60"
          />

          <div className="leading-none">
            <h1 className="text-lg font-bold">
              <span className="text-blue-500">DevNix</span>{" "}
              <span className="text-amber-400">Sadib</span>
            </h1>

            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Web Developer
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <ul className={`hidden items-center gap-2 md:flex ${live ? "nav-live" : ""}`}>
          {navLinks.map((link, index) => {
            const isActive = active.toLowerCase() === link.toLowerCase();

            return (
              <li
                key={link}
                className="nav-item"
                style={{ transitionDelay: `${150 + index * 70}ms` }}
              >
                <Link
                  href={`#${link.toLowerCase()}`}
                  className={`
                    relative
                    block
                    rounded-lg
                    px-4
                    py-2.5
                    text-[13px]
                    font-medium
                    transition-all
                    duration-300
                    hover:bg-black/[0.04]
                    hover:text-blue-500
                    dark:hover:bg-white/[0.04]
                    dark:hover:text-white
                    ${isActive ? "nav-active" : ""}
                  `}
                >
                  <span className="nav-label block text-zinc-600 transition-colors duration-300 dark:text-zinc-400">
                    {link}
                  </span>

                  {/* Animated underline */}
                  <span
                    className="
                      nav-underline
                      absolute
                      bottom-1
                      left-1/2
                      h-px
                      w-5
-translate-x-1/2
                      bg-blue-500
                      shadow-[0_0_8px_#3b82f6]
                    "
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <Link
          href="#contact"
          className="
            nav-cta
            rounded-full
            bg-blue-600    px-6    py-2.5
            text-sm
            font-semibold
            text-white    shadow-lg
            shadow-blue-600/30
            transition-all
            duration-300
            hover:-translate-y-1
            hover:bg-blue-700
            hover:shadow-blue-500/50
          "
          style={{ transitionDelay: "600ms" }}
        >
          Let&apos;s Talk
        </Link>
      </nav>
    </header>
  );
}