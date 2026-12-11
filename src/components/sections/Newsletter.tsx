"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Newsletter() {
  return (
    <section
      id="ecosystem"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-14 sm:py-16 lg:py-20 scroll-mt-[68px]"
    >
      <div className="relative mx-auto w-full max-w-[980px] space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Box 1: Verified by Pay Station */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="relative rounded-2xl border border-[#8c5a37]/75 bg-[#080605] px-5 pt-9 pb-6 sm:px-7 sm:pt-10 sm:pb-7"
        >
          {/* Top-Left Notched Logo Breaking Border matching Figma */}
          <div className="absolute -top-6 left-8 flex flex-col items-start bg-[#050403] px-3 sm:left-12">
            <span className="text-[10px] font-semibold tracking-wide text-zinc-200">
              Verified by
            </span>
            <Image
              src="/images/pay-station-logo.png"
              alt="Pay Station"
              width={408}
              height={120}
              className="mt-0.5 h-7 w-auto select-none object-contain sm:h-8"
            />
          </div>

          <div className="space-y-4">
            <Image
              src="/images/paystation-row-1.png"
              alt="Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay"
              width={1024}
              height={70}
              sizes="(max-width: 1024px) 95vw, 920px"
              className="h-auto w-full select-none object-contain"
            />
            <Image
              src="/images/paystation-row-2.png"
              alt="OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash"
              width={1024}
              height={70}
              sizes="(max-width: 1024px) 95vw, 920px"
              className="h-auto w-full select-none object-contain"
            />
          </div>
        </motion.div>

        {/* Box 2: Pay With EPS */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="relative rounded-2xl border border-[#8c5a37]/75 bg-[#080605] px-5 pt-9 pb-6 sm:px-7 sm:pt-10 sm:pb-7"
        >
          {/* Top-Left Notched EPS Logo Breaking Border matching Figma */}
          <div className="absolute -top-5 left-8 bg-[#050403] px-3 sm:left-12">
            <Image
              src="/images/icons/pay-with-eps.png"
              alt="Pay With EPS"
              width={410}
              height={108}
              className="h-7 w-auto select-none object-contain sm:h-8"
            />
          </div>

          <Image
            src="/images/eps-rows.png"
            alt="EPS Supported Local and International Payment Methods"
            width={1024}
            height={176}
            sizes="(max-width: 1024px) 95vw, 920px"
            className="h-auto w-full select-none object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
}
