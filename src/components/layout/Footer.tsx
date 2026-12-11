"use client";

import React from "react";
import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Sign Up", href: "#signup" },
];

const helpLinks = [
  { label: "API", href: "#key-features" },
  { label: "Payment Method", href: "#payments" },
  { label: "Blog", href: "#blog" },
  { label: "Tutorial Video", href: "#how-it-works" },
];

const serviceLinks = [
  { label: "Facebook SMM Panel", href: "#services" },
  { label: "Youtube SMM Channel", href: "#services" },
  { label: "TikTok SMM Channel", href: "#services" },
  { label: "X(Twitter) SMM Channel", href: "#services" },
  { label: "Telegram SMM Channel", href: "#services" },
  { label: "Spotify SMM Channel", href: "#services" },
];

const serviceAreas = [
  { label: "SMM Panel BD", href: "#story" },
  { label: "SMM Panel UK", href: "#story" },
  { label: "SMM Panel India", href: "#story" },
  { label: "SMM Panel Indonesia", href: "#story" },
  { label: "SMM Panel Thailand", href: "#story" },
  { label: "SMM Panel Pakistan", href: "#story" },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#050403] pt-16 pb-0 scroll-mt-[68px]"
    >
      {/* Subtle Ambient Warm Center Glow behind Footer Links */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_at_bottom,rgba(232,125,50,0.24)_0%,rgba(140,65,20,0.08)_48%,transparent_75%)]"
      />

      <div
        id="signup"
        className="relative z-10 mx-auto w-full max-w-[1020px] px-4 sm:px-6 lg:px-8"
      >
        {/* Top Row: Brand Outline Logo + Tagline Left | Follow Us On Social Media Right */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#7a4b2a]/55 pb-8 md:flex-row md:items-center">
          <a href="#home" className="block max-w-[330px]">
            <Image
              src="/images/footer-brand.png"
              alt="Inforisen — World's best and cheapest wholesale SMM Panel services provider"
              width={660}
              height={176}
              className="h-auto w-full select-none object-contain"
            />
          </a>

          <div className="w-full max-w-[260px]">
            <Image
              src="/images/footer-socials.png"
              alt="Follow Us On Social Media"
              width={520}
              height={130}
              className="h-auto w-full select-none object-contain"
            />
          </div>
        </div>

        {/* 5-Column Links & Contact Grid matching Figma */}
        <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-3 lg:grid-cols-12">
          {/* Address & Email */}
          <div className="col-span-2 space-y-5 sm:col-span-3 lg:col-span-3">
            <div>
              <h3 className="text-[12.5px] font-semibold text-[#e8772e]">
                Address
              </h3>
              <p className="mt-2.5 max-w-[200px] text-[11.5px] leading-[1.65] text-[#c7c0ba]">
                Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
              </p>
            </div>
            <div>
              <h3 className="text-[12.5px] font-semibold text-[#e8772e]">
                Email
              </h3>
              <a
                href="mailto:info@dummy.com"
                className="mt-2 inline-block text-[11.5px] text-[#c7c0ba] transition-colors hover:text-white"
              >
                info@dummy.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[12.5px] font-semibold text-[#e8772e]">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2.5 text-[11.5px] text-[#c7c0ba]">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div className="lg:col-span-2">
            <h3 className="text-[12.5px] font-semibold text-[#e8772e]">Help</h3>
            <ul className="mt-3 space-y-2.5 text-[11.5px] text-[#c7c0ba]">
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[12.5px] font-semibold text-[#e8772e]">
              Our Services
            </h3>
            <ul className="mt-3 space-y-2.5 text-[11.5px] text-[#c7c0ba]">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Area */}
          <div className="lg:col-span-2">
            <h3 className="text-[12.5px] font-semibold text-[#e8772e]">
              Service Area
            </h3>
            <ul className="mt-3 space-y-2.5 text-[11.5px] text-[#c7c0ba]">
              {serviceAreas.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright & Legal Row */}
        <div className="flex flex-col items-center justify-between gap-3 pt-2 pb-10 text-[10.5px] text-[#b5aca3] sm:flex-row">
          <p>
            &copy; Copyright 2026 inforisen | Owned and Operated by IT ORM |
            Trade License (TRAD/CHTG/001212/2025)
          </p>
          <div className="flex items-center gap-5">
            <a href="#footer" className="transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href="#footer" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>

      {/* Bottom 4K Vector Outlined Wordmark + Frosted Horizon Glass Slats */}
      <div className="relative mt-4 w-full overflow-hidden pt-4">
        {/* Crisp Vector Outlined Wordmark (zero pixelation at any resolution) */}
        <div className="relative z-10 mx-auto flex max-w-[920px] justify-center px-6">
          <svg
            viewBox="0 0 900 185"
            className="h-auto w-full select-none overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="footerWordStroke"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ffd7a8" stopOpacity="0.92" />
                <stop offset="55%" stopColor="#f08c3a" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#b85618" stopOpacity="0.65" />
              </linearGradient>
              <filter
                id="footerWordGlow"
                x="-10%"
                y="-20%"
                width="120%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <text
              x="50%"
              y="148"
              textAnchor="middle"
              fill="none"
              stroke="url(#footerWordStroke)"
              strokeWidth="2.4"
              filter="url(#footerWordGlow)"
              className="font-sans text-[156px] font-bold tracking-[0.02em]"
            >
              Inforisen
            </text>
          </svg>
        </div>

        {/* Silky Sunrise Horizon Glow + Razor-Sharp Frosted Glass Horizontal Slats */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-20 -mt-16 h-28 w-full sm:-mt-24 sm:h-40"
        >
          {/* Warm Bright Sunrise Core */}
          <div className="absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(ellipse_32%_85%_at_50%_105%,rgba(255,240,220,0.92)_0%,rgba(235,140,70,0.48)_38%,rgba(130,55,15,0.16)_65%,transparent_88%)]" />
          {/* 6 Frosted Glass Horizontal Slats */}
          <div className="relative flex h-full w-full flex-col">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="flex-1 border-t border-white/[0.11] bg-black/20 backdrop-blur-[4px]"
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
