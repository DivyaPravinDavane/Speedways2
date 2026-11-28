import React from "react";
import { LucideIcon } from "lucide-react";

interface SymbolBadgeProps {
  icon: LucideIcon;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function SymbolBadge({
  icon: Icon,
  size = "md",
  className = "",
}: SymbolBadgeProps) {
  const sizeClasses = {
    sm: "w-10 h-10 p-2 rounded-lg",
    md: "w-12 h-12 p-3 rounded-lg",
    lg: "w-16 h-16 p-4 rounded-xl",
  };

  const iconSizes = {
    sm: 18,
    md: 22,
    lg: 28,
  };

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 bg-[#FAED26] text-[#2E2134] border border-[#FAED26] shadow-[0_4px_16px_rgba(250,237,38,0.22)] transition-transform duration-200 group-hover:scale-105 ${sizeClasses[size]} ${className}`}
    >
      <Icon size={iconSizes[size]} strokeWidth={2.2} className="text-[#2E2134]" />
    </div>
  );
}
