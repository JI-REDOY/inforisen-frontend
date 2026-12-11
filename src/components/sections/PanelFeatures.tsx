"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";

interface FeatureItem {
  iconSrc: string;
  title: string;
  description: string;
  accent: "top" | "bottom";
  paddedFrame?: boolean;
}

const features: FeatureItem[] = [
  {
    iconSrc: "/images/icons/icon-price-up.png",
    title: "Cheapest Wholesale Prices",
    description:
      "Direct provider rates starting from $0.01/1K so resellers and agencies maximize every order margin.",
    accent: "bottom",
  },
  {
    iconSrc: "/images/icons/icon-power.png",
    title: "Instant Order Start",
    description:
      "Automated routing triggers delivery within 60 seconds across all major social platforms 24/7.",
    accent: "top",
  },
  {
    iconSrc: "/images/icons/icon-support.png",
    title: "24/7 Dedicated Support",
    description:
      "Live ticket and chat specialists ready around the clock to help with orders, refills, and API setup.",
    accent: "bottom",
  },
  {
    iconSrc: "/images/icons/icon-api-box.png",
    title: "Developer-Friendly API",
    description:
      "Clean JSON REST endpoints let you connect child panels, custom storefronts, and automated workflows.",
    accent: "top",
  },
  {
    iconSrc: "/images/icons/icon-clock.png",
    title: "Smart Drip-Feed Delivery",
    description:
      "Schedule gradual engagement intervals to keep account growth organic and aligned with algorithms.",
    accent: "bottom",
    paddedFrame: true,
  },
  {
    iconSrc: "/images/icons/icon-coin-arrows.png",
    title: "Auto Refill Protection",
    description:
      "Eligible packages include automatic drop protection and one-click refill directly from your dashboard.",
    accent: "top",
  },
  {
    iconSrc: "/images/icons/icon-mobile-pay.png",
    title: "10+ Payment Gateways",
    description:
      "Instant top-ups via Visa, Mastercard, bKash, Nagad, Rocket, Upay, and verified EPS & Pay Station gateways.",
    accent: "bottom",
  },
  {
    iconSrc: "/images/icons/icon-order-box.png",
    title: "Live Order Tracking",
    description:
      "Monitor start counts, completion progress, and order logs in real time with transparent status updates.",
    accent: "top",
  },
  {
    iconSrc: "/images/icons/icon-star.png",
    title: "Premium Quality Services",
    description:
      "High-retention followers, views, and engagements curated for creators, brands, and global resellers.",
    accent: "bottom",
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

export default function PanelFeatures() {
  return (
    <section
      id="features"
      className="relative flex flex-col justify-center overflow-hidden bg-[#060504] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      {/* Warm Center-Side Ambient Glow matching Figma 3x3 Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-1/2 h-[440px] w-[480px] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(218,108,36,0.24)_0%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-1/2 h-[440px] w-[480px] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(218,108,36,0.24)_0%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-full border border-[#5f432e]/70 bg-[#1f1610]/90 px-4 py-1 text-[11px] font-medium text-[#d4c4b5]">
            Panel Features
          </span>

          <h2 className="mt-4 font-mono text-xl font-bold leading-[1.35] tracking-tight text-white sm:text-2xl lg:text-[26px]">
            Powerful <span className="text-[#e8772e]">SMM Panel Features</span>{" "}
            Built for Scale
          </h2>

          <p className="mx-auto mt-3 max-w-[620px] text-[12.5px] leading-[1.65] text-[#b5aca3] sm:text-[13.5px]">
            Everything you need to run fast, dependable social growth campaigns
            — engineered for speed, transparency, and reseller profitability.
          </p>
        </motion.div>

        {/* 3x3 Feature Cards Grid with Real Figma 3D Icons */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: "easeOut",
              }}
              className="group relative overflow-hidden rounded-2xl border border-[#f58232]/22 bg-[#14100d]/92 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#f58232]/65 hover:shadow-[0_14px_34px_-10px_rgba(232,119,46,0.3)]"
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-300 group-hover:opacity-100 ${
                  feature.accent === "top"
                    ? "bg-[radial-gradient(ellipse_at_top,rgba(232,119,46,0.22)_0%,rgba(232,119,46,0.05)_45%,transparent_75%)]"
                    : "bg-[radial-gradient(ellipse_at_bottom,rgba(232,119,46,0.22)_0%,rgba(232,119,46,0.05)_45%,transparent_75%)]"
                }`}
              />

              <div className="relative z-10">
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                    feature.paddedFrame
                      ? "border border-[#7c4d2d]/70 bg-[#140f0c] p-2"
                      : ""
                  }`}
                >
                  <Image
                    src={feature.iconSrc}
                    alt={feature.title}
                    width={48}
                    height={48}
                    className="h-full w-full rounded-xl object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                  />
                </div>
                <h3 className="text-[15.5px] font-semibold tracking-tight text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[12px] leading-[1.65] text-[#b5aca3] sm:text-[12.5px]">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          className="mt-10 flex justify-center"
        >
          <Button
            variant="primary"
            size="md"
            href="#signup"
            className="rounded-lg px-7 py-2.5 text-[12.5px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.6)]"
          >
            <span>Explore All Features</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
