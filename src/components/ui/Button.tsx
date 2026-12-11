import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
  href?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  href,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 cursor-pointer disabled:opacity-50";

  const variants = {
    primary:
      "bg-gradient-to-b from-[#ff9e5e] via-[#f57c2c] to-[#e46216] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_24px_-4px_rgba(245,124,44,0.48)] hover:brightness-105",
    secondary:
      "bg-[#1b1510] text-white border border-orange-500/30 hover:border-orange-500/60 hover:bg-[#241b14]",
    outline:
      "bg-[#0c0a08]/85 text-white border border-white/30 hover:border-orange-400/70 hover:bg-[#17120e]",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3.5 text-sm sm:text-base",
  };

  const content = (
    <>
      {children}
      {withArrow && (
        <span aria-hidden="true" className="text-base leading-none">
          ↗
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
}