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
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-68px)] lg:py-20 scroll-mt-[68px]"
    >
      <div className="relative mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 mx-auto max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
            Payment Methods
          </span>

          <h2 className="mt-3.5 font-mono text-[20px] font-medium leading-[1.35] tracking-tight sm:text-[23px] lg:text-[25px]">
            <span className="text-[#e8772e]">10+ Payment Methods Available</span>
            <br />
            <span className="text-white">
              For International User and Local Users
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-[590px] text-[11.5px] leading-[1.65] text-[#b5aca3] sm:text-[12px]">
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
              className="rounded-lg px-6 py-2.5 text-[12px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.65)]"
            >
              <span>Create An Account</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Button>
          </div>
        </motion.div>

        {/* 3D Orbit Rings & 8 Payment Logos (exact Figma PNG without extra CSS rings) */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mx-auto mt-2 max-w-[960px] sm:mt-4"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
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
              sizes="(max-width: 1024px) 95vw, 960px"
              className="h-auto w-full select-none object-contain"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
