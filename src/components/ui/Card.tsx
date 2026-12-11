import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl card-orange-border p-6 transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
}