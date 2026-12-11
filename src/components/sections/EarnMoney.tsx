"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";

export default function EarnMoney() {
  return (
    <section
      id="earn-money"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      {/* Subtle Diagonal Warm Light Rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(232,119,46,0.18)_0%,rgba(160,72,20,0.06)_40%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[520px] w-[220px] rotate-[28deg] bg-gradient-to-b from-[#f58232]/10 via-[#f58232]/[0.03] to-transparent blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-4 text-center lg:col-span-6 lg:text-left"
          >
            <span className="inline-flex items-center rounded-full border border-[#5f432e]/70 bg-[#1f1610]/90 px-4 py-1 text-[11px] font-medium text-[#d4c4b5]">
              Earn With Inforisen
            </span>

            <h2 className="font-mono text-2xl font-bold leading-[1.3] tracking-tight text-white sm:text-[26px] lg:text-[28px]">
              Earn Money With Our{" "}
              <span className="text-[#e8772e]">Affiliate &amp; Reseller</span>{" "}
              Program
            </h2>

            <p className="mx-auto max-w-[460px] text-[13px] leading-[1.7] text-[#b5aca3] sm:text-[13.5px] lg:mx-0">
              Turn your audience or agency into recurring income. Share your
              referral link to earn instant lifetime commissions on every
              deposit, or launch your own white-label Child Panel connected
              directly to our wholesale pricing.
            </p>

            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                href="#signup"
                className="rounded-lg px-6 py-2.5 text-[12.5px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.6)]"
              >
                <span>Start Earning Now</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Button>
            </div>
          </motion.div>

          {/* Right Bitcoin Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative flex items-center justify-center lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#f58232]/25 blur-3xl"
            />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full max-w-[340px] sm:max-w-[380px]"
            >
              <Image
                src="/images/bitcoin.png"
                alt="Earn Money With Inforisen Reseller and Affiliate Program"
                width={1278}
                height={1160}
                sizes="(max-width: 1024px) 80vw, 380px"
                className="h-auto w-full select-none object-contain drop-shadow-[0_16px_36px_rgba(245,124,44,0.3)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
