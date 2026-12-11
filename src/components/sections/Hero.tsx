"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#070605] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-10 lg:pb-14"
    >
      {/* Dotted Globe + Warm Arc Background */}
      <Image
        src="/images/hero-bg-globe.png"
        alt=""
        fill
        priority
        aria-hidden="true"
        sizes="100vw"
        className="pointer-events-none object-cover object-top opacity-95"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070605] via-transparent to-[#070605]/25" />

      <div className="relative mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="space-y-4 text-center lg:col-span-6 lg:text-left"
          >
            <div className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium tracking-wider text-[#d8894c]">
              World&apos;s #1 SMM PANEL
            </div>

            <h1 className="font-display text-[36px] font-normal leading-[1.15] tracking-normal text-white sm:text-[42px] xl:text-[46px]">
              World&apos;s Best and
              <br />
              <span className="text-[#f08336]">Cheapest SMM Panel</span>
              <br />
              Services Provider
            </h1>

            <div className="mx-auto max-w-[430px] space-y-2.5 text-[12.5px] leading-[1.6] text-[#c7c0ba] sm:text-[13.5px] lg:mx-0">
              <p>
                4,562+ services across 12 platforms. 2.4M+ orders delivered.
                Starting at $0.01/1K. Orders begin in 1 minute.
              </p>
              <p>
                Special Offer: Deposit $100 and get a 5% Bonus instantly.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2 lg:justify-start">
              <Button
                variant="primary"
                size="md"
                href="#signup"
                className="min-w-[156px] rounded-lg px-6 py-2.5 text-[13px] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_22px_-4px_rgba(245,124,44,0.55)]"
              >
                <Lock className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Sign In</span>
              </Button>
              <Button
                variant="outline"
                size="md"
                href="#register"
                className="min-w-[156px] rounded-lg border-[#744b2f]/80 bg-[#0d0a08]/75 px-6 py-2.5 text-[13px] font-medium text-white hover:border-[#f08336] hover:bg-[#19120d]"
              >
                Create An Account
              </Button>
            </div>
          </motion.div>

          {/* Right Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
            className="relative flex items-center justify-center lg:col-span-6 lg:justify-end"
          >
            <div className="pointer-events-none absolute right-6 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#f58232]/20 blur-3xl" />
            <Image
              src="/images/hero-main.png"
              alt="Inforisen SMM Panel Specialist"
              width={730}
              height={754}
              priority
              sizes="(max-width: 1024px) 90vw, 540px"
              className="relative h-auto w-full max-w-[470px] select-none object-contain xl:max-w-[540px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
