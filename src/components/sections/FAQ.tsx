"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import Button from "../ui/Button";

const faqs = [
  {
    question: "What is an SMM panel?",
    answer:
      "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    question: "Is my account safe? Do you need my password?",
    answer:
      "Yes, your account stays 100% safe. We never ask for your password, login credentials, or bank details — you only share a public post or profile link when placing an order.",
  },
  {
    question: "How fast does delivery start?",
    answer:
      "Most orders begin delivering within 1 minute of placement. Each service lists its estimated start time and speed transparently right on the order page.",
  },
  {
    question: "Do you offer refills?",
    answer:
      "Yes! Eligible services include built-in drop protection with automatic or one-click refill coverage directly from your Inforisen dashboard.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Every order is protected. If an order fails, delivers partially, or hits a gateway issue, submit a request from your dashboard and the balance is refunded to your panel wallet within 12 hours.",
  },
  {
    question: "What is drip feed delivery?",
    answer:
      "Drip feed gradually spreads larger engagement orders over time instead of delivering everything at once, keeping your social growth natural and algorithm-friendly.",
  },
  {
    question: "What is the minimum order?",
    answer:
      "Services start at just $0.01 with a minimum order of 100 units, and you can add funds starting from $1 so you can test any campaign with zero commitment.",
  },
];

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

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-68px)] lg:py-20 scroll-mt-[68px]"
    >
      {/* Exact Figma VR Cyberpunk Background Image */}
      <Image
        src="/images/faq-bg.jpg"
        alt=""
        fill
        aria-hidden="true"
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#070504]/45"
      />

      <div className="relative mx-auto w-full max-w-[980px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3.5 text-center lg:col-span-5 lg:pt-2 lg:text-left"
          >
            <LeftSparkles />

            <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
              Frequently Asked Question
            </span>

            <h2 className="font-mono text-[22px] font-medium leading-[1.35] tracking-tight text-white sm:text-[24px]">
              <span className="text-[#e8772e]">Most Asked Questions</span>
              <br />
              On Our SMM Panel
            </h2>

            <p className="mx-auto max-w-[300px] text-[11.5px] leading-[1.6] text-[#c7c0ba] sm:text-[12px] lg:mx-0">
              See our replies to some of the most asked questions about SMM
              panels.
            </p>

            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                href="#footer"
                className="rounded-lg px-6 py-2.5 text-[12px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.65)]"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Button>
            </div>
          </motion.div>

          {/* Right 7-Item Accordion (1st tab open by default) */}
          <div className="lg:col-span-7">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`transition-colors duration-200 ${
                    isOpen
                      ? "mb-1 overflow-hidden rounded-xl bg-gradient-to-b from-[#f78a40] via-[#ea6e22] to-[#d95712] shadow-[0_14px_34px_-6px_rgba(234,110,34,0.45)]"
                      : "border-b border-[#6e4529]/55"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className={`flex w-full items-center justify-between gap-4 px-5 text-left cursor-pointer sm:px-6 ${
                      isOpen ? "pt-4 pb-2" : "py-4"
                    }`}
                  >
                    <span
                      className={`text-[13.5px] font-semibold tracking-tight transition-colors duration-200 sm:text-[14.5px] ${
                        isOpen ? "text-white" : "text-zinc-100 hover:text-[#f08336]"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] transition-colors duration-200 ${
                        isOpen
                          ? "bg-white text-[#ea6e22]"
                          : "bg-[#f08336] text-white"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3 w-3" strokeWidth={2.8} />
                      ) : (
                        <Plus className="h-3 w-3" strokeWidth={2.8} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-[11.5px] leading-[1.68] text-white/95 sm:px-6 sm:text-[12px]">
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
