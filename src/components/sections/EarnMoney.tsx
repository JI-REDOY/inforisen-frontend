"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import Button from "../ui/Button";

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

export default function EarnMoney() {
  return (
    <section
      id="story-intro"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] pt-10 pb-16 sm:pt-12 sm:pb-20 lg:min-h-[calc(100svh-68px)] lg:pt-12 lg:pb-16 scroll-mt-[68px]"
    >
      {/* Silky-Smooth Diagonal Warm Light Rays (zero JPEG banding) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-[18%] h-[620px] w-[140px] rotate-[28deg] bg-gradient-to-b from-[#8c461a]/25 via-[#52270d]/10 to-transparent blur-3xl" />
        <div className="absolute -top-28 left-[38%] h-[680px] w-[200px] rotate-[28deg] bg-gradient-to-b from-[#9c4e1c]/28 via-[#57290d]/12 to-transparent blur-3xl" />
        <div className="absolute -top-28 right-[24%] h-[660px] w-[180px] rotate-[28deg] bg-gradient-to-b from-[#8c461a]/24 via-[#4d240b]/10 to-transparent blur-3xl" />
        <div className="absolute -top-24 right-[6%] h-[620px] w-[160px] rotate-[28deg] bg-gradient-to-b from-[#a85520]/30 via-[#5a2b0e]/12 to-transparent blur-3xl" />

        {/* Razor-Sharp Vector Grid masked behind Bitcoin visual */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(232,119,46,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(232,119,46,0.09)_1px,transparent_1px)] [background-size:32px_32px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 42% 52% at 62% 52%, black 20%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 42% 52% at 62% 52%, black 20%, transparent 78%)",
          }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#050403] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050403] to-transparent"
      />

      <div className="relative mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3.5 text-center lg:col-span-6 lg:text-left"
          >
            <LeftSparkles />

            <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
              SMM Panel Services Provider
            </span>

            <h2 className="font-mono text-[22px] font-medium leading-[1.3] tracking-tight text-white sm:text-[25px] lg:text-[27px]">
              The Story Behind{" "}
              <span className="text-[#e8772e]">Inforisen</span>
            </h2>

            <div className="mx-auto max-w-[420px] space-y-3 text-[11.5px] leading-[1.68] text-[#c7c0ba] sm:text-[12.5px] lg:mx-0">
              <p>
                Inforisen started in 2020 after our founder experienced
                overpriced panels, frequent scams, slow delivery, and poor
                refunds firsthand. So we built what the market was missing.
              </p>
              <p>
                Today, a team of 10 runs the platform 24/7, delivering 2.4M+
                orders across 20+ countries, including the USA, UK, India,
                Thailand, Philippines, and Nigeria. We never ask for your
                password or bank details. Our Trade License is publicly listed,
                and every transaction runs through verified payment gateways.
              </p>
              <p>
                We exist because resellers, creators, and businesses deserve a
                panel they can actually trust.
              </p>
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                href="#signup"
                className="rounded-lg px-6 py-2.5 text-[12px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.65)]"
              >
                <Lock className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Sign Up for Free</span>
              </Button>
            </div>
          </motion.div>

          {/* Right Bitcoin Rings Artwork */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center lg:col-span-6 lg:justify-end"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full max-w-[360px] sm:max-w-[430px]"
            >
              <Image
                src="/images/bitcoin.png"
                alt="The Story Behind Inforisen"
                width={1278}
                height={1160}
                sizes="(max-width: 1024px) 85vw, 430px"
                className="h-auto w-full select-none object-contain drop-shadow-[0_14px_32px_rgba(245,124,44,0.28)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
