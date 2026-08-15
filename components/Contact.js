"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "./Reveal";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSent(true);

    setTimeout(() => {
      setSent(false);
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-5 py-24 text-white sm:px-8"
    >
      <div className="relative mx-auto max-w-6xl">

        {/* Header */}
        <Reveal className="mb-14 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />

            <span className="text-[10px] uppercase tracking-[0.35em] text-zinc-500">
              Contact
            </span>

            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
          </div>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s work together
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-zinc-500">
            Have a project or idea in mind? Send me a message and
            let&apos;s create something great together.
          </p>
        </Reveal>

        {/* Main container */}
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">

          {/* Contact Form */}
          <Reveal direction="left" className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">

            {/* Form header */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-white">
                  Send me a message
                </h3>

                <p className="mt-1 text-xs text-zinc-600">
                  I&apos;ll get back to you as soon as possible.
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/[0.05] px-3 py-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />

                <span className="text-[9px] text-green-400">
                  Available
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="space-y-5">

                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-medium text-zinc-400"
                  >
                    Your name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/[0.08] bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-zinc-700 hover:border-white/[0.14] focus:border-blue-500/60 focus:bg-blue-500/[0.02] focus:ring-2 focus:ring-blue-500/10"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium text-zinc-400"
                  >
                    Email address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-white/[0.08] bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-zinc-700 hover:border-white/[0.14] focus:border-blue-500/60 focus:bg-blue-500/[0.02] focus:ring-2 focus:ring-blue-500/10"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-medium text-zinc-400"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    required
                    rows={6}
                    className="w-full resize-none rounded-xl border border-white/[0.08] bg-black/20 px-4 py-3.5 text-sm leading-6 text-white outline-none transition-all duration-300 placeholder:text-zinc-700 hover:border-white/[0.14] focus:border-blue-500/60 focus:bg-blue-500/[0.02] focus:ring-2 focus:ring-blue-500/10"
                  />
                </div>

              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-white px-5 py-3.5 text-sm font-medium text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-500 hover:text-white hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)]"
              >
                {sent ? "Message sent successfully" : "Send message"}

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </form>
          </Reveal>

          {/* Right side */}
<Reveal direction="right" delay={120} className="space-y-6">

  {/* Social Links - TOP */}
  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">

    <div className="mb-5">
      <p className="text-sm font-medium text-white">
        Find me online
      </p>

      <p className="mt-1 text-xs text-zinc-600">
        Connect with me on social platforms.
      </p>
    </div>

    <div className="space-y-3">

      {/* GitHub */}
      <Link
        href="https://github.com/devnix-sadib"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-xl border border-white/[0.07] bg-black/20 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-white/[0.04]"
      >
        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-all duration-300 group-hover:border-blue-500/20 group-hover:text-white">
            <GithubIcon />
          </div>

          <div>
            <p className="text-sm font-medium text-zinc-300">
              GitHub
            </p>

            <p className="mt-0.5 text-[10px] text-zinc-600">
              View my projects
            </p>
          </div>

        </div>

        <span className="text-zinc-700 transition-all duration-300 group-hover:translate-x-1 group-hover:text-blue-400">
          ↗
        </span>
      </Link>


      {/* LinkedIn */}
      <Link
        href="https://www.linkedin.com/in/mohammed-sadib-7b757a341/"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-xl border border-white/[0.07] bg-black/20 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/20 hover:bg-blue-500/[0.025]"
      >
        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-all duration-300 group-hover:border-blue-500/30 group-hover:text-blue-400">
            <LinkedinIcon />
          </div>

          <div>
            <p className="text-sm font-medium text-zinc-300">
              LinkedIn
            </p>

            <p className="mt-0.5 text-[10px] text-zinc-600">
              Connect with me
            </p>
          </div>

        </div>

        <span className="text-zinc-700 transition-all duration-300 group-hover:translate-x-1 group-hover:text-blue-400">
          ↗
        </span>
      </Link>


      {/* X */}
      <Link
        href="https://x.com/Muhammedsadib"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-xl border border-white/[0.07] bg-black/20 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-white/[0.04]"
      >
        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-all duration-300 group-hover:border-blue-500/20 group-hover:text-white">
            <XIcon />
          </div>

          <div>
            <p className="text-sm font-medium text-zinc-300">
              X
            </p>

            <p className="mt-0.5 text-[10px] text-zinc-600">
              Follow me
            </p>
          </div>

        </div>

        <span className="text-zinc-700 transition-all duration-300 group-hover:translate-x-1 group-hover:text-blue-400">
          ↗
        </span>
      </Link>

    </div>
  </div>


  {/* Contact Details - BOTTOM */}
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">

    {/* Email */}
    <Link
      href="mailto:you@example.com"
      className="group flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-all duration-300 hover:border-blue-500/30 hover:bg-blue-500/[0.03]"
    >

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-colors group-hover:text-blue-400">
        <MailIcon />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-zinc-500">
          Email
        </p>

        <p className="mt-1 truncate text-sm text-zinc-300">
          mohammedsadib8@gmail.com
        </p>
      </div>

    </Link>


    {/* Location */}
    <div className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-400">
        <LocationIcon />
      </div>

      <div>
        <p className="text-xs text-zinc-500">
          Location
        </p>

        <p className="mt-1 text-sm text-zinc-300">
          Bangladesh
        </p>
      </div>

    </div>

  </div>

</Reveal>
        </div>

        {/* Bottom */}
        <Reveal className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5">
          <p className="text-[9px] uppercase tracking-[0.25em] text-zinc-700">
            Let&apos;s build something
          </p>

          <p className="text-[9px] text-zinc-700">
            2026
          </p>
        </Reveal>

      </div>
    </section>
  );
}


/* =========================
   Icons
========================= */

function MailIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 6.75A2.25 2.25 0 015.25 4.5h13.5A2.25 2.25 0 0121 6.75v10.5a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 17.25V6.75z"
      />

      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.5 6l8.5 6.25L20.5 6"
      />
    </svg>
  );
}


function LocationIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21s7-6.1 7-11a7 7 0 10-14 0c0 4.9 7 11 7 11z"
      />

      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}


function GithubIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.087.636-1.337-2.22-.252-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.252-.446-1.267.098-2.642 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844a9.56 9.56 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.375.202 2.39.1 2.642.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48A10.001 10.001 0 0022 12C22 6.477 17.523 2 12 2z" />
    </svg>
  );
}


function LinkedinIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.026-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.064 2.064 0 110-4.128 2.064 2.064 0 010 4.128zM7.119 20.452H3.555V9h3.564v11.452z" />
    </svg>
  );
}


function XIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817-5.964 6.817H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}