"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface KeyFeatureCard {
  iconSrc: string;
  iconAlt: string;
  title: string;
  description: string;
  framedIcon?: boolean;
}

const featurePages: KeyFeatureCard[][] = [
  [
    {
      iconSrc: "/images/icons/icon-api-box.png",
      iconAlt: "API Integration",
      title: "API Integration",
      description:
        "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
    },
    {
      iconSrc: "/images/icons/icon-order-box.png",
      iconAlt: "Mass Order",
      title: "Mass Order",
      description:
        "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
    },
    {
      iconSrc: "/images/icons/icon-clock.png",
      iconAlt: "Drip Feed System",
      title: "Drip Feed System",
      description:
        "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
      framedIcon: true,
    },
  ],
  [
    {
      iconSrc: "/images/icons/icon-power.png",
      iconAlt: "Instant Order Start",
      title: "Instant Order Start",
      description:
        "Automated provider routing triggers order processing within 60 seconds of submission across 12 major social platforms, ensuring fast turnaround for time-sensitive creator drops and client campaigns.",
    },
    {
      iconSrc: "/images/icons/icon-coin-arrows.png",
      iconAlt: "Auto Refill Protection",
      title: "Auto Refill Protection",
      description:
        "Eligible high-retention services include automated drop monitoring and one-click refill coverage directly from your order history so your campaign numbers stay stable over time.",
    },
    {
      iconSrc: "/images/icons/icon-support.png",
      iconAlt: "24/7 Live Support",
      title: "24/7 Live Support",
      description:
        "Reach our dedicated support specialists around the clock via dashboard tickets for rapid assistance with API integration, custom bulk orders, payment verification, or refill inquiries.",
    },
  ],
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
  const [page, setPage] = useState(0);

  const handlePrev = () => {
    setPage((prev) => (prev === 0 ? featurePages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setPage((prev) => (prev === featurePages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="key-features"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[calc(100svh-68px)] lg:pt-28 lg:pb-20 scroll-mt-[68px]"
    >
      {/* Subtle Asymmetric Warm Ambient Glows matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-10 h-[360px] w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(195,95,30,0.22)_0%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[380px] w-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(195,95,30,0.24)_0%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[980px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-11 max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
            Key Features
          </span>

          <h2 className="mt-3.5 font-mono text-[20px] font-medium leading-[1.35] tracking-tight text-white sm:text-[23px] lg:text-[25px]">
            Key Features of{" "}
            <span className="text-[#e8772e]">Our SMM Panel</span>
          </h2>

          <p className="mx-auto mt-3 max-w-[540px] text-[11.5px] leading-[1.65] text-[#b5aca3] sm:text-[12px]">
            From API integration to drip-feed control, every feature in our SMM
            panel is built to give resellers, creators, and agencies full
            control over how their orders run.
          </p>
        </motion.div>

        {/* 3 Feature Cards */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {featurePages[page].map((item) => (
              <div
                key={item.title}
                className="group flex min-h-[295px] flex-col rounded-2xl border-[1.5px] border-[#9a623a]/80 bg-[#1e1b1a]/95 p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#f08336] hover:shadow-[0_14px_34px_-10px_rgba(232,119,46,0.28)] sm:p-7"
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                    item.framedIcon
                      ? "border-[1.5px] border-[#8c5733] bg-[#171413] p-2"
                      : ""
                  }`}
                >
                  <Image
                    src={item.iconSrc}
                    alt={item.iconAlt}
                    width={48}
                    height={48}
                    className="h-full w-full rounded-xl object-contain"
                  />
                </div>

                <h3 className="text-[15px] font-semibold tracking-tight text-[#e8772e] sm:text-[16px]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-[11.5px] leading-[1.68] text-[#c7c0ba] sm:text-[12px]">
                  {item.description}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Carousel Navigation matching Figma (< — >) */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous features"
            className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 transition-colors hover:text-white cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2} />
          </button>

          <div className="flex items-center gap-2">
            {featurePages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPage(idx)}
                aria-label={`Show feature set ${idx + 1}`}
                className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                  page === idx
                    ? "w-7 bg-[#f08336] shadow-[0_0_10px_rgba(240,131,54,0.8)]"
                    : "w-3 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next features"
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#e8772e] transition-colors hover:text-[#ffa25c] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
