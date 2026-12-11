"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const trustPlatforms = [
  {
    name: "Google Reviews",
    rating: "4.9 / 5.0",
    reviews: "1,420+ Verified Reviews",
    accent: "text-[#fbbf24]",
    starBg: "bg-[#fbbf24]/15 border-[#fbbf24]/35 text-[#fbbf24]",
  },
  {
    name: "Trustpilot",
    rating: "4.9 / 5.0",
    reviews: "2,180+ Verified Reviews",
    accent: "text-[#00b67a]",
    starBg: "bg-[#00b67a]/15 border-[#00b67a]/35 text-[#00b67a]",
  },
  {
    name: "Sitejabber",
    rating: "4.8 / 5.0",
    reviews: "960+ Verified Reviews",
    accent: "text-[#38bdf8]",
    starBg: "bg-[#38bdf8]/15 border-[#38bdf8]/35 text-[#38bdf8]",
  },
];

function HeaderSparkles() {
  return (
    <div
      aria-hidden="true"
      className="mb-3 flex items-center justify-center gap-2 text-[#d4c4b5]/80"
    >
      <span className="h-1 w-1 rounded-full bg-current opacity-60" />
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-2.5 w-2.5">
        <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
      </svg>
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-white">
        <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
      </svg>
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-2.5 w-2.5">
        <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
      </svg>
      <span className="h-1 w-1 rounded-full bg-current opacity-60" />
    </div>
  );
}

export default function TrustedBy() {
  return (
    <section
      id="trusted-by"
      className="relative flex flex-col justify-center overflow-hidden border-y border-white/[0.06] bg-[#090706] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      {/* Atmospheric Radial Spotlight Beams matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(232,119,46,0.22)_0%,rgba(120,58,18,0.08)_45%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[conic-gradient(from_180deg_at_50%_0%,transparent_0deg,rgba(255,180,120,0.08)_22deg,transparent_45deg,rgba(232,119,46,0.07)_68deg,transparent_95deg)]"
      />

      <div className="relative mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-full border border-[#5f432e]/70 bg-[#1f1610]/90 px-4 py-1 text-[11px] font-medium text-[#d4c4b5]">
            Trusted Worldwide
          </span>

          <h2 className="mt-4 font-mono text-xl font-bold leading-[1.35] tracking-tight text-white sm:text-2xl lg:text-[26px]">
            Trusted by{" "}
            <span className="text-[#e8772e]">13,500+ Marketers</span> &amp;
            Top Review Platforms
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {trustPlatforms.map((platform, idx) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: "easeOut" }}
              className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.1] bg-[#120f0d]/85 px-6 py-7 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#f58232]/50"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border ${platform.starBg}`}
                >
                  <Star className="h-4 w-4 fill-current" />
                </span>
                <span className="text-lg font-bold tracking-tight text-white">
                  {platform.name}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 fill-current ${platform.accent}`}
                  />
                ))}
                <span className="ml-1.5 text-xs font-semibold text-white">
                  {platform.rating}
                </span>
              </div>

              <p className="mt-1.5 text-[11.5px] text-[#b5aca3]">
                {platform.reviews}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
