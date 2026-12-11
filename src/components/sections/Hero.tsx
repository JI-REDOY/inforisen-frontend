"use client";

import React from "react";
import Image from "next/image";
import { Lock } from "lucide-react";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#070605] pt-14 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Dotted Globe + Warm Arc Background */}
      <Image
        src="/images/hero-bg-globe.png"
        alt=""
        fill
        priority
        aria-hidden="true"
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-95"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070605] via-transparent to-[#070605]/40" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center rounded-full border border-[#5f432e]/70 bg-[#211711]/90 px-4 py-1.5 text-[11px] font-medium tracking-wide text-[#d4c4b5]">
              World&apos;s #1 SMM PANEL
            </div>

            <h1 className="text-[36px] sm:text-[46px] xl:text-[52px] font-extrabold italic tracking-tight leading-[1.12] text-white">
              World&apos;s Best and
              <br />
              <span className="text-[#f58232]">Cheapest SMM Panel</span>
              <br />
              Services Provider
            </h1>

            <div className="mx-auto lg:mx-0 max-w-[490px] space-y-3 text-[13.5px] sm:text-[15px] leading-[1.6] text-[#c7c0ba]">
              <p>
                4,562+ services across 12 platforms. 2.4M+ orders delivered.
                Starting at $0.01/1K. Orders begin in 1 minute.
              </p>
              <p>
                Special Offer: Deposit $100 and get a 5% Bonus instantly.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                href="#signup"
                className="min-w-[168px] px-7 py-3 text-[14px]"
              >
                <Lock className="h-4 w-4" strokeWidth={2} />
                <span>Sign In</span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="#register"
                className="min-w-[168px] px-7 py-3 text-[14px]"
              >
                Create An Account
              </Button>
            </div>
          </div>

          {/* Right Hero Visual */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <div className="pointer-events-none absolute right-8 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#f58232]/20 blur-3xl" />
            <Image
              src="/images/hero-main.png"
              alt="Inforisen SMM Panel Specialist"
              width={730}
              height={754}
              priority
              sizes="(max-width: 1024px) 90vw, 485px"
              className="relative w-full max-w-[430px] xl:max-w-[485px] h-auto select-none object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
