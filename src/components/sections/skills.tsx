"use client";

import * as React from "react";
import { ShieldCheck, Code2, Server, Sparkles } from "lucide-react";

const ROW_ONE_SKILLS = [
  "WordPress",
  "WordPress Development",
  "Elementor",
  "Elementor Pro",
  "WooCommerce",
  "Figma",
  "Website development",
  "Business Websites",
  "Online Stores",
  "Customization",
  "Bug Fixing",
  "Maintenance",
  "Troubleshooting",
  "Website Migration",
  "WordPress Migration",
];

const ROW_TWO_SKILLS = [
  "Malware Analysis",
  "Malware Removal",
  "WordPress Security",
  "Website Security",
  "WordPress Malware Removal",
  "Wordfence",
  "cPanel malware cleanup",
  "Security Hardening",
  "Website Recovery",
  "Hosting malware cleanup",
  "Vulnerability Assessment",
  "Website Malware Removal",
  "Website Backup",
  "SSL Certificate",
];

const ROW_THREE_SKILLS = [
  "cPanel",
  "Linux",
  "Web Hosting",
  "Hosting Management",
  "Plesk",
  "MySQL",
  "Database Management",
  "phpMyAdmin",
  "Speed Optimization",
  "Website Optimization",
  "Core Web Vitals",
  "PHP",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "React",
  "JavaScript",
  "Next.js",
];

interface SkillRowProps {
  skills: string[];
  direction: "left" | "right";
  icon: React.ReactNode;
}

function SkillMarqueeRow({ skills, direction, icon }: SkillRowProps) {
  // Duplicate array once for seamless infinite loop (-50% translate)
  const items = [...skills, ...skills];

  return (
    <div className="marquee-track relative flex overflow-hidden select-none py-1.5">
      <div
        className={`flex w-max shrink-0 items-center gap-3 will-change-transform ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {items.map((skill, idx) => (
          <div
            key={`${skill}-${idx}`}
            className="group inline-flex items-center gap-2.5 rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#0a0a0b] px-4 py-2.5 text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 shadow-sm transition-all duration-200 hover:border-[#65a30d] dark:hover:border-[#c6ff00] hover:text-zinc-950 dark:hover:text-[#c6ff00] hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span className="text-[#65a30d] dark:text-[#c6ff00] transition-transform duration-200 group-hover:scale-110">
              {icon}
            </span>
            <span>{skill}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 lg:py-28 w-full overflow-hidden border-t border-black/5 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs uppercase tracking-widest text-[#65a30d] dark:text-[#c6ff00] font-mono font-semibold block mb-2">
            Technical Expertise
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight mb-4">
            Skills &amp; Capabilities
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
            Full-stack WordPress engineering, enterprise security hardening, server management, and modern frontend development.
          </p>
        </div>
      </div>

      {/* Edge-faded Marquee Container */}
      <div className="relative w-full">
        {/* Left & Right Gradient Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[var(--background)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[var(--background)] to-transparent" />

        <div className="space-y-3.5">
          {/* Row 1: WordPress, Design & Maintenance */}
          <SkillMarqueeRow
            skills={ROW_ONE_SKILLS}
            direction="left"
            icon={<Sparkles className="w-3.5 h-3.5" />}
          />

          {/* Row 2: Security, Malware Cleanup & Recovery */}
          <SkillMarqueeRow
            skills={ROW_TWO_SKILLS}
            direction="right"
            icon={<ShieldCheck className="w-3.5 h-3.5" />}
          />

          {/* Row 3: Hosting, Database, Speed & Frontend Stack */}
          <SkillMarqueeRow
            skills={ROW_THREE_SKILLS}
            direction="left"
            icon={<Code2 className="w-3.5 h-3.5" />}
          />
        </div>
      </div>

      {/* Subtle Footer Legend */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-wrap items-center justify-center gap-6 text-[11px] font-mono text-zinc-500 dark:text-zinc-500">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#65a30d] dark:text-[#c6ff00]" />
          WordPress &amp; WooCommerce
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#65a30d] dark:text-[#c6ff00]" />
          Security &amp; Malware Cleanup
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Server className="w-3.5 h-3.5 text-[#65a30d] dark:text-[#c6ff00]" />
          Hosting, Performance &amp; Modern Stack
        </span>
      </div>
    </section>
  );
}
