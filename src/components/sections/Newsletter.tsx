"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaDiscord,
  FaFacebookF,
  FaGlobe,
  FaInstagram,
  FaLinkedinIn,
  FaSoundcloud,
  FaSpotify,
  FaTelegram,
  FaThreads,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { SiShopee } from "react-icons/si";

const payStationMethods = [
  { name: "Visa", color: "text-[#60a5fa]" },
  { name: "Mastercard", color: "text-[#fb923c]" },
  { name: "Amex", color: "text-[#38bdf8]" },
  { name: "UnionPay", color: "text-[#2dd4bf]" },
  { name: "bKash", color: "text-[#f472b6]" },
  { name: "Nagad", color: "text-[#fb7185]" },
  { name: "Rocket", color: "text-[#c084fc]" },
  { name: "Upay", color: "text-[#facc15]" },
  { name: "OK Wallet", color: "text-[#4ade80]" },
  { name: "CellFin", color: "text-[#60a5fa]" },
  { name: "CityTouch", color: "text-[#f87171]" },
  { name: "NexusPay", color: "text-[#34d399]" },
  { name: "Dmoney", color: "text-[#f59e0b]" },
  { name: "MCash", color: "text-[#a78bfa]" },
];

const epsGateways = [
  { name: "bKash EPS", color: "text-[#f472b6]" },
  { name: "Nagad EPS", color: "text-[#fb7185]" },
  { name: "Rocket EPS", color: "text-[#c084fc]" },
  { name: "Visa Local", color: "text-[#60a5fa]" },
  { name: "Mastercard", color: "text-[#fb923c]" },
  { name: "MTB Bank", color: "text-[#34d399]" },
  { name: "Islamic Wallet", color: "text-[#4ade80]" },
  { name: "Tap Wallet", color: "text-[#facc15]" },
  { name: "DBL Nexus", color: "text-[#38bdf8]" },
  { name: "MeghnaPay", color: "text-[#fb923c]" },
  { name: "City Bank", color: "text-[#f87171]" },
  { name: "EBL Sky", color: "text-[#60a5fa]" },
  { name: "BRAC Bank", color: "text-[#2dd4bf]" },
  { name: "DBBL Net", color: "text-[#a78bfa]" },
];

const platformBadges = [
  { name: "Facebook", icon: FaFacebookF, bg: "bg-[#1877F2]" },
  {
    name: "Instagram",
    icon: FaInstagram,
    bg: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
  },
  { name: "YouTube", icon: FaYoutube, bg: "bg-[#FF0000]" },
  { name: "LinkedIn", icon: FaLinkedinIn, bg: "bg-[#0A66C2]" },
  { name: "X", icon: FaXTwitter, bg: "bg-zinc-800" },
  { name: "TikTok", icon: FaTiktok, bg: "bg-zinc-800" },
  { name: "Telegram", icon: FaTelegram, bg: "bg-[#26A5E4]" },
  { name: "Spotify", icon: FaSpotify, bg: "bg-[#1DB954]" },
  { name: "SoundCloud", icon: FaSoundcloud, bg: "bg-[#FF5500]" },
  { name: "Threads", icon: FaThreads, bg: "bg-zinc-800" },
  { name: "Discord", icon: FaDiscord, bg: "bg-[#5865F2]" },
  { name: "Traffic", icon: FaGlobe, bg: "bg-[#2563EB]" },
  { name: "Shopee", icon: SiShopee, bg: "bg-[#EE4D2D]" },
];

export default function Newsletter() {
  return (
    <section
      id="ecosystem"
      className="relative flex flex-col justify-center overflow-hidden bg-[#060504] py-12 sm:py-16 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      <div className="relative mx-auto w-full max-w-[1000px] space-y-6 px-4 sm:px-6 lg:px-8">
        {/* Block 1: Pay Station Verified Payment Gateways */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-white/[0.08] bg-[#100e0c]/95 p-5 sm:p-6"
        >
          <p className="mb-4 text-center font-mono text-[11px] font-semibold uppercase tracking-widest text-[#d4c4b5]">
            Pay With <span className="text-[#e8772e]">Pay Station</span> — Global
            &amp; Local Cards
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-7">
            {payStationMethods.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-center rounded-lg border border-white/[0.07] bg-[#171411] px-3 py-2 text-[11.5px] font-semibold transition-colors hover:border-[#f58232]/45"
              >
                <span className={item.color}>{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Block 2: Exact Pay With EPS Logo + EPS Gateways Grid */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="rounded-2xl border border-white/[0.08] bg-[#100e0c]/95 p-5 sm:p-6"
        >
          <div className="mb-4 flex items-center justify-center sm:justify-start">
            <Image
              src="/images/icons/pay-with-eps.png"
              alt="Pay With EPS"
              width={410}
              height={108}
              className="h-7 w-auto object-contain sm:h-8"
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-7">
            {epsGateways.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-center rounded-lg border border-white/[0.07] bg-[#171411] px-3 py-2 text-[11.5px] font-semibold transition-colors hover:border-[#f58232]/45"
              >
                <span className={item.color}>{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Block 3: Supported Social Platforms Compact Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="rounded-2xl border border-white/[0.08] bg-[#100e0c]/95 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {platformBadges.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.name}
                  className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-[#171411] px-3 py-2 text-[11.5px] font-medium text-zinc-200 transition-colors hover:border-[#f58232]/45"
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-white ${p.bg}`}
                  >
                    <Icon className="h-2.5 w-2.5" />
                  </span>
                  <span>{p.name}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
