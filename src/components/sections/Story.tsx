"use client";

import React from "react";
import { motion } from "framer-motion";

const milestones = [
  {
    year: "2021",
    title: "Built for Wholesale Resellers",
    description:
      "Inforisen launched with a clear mission: eliminate bloated middleman markups and offer clean, direct-provider SMM pricing.",
    side: "left" as const,
  },
  {
    year: "2022",
    title: "High-Speed REST API & Child Panels",
    description:
      "Rolled out automated API routing and white-label child panel infrastructure, powering hundreds of independent agencies.",
    side: "right" as const,
  },
  {
    year: "2024",
    title: "1M+ Orders & Local Payment Gateways",
    description:
      "Integrated Pay Station, EPS, bKash, Nagad, and global card gateways while surpassing one million successfully delivered orders.",
    side: "left" as const,
  },
  {
    year: "2026",
    title: "Global #1 SMM Growth Ecosystem",
    description:
      "Now serving 13,500+ active users across 30+ countries with 4,562+ services and 2.4M+ completed orders.",
    side: "right" as const,
  },
];

const regionBadges = [
  { code: "US", label: "USA", colors: "from-[#3b82f6] to-[#ef4444]" },
  { code: "BD", label: "BD", colors: "from-[#006a4e] to-[#f42a41]" },
  { code: "IN", label: "IND", colors: "from-[#f97316] to-[#16a34a]" },
  { code: "GB", label: "UK", colors: "from-[#1d4ed8] to-[#dc2626]" },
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

export default function Story() {
  return (
    <section
      id="story"
      className="relative flex flex-col justify-center overflow-hidden bg-[#060504] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      {/* Warm Upper Ambient Glow matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[340px] bg-[radial-gradient(ellipse_at_top,rgba(232,119,46,0.2)_0%,rgba(140,65,20,0.06)_50%,transparent_75%)]"
      />

      <div className="relative mx-auto w-full max-w-[960px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-full border border-[#5f432e]/70 bg-[#1f1610]/90 px-4 py-1 text-[11px] font-medium text-[#d4c4b5]">
            Our Story
          </span>

          <h2 className="mt-4 font-mono text-xl font-bold leading-[1.35] tracking-tight text-white sm:text-2xl lg:text-[26px]">
            The Journey Behind{" "}
            <span className="text-[#e8772e]">Inforisen</span>
          </h2>
        </motion.div>

        {/* Center Glowing Vertical Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#f58232] via-[#e8772e]/50 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8 md:space-y-10">
            {milestones.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative flex flex-col md:flex-row ${
                  item.side === "left" ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Glowing Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-6 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[#ffa25c] bg-[#f58232] shadow-[0_0_16px_rgba(245,130,50,0.9)] md:left-1/2"
                />

                <div
                  className={`pl-10 md:w-[46%] md:pl-0 ${
                    item.side === "left" ? "md:pr-6" : "md:pl-6"
                  }`}
                >
                  <div className="rounded-2xl border border-[#f58232]/25 bg-[#131110]/95 p-5 transition-all duration-300 hover:border-[#f58232]/60 sm:p-6">
                    <span className="inline-block rounded-md bg-[#f58232]/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#f58232]">
                      {item.year}
                    </span>
                    <h3 className="mt-2.5 text-[15.5px] font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.65] text-[#b5aca3]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Compact Global Regions Card matching Figma */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mx-auto mt-12 max-w-md rounded-2xl border border-[#f58232]/25 bg-[#12100e]/95 px-6 py-4 text-center"
        >
          <p className="text-[11.5px] font-medium text-[#b5aca3]">
            Trusted by Resellers &amp; Brands Worldwide
          </p>
          <div className="mt-3 flex items-center justify-center gap-3">
            {regionBadges.map((r) => (
              <span
                key={r.code}
                className={`inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r ${r.colors} px-3 py-1 text-[11px] font-bold text-white shadow-md`}
              >
                {r.label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
