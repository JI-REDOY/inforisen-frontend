"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, TrendingUp } from "lucide-react";
import Button from "../ui/Button";

export default function BestSMM() {
  return (
    <section
      id="best-smm"
      className="relative flex flex-col justify-center overflow-hidden bg-[#060504] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      <div className="relative mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-4 text-center lg:col-span-6 lg:text-left"
          >
            <span className="inline-flex items-center rounded-full border border-[#5f432e]/70 bg-[#1f1610]/90 px-4 py-1 text-[11px] font-medium text-[#d4c4b5]">
              Best SMM Panel
            </span>

            <h2 className="font-mono text-2xl font-bold leading-[1.3] tracking-tight text-white sm:text-[26px] lg:text-[28px]">
              Why We Are the{" "}
              <span className="text-[#e8772e]">Best SMM Panel</span> Worldwide
            </h2>

            <p className="mx-auto max-w-[460px] text-[13px] leading-[1.7] text-[#b5aca3] sm:text-[13.5px] lg:mx-0">
              With over 2.4M+ completed orders and 4,562+ curated services,
              Inforisen combines enterprise uptime, instant start speeds, and
              human support into one intuitive dashboard trusted globally.
            </p>

            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                href="#signup"
                className="rounded-lg px-6 py-2.5 text-[12.5px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.6)]"
              >
                <span>Create Free Account</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Button>
            </div>
          </motion.div>

          {/* Right Orange Framed Showcase Visual */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative flex justify-center lg:col-span-6 lg:justify-end"
          >
            <div className="relative w-full max-w-[380px]">
              {/* Warm Orange Rounded Backing Card matching Figma */}
              <div className="relative overflow-hidden rounded-3xl border border-[#ffa25c]/40 bg-gradient-to-br from-[#ff9649] via-[#f57c2c] to-[#c94e0c] px-5 pt-6 pb-0 shadow-[0_24px_60px_-12px_rgba(245,124,44,0.45)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_55%)]"
                />
                <Image
                  src="/images/smm-panel.png"
                  alt="Inforisen Global SMM Panel Specialist"
                  width={622}
                  height={490}
                  sizes="(max-width: 1024px) 85vw, 380px"
                  className="relative z-10 block h-auto w-full object-contain object-bottom drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)]"
                />
              </div>

              {/* Floating Micro-Metric Badges */}
              <div className="absolute -left-3 bottom-6 z-20 flex items-center gap-2 rounded-xl border border-white/15 bg-[#120f0d]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f58232]/20 text-[#f58232]">
                  <TrendingUp className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold text-white">99.9% Uptime</p>
                  <p className="text-[10px] text-[#b5aca3]">Automated Routing</p>
                </div>
              </div>

              <div className="absolute -right-2 top-5 z-20 flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#120f0d]/95 px-3 py-2 shadow-xl backdrop-blur-md">
                <ShieldCheck className="h-4 w-4 text-[#f58232]" />
                <span className="text-[11px] font-semibold text-white">
                  Verified Safe
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
