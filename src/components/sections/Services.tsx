"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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
import Button from "../ui/Button";

interface PlatformTab {
  id: string;
  label: string;
  row: 1 | 2;
  iconBg: string;
  description: string;
  renderIcon: () => React.ReactNode;
}

const platforms: PlatformTab[] = [
  {
    id: "facebook",
    label: "Facebook",
    row: 1,
    iconBg: "bg-[#1877F2]",
    description:
      "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
    renderIcon: () => <FaFacebookF className="h-3 w-3 text-white" />,
  },
  {
    id: "instagram",
    label: "Instagram",
    row: 1,
    iconBg: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
    description:
      "Grow your Instagram presence with real followers, high-retention reels views, saves, and targeted post engagement. Built for creators, brands, and agencies seeking fast delivery and reliable account safety.",
    renderIcon: () => <FaInstagram className="h-3 w-3 text-white" />,
  },
  {
    id: "youtube",
    label: "YouTube",
    row: 1,
    iconBg: "bg-[#FF0000]",
    description:
      "Accelerate channel monetization and video ranking with high-retention YouTube views, watch hours, subscribers, and likes delivered steadily to keep your channel growing naturally.",
    renderIcon: () => <FaYoutube className="h-3 w-3 text-white" />,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    row: 1,
    iconBg: "bg-[#0A66C2]",
    description:
      "Strengthen your B2B authority and brand credibility with LinkedIn followers, profile connections, and post engagements tailored for founders, marketers, and enterprise teams.",
    renderIcon: () => <FaLinkedinIn className="h-3 w-3 text-white" />,
  },
  {
    id: "x",
    label: "X (Twitter)",
    row: 1,
    iconBg: "bg-zinc-900 border border-white/25",
    description:
      "Boost real-time visibility on X with instant followers, reposts, likes, and impressions designed to help announcements, threads, and brand campaigns trend faster.",
    renderIcon: () => <FaXTwitter className="h-2.5 w-2.5 text-white" />,
  },
  {
    id: "tiktok",
    label: "TikTok",
    row: 1,
    iconBg: "bg-zinc-900 border border-white/25",
    description:
      "Push your short-form videos onto the For You page using fast-starting TikTok views, followers, shares, and likes at wholesale panel rates starting from $0.01/1K.",
    renderIcon: () => <FaTiktok className="h-2.5 w-2.5 text-white" />,
  },
  {
    id: "telegram",
    label: "Telegram",
    row: 2,
    iconBg: "bg-[#26A5E4]",
    description:
      "Scale your Telegram channels and community groups effortlessly with active members, post views, and reactions delivered automatically around the clock.",
    renderIcon: () => <FaTelegram className="h-3 w-3 text-white" />,
  },
  {
    id: "spotify",
    label: "Spotify",
    row: 2,
    iconBg: "bg-[#1DB954]",
    description:
      "Increase artist visibility and playlist momentum with targeted Spotify plays, monthly listeners, track saves, and artist followers trusted by independent labels.",
    renderIcon: () => <FaSpotify className="h-3 w-3 text-white" />,
  },
  {
    id: "soundcloud",
    label: "Sound Cloud",
    row: 2,
    iconBg: "bg-[#FF5500]",
    description:
      "Promote new releases and podcasts on SoundCloud with steady plays, reposts, likes, and followers that build social proof and attract organic listeners.",
    renderIcon: () => <FaSoundcloud className="h-3 w-3 text-white" />,
  },
  {
    id: "threads",
    label: "Threads",
    row: 2,
    iconBg: "bg-zinc-900 border border-white/25",
    description:
      "Expand your conversational reach on Threads with authentic-looking followers, likes, and reposts synced seamlessly with your broader social strategy.",
    renderIcon: () => <FaThreads className="h-3 w-3 text-white" />,
  },
  {
    id: "discord",
    label: "Discord",
    row: 2,
    iconBg: "bg-[#5865F2]",
    description:
      "Grow vibrant Discord communities with server members, online boosts, and engagement packages ideal for Web3 projects, gaming hubs, and creator clubs.",
    renderIcon: () => <FaDiscord className="h-3 w-3 text-white" />,
  },
  {
    id: "traffic",
    label: "Traffic",
    row: 2,
    iconBg: "bg-[#2563EB]",
    description:
      "Drive geo-targeted website visits and referral traffic from real desktop and mobile sources to support SEO signals, landing pages, and campaign testing.",
    renderIcon: () => <FaGlobe className="h-3 w-3 text-white" />,
  },
  {
    id: "shopee",
    label: "Shopee",
    row: 2,
    iconBg: "bg-[#EE4D2D]",
    description:
      "Elevate your e-commerce storefront credibility with Shopee shop followers, product likes, and engagement services tailored for high-converting online sellers.",
    renderIcon: () => <SiShopee className="h-2.5 w-2.5 text-white" />,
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

export default function Services() {
  const [activeId, setActiveId] = useState<string>("facebook");
  const activePlatform =
    platforms.find((p) => p.id === activeId) ?? platforms[0];

  const row1 = platforms.filter((p) => p.row === 1);
  const row2 = platforms.filter((p) => p.row === 2);

  const renderTabButton = (tab: PlatformTab) => {
    const isActive = tab.id === activeId;
    return (
      <button
        key={tab.id}
        type="button"
        onClick={() => setActiveId(tab.id)}
        aria-pressed={isActive}
        className={`relative flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-[12px] font-medium transition-all duration-200 cursor-pointer ${
          isActive
            ? "bg-gradient-to-b from-[#ff9e5e] via-[#f57c2c] to-[#e46216] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_22px_-4px_rgba(245,124,44,0.65)]"
            : "border border-[#f58232]/25 bg-[#100d0b]/95 text-zinc-200 hover:border-[#f58232]/60 hover:bg-[#19130e] hover:text-white"
        }`}
      >
        <span
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${tab.iconBg}`}
        >
          {tab.renderIcon()}
        </span>
        <span className="whitespace-nowrap">{tab.label}</span>
      </button>
    );
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#0e0d0d] py-16 sm:py-20 lg:py-24"
    >
      {/* Botanical Pattern Background matching Figma */}
      <Image
        src="/images/services-bg.png"
        alt=""
        fill
        aria-hidden="true"
        sizes="100vw"
        className="pointer-events-none object-cover object-center grayscale brightness-125 contrast-125 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0c0b0b]/35"
      />

      <div className="relative mx-auto max-w-[980px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-10 max-w-4xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-full border border-[#5f432e]/70 bg-[#1f1610]/90 px-4 py-1 text-[11px] font-medium text-[#d4c4b5]">
            SMM Panel Services
          </span>

          <h2 className="mt-4 font-mono text-xl font-bold leading-[1.3] tracking-tight text-white sm:text-2xl lg:text-[25px]">
            Our Affordable{" "}
            <span className="text-[#e8772e]">SMM Panel Services</span> for Your
            Brand Success
          </h2>

          <p className="mx-auto mt-3.5 max-w-[660px] text-[12px] leading-[1.65] text-[#b5aca3] sm:text-[13px]">
            Our social media marketing panel services cover every major platform
            at prices starting at $0.01. Resellers, creators, and businesses use
            our panel to grow their follower base, increase engagement, and
            drive conversions without overspending on social media marketing.
          </p>
        </motion.div>

        {/* Platform Tabs: 6 on Row 1, 7 on Row 2 on Desktop; Wrapping Cleanly on Mobile */}
        <div className="mb-8 space-y-3">
          <div className="flex flex-wrap justify-center gap-2.5 lg:hidden">
            {platforms.map(renderTabButton)}
          </div>

          <div className="hidden lg:block space-y-3">
            <div className="grid grid-cols-6 gap-3">
              {row1.map(renderTabButton)}
            </div>
            <div className="grid grid-cols-7 gap-2.5">
              {row2.map(renderTabButton)}
            </div>
          </div>
        </div>

        {/* Active Platform Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePlatform.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="relative overflow-hidden rounded-2xl border border-[#8a522d]/60 bg-[#131211]/95 px-6 pt-6 pb-0 sm:px-10 sm:pt-8 lg:px-12 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            {/* Subtle Matte Micro-Texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_0)] [background-size:16px_16px] opacity-60"
            />

            <div className="relative grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:gap-8">
              {/* Left 3D Artwork (flush to bottom edge of card) */}
              <div className="md:col-span-6 flex items-end justify-center">
                <Image
                  src="/images/smm-panel.png"
                  alt={`Best SMM Panel for ${activePlatform.label}`}
                  width={622}
                  height={490}
                  sizes="(max-width: 768px) 85vw, 420px"
                  className="block h-auto w-full max-w-[380px] lg:max-w-[420px] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.6)]"
                />
              </div>

              {/* Right Content */}
              <div className="md:col-span-6 self-center space-y-4 pb-8 pt-2 text-center md:py-10 md:text-left">
                <h3 className="font-mono text-xl font-bold tracking-tight text-[#e8772e] sm:text-[22px]">
                  Best SMM Panel for {activePlatform.label}
                </h3>

                <p className="max-w-[440px] mx-auto md:mx-0 text-[12.5px] leading-[1.7] text-[#c7c0ba] sm:text-[13.5px]">
                  {activePlatform.description}
                </p>

                <div className="pt-2">
                  <Button
                    variant="primary"
                    size="md"
                    href="#signup"
                    className="rounded-lg px-6 py-2.5 text-[12.5px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.58)]"
                  >
                    <span>Our {activePlatform.label} Service</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Centered CTA */}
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
            <span>View More Services &amp; Prices</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Button>
        </motion.div>
      </div>

      {/* Subtle Bottom Divider Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f58232]/25 to-transparent"
      />
    </section>
  );
}
