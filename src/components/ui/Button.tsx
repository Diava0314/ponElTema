import React from "react";
import { cn } from "@/lib/utils"; // let's create a utility helper to merge tailwind classnames

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "pink" | "blue" | "green" | "yellow" | "purple" | "peach";
}

export default function Button({
  children,
  className,
  variant = "pink",
  ...props
}: ButtonProps) {
  const variants = {
    pink: "bg-pastel-pink hover:bg-opacity-80 active:scale-95 border-pastel-pink/30",
    blue: "bg-pastel-blue hover:bg-opacity-80 active:scale-95 border-pastel-blue/30",
    green: "bg-pastel-green hover:bg-opacity-80 active:scale-95 border-pastel-green/30",
    yellow: "bg-pastel-yellow hover:bg-opacity-80 active:scale-95 border-pastel-yellow/30",
    purple: "bg-pastel-purple hover:bg-opacity-80 active:scale-95 border-pastel-purple/30",
    peach: "bg-pastel-peach hover:bg-opacity-80 active:scale-95 border-pastel-peach/30",
  };

  return (
    <button
      className={cn(
        "px-6 py-4 rounded-2xl font-semibold text-pastel-dark border shadow-sm transition-all duration-200 select-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
