"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";

const reviewGroups = [
  [
    {
      iconSrc: "/images/icons/icon-api-box.png",
      name: "Arif Rahman",
      role: "Digital Agency Founder, BD",
      quote:
        "Inforisen cut our social campaign fulfillment cost by half. Orders kick off within a minute and local bKash deposits reflect instantly.",
    },
    {
      iconSrc: "/images/icons/icon-order-box.png",
      name: "Sofia Martinez",
      role: "Content Creator, USA",
      quote:
        "I use their YouTube and Instagram drip-feed packages for every launch. Smooth delivery, zero drop headaches, and friendly live support.",
    },
    {
      iconSrc: "/images/icons/icon-coin-arrows.png",
      name: "Daniel Kim",
      role: "SMM Panel Reseller, UK",
      quote:
        "Connected my child panel via their API in ten minutes flat. The uptime and wholesale margins make Inforisen my go-to primary provider.",
    },
  ],
  [
    {
      iconSrc: "/images/icons/icon-mobile-pay.png",
      name: "Nadia Hasan",
      role: "E-Commerce Brand Owner, UAE",
      quote:
        "Our Facebook and TikTok product campaigns gained instant traction without wasting ad spend. Transparent live tracking on every order.",
    },
    {
      iconSrc: "/images/icons/icon-power.png",
      name: "Rohan Patel",
      role: "Growth Marketer, India",
      quote:
        "Having 4,500+ services across 12 platforms inside one clean dashboard saves my team hours every week. Support answers tickets in minutes.",
    },
    {
      iconSrc: "/images/icons/icon-star.png",
      name: "Elena Lindqvist",
      role: "Music Promoter, Sweden",
      quote:
        "Their Spotify and SoundCloud packages helped three independent releases cross initial playlist thresholds smoothly and safely.",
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

export default function Testimonials() {
  const [page, setPage] = useState(0);

  return (
    <section
      id="testimonials"
      className="relative flex flex-col justify-center overflow-hidden bg-[#060504] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 top-1/2 h-[360px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,119,46,0.2)_0%,transparent_72%)] blur-2xl"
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
            Client Testimonials
          </span>

          <h2 className="mt-4 font-mono text-xl font-bold leading-[1.35] tracking-tight text-white sm:text-2xl lg:text-[26px]">
            What Our <span className="text-[#e8772e]">Clients Say</span> About
            Inforisen
          </h2>

          <p className="mx-auto mt-3 max-w-[600px] text-[12.5px] leading-[1.65] text-[#b5aca3] sm:text-[13.5px]">
            Real feedback from resellers, creators, and marketing teams scaling
            with our SMM panel every single day.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {reviewGroups[page].map((item) => (
              <div
                key={item.name}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#f58232]/25 bg-[#131110]/95 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#f58232]/65"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(232,119,46,0.2)_0%,transparent_68%)] opacity-80"
                />

                <div className="relative z-10">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="h-10 w-10 shrink-0">
                      <Image
                        src={item.iconSrc}
                        alt={item.name}
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-lg object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
                      />
                    </div>
                    <div className="flex items-center gap-0.5 text-[#f58232]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="text-[12.5px] leading-[1.7] text-[#d4cdc7]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="relative z-10 mt-5 border-t border-white/[0.08] pt-3.5">
                  <p className="text-[13.5px] font-semibold text-white">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-[#a9a19a]">{item.role}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Carousel Pagination Dots */}
        <div className="mt-7 flex items-center justify-center gap-2.5">
          {reviewGroups.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setPage(idx)}
              aria-label={`Show testimonial page ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                page === idx
                  ? "w-7 bg-[#f58232] shadow-[0_0_12px_rgba(245,130,50,0.7)]"
                  : "w-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
