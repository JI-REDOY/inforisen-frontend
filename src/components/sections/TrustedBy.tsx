"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

function HeaderSparkles() {
  return (
    <div
      aria-hidden="true"
      className="mb-2.5 flex items-center justify-center gap-2 text-[#d4c4b5]/80"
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

function FiveOrangeStars() {
  return (
    <div className="mt-4 flex items-center justify-center gap-1.5 text-[#f07c2e]">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current sm:h-[18px] sm:w-[18px]" />
      ))}
    </div>
  );
}

export default function TrustedBy() {
  return (
    <section
      id="trusted-by"
      className="relative flex flex-col justify-center overflow-hidden bg-[#0a0705] py-16 sm:py-20 lg:min-h-[460px] lg:py-20 scroll-mt-[68px]"
    >
      {/* Exact Figma Warm Radial Sunburst Background (Glossy Glass Pass-Through) */}
      <Image
        src="/images/trusted-by-bg.png"
        alt=""
        fill
        aria-hidden="true"
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-[0.34] saturate-110"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0b0704]/45"
      />

      <div className="relative mx-auto w-full max-w-[980px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
            Why Choose Us
          </span>

          <h2 className="mt-3.5 font-mono text-[21px] font-medium leading-[1.35] tracking-tight text-white sm:text-[24px]">
            Why Users Choose Us?
          </h2>
        </motion.div>

        {/* 3 Frosted Glass Rating Cards: Google, Trustpilot, facebook */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {/* Google Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex min-h-[168px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#b87b4e]/60 bg-white/[0.04] px-6 py-8 text-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_18px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-[#f08336]/80"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.12)_0%,transparent_45%,rgba(232,119,46,0.1)_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rotate-45 bg-gradient-to-t from-[#c97438]/35 via-white/[0.1] to-transparent blur-sm"
            />
            <div className="relative z-10 font-serif text-[34px] font-medium tracking-tight leading-none">
              <span className="text-[#4285F4]">G</span>
              <span className="text-[#EA4335]">o</span>
              <span className="text-[#FBBC05]">o</span>
              <span className="text-[#4285F4]">g</span>
              <span className="text-[#34A853]">l</span>
              <span className="text-[#EA4335]">e</span>
            </div>
            <div className="relative z-10">
              <FiveOrangeStars />
            </div>
          </motion.div>

          {/* Trustpilot Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex min-h-[168px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#b87b4e]/60 bg-white/[0.04] px-6 py-8 text-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_18px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-[#f08336]/80"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.12)_0%,transparent_48%,rgba(232,119,46,0.1)_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-36 w-16 bg-gradient-to-t from-[#c97438]/35 via-white/[0.1] to-transparent blur-sm"
            />
            <div className="relative z-10 flex items-center justify-center gap-2">
              <Star className="h-7 w-7 fill-[#00B67A] text-[#00B67A]" />
              <span className="text-[26px] font-bold tracking-tight text-white">
                Trustpilot
              </span>
            </div>
            <div className="relative z-10">
              <FiveOrangeStars />
            </div>
          </motion.div>

          {/* Facebook Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex min-h-[168px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#b87b4e]/60 bg-white/[0.04] px-6 py-8 text-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_18px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-[#f08336]/80"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(225deg,rgba(255,255,255,0.12)_0%,transparent_45%,rgba(232,119,46,0.1)_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 -rotate-45 bg-gradient-to-t from-[#c97438]/35 via-white/[0.1] to-transparent blur-sm"
            />
            <div className="relative z-10 text-[31px] font-extrabold tracking-tight text-[#1877F2] leading-none">
              facebook
            </div>
            <div className="relative z-10">
              <FiveOrangeStars />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
