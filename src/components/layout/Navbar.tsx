"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#key-features" },
  { label: "About Us", href: "#story-intro" },
  { label: "Contact Us", href: "#footer" },
  { label: "Blog", href: "#blog" },
];

function subscribeTheme(callback: () => void) {
  window.addEventListener("inforisen-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("inforisen-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): "dark" | "light" {
  try {
    return window.localStorage.getItem("inforisen-theme") === "light"
      ? "light"
      : "dark";
  } catch {
    return "dark";
  }
}

function getThemeServerSnapshot(): "dark" | "light" {
  return "dark";
}

export default function Navbar() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const darkMode = theme === "dark";
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next = darkMode ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("inforisen-theme", next);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event("inforisen-theme-change"));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#070605]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1220px] items-center justify-between px-6 sm:px-8">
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
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={!darkMode}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className={`relative flex h-7 w-[52px] items-center rounded-full p-[3px] transition-all duration-300 cursor-pointer ${
              darkMode
                ? "bg-gradient-to-r from-[#d96f21] via-[#f69c46] to-[#fde7a9] shadow-[0_0_16px_rgba(245,140,48,0.55)]"
                : "border border-[#e8772e]/45 bg-[#fff3e6] shadow-[inset_0_1px_3px_rgba(232,119,46,0.18)]"
            }`}
          >
            <span
              className={`h-[22px] w-[22px] rounded-full transition-transform duration-300 ${
                darkMode
                  ? "translate-x-[24px] bg-[#fff7ed] shadow-sm"
                  : "translate-x-0 bg-[#f08336] shadow-sm"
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
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0b0806] md:hidden"
          >
            <div className="space-y-3 px-4 py-4">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1.5 text-sm text-zinc-200 transition-colors hover:text-[#f58232]"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex items-center justify-between border-t border-white/[0.08] pt-2">
                <a
                  href="#signup"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-100 transition-colors hover:text-[#f58232]"
                >
                  <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Sign Up</span>
                </a>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
                  aria-pressed={!darkMode}
                  title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  className={`relative flex h-7 w-[52px] items-center rounded-full p-[3px] transition-all duration-300 cursor-pointer ${
                    darkMode
                      ? "bg-gradient-to-r from-[#d96f21] via-[#f69c46] to-[#fde7a9] shadow-[0_0_14px_rgba(245,140,48,0.5)]"
                      : "border border-[#e8772e]/45 bg-[#fff3e6] shadow-[inset_0_1px_3px_rgba(232,119,46,0.18)]"
                  }`}
                >
                  <span
                    className={`h-[22px] w-[22px] rounded-full transition-transform duration-300 ${
                      darkMode
                        ? "translate-x-[24px] bg-white shadow-[0_0_8px_rgba(255,255,255,0.95)]"
                        : "translate-x-0 bg-[#f08336] shadow-sm"
                    }`}
                  />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
