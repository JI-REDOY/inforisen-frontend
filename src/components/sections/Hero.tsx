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
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] pt-10 pb-16 sm:pt-12 sm:pb-20 lg:min-h-[700px] lg:pt-12 lg:pb-24 scroll-mt-[68px]"
    >
      {/* Dotted Globe + Warm Arc Background darkened cleanly into #050403 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden"
        style={{
          maskImage:
            "radial-gradient(ellipse 64% 72% at 50% 50%, black 35%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 64% 72% at 50% 50%, black 35%, transparent 82%)",
        }}
      >
        <Image
          src="/images/hero-bg-globe.png"
          alt=""
          width={1920}
          height={956}
          priority
          sizes="100vw"
          className="-mt-6 h-auto w-full max-w-[1720px] scale-[1.06] select-none object-contain brightness-[0.82] contrast-125 opacity-85"
        />
      </div>

      {/* Subtle Darkening Overlay & Seamless Bottom Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#050403]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050403] via-[#050403]/80 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-[1220px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 text-center lg:col-span-6 lg:-mt-4 lg:text-left"
          >
            <div className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10.5px] font-medium tracking-wider text-[#d8894c]">
              World&apos;s #1 SMM PANEL
            </div>

            <h1 className="font-display text-[36px] font-normal leading-[1.14] tracking-normal text-white sm:text-[42px] lg:text-[48px] xl:text-[52px]">
              World&apos;s Best and
              <br />
              <span className="text-[#f08336]">Cheapest SMM Panel</span>
              <br />
              Services Provider
            </h1>

            <div className="mx-auto max-w-[445px] space-y-2.5 text-[12.5px] leading-[1.6] text-[#c7c0ba] sm:text-[13.5px] lg:mx-0">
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
                className="min-w-[162px] rounded-lg px-6 py-2.5 text-[13px] shadow-[0_8px_22px_-4px_rgba(245,124,44,0.45)]"
              >
                <Lock className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Sign In</span>
              </Button>
              <Button
                variant="outline"
                size="md"
                href="#signup"
                className="min-w-[162px] rounded-lg border-[#744b2f]/80 bg-[#0d0a08]/75 px-6 py-2.5 text-[13px] font-medium text-white hover:border-[#f08336] hover:bg-[#19120d]"
              >
                Create An Account
              </Button>
            </div>
          </motion.div>

          {/* Right Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center lg:col-span-6 lg:justify-end"
          >
            <Image
              src="/images/hero-main.png"
              alt="Inforisen SMM Panel Specialist"
              width={730}
              height={754}
              priority
              sizes="(max-width: 1024px) 85vw, 545px"
              className="relative h-auto w-full max-w-[440px] select-none object-contain lg:max-w-[510px] xl:max-w-[545px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
