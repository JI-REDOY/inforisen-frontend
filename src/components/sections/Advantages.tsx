"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import Button from "../ui/Button";

const benefitGroups = [
  {
    title: "Digital Marketing Agencies",
    content:
      "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry; more volume, less friction, better margins.",
  },
  {
    title: "E-commerce & Local Businesses",
    content:
      "Build buyer confidence on product launches and store pages with steady followers, post likes, and targeted regional engagement across Facebook, Instagram, TikTok, and Shopee without inflating paid ad spend.",
  },
  {
    title: "Influencers & Content Creators",
    content:
      "Give every new Reel, Short, or video strong early engagement velocity with automatic drip-feed delivery that supports organic discovery while keeping your profile metrics natural.",
  },
  {
    title: "Musicians & Artists",
    content:
      "Promote new tracks, albums, and music videos across Spotify, SoundCloud, YouTube, and TikTok with reliable streams, plays, and listener growth tailored for independent releases.",
  },
  {
    title: "Startups & New Brands",
    content:
      "Establish immediate social credibility when pitching investors, partners, and early adopters by growing consistent multi-platform brand presence starting from just $0.01.",
  },
  {
    title: "Non-Profits & Event Organisers",
    content:
      "Amplify awareness campaigns, community drives, and upcoming event announcements quickly across local and international audiences with predictable, fast-starting delivery.",
  },
];

function LeftSparkles() {
  return (
    <div
      aria-hidden="true"
      className="mb-2.5 flex items-center justify-center gap-2 text-[#d4c4b5]/80 lg:justify-start"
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

export default function Advantages() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="advantages"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-68px)] lg:py-20 scroll-mt-[68px]"
    >
      {/* Exact Figma Flowing Orange Contour Waves Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <Image
          src="/images/who-can-benefit-waves.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-[0.16]"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[980px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3.5 text-center lg:col-span-5 lg:pt-2 lg:text-left"
          >
            <LeftSparkles />

            <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
              Who can benefit
            </span>

            <h2 className="font-mono text-[22px] font-medium leading-[1.35] tracking-tight text-white sm:text-[24px]">
              <span className="text-[#e8772e]">Who Can Benefit</span> From
              <br />
              Our SMM Services?
            </h2>

            <p className="mx-auto max-w-[330px] text-[11.5px] leading-[1.65] text-[#b5aca3] sm:text-[12px] lg:mx-0">
              From solo creators to large agencies, our panel serves anyone who
              needs faster, more reliable social media growth at a price that
              makes sense for their budget.
            </p>

            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                href="#signup"
                className="rounded-lg px-6 py-2.5 text-[12px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.65)]"
              >
                <span>Don&apos;t Wait</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Button>
            </div>
          </motion.div>

          {/* Right 6-Item Accordion matching Figma (+/- Orange Square Controls) */}
          <div className="lg:col-span-7">
            {benefitGroups.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.title}
                  className={`transition-colors duration-200 ${
                    isOpen
                      ? "mb-1 overflow-hidden rounded-xl bg-gradient-to-b from-[#f78a40] via-[#ea6e22] to-[#d95712] shadow-[0_14px_34px_-6px_rgba(234,110,34,0.45)]"
                      : "border-b border-[#6e4529]/55"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className={`flex w-full items-center justify-between gap-4 px-5 text-left cursor-pointer sm:px-6 ${
                      isOpen ? "pt-4 pb-2" : "py-4"
                    }`}
                  >
                    <span
                      className={`text-[13.5px] font-semibold tracking-tight transition-colors duration-200 sm:text-[14.5px] ${
                        isOpen ? "text-white" : "text-zinc-100 hover:text-[#f08336]"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] transition-colors duration-200 ${
                        isOpen
                          ? "bg-white text-[#ea6e22]"
                          : "bg-[#f08336] text-white"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3 w-3" strokeWidth={2.8} />
                      ) : (
                        <Plus className="h-3 w-3" strokeWidth={2.8} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-[11.5px] leading-[1.68] text-white/95 sm:px-6 sm:text-[12px]">
                          {item.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
