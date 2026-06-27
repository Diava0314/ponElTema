import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "pink" | "blue" | "green" | "yellow" | "purple" | "peach" | "white";
}

export default function Card({
  children,
  className,
  variant = "white",
  ...props
}: CardProps) {
  const borderColors = {
    pink: "border-pastel-pink/20 bg-pastel-pink/10",
    blue: "border-pastel-blue/20 bg-pastel-blue/10",
    green: "border-pastel-green/20 bg-pastel-green/10",
    yellow: "border-pastel-yellow/20 bg-pastel-yellow/10",
    purple: "border-pastel-purple/20 bg-pastel-purple/10",
    peach: "border-pastel-peach/20 bg-pastel-peach/10",
    white: "bg-[#0f0f15] border-white/10 text-gray-100",
  };

  return (
    <div
      className={cn(
        "p-8 rounded-3xl shadow-pastel border transition-all duration-300",
        borderColors[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
