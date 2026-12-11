"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";

const articles = [
  {
    imageSrc: "/images/blog-1.jpg",
    category: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
  },
  {
    imageSrc: "/images/blog-2.jpg",
    category: "Marketing",
    date: "Sunday, 08 Mar 2026",
    title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    excerpt:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...",
  },
  {
    imageSrc: "/images/blog-3.jpg",
    category: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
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
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-68px)] lg:py-20 scroll-mt-[68px]"
    >
      <div className="relative mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-11 max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
            Our Blogs
          </span>

          <h2 className="mt-3.5 font-mono text-[21px] font-medium leading-[1.35] tracking-tight text-white sm:text-[24px] lg:text-[26px]">
            Recently Posted <span className="text-[#e8772e]">Blog</span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-[540px] text-[11px] leading-[1.65] text-[#b5aca3] sm:text-[12px]">
            This section addresses frequently asked questions to help you better
            understand our services, timelines, and how we deliver consistent,
            high-quality results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {articles.map((article, idx) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col"
            >
              {/* Rounded Cover Image with Bottom-Right Pill Badge */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <Image
                  src={article.imageSrc}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 310px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold text-[#e8772e] shadow-md">
                  {article.category}
                </span>
              </div>

              {/* Clean Borderless Card Copy below Image */}
              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div>
                  <p className="text-[11px] font-medium text-[#e8772e]">
                    {article.date}
                  </p>
                  <h3 className="mt-1.5 text-[14px] font-semibold leading-[1.4] text-white transition-colors group-hover:text-[#ff9b55] sm:text-[14.5px]">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-[11px] leading-[1.6] text-[#a9a19a] sm:text-[11.5px]">
                    {article.excerpt}
                  </p>
                </div>

                <a
                  href="#blog"
                  className="mt-4 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#e8772e] transition-colors hover:text-[#ffa25c]"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            variant="primary"
            size="md"
            href="#blog"
            className="rounded-lg px-6 py-2.5 text-[12px] shadow-[0_10px_28px_-4px_rgba(245,124,44,0.65)]"
          >
            <span>View Our All Blog Post</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Button>
        </div>
      </div>
    </section>
  );
}
