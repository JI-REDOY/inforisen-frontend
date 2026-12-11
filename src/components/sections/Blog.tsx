"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BarChart2, Flame, Rocket } from "lucide-react";
import Button from "../ui/Button";

const articles = [
  {
    category: "SMM Strategy",
    date: "Dec 04, 2026",
    title: "How to Scale Your Agency Margins With a Wholesale SMM Panel",
    excerpt:
      "Learn how top digital agencies automate fulfillment using API workflows while keeping client retention above 90%.",
    gradient: "from-[#1e3a8a] via-[#4f46e5] to-[#06b6d4]",
    icon: Rocket,
  },
  {
    category: "Growth Guide",
    date: "Nov 26, 2026",
    title: "Drip-Feed vs. Instant Delivery: Choosing the Best Pace for Growth",
    excerpt:
      "Discover when to schedule gradual engagement bursts versus instant momentum across Instagram Reels and YouTube.",
    gradient: "from-[#ec4899] via-[#f472b6] to-[#a855f7]",
    icon: Flame,
  },
  {
    category: "Analytics",
    date: "Nov 18, 2026",
    title: "Top 10 Social Metrics Brands Track to Boost Organic Conversions",
    excerpt:
      "Move beyond vanity views and focus on saves, watch time, and audience velocity that actually unlock discovery feeds.",
    gradient: "from-[#6d28d9] via-[#9333ea] to-[#38bdf8]",
    icon: BarChart2,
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

export default function Blog() {
  return (
    <section
      id="blog"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-66px)] lg:py-20 scroll-mt-[66px]"
    >
      <div className="relative mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-full border border-[#5f432e]/70 bg-[#1f1610]/90 px-4 py-1 text-[11px] font-medium text-[#d4c4b5]">
            Latest Insights
          </span>

          <h2 className="mt-4 font-mono text-xl font-bold leading-[1.35] tracking-tight text-white sm:text-2xl lg:text-[26px]">
            Latest <span className="text-[#e8772e]">SMM Tips, Guides</span>{" "}
            &amp; Blog Articles
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {articles.map((article, idx) => {
            const Icon = article.icon;
            return (
              <motion.article
                key={article.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#12100e]/95 transition-all duration-300 hover:-translate-y-1 hover:border-[#f58232]/55"
              >
                {/* Vibrant Gradient Visual Cover matching Figma */}
                <div
                  className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${article.gradient}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.35),transparent_55%)]"
                  />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white shadow-2xl backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-8 w-8" strokeWidth={1.8} />
                  </div>
                  <span className="absolute bottom-3 right-3 rounded-md bg-black/55 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                    {article.category}
                  </span>
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-medium text-[#e8772e]">
                      {article.date}
                    </p>
                    <h3 className="mt-2 text-[15px] font-semibold leading-[1.4] text-white transition-colors group-hover:text-[#ff9b55]">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-[12px] leading-[1.6] text-[#a9a19a]">
                      {article.excerpt}
                    </p>
                  </div>

                  <a
                    href="#blog"
                    className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-[#f58232] transition-colors hover:text-[#ffa25c]"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            variant="primary"
            size="md"
            href="#blog"
            className="rounded-lg px-7 py-2.5 text-[12.5px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.6)]"
          >
            <span>View All Articles</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Button>
        </div>
      </div>
    </section>
  );
}
