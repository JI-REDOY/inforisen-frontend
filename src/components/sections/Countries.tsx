"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const feedbackCards = [
  {
    id: 0,
    authorImg: "/images/testimonial-author-2.png",
    authorAlt: "Emily - Social Media Influencer",
    quote:
      "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    id: 1,
    authorImg: "/images/testimonial-author-1.png",
    authorAlt: "Zin Min Khant - Business Owner",
    quote:
      "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    id: 2,
    authorImg: "/images/testimonial-author-2.png",
    authorAlt: "Emily - Social Media Influencer",
    quote:
      "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    id: 3,
    authorImg: "/images/testimonial-author-3.png",
    authorAlt: "Zin Min Khant - Business Owner",
    quote:
      "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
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

export default function Countries() {
  const [sliderStep, setSliderStep] = useState(1);

  return (
    <section
      id="client-feedback"
      className="relative flex flex-col justify-center overflow-hidden bg-[#050403] py-16 sm:py-20 lg:min-h-[calc(100svh-68px)] lg:py-20 scroll-mt-[68px]"
    >
      <div className="relative mx-auto w-full max-w-[1380px] px-4 sm:px-6">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <HeaderSparkles />

          <span className="inline-flex items-center rounded-md border border-[#5e3f29]/75 bg-[#1e150f]/90 px-3 py-1 text-[10px] font-medium text-[#d8894c]">
            Testimonial
          </span>

          <h2 className="mt-3.5 font-mono text-[21px] font-medium leading-[1.35] tracking-tight text-white sm:text-[24px] lg:text-[26px]">
            Client feedback on our
            <br />
            <span className="text-[#e8772e]">Cheap SMM Panel Services</span>
          </h2>

          <p className="mx-auto mt-3 max-w-[520px] text-[11px] leading-[1.65] text-[#b5aca3] sm:text-[12px]">
            Nothing speaks louder than the voices of satisfied customers. At
            Inforisen, we pride ourselves on the positive impacts we&apos;ve
            made on our clients.
          </p>
        </motion.div>

        {/* Horizontal Speech-Bubble Cards Track (2 Focused Center + Peeking Dimmed Sides) */}
        <div
          className="relative overflow-hidden py-2"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%)",
          }}
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {feedbackCards.map((card, idx) => {
              const isFocused = idx === sliderStep || idx === sliderStep + 1;
              return (
                <motion.div
                  key={card.id}
                  onClick={() => setSliderStep(Math.min(idx, 2))}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25 }}
                  className={`flex flex-col cursor-pointer transition-opacity duration-300 ${
                    isFocused ? "opacity-100" : "opacity-35 hover:opacity-65"
                  }`}
                >
                  {/* Speech Bubble Card */}
                  <div className="relative rounded-2xl border border-[#8c5d3a]/65 bg-gradient-to-b from-[#171513] via-[#0c0a09] to-[#070605] p-6">
                    <div className="inline-flex items-center gap-1 rounded-md bg-white/[0.08] px-2.5 py-1.5 text-white">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>

                    <p className="mt-4 text-[11.5px] leading-[1.68] text-[#c7c0ba] sm:text-[12px]">
                      {card.quote}
                    </p>

                    {/* Downward Speech Pointer Triangle */}
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-2.5 left-7 h-0 w-0 border-l-[9px] border-r-[9px] border-t-[10px] border-l-transparent border-r-transparent border-t-[#26201c]"
                    />
                  </div>

                  {/* Author Avatar & Role Badge PNG */}
                  <div className="mt-5 pl-2">
                    <Image
                      src={card.authorImg}
                      alt={card.authorAlt}
                      width={320}
                      height={56}
                      className="h-11 w-auto select-none object-contain"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Gradient Progress Slider Bar matching Figma */}
        <div className="mx-auto mt-10 max-w-[780px] px-4">
          <div className="relative flex items-center">
            <div className="h-[5px] w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#4ade80] via-[#fb923c] to-[#fde047] transition-all duration-300"
                style={{ width: `${(sliderStep + 1) * 32}%` }}
              />
            </div>

            {/* Interactive Step Markers */}
            {[0, 1, 2].map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => setSliderStep(step)}
                aria-label={`Focus testimonial group ${step + 1}`}
                style={{ left: `${(step + 1) * 32}%` }}
                className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 cursor-pointer ${
                  sliderStep === step
                    ? "h-4 w-4 border-2 border-[#a855f7] bg-[#050403] ring-2 ring-[#f97316]/80"
                    : "h-2.5 w-0.5 bg-white/30 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
