import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-3 px-4 max-w-7xl mx-auto w-full">
      <ol className="flex items-center space-x-2 text-xs md:text-sm text-[#9D8D8F] font-medium">
        <li>
          <Link
            href="/"
            className="flex items-center gap-1.5 hover:text-[#FAED26] transition-colors"
          >
            <Home className="w-3.5 h-3.5 text-[#9D8D8F]" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center space-x-2">
              <ChevronRight className="w-3.5 h-3.5 text-[#5A5560] shrink-0" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-[#FAED26] transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#FAED26] font-semibold truncate max-w-[200px] md:max-w-none">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
