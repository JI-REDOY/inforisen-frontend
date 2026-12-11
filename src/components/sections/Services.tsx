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
            ? "bg-gradient-to-b from-[#ff9e5e] via-[#f57c2c] to-[#e46216] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_8px_24px_-4px_rgba(245,124,44,0.7)]"
            : "border border-[#7a4b2a]/50 bg-[#0e0c0a]/90 text-zinc-200 hover:border-[#f58232]/70 hover:bg-[#19130e] hover:text-white"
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
      className="relative flex flex-col justify-center overflow-hidden border-t border-white/[0.06] bg-[#0e0d0d] pt-16 pb-10 sm:pt-20 sm:pb-12 lg:min-h-[calc(100svh-66px)] lg:py-16 scroll-mt-[66px]"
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

      <div className="relative mx-auto w-full max-w-[980px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-10 max-w-4xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
            SMM Panel Services
          </span>

          <h2 className="mt-3.5 font-mono text-[20px] font-medium leading-[1.3] tracking-tight text-white sm:text-[23px] lg:text-[24px]">
            Our Affordable{" "}
            <span className="text-[#e8772e]">SMM Panel Services</span> for Your
            Brand Success
          </h2>

          <p className="mx-auto mt-3 max-w-[640px] text-[11.5px] leading-[1.65] text-[#b5aca3] sm:text-[12.5px]">
            Our social media marketing panel services cover every major platform
            at prices starting at $0.01. Resellers, creators, and businesses use
            our panel to grow their follower base, increase engagement, and
            drive conversions without overspending on social media marketing.
          </p>
        </motion.div>

        {/* Platform Tabs: 6 on Row 1, 7 on Row 2 on Desktop; Wrapping Cleanly on Mobile */}
        <div className="mb-7 space-y-3">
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
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePlatform.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-2xl border border-[#8a522d]/65 bg-[#131211]/95 px-6 py-6 sm:px-10 sm:py-7 lg:px-12 lg:py-7 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            {/* Subtle Matte Micro-Grain Texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              }}
            />

            <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8">
              {/* Left 3D Artwork (Balanced Centered Framing matching Figma) */}
              <div className="flex items-center justify-center md:col-span-6">
                <Image
                  src="/images/smm-panel.png"
                  alt={`Best SMM Panel for ${activePlatform.label}`}
                  width={622}
                  height={490}
                  sizes="(max-width: 768px) 85vw, 450px"
                  className="block h-auto w-full max-w-[390px] object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.6)] lg:max-w-[445px]"
                />
              </div>

              {/* Right Content */}
              <div className="space-y-3.5 text-center md:col-span-6 md:text-left">
                <h3 className="font-mono text-[18px] font-semibold tracking-tight text-[#e8772e] sm:text-[19px]">
                  Best SMM Panel for {activePlatform.label}
                </h3>

                <p className="mx-auto max-w-[420px] text-[12px] leading-[1.7] text-[#c7c0ba] sm:text-[12.5px] md:mx-0">
                  {activePlatform.description}
                </p>

                <div className="pt-2">
                  <Button
                    variant="primary"
                    size="md"
                    href="#signup"
                    className="rounded-lg px-5 py-2.5 text-[12px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.6)]"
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
          className="mt-9 flex justify-center"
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

        {/* Exact Figma Glowing Orange Bottom Divider */}
        <div className="mt-10 flex justify-center">
          <Image
            src="/images/section-divider.png"
            alt=""
            width={1024}
            height={23}
            aria-hidden="true"
            className="h-auto w-full max-w-[960px] select-none object-contain opacity-90"
          />
        </div>
      </div>
    </section>
  );
}
