"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const audiences = [
  {
    iconSrc: "/images/icons/icon-api-box.png",
    iconAlt: "API Reseller Integration",
    title: "SMM Resellers & Agencies",
    description:
      "Connect via our high-speed REST API, automate bulk client campaigns, and unlock wholesale rates starting at $0.01/1K so your agency keeps healthy profit margins.",
    glow: "br" as const,
  },
  {
    iconSrc: "/images/icons/icon-order-box.png",
    iconAlt: "Bulk Order Management",
    title: "Creators & Influencers",
    description:
      "Build immediate social proof across YouTube, Instagram, TikTok, and Facebook with steady high-retention engagement that helps new content reach wider audiences.",
    glow: "bl" as const,
  },
  {
    iconSrc: "/images/icons/icon-global.png",
    iconAlt: "Global Brand Reach",
    title: "Brands & Online Businesses",
    description:
      "Launch product drops, strengthen brand authority, and drive consistent cross-platform visibility from a single dashboard without burning ad budgets.",
    glow: "br" as const,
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

export default function WhoCanBenefit() {
  return (
    <section
      id="who-can-benefit"
      className="relative flex flex-col justify-center overflow-hidden bg-[#060504] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      {/* Subtle Right Ambient Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 h-[380px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,119,46,0.22)_0%,rgba(160,72,20,0.08)_48%,transparent_75%)] blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-full border border-[#5f432e]/70 bg-[#1f1610]/90 px-4 py-1 text-[11px] font-medium text-[#d4c4b5]">
            Who Can Benefit
          </span>

          <h2 className="mt-4 font-mono text-xl font-bold leading-[1.35] tracking-tight text-white sm:text-2xl lg:text-[26px]">
            Who Can Benefit From{" "}
            <span className="text-[#e8772e]">Our SMM Panel?</span>
          </h2>

          <p className="mx-auto mt-3 max-w-[600px] text-[12.5px] leading-[1.65] text-[#b5aca3] sm:text-[13.5px]">
            Whether you manage hundreds of client accounts or grow your own
            personal brand, Inforisen scales smoothly to fit your workflow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {audiences.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: "easeOut",
              }}
              className="group relative overflow-hidden rounded-2xl border border-[#f58232]/25 bg-[#131110]/95 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#f58232]/65 hover:shadow-[0_14px_34px_-10px_rgba(232,119,46,0.28)] sm:p-7"
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 opacity-80 transition-opacity duration-300 group-hover:opacity-100 ${
                  item.glow === "br"
                    ? "bg-[radial-gradient(ellipse_at_bottom_right,rgba(232,119,46,0.26)_0%,rgba(232,119,46,0.06)_42%,transparent_72%)]"
                    : "bg-[radial-gradient(ellipse_at_bottom_left,rgba(232,119,46,0.26)_0%,rgba(232,119,46,0.06)_42%,transparent_72%)]"
                }`}
              />

              <div className="relative z-10">
                <div className="mb-4 h-12 w-12 transition-transform duration-300 group-hover:scale-110">
                  <Image
                    src={item.iconSrc}
                    alt={item.iconAlt}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-xl object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.5)]"
                  />
                </div>
                <h3 className="text-[16px] font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.65] text-[#b5aca3]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
