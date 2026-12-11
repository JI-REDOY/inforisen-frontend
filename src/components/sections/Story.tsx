"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const regions = [
  {
    title: "Best SMM Panel in the USA",
    description:
      "YouTube dominates social media growth in the US market. Covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
    side: "left" as const,
  },
  {
    title: "Best SMM Panel in India",
    description:
      "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    side: "right" as const,
  },
  {
    title: "Best SMM Panel in Bangladesh",
    description:
      "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
    side: "left" as const,
  },
  {
    title: "Best SMM Panel in the UK",
    description:
      "Facebook remains the dominant platform for UK businesses and brands. Provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
    side: "right" as const,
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

export default function Story() {
  return (
    <section
      id="story"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-68px)] lg:py-20 scroll-mt-[68px]"
    >
      {/* Subtle Warm Top-Left & Bottom-Right Glows matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-24 h-[420px] w-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(195,95,30,0.24)_0%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -bottom-24 h-[420px] w-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(195,95,30,0.24)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[960px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
            SMM Panel Provider
          </span>

          <h2 className="mt-3.5 font-mono text-[20px] font-medium leading-[1.35] tracking-tight text-white sm:text-[23px] lg:text-[25px]">
            Best SMM Panel Provider{" "}
            <span className="text-[#e8772e]">By Countries</span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-[470px] text-[11px] leading-[1.65] text-[#b5aca3] sm:text-[12px]">
            The best SMM panel provider by country varies based on specific
            needs and preferences, but several stand out in key regions
          </p>
        </motion.div>

        {/* Staggered 4-Country Timeline matching Figma */}
        <div className="relative">
          {/* Center Vertical Golden-Orange Line (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-16 bottom-16 hidden w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#f58232] via-[#fde68a]/80 to-[#f58232] md:block"
          />

          <div className="space-y-6 md:space-y-0">
            {regions.map((item, idx) => {
              const isLeft = item.side === "left";
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  } ${idx > 0 ? "md:-mt-6" : ""}`}
                >
                  {/* Center Glowing Dot & Dotted Horizontal Connector */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center md:flex"
                  >
                    {isLeft && (
                      <span className="mr-1.5 w-10 border-t border-dashed border-[#f5c784]/60" />
                    )}
                    <span className="h-3.5 w-3.5 rounded-full bg-[#f58232] shadow-[0_0_14px_rgba(245,130,50,0.9)]" />
                    {!isLeft && (
                      <span className="ml-1.5 w-10 border-t border-dashed border-[#f5c784]/60" />
                    )}
                  </div>

                  {/* Outer Glowing Bracket Wrapper + Inner Dark Card */}
                  <div
                    className={`w-full md:w-[44%] ${
                      isLeft
                        ? "md:rounded-r-2xl md:border-y-2 md:border-r-2 md:border-[#f0aa66]/75 md:p-3 md:pl-0"
                        : "md:rounded-l-2xl md:border-y-2 md:border-l-2 md:border-[#f0aa66]/75 md:p-3 md:pr-0"
                    }`}
                  >
                    <div className="rounded-xl border border-[#7c4d2d]/55 bg-[#12100f]/95 px-6 py-5 transition-all duration-300 hover:border-[#f08336]/75">
                      <h3 className="text-[14.5px] font-semibold tracking-tight text-[#e8772e] sm:text-[15.5px]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[11px] leading-[1.68] text-[#c7c0ba] sm:text-[11.5px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Flags Box with Exact Figma PNG */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mx-auto mt-14 max-w-[540px] rounded-xl border border-white/[0.08] bg-[#161412]/95 px-6 py-5"
        >
          <Image
            src="/images/countries-flags.png"
            alt="SMM Panel services tailored for UK, USA, India, and Bangladesh"
            width={1024}
            height={212}
            sizes="(max-width: 640px) 92vw, 500px"
            className="mx-auto h-auto w-full select-none object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
}
