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
        className="pointer-events-none absolute -left-32 -top-20 h-[480px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(185,92,28,0.28)_0%,rgba(120,52,14,0.1)_48%,transparent_75%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-20 h-[480px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(185,92,28,0.28)_0%,rgba(120,52,14,0.1)_48%,transparent_75%)] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1040px] px-4 sm:px-6 lg:px-8">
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
          {/* Center Vertical Golden-Orange Line spanning exactly Dot 1 center to Dot 4 center (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 hidden w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#f0873c] via-[#f3d9a8] via-45% to-[#df732d] md:block md:top-[112px] md:bottom-[112px] lg:top-[100px] lg:bottom-[100px]"
          />

          <div className="space-y-6 md:space-y-0">
            {regions.map((item, idx) => {
              const isLeft = item.side === "left";
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex flex-col md:h-[224px] md:flex-row md:items-center lg:h-[200px] ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  } ${idx > 0 ? "md:-mt-[60px] lg:-mt-[56px]" : ""}`}
                >
                  {/* Center Glowing Dot sits directly ON the vertical center line */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f57e2e] shadow-[0_0_14px_rgba(245,126,46,0.85)] md:block"
                  />

                  {/* Dotted Horizontal Connector + Tiny Arrowhead pointing from Center Dot to Card Bracket */}
                  {isLeft ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[44.5%] right-[calc(50%+10px)] top-1/2 z-10 hidden -translate-y-1/2 items-center pl-1 md:flex"
                    >
                      <svg
                        viewBox="0 0 6 8"
                        fill="currentColor"
                        className="h-2 w-1.5 shrink-0 text-[#d8cfc7]/80"
                      >
                        <path d="M5.5 0.5L0.5 4L5.5 7.5V0.5Z" />
                      </svg>
                      <span className="h-0 flex-1 border-t border-dotted border-[#d8cfc7]/55" />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[calc(50%+10px)] right-[44.5%] top-1/2 z-10 hidden -translate-y-1/2 items-center pr-1 md:flex"
                    >
                      <span className="h-0 flex-1 border-t border-dotted border-[#d8cfc7]/55" />
                      <svg
                        viewBox="0 0 6 8"
                        fill="currentColor"
                        className="h-2 w-1.5 shrink-0 text-[#d8cfc7]/80"
                      >
                        <path d="M0.5 0.5L5.5 4L0.5 7.5V0.5Z" />
                      </svg>
                    </div>
                  )}

                  {/* Outer Fading C-Bracket Wrapper + Inner Dark Card */}
                  <div
                    className={`relative w-full md:h-full md:w-[44.5%] ${
                      isLeft ? "md:py-3 md:pr-3" : "md:py-3 md:pl-3"
                    }`}
                  >
                    {/* Fading Glowing C-Bracket wrapping only the inner side & fading outward */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-y-0 hidden w-[140px] md:block ${
                        isLeft
                          ? "right-0 rounded-r-[18px] border-y-[2.5px] border-r-[2.5px] border-y-[#f4cf9d] border-r-[#e87c32]"
                          : "left-0 rounded-l-[18px] border-y-[2.5px] border-l-[2.5px] border-y-[#f4cf9d] border-l-[#e87c32]"
                      }`}
                      style={{
                        WebkitMaskImage: isLeft
                          ? "linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 28%, rgba(0,0,0,0.45) 62%, rgba(0,0,0,0) 100%)"
                          : "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 28%, rgba(0,0,0,0.45) 62%, rgba(0,0,0,0) 100%)",
                        maskImage: isLeft
                          ? "linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 28%, rgba(0,0,0,0.45) 62%, rgba(0,0,0,0) 100%)"
                          : "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 28%, rgba(0,0,0,0.45) 62%, rgba(0,0,0,0) 100%)",
                      }}
                    />

                    {/* Inner Charcoal Card with sharp outer corners & rounded inner corners */}
                    <div
                      className={`flex h-full flex-col justify-center rounded-xl border border-[#8c542e]/55 bg-[#100e0d]/95 px-6 py-5 transition-colors duration-300 hover:border-[#e87c32]/75 lg:px-7 lg:py-6 ${
                        isLeft
                          ? "md:rounded-l-none md:rounded-r-[10px]"
                          : "md:rounded-r-none md:rounded-l-[10px]"
                      }`}
                    >
                      <h3 className="text-[15.5px] font-semibold tracking-tight text-[#e87a2e] sm:text-[16.5px]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 max-w-[340px] text-[11px] leading-[1.68] text-[#c7c0ba] sm:text-[11.5px]">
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
