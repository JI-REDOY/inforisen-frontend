"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTelegram,
  FaYoutube,
} from "react-icons/fa6";
import Button from "../ui/Button";

const footerLinks = {
  quickLinks: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Payment Methods", href: "#payments" },
  ],
  services: [
    { label: "Facebook SMM", href: "#services" },
    { label: "Instagram SMM", href: "#services" },
    { label: "YouTube Growth", href: "#services" },
    { label: "TikTok & Telegram", href: "#services" },
  ],
  company: [
    { label: "Our Story", href: "#story" },
    { label: "Affiliate Program", href: "#earn-money" },
    { label: "API Docs", href: "#features" },
    { label: "Blog", href: "#blog" },
  ],
  support: [
    { label: "FAQ", href: "#faq" },
    { label: "Terms of Service", href: "#footer" },
    { label: "Privacy Policy", href: "#footer" },
    { label: "Contact Support", href: "mailto:dev@inforisen.com" },
  ],
};

const socials = [
  { label: "Facebook", icon: FaFacebookF, href: "#footer" },
  { label: "Instagram", icon: FaInstagram, href: "#footer" },
  { label: "LinkedIn", icon: FaLinkedinIn, href: "#footer" },
  { label: "Telegram", icon: FaTelegram, href: "#footer" },
  { label: "YouTube", icon: FaYoutube, href: "#footer" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#050403] pt-16 pb-10"
    >
      {/* Warm Horizon Sunrise Glow at Bottom Center matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_at_bottom,rgba(245,140,60,0.38)_0%,rgba(190,85,22,0.14)_40%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-24 w-[420px] -translate-x-1/2 rounded-full bg-[#ffd6a5]/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand + Newsletter Form */}
        <div
          id="signup"
          className="mb-12 flex flex-col items-start justify-between gap-8 border-b border-white/[0.08] pb-10 md:flex-row md:items-center"
        >
          <div className="max-w-sm space-y-2.5">
            <a href="#home" className="inline-flex items-center">
              <span className="text-2xl font-bold tracking-tight text-white">
                Inforisen
              </span>
            </a>
            <p className="text-[12.5px] leading-[1.65] text-[#b5aca3]">
              World&apos;s best and cheapest SMM panel services provider. 4,562+
              services across 12 platforms with instant automated delivery.
            </p>
          </div>

          <div className="w-full max-w-md">
            <p className="mb-2 text-[12px] font-medium text-[#d4c4b5]">
              Subscribe for bonus offers &amp; wholesale updates
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-xl border border-[#f58232]/40 bg-[#1a130e] px-4 py-3 text-xs font-medium text-[#ffa25c]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Thanks for subscribing! Watch your inbox for offers.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-2.5 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address"
                    className="w-full rounded-lg border border-white/15 bg-[#120f0d] py-2.5 pl-10 pr-4 text-[13px] text-white placeholder:text-zinc-500 focus:border-[#f58232] focus:outline-none"
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="rounded-lg px-5 py-2.5 text-[12.5px]"
                >
                  <span>Subscribe</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Links Columns */}
        <div className="grid grid-cols-2 gap-8 pb-12 sm:grid-cols-4">
          <div>
            <h3 className="font-mono text-[12px] font-semibold uppercase tracking-wider text-[#e8772e]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-[#b5aca3]">
              {footerLinks.quickLinks.map((link) => (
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

          <div>
            <h3 className="font-mono text-[12px] font-semibold uppercase tracking-wider text-[#e8772e]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-[#b5aca3]">
              {footerLinks.services.map((link) => (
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

          <div>
            <h3 className="font-mono text-[12px] font-semibold uppercase tracking-wider text-[#e8772e]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-[#b5aca3]">
              {footerLinks.company.map((link) => (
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

          <div>
            <h3 className="font-mono text-[12px] font-semibold uppercase tracking-wider text-[#e8772e]">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-[#b5aca3]">
              {footerLinks.support.map((link) => (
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

        {/* Giant Subtle Brand Watermark + Bottom Copyright Bar */}
        <div className="relative pt-4 text-center">
          <p
            aria-hidden="true"
            className="pointer-events-none select-none font-mono text-5xl font-extrabold tracking-[0.22em] text-white/[0.06] sm:text-7xl md:text-8xl"
          >
            INFORISEN
          </p>

          <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row">
            <p className="text-[12px] text-[#b5aca3]">
              &copy; 2026 Inforisen. All rights reserved.
            </p>
            <div className="flex items-center gap-2.5">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#120f0d]/90 text-zinc-300 transition-all hover:border-[#f58232]/60 hover:text-[#f58232]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
