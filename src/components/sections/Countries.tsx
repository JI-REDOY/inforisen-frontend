"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const countries = [
  { code: "US", name: "United States", services: "1,240+ Services" },
  { code: "BD", name: "Bangladesh", services: "980+ Local & Global" },
  { code: "GB", name: "United Kingdom", services: "860+ Services" },
  { code: "IN", name: "India", services: "1,120+ Services" },
  { code: "AE", name: "United Arab Emirates", services: "640+ Services" },
  { code: "CA", name: "Canada", services: "720+ Services" },
  { code: "DE", name: "Germany", services: "590+ Services" },
  { code: "SA", name: "Saudi Arabia", services: "530+ Services" },
];

const highlights = [
  {
    iconSrc: "/images/icons/icon-global.png",
    label: "30+ Countries",
    sub: "Geo-Targeted Delivery",
  },
  {
    iconSrc: "/images/icons/icon-clock.png",
    label: "1-Min Start",
    sub: "Automated Processing",
  },
  {
    iconSrc: "/images/icons/icon-star.png",
    label: "Verified Safe",
    sub: "Zero Password Needed",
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

export default function Countries() {
  return (
    <section
      id="countries"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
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
            Global Reach
          </span>

          <h2 className="mt-4 font-mono text-xl font-bold leading-[1.35] tracking-tight text-white sm:text-2xl lg:text-[26px]">
            Serving Clients Across{" "}
            <span className="text-[#e8772e]">30+ Countries</span> Worldwide
          </h2>
        </motion.div>

        {/* Country Cards Strip */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {countries.map((country, idx) => (
            <motion.div
              key={country.code}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#12100e]/95 px-4 py-3.5 transition-all duration-200 hover:border-[#f58232]/50 hover:bg-[#18130f]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#f58232]/30 bg-[#f58232]/15 font-mono text-[11px] font-bold text-[#f58232]">
                {country.code}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-white">
                  {country.name}
                </p>
                <p className="truncate text-[11px] text-[#a9a19a]">
                  {country.services}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom 3-Icon Assurance Bar with 3D Figma Icons */}
        <div className="mt-10 grid grid-cols-1 gap-5 border-y border-white/[0.08] py-6 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-center gap-3"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#f58232]/25 bg-[#16120e] p-1">
                <Image
                  src={item.iconSrc}
                  alt={item.label}
                  width={36}
                  height={36}
                  className="h-full w-full rounded-lg object-contain"
                />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-white">
                  {item.label}
                </p>
                <p className="text-[11px] text-[#a9a19a]">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
