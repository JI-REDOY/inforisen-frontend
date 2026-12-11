"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  ClipboardList,
  PackageCheck,
  Ticket,
  Users,
} from "lucide-react";
import Button from "../ui/Button";

function ThreeUsersIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Center person */}
      <circle
        cx="18"
        cy="12"
        r="3.2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M12.2 24.5c0-3.1 2.6-5.5 5.8-5.5s5.8 2.4 5.8 5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Left person */}
      <circle
        cx="9.5"
        cy="14.5"
        r="2.6"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M5 24.5c0-2.4 2-4.3 4.5-4.3 1.1 0 2.1.35 2.9.95"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Right person */}
      <circle
        cx="26.5"
        cy="14.5"
        r="2.6"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M31 24.5c0-2.4-2-4.3-4.5-4.3-1.1 0-2.1.35-2.9.95"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ServicesGearIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="18"
        cy="18"
        r="3.2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="18"
        cy="18"
        r="7.2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M16.1 6.2h3.8l.6 2.8c.8.2 1.6.5 2.3.9l2.4-1.5 2.7 2.7-1.5 2.4c.4.7.7 1.5.9 2.3l2.8.6v3.8l-2.8.6c-.2.8-.5 1.6-.9 2.3l1.5 2.4-2.7 2.7-2.4-1.5c-.7.4-1.5.7-2.3.9l-.6 2.8h-3.8l-.6-2.8c-.8-.2-1.6-.5-2.3-.9l-2.4 1.5-2.7-2.7 1.5-2.4c-.4-.7-.7-1.5-.9-2.3l-2.8-.6v-3.8l2.8-.6c.2-.8.5-1.6.9-2.3l-1.5-2.4 2.7-2.7 2.4 1.5c.7-.4 1.5-.7 2.3-.9l.6-2.8Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkleStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
    </svg>
  );
}

interface StatItem {
  label: string;
  value: string;
  target: number;
  glowCorner: "br" | "bl";
  renderIcon: () => React.ReactNode;
}

const stats: StatItem[] = [
  {
    label: "Total Active Users",
    value: "13,485",
    target: 13485,
    glowCorner: "br",
    renderIcon: () => <ThreeUsersIcon className="h-9 w-9 text-[#e8772e]" />,
  },
  {
    label: "Total Services",
    value: "4,298",
    target: 4298,
    glowCorner: "bl",
    renderIcon: () => <ServicesGearIcon className="h-9 w-9 text-[#e8772e]" />,
  },
  {
    label: "Total Users",
    value: "13,590",
    target: 13590,
    glowCorner: "br",
    renderIcon: () => (
      <Users className="h-8 w-8 text-[#e8772e]" strokeWidth={1.5} />
    ),
  },
  {
    label: "Total Orders",
    value: "13,90,199",
    target: 1390199,
    glowCorner: "bl",
    renderIcon: () => (
      <ClipboardList className="h-8 w-8 text-[#e8772e]" strokeWidth={1.5} />
    ),
  },
  {
    label: "Total Completed Orders",
    value: "11,09,869",
    target: 1109869,
    glowCorner: "br",
    renderIcon: () => (
      <PackageCheck className="h-8 w-8 text-[#e8772e]" strokeWidth={1.5} />
    ),
  },
  {
    label: "Total Ticket",
    value: "10,561",
    target: 10561,
    glowCorner: "bl",
    renderIcon: () => (
      <Ticket className="h-8 w-8 -rotate-12 text-[#e8772e]" strokeWidth={1.5} />
    ),
  },
];

function formatIndianGrouping(num: number): string {
  return num.toLocaleString("en-IN");
}

function AnimatedStatValue({
  target,
  fallback,
  active,
}: {
  target: number;
  fallback: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState<string>("0");

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    const duration = prefersReducedMotion ? 1 : 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setDisplay(progress >= 1 ? fallback : formatIndianGrouping(current));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target, fallback]);

  return <span>{display}</span>;
}

export default function StatsBar() {
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: true, amount: 0.12 });

  return (
    <section
      id="stats"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      {/* Symmetrical Left & Right Edge Orange Wing Glows matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-[40%] h-[420px] w-[560px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(218,108,36,0.52)_0%,rgba(165,72,18,0.24)_45%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-[40%] h-[420px] w-[560px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(218,108,36,0.52)_0%,rgba(165,72,18,0.24)_45%,transparent_72%)] blur-2xl"
      />

      {/* Subtle 4-Point Decorative Stars matching design */}
      <SparkleStar className="pointer-events-none absolute left-1/2 top-7 h-3 w-3 -translate-x-2 text-[#b86730]/85" />
      <SparkleStar className="pointer-events-none absolute left-[6%] top-[235px] hidden h-4 w-4 text-[#b86730]/80 md:block" />
      <SparkleStar className="pointer-events-none absolute right-[6%] top-[135px] hidden h-2.5 w-2.5 text-[#b86730]/75 md:block" />

      <div className="relative mx-auto w-full max-w-[1060px] px-4 sm:px-6 lg:px-8">
        {/* Top Row: Geist Mono Headline Left + Paragraph & CTA Right */}
        <div className="mb-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative space-y-3.5 lg:col-span-6"
          >
            <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
              Global Leader in SMM
            </span>

            <h2 className="font-mono text-[22px] font-semibold tracking-tight text-[#e8772e] sm:text-[25px]">
              #1 Global Growth Platform
            </h2>

            <p className="max-w-[405px] font-mono text-[18px] font-normal leading-[1.48] text-white sm:text-[21px]">
              Join us today, and let&apos;s take your social media expertise to
              the next level!
            </p>

            {/* Anchored Medium 4-Point Star directly under headline */}
            <SparkleStar className="pointer-events-none absolute -bottom-9 left-36 hidden h-9 w-9 text-[#8a4d24]/80 sm:block" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:col-span-6 lg:pt-8"
          >
            <p className="max-w-[460px] text-[13px] leading-[1.7] text-[#c7c0ba] sm:text-[13.5px]">
              We started as a wholesale SMM panel built for resellers. We grew
              into a platform trusted by creators, agencies, and brands across
              20+ countries, with one dashboard, fast delivery, and pricing that
              actually leaves room for profit.
            </p>
            <div>
              <Button
                variant="primary"
                size="md"
                href="#footer"
                className="rounded-lg px-5 py-2.5 text-[12.5px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.58)]"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* 6 Stat Cards: 4 Top + 2 Centered Bottom */}
        <div
          ref={gridRef}
          className="flex flex-wrap justify-center gap-4 sm:gap-5"
        >
          {stats.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex min-h-[152px] w-[calc(50%-8px)] flex-col items-center justify-center overflow-hidden rounded-xl border border-white/[0.14] bg-[#181412]/95 px-4 py-6 text-center transition-[border-color,box-shadow] duration-300 hover:border-[#e8772e]/65 hover:shadow-[0_14px_34px_-10px_rgba(232,119,46,0.34)] sm:w-[calc(33.333%-14px)] lg:w-[calc(25%-15px)]"
            >
              {/* Alternating Warm Corner Flare inside each card */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 opacity-90 transition-opacity duration-300 group-hover:opacity-100 ${
                  item.glowCorner === "br"
                    ? "bg-[radial-gradient(ellipse_at_bottom_right,rgba(232,119,46,0.44)_0%,rgba(232,119,46,0.12)_42%,transparent_72%)]"
                    : "bg-[radial-gradient(ellipse_at_bottom_left,rgba(232,119,46,0.44)_0%,rgba(232,119,46,0.12)_42%,transparent_72%)]"
                }`}
              />

              <div className="relative z-10 flex flex-col items-center">
                <div className="mb-3 transition-transform duration-300 group-hover:scale-110">
                  {item.renderIcon()}
                </div>
                <p className="text-[11px] font-medium text-zinc-300/90">
                  {item.label}
                </p>
                <p className="mt-1 text-[24px] font-bold tracking-tight text-[#e8772e] sm:text-[26px]">
                  <AnimatedStatValue
                    target={item.target}
                    fallback={item.value}
                    active={inView}
                  />
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Centered Bottom CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
          className="mt-9 flex justify-center"
        >
          <Button
            variant="primary"
            size="md"
            href="#services"
            className="min-w-[205px] rounded-lg px-7 py-2.5 text-[12.5px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.6)]"
          >
            <span>Starting Prices</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
