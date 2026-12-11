"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import Button from "../ui/Button";

interface StepItem {
  numeral: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  primaryCta?: boolean;
}

const steps: StepItem[] = [
  {
    numeral: "I",
    title: "Sign Up",
    description:
      "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    ctaLabel: "Sign Up Now",
    ctaHref: "#signup",
    primaryCta: true,
  },
  {
    numeral: "II",
    title: "Add Funds",
    description:
      "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    ctaLabel: "Check Payment Methods",
    ctaHref: "#payments",
  },
  {
    numeral: "III",
    title: "Browse Our Services",
    description:
      "4,562+ services across 12 platforms — find the right service for your campaign.",
    ctaLabel: "Check Our Service",
    ctaHref: "#services",
  },
  {
    numeral: "IV",
    title: "Place Your Order",
    description:
      "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    ctaLabel: "Sign Up Now",
    ctaHref: "#signup",
  },
  {
    numeral: "V",
    title: "Get Result",
    description:
      "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    ctaLabel: "Sign Up Now",
    ctaHref: "#signup",
  },
];

const starTileSvg = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'><path d='M10 2L11.7 8.3L18 10L11.7 11.7L10 18L8.3 11.7L2 10L8.3 8.3L10 2Z' fill='rgba(255,255,255,0.06)'/></svg>`
);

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

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative flex flex-col justify-center overflow-hidden bg-[#060504] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      {/* Exact Figma Globe-Network Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[260px] bottom-8 flex items-center justify-center overflow-hidden"
      >
        <Image
          src="/images/how-it-works-bg.png"
          alt=""
          width={1024}
          height={751}
          sizes="(max-width: 1024px) 95vw, 820px"
          className="h-auto w-full max-w-[820px] select-none object-contain opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060504]/50 via-transparent to-[#060504]" />
      </div>

      <div className="relative mx-auto w-full max-w-[940px] px-5 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-full border border-[#5f432e]/70 bg-[#1f1610]/90 px-4 py-1 text-[11px] font-medium text-[#d4c4b5]">
            How does SMM Panel Work?
          </span>

          <h2 className="mt-4 font-mono text-xl font-bold leading-[1.35] tracking-tight text-white sm:text-2xl lg:text-[26px]">
            Want To Start Placing Orders On Our Panel?
            <br />
            <span className="text-[#e8772e]">Follow These Easy Steps.</span>
          </h2>
        </motion.div>

        {/* 5 Step Cards (2x2 + 1 on Left) */}
        <div className="grid grid-cols-1 gap-6 pl-3 md:grid-cols-2 md:gap-x-8 md:gap-y-7">
          {steps.map((step, idx) => (
            <motion.div
              key={step.numeral}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.07,
                ease: "easeOut",
              }}
              className="group relative rounded-2xl border border-[#5c4330]/55 bg-[#151311]/88 backdrop-blur-[2px] px-8 py-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#f58232]/65 hover:shadow-[0_14px_34px_-10px_rgba(245,124,44,0.28)] sm:px-9 sm:py-7"
            >
              {/* 4-Point Star Grid Pattern fading from top-right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{
                  backgroundImage: `url("data:image/svg+xml,${starTileSvg}")`,
                  backgroundSize: "20px 20px",
                  maskImage:
                    "radial-gradient(ellipse at top right, rgba(0,0,0,0.95) 10%, rgba(0,0,0,0.4) 50%, transparent 80%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse at top right, rgba(0,0,0,0.95) 10%, rgba(0,0,0,0.4) 50%, transparent 80%)",
                }}
              />

              {/* Overhanging Orange Roman Numeral Badge */}
              <div className="absolute -left-3.5 top-6 flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-b from-[#ff9e5e] via-[#f57c2c] to-[#e46216] text-[11px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_14px_rgba(245,124,44,0.55)] transition-transform duration-300 group-hover:scale-105">
                {step.numeral}
              </div>

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <h3 className="text-[17px] font-semibold tracking-tight text-white sm:text-[18px]">
                    {step.title}
                  </h3>
                  <p className="mt-2 min-h-[38px] text-[12px] leading-[1.6] text-[#a9a19a] sm:text-[12.5px]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-5">
                  {step.primaryCta ? (
                    <Button
                      variant="primary"
                      size="sm"
                      href={step.ctaHref}
                      className="rounded-lg px-5 py-2.5 text-[12px] shadow-[0_8px_22px_-4px_rgba(245,124,44,0.6)]"
                    >
                      <Lock className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>{step.ctaLabel}</span>
                    </Button>
                  ) : (
                    <a
                      href={step.ctaHref}
                      className="inline-flex items-center justify-center rounded-lg border border-[#b56730]/65 bg-[#18130f]/80 px-5 py-2.5 text-[12px] font-medium text-[#e8853a] transition-all duration-200 hover:border-[#f58232] hover:bg-[#f58232]/15 hover:text-[#ffa25c]"
                    >
                      {step.ctaLabel}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Centered CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
          className="mt-12 flex justify-center"
        >
          <Button
            variant="primary"
            size="md"
            href="#signup"
            className="rounded-lg px-7 py-2.5 text-[12.5px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.6)]"
          >
            <span>Get Started</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
