"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";

function ChartBoxIcon() {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#7c4d2d]/70 bg-[#1a130e] p-2 shadow-inner">
      <svg viewBox="0 0 32 32" fill="none" className="h-full w-full">
        <rect x="4" y="18" width="5" height="9" rx="1.5" fill="#38bdf8" />
        <rect x="12" y="13" width="5" height="14" rx="1.5" fill="#fbbf24" />
        <rect x="20" y="7" width="5" height="20" rx="1.5" fill="#4ade80" />
        <path
          d="M5 14L13 9L18 11L26 4"
          stroke="#f97316"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function RocketBoxIcon() {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#7c4d2d]/70 bg-[#120e0b] p-2 shadow-inner">
      <svg viewBox="0 0 32 32" fill="none" className="h-full w-full">
        <path
          d="M23.5 8.5C19 8.5 14.2 11.2 11.6 15.2L9.2 17.6L14.4 22.8L16.8 20.4C20.8 17.8 23.5 13 23.5 8.5Z"
          fill="#e2e8f0"
        />
        <path
          d="M23.5 8.5C21.2 8.5 19.2 9.2 17.5 10.3L21.7 14.5C22.8 12.8 23.5 10.8 23.5 8.5Z"
          fill="#38bdf8"
        />
        <circle cx="17.2" cy="14.8" r="2.2" fill="#3b82f6" />
        <path d="M11.6 15.2L7.5 15.8L9.8 18.6L11.6 15.2Z" fill="#f97316" />
        <path d="M16.8 20.4L16.2 24.5L13.4 22.2L16.8 20.4Z" fill="#f97316" />
        <path
          d="M9.5 19.8L6 26L12.2 22.5L9.5 19.8Z"
          fill="#fbbf24"
        />
      </svg>
    </div>
  );
}

interface AdvantageCard {
  title: string;
  description: string;
  gradientDirection: "bottom" | "top";
  iconSrc?: string;
  customIcon?: "chart" | "rocket";
}

const advantages: AdvantageCard[] = [
  {
    iconSrc: "/images/icons/icon-star.png",
    title: "High-Quality Engagements",
    description:
      "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
    gradientDirection: "bottom",
  },
  {
    customIcon: "chart",
    title: "Wide Range of Services",
    description:
      "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
    gradientDirection: "top",
  },
  {
    customIcon: "rocket",
    title: "User-Friendly Dashboard",
    description:
      "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance.",
    gradientDirection: "bottom",
  },
  {
    iconSrc: "/images/icons/icon-price-up.png",
    title: "Cost-Effective SMM Services (From $0.01)",
    description:
      "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
    gradientDirection: "bottom",
  },
  {
    iconSrc: "/images/icons/icon-mobile-pay.png",
    title: "10+ methods Payment Systems",
    description:
      "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
    gradientDirection: "top",
  },
  {
    iconSrc: "/images/icons/icon-power.png",
    title: "Orders start in 1 minute",
    description:
      "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
    gradientDirection: "bottom",
  },
  {
    iconSrc: "/images/icons/icon-support.png",
    title: "Avg response under 5 minutes (24/7 Support)",
    description:
      "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
    gradientDirection: "bottom",
  },
  {
    iconSrc: "/images/icons/icon-coin-arrows.png",
    title: "Refund Opportunity",
    description:
      "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
    gradientDirection: "top",
  },
  {
    iconSrc: "/images/icons/icon-global.png",
    title: "Country-Specific Services",
    description:
      "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
    gradientDirection: "bottom",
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
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-68px)] lg:py-20 scroll-mt-[68px]"
    >
      {/* Exact Figma bg-glow.png Wing Glow masked smoothly top & bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 4%, black 28%, black 76%, transparent 98%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 4%, black 28%, black 76%, transparent 98%)",
        }}
      >
        <Image
          src="/images/bg-glow.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[980px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-11 max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
            The Key Power
          </span>

          <h2 className="mt-3.5 font-mono text-[20px] font-medium leading-[1.35] tracking-tight text-white sm:text-[23px] lg:text-[25px]">
            Advantages of Using{" "}
            <span className="text-[#e8772e]">Our Top SMM Panels Services</span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-[560px] text-[11px] leading-[1.65] text-[#b5aca3] sm:text-[12px]">
            Every order you place on our premium SMM panel comes backed by
            quality delivery, competitive pricing, and support that keeps your
            campaigns running without interruption.
          </p>
        </motion.div>

        {/* 3x3 Cards Grid with Exact Alternating Dark/Warm-Brown Gradients */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {advantages.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden rounded-2xl border border-[#804c2a]/55 p-6 transition-[border-color,box-shadow] duration-300 hover:border-[#f08336]/80 hover:shadow-[0_14px_34px_-10px_rgba(232,119,46,0.3)] ${
                item.gradientDirection === "top"
                  ? "bg-gradient-to-b from-[#452613] via-[#1c110a] to-[#080604]"
                  : "bg-gradient-to-b from-[#090705] via-[#1a100a] to-[#452613]"
              }`}
            >
              <div className="relative z-10">
                <div className="mb-4 transition-transform duration-300 group-hover:scale-105">
                  {item.iconSrc ? (
                    <Image
                      src={item.iconSrc}
                      alt={item.title}
                      width={44}
                      height={44}
                      className="h-11 w-11 rounded-xl object-contain"
                    />
                  ) : item.customIcon === "chart" ? (
                    <ChartBoxIcon />
                  ) : (
                    <RocketBoxIcon />
                  )}
                </div>

                <h3 className="text-[14px] font-semibold leading-[1.35] tracking-tight text-[#d87c3e] sm:text-[14.5px]">
                  {item.title}
                </h3>

                <p className="mt-2 text-[11px] leading-[1.65] text-[#c7c0ba] sm:text-[11.5px]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Centered CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          className="mt-9 flex justify-center"
        >
          <Button
            variant="primary"
            size="md"
            href="#signup"
            className="rounded-lg px-6 py-2.5 text-[12px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.65)]"
          >
            <span>Buy Now</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
