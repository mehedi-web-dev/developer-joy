"use client";

import * as React from "react";
import { AccordionItem } from "@/components/ui/accordion-item";

export interface ExpectationsSectionProps {
  hideDesktopSlot?: boolean;
}

export function ExpectationsSection({ hideDesktopSlot = false }: ExpectationsSectionProps = {}) {
  const [openIndex, setOpenIndex] = React.useState<number>(-1);

  const expectations = [
    {
      title: "Web Development & Design",
      subtitle:
        "Professional WordPress websites designed to match your brand and business goals.",
      items: [
        "Custom websites and WooCommerce stores",
        "Modern, responsive designs",
        "User-friendly layouts and navigation",
        "SEO-friendly website structure",
      ],
    },
    {
      title: "Transparent Pricing",
      subtitle:
        "Clear pricing and honest communication throughout every project.",
      items: [
        "No hidden costs or unexpected charges",
        "Clear quotes before starting",
        "Solutions tailored to your budget",
        "Regular project updates",
      ],
    },
    {
      title: "Fast & Reliable Delivery",
      subtitle:
        "Efficient project management with a focus on quality and timely completion.",
      items: [
        "Clear timelines and deadlines",
        "Efficient development and troubleshooting",
        "Thorough testing before delivery",
        "Attention to detail and quality assurance",
      ],
    },
    {
      title: "Support & Maintenance",
      subtitle:
        "Reliable technical support to keep your WordPress website secure and running smoothly.",
      items: [
        "WordPress bug fixing and troubleshooting",
        "Malware removal and hacked website recovery",
        "Backdoor and malicious code removal",
        "Website security, migration, and maintenance",
      ],
    },
  ];

  return (
    <section id="expectations" className="w-full py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t border-black/10 dark:border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column Content & Accordions */}
        <div className="lg:col-span-7">
          <span className="text-xs uppercase tracking-widest text-[#65a30d] dark:text-[#c6ff00] font-mono font-semibold block mb-2">
            Web Development &amp; Design
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight mb-4">
            What can you expect from me?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-8">
            My approach combines technical expertise, creative development, and proactive problem-solving to build, improve, and secure WordPress websites.
          </p>

          <div className="border-t border-black/10 dark:border-white/10 mb-6 divide-y divide-black/10 dark:divide-white/10">
            {expectations.map((item, idx) => (
              <AccordionItem
                key={idx}
                number={`0${idx + 1}.`}
                title={item.title}
                subtitle={item.subtitle}
                items={item.items}
                isOpen={openIndex === idx}
                onToggle={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              />
            ))}
          </div>

          <div className="pt-6 border-t border-black/10 dark:border-white/10 text-xs text-zinc-600 dark:text-zinc-400">
            <p className="font-semibold text-zinc-900 dark:text-white mb-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#c6ff00] inline-block" />
              Guaranteed delivery within 7-10 days
            </p>
            <p className="pl-4">
              No endless delays or vague timelines — just a disciplined, well-crafted development process from first sketch to live launch.
            </p>
          </div>
        </div>

        {/* Right Column: Slot reserved on Desktop for the 3D Sticky Flipping Card. Hidden on responsive/mobile */}
        <div className="hidden lg:flex lg:col-span-5 justify-center">
          <div className="w-[340px] h-[476px]" />
        </div>
      </div>
    </section>
  );
}
