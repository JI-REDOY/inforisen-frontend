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

export default function BestSMM() {
  return (
    <section
      id="affiliate"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-68px)] lg:py-20 scroll-mt-[68px]"
    >
      {/* Silky-Smooth Diagonal Warm Light Rays & Subtle Center Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-28 left-[28%] h-[620px] w-[160px] rotate-[28deg] bg-gradient-to-b from-[#8c461a]/24 via-[#52270d]/10 to-transparent blur-3xl" />
        <div className="absolute -top-24 right-[14%] h-[640px] w-[180px] rotate-[28deg] bg-gradient-to-b from-[#9c4e1c]/26 via-[#57290d]/10 to-transparent blur-3xl" />

        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(232,119,46,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(232,119,46,0.08)_1px,transparent_1px)] [background-size:30px_30px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 35% 45% at 50% 52%, black 15%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 35% 45% at 50% 52%, black 15%, transparent 78%)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-[980px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3.5 text-center lg:col-span-6 lg:text-left"
          >
            <LeftSparkles />

            <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
              Affiliate &amp; Child Panel
            </span>

            <h2 className="font-mono text-[21px] font-medium leading-[1.35] tracking-tight text-white sm:text-[24px]">
              Want To Earn Money With{" "}
              <span className="text-[#e8772e]">Affiliate</span>
              <br />
              <span className="text-[#e8772e]">
                &amp; Child Panel In Bangladesh?
              </span>
            </h2>

            <div className="mx-auto max-w-[390px] space-y-2.5 text-[11.5px] leading-[1.68] text-[#c7c0ba] sm:text-[12px] lg:mx-0">
              <p>
                If you&apos;re interested in partnering with us and starting to
                earn through our Affiliate or Child Panel program, this is the
                perfect opportunity for you. We provide high profit margins, a
                private child panel setup, and a super easy earning system —
                even if you have no technical skills.
              </p>
              <p>Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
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

          {/* Right Exact 3-Layer Visual Composition matching Figma */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center pt-10 lg:col-span-6 lg:justify-end"
          >
            <div className="relative w-[270px] sm:w-[305px]">
              {/* Glossy Orange Rounded Square Backdrop */}
              <div className="relative h-[300px] w-full rounded-3xl border border-white/20 bg-gradient-to-br from-[#ff9438] via-[#e26812] to-[#9c3a06] shadow-[inset_0_1px_2px_rgba(255,255,255,0.45),0_24px_60px_-12px_rgba(234,122,26,0.52)] sm:h-[330px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-3xl bg-[linear-gradient(135deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.04)_42%,transparent_65%)]"
                />
                {/* Woman Cutout rising cleanly above top edge, flush at bottom */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center overflow-visible">
                  <Image
                    src="/images/affiliate-woman.png"
                    alt="Inforisen Affiliate & Child Panel Partner"
                    width={666}
                    height={1000}
                    sizes="300px"
                    className="h-[345px] w-auto select-none object-contain object-bottom drop-shadow-[0_10px_24px_rgba(0,0,0,0.35)] sm:h-[385px]"
                  />
                </div>
              </div>

              {/* Bottom-Left Floating 3D Control Panel Widget */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-5 -left-4 z-20 w-[104px] sm:-left-12 sm:w-[126px]"
              >
                <Image
                  src="/images/affiliate-panel.png"
                  alt="Child Panel Control Widget"
                  width={496}
                  height={528}
                  sizes="126px"
                  className="h-auto w-full select-none object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)]"
                />
              </motion.div>

              {/* Top-Right Floating 3D Affiliate Referral Triangle */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-4 -top-8 z-20 w-[108px] sm:-right-10 sm:-top-9 sm:w-[132px]"
              >
                <Image
                  src="/images/affiliate-network.png"
                  alt="Affiliate Referral Network"
                  width={446}
                  height={446}
                  sizes="132px"
                  className="h-auto w-full select-none object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.55)]"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
