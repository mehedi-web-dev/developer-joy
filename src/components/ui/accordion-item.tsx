"use client";

import React from "react";
import { Check } from "lucide-react";

export interface AccordionItemProps {
  number: string;
  title: string;
  subtitle?: string;
  items?: string[];
  isOpen: boolean;
  onToggle: () => void;
}

export function AccordionItem({
  number,
  title,
  subtitle,
  items = [],
  isOpen,
  onToggle,
}: AccordionItemProps) {
  return (
    <div className="py-5 group">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between text-left focus:outline-none cursor-pointer"
      >
        <div className="flex items-center gap-4 sm:gap-6 pr-4 min-w-0">
          <span className="font-mono text-sm font-semibold text-[#65a30d] dark:text-[#c6ff00] shrink-0">
            {number}
          </span>
          <h3 className="text-lg sm:text-xl font-semibold text-zinc-900 dark:text-white group-hover:text-[#65a30d] dark:group-hover:text-[#c6ff00] transition-colors duration-200">
            {title}
          </h3>
        </div>
        <div
          className={`relative w-8 h-8 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center transition-colors duration-200 shrink-0 ${
            isOpen
              ? "bg-[#c6ff00] text-black border-[#c6ff00]"
              : "text-zinc-500 dark:text-zinc-400 group-hover:border-[#65a30d] dark:group-hover:border-[#c6ff00] group-hover:text-zinc-900 dark:group-hover:text-white"
          }`}
        >
          {/* Horizontal bar (always visible) */}
          <span className="block w-3.5 h-[2px] rounded-full bg-current" />
          {/* Vertical bar (collapses smoothly to 0deg/scaleY-0 when open) */}
          <span
            className={`absolute block w-[2px] h-3.5 rounded-full bg-current transition-transform duration-200 ease-out ${
              isOpen ? "scale-y-0 rotate-90" : "scale-y-100 rotate-0"
            }`}
          />
        </div>
      </button>

      {/* Smooth GPU-friendly CSS Grid height transition (zero height:auto jitter) */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-4 pl-8 sm:pl-12 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
            {subtitle && (
              <p className="mb-3 text-zinc-800 dark:text-zinc-300 font-medium">
                {subtitle}
              </p>
            )}
            {items && items.length > 0 && (
              <ul className="space-y-2.5 mt-2">
                {items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm"
                  >
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-[#c6ff00]/20 dark:bg-[#c6ff00]/10 flex items-center justify-center text-[#65a30d] dark:text-[#c6ff00] shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
