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

      {/* Bottom Giant Outlined Wordmark + Horizon Glass Slats matching Figma */}
      <div className="relative mt-2 w-full overflow-hidden">
        <div className="mx-auto flex max-w-[740px] justify-center px-6">
          <Image
            src="/images/footer-wordmark.png"
            alt="Inforisen"
            width={1024}
            height={160}
            aria-hidden="true"
            className="h-auto w-full select-none object-contain opacity-85"
          />
        </div>
        <div className="relative -mt-10 w-full sm:-mt-16">
          <Image
            src="/images/footer-horizon.png"
            alt=""
            width={1920}
            height={220}
            aria-hidden="true"
            className="block h-auto w-full select-none object-cover"
          />
        </div>
      </div>
    </footer>
  );
}
