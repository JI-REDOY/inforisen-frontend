"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Button from "../ui/Button";

const advantages = [
  {
    title: "Direct Main Provider — Zero Middlemen",
    content:
      "Every service on Inforisen is sourced directly from verified infrastructure, cutting out reseller markups so you get reliable speed and the lowest rates from $0.01/1K.",
  },
  {
    title: "100% Password-Free Account Safety",
    content:
      "We never ask for account passwords or admin credentials. Simply paste your public profile or post link and let our compliant delivery handle the rest safely.",
  },
  {
    title: "Automated API & Mass Order Tools",
    content:
      "Place hundreds of orders simultaneously or integrate our JSON API in minutes so your agency storefront runs hands-free day and night.",
  },
  {
    title: "Local & International Payment Convenience",
    content:
      "Fund your balance starting from $1 using bKash, Nagad, Rocket, Upay, Visa, Mastercard, or UnionPay with instant balance credit.",
  },
  {
    title: "Guaranteed Drop Refill & Live Support",
    content:
      "Eligible packages come with built-in refill guarantees backed by our 24/7 support engineers whenever you need assistance.",
  },
];

export default function Advantages() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="advantages"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      {/* Subtle Faint Network Grid Dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(232,119,46,0.08)_1px,transparent_0)] [background-size:28px_28px] opacity-40"
      />

      <div className="relative mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-4 lg:col-span-5"
          >
            <span className="inline-flex items-center rounded-full border border-[#5f432e]/70 bg-[#1f1610]/90 px-4 py-1 text-[11px] font-medium text-[#d4c4b5]">
              Why Choose Us
            </span>

            <h2 className="font-mono text-2xl font-bold leading-[1.3] tracking-tight text-white sm:text-[26px]">
              Key Advantages of{" "}
              <span className="text-[#e8772e]">Inforisen SMM Panel</span>
            </h2>

            <p className="text-[13px] leading-[1.7] text-[#b5aca3] sm:text-[13.5px]">
              Built from the ground up for marketers, creators, and high-volume
              resellers who value speed, honest pricing, and dependable delivery.
            </p>

            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                href="#signup"
                className="rounded-lg px-6 py-2.5 text-[12.5px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.6)]"
              >
                <span>Get Started Now</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Button>
            </div>
          </motion.div>

          {/* Right Interactive Accordion matching Orange Active Card */}
          <div className="space-y-3 lg:col-span-7">
            {advantages.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.title}
                  className={`overflow-hidden rounded-xl transition-all duration-300 ${
                    isOpen
                      ? "bg-gradient-to-b from-[#ff9a57] via-[#f57c2c] to-[#e46216] shadow-[0_14px_32px_-6px_rgba(245,124,44,0.5)]"
                      : "border border-white/[0.08] bg-[#12100e]/90 hover:border-[#f58232]/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span
                      className={`text-[14px] font-semibold tracking-tight sm:text-[15px] ${
                        isOpen ? "text-white" : "text-zinc-100"
                      }`}
                    >
                      {item.title}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "rotate-180 text-white"
                          : "text-[#f58232]"
                      }`}
                      strokeWidth={2.2}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-[12.5px] leading-[1.65] text-white/95 sm:text-[13px]">
                          {item.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
