"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";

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

export default function PaymentMethods() {
  return (
    <section
      id="payments"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      <div className="relative mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-full border border-[#5f432e]/70 bg-[#1f1610]/90 px-4 py-1 text-[11px] font-medium text-[#d4c4b5]">
            Payment Methods
          </span>

          <h2 className="mt-4 font-mono text-xl font-bold leading-[1.35] tracking-tight sm:text-2xl lg:text-[26px]">
            <span className="text-[#e8772e]">10+ Payment Methods Available</span>
            <br />
            <span className="text-white">
              For International User and Local Users
            </span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-[650px] text-[12px] leading-[1.65] text-[#b5aca3] sm:text-[13px]">
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket,
            Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch,
            Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted. Every
            transaction is verified through Pay Station and EPS gateways.
          </p>

          <div className="mt-6 flex justify-center">
            <Button
              variant="primary"
              size="md"
              href="#signup"
              className="rounded-lg px-6 py-2.5 text-[12.5px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.6)]"
            >
              <span>Create An Account</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Button>
          </div>
        </motion.div>

        {/* 3D Orbit Rings & Payment Logos */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative mx-auto mt-4 max-w-[920px] sm:mt-6"
        >
          {/* Subtle Warm Ambient Glow Under Orbit */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-6 bottom-6 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,119,46,0.12)_0%,rgba(140,65,20,0.05)_48%,transparent_75%)] blur-2xl"
          />

          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >
            <Image
              src="/images/payment-methods-orbit.png"
              alt="Supported International and Local Payment Methods"
              width={1024}
              height={402}
              sizes="(max-width: 1024px) 95vw, 920px"
              className="h-auto w-full select-none object-contain drop-shadow-[0_0_24px_rgba(255,255,255,0.06)]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
