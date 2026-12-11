"use client";

import React, { useState } from "react";
import { Lock, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#features" },
  { label: "About Us", href: "#story" },
  { label: "Contact Us", href: "#footer" },
  { label: "Blog", href: "#blog" },
];

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#070605]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[66px] max-w-[1120px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center">
          <span className="text-xl font-bold tracking-tight text-white">
            Inforisen
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-[13px] font-normal text-zinc-200">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-[#f58232]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="#signup"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-zinc-100 transition-colors hover:text-[#f58232]"
          >
            <Lock className="h-3.5 w-3.5 text-zinc-200" strokeWidth={1.75} />
            <span>Sign Up</span>
          </a>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            aria-pressed={darkMode}
            className={`relative flex h-7 w-[52px] items-center rounded-full p-[3px] transition-all duration-300 cursor-pointer ${
              darkMode
                ? "bg-gradient-to-r from-[#d96f21] via-[#f69c46] to-[#fde7a9] shadow-[0_0_16px_rgba(245,140,48,0.55)]"
                : "border border-orange-500/35 bg-[#1b140f]"
            }`}
          >
            <span
              className={`h-[22px] w-[22px] rounded-full transition-transform duration-300 ${
                darkMode
                  ? "translate-x-[24px] bg-white shadow-[0_0_8px_rgba(255,255,255,0.95)]"
                  : "translate-x-0 bg-orange-400"
              }`}
            />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden rounded-lg border border-white/15 p-2 text-zinc-200 hover:bg-white/5"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0b0806] px-4 py-4 space-y-3">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-1.5 text-sm text-zinc-200 hover:text-[#f58232]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 flex items-center justify-between border-t border-white/[0.08]">
            <a
              href="#signup"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-100 hover:text-[#f58232]"
            >
              <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Sign Up</span>
            </a>
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
              aria-pressed={darkMode}
              className={`relative flex h-7 w-[52px] items-center rounded-full p-[3px] transition-all duration-300 cursor-pointer ${
                darkMode
                  ? "bg-gradient-to-r from-[#d96f21] via-[#f69c46] to-[#fde7a9] shadow-[0_0_14px_rgba(245,140,48,0.5)]"
                  : "border border-orange-500/35 bg-[#1b140f]"
              }`}
            >
              <span
                className={`h-[22px] w-[22px] rounded-full transition-transform duration-300 ${
                  darkMode
                    ? "translate-x-[24px] bg-white shadow-[0_0_8px_rgba(255,255,255,0.95)]"
                    : "translate-x-0 bg-orange-400"
                }`}
              />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
