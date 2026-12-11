import React from "react";

interface SectionHeadingProps {
  badge?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-3xl ${
        align === "center" ? "mx-auto text-center" : "text-left"
      } mb-12`}
    >
      {badge && (
        <div className="inline-flex items-center justify-center rounded-full border border-orange-500/35 bg-orange-500/10 px-4 py-1 text-xs font-medium text-orange-400 mb-4">
          {badge}
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-white leading-[1.18]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-[#a19992] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}