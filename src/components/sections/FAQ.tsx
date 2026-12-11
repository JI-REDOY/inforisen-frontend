"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Button from "../ui/Button";

const faqs = [
  {
    question: "How quickly do SMM panel orders start after placing?",
    answer:
      "Most instant-start services begin delivering within 1 minute of placing your order. You can monitor start counts and live delivery progress right inside your Inforisen dashboard.",
  },
  {
    question: "Is it safe to use Inforisen for my social media accounts?",
    answer:
      "Yes. We never ask for passwords or private login access. All services only require a public link and follow gradual, compliant delivery practices to keep accounts safe.",
  },
  {
    question: "What is the minimum deposit and which payments are supported?",
    answer:
      "You can deposit from as little as $1 using Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, and other verified Pay Station and EPS gateways.",
  },
  {
    question: "Do you offer API access and Child Panels for resellers?",
    answer:
      "Yes! Every account includes free REST API access for automated order syncing, and you can also launch a branded white-label Child Panel directly from our dashboard.",
  },
  {
    question: "How does the 5% Deposit Bonus special offer work?",
    answer:
      "Whenever you deposit $100 or more in a single transaction, an extra 5% bonus balance is automatically credited to your Inforisen wallet right away.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="relative flex flex-col justify-center overflow-hidden bg-[#060504] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      {/* Subtle Moody Color Nebula Backdrop matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 h-[420px] w-[480px] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(190,45,95,0.16)_0%,rgba(28,120,140,0.12)_48%,transparent_75%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/3 h-[380px] w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,119,46,0.16)_0%,transparent_72%)] blur-3xl"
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
              FAQ
            </span>

            <h2 className="font-mono text-2xl font-bold leading-[1.3] tracking-tight text-white sm:text-[26px]">
              Frequently Asked{" "}
              <span className="text-[#e8772e]">Questions</span>
            </h2>

            <p className="text-[13px] leading-[1.7] text-[#b5aca3] sm:text-[13.5px]">
              Have questions about orders, refills, deposits, or API setup? Find
              quick answers here or reach our 24/7 support team anytime.
            </p>

            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                href="#footer"
                className="rounded-lg px-6 py-2.5 text-[12.5px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.6)]"
              >
                <span>Contact Support</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Button>
            </div>
          </motion.div>

          {/* Right Interactive Accordion */}
          <div className="space-y-3 lg:col-span-7">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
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
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-white" : "text-[#f58232]"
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
                          {item.answer}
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
