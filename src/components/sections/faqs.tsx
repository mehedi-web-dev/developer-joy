"use client";

import * as React from "react";
import Link from "next/link";
import { HelpCircle } from "lucide-react";
import { AccordionItem } from "@/components/ui/accordion-item";
import { getPublicFaqs } from "@/lib/api";
import type { Faq } from "@/types/cms";

interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = React.useState<number>(-1);
  const [faqs, setFaqs] = React.useState<FaqItem[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);

  React.useEffect(() => {
    let isMounted = true;
    getPublicFaqs({ limit: 50 })
      .then((res) => {
        if (!isMounted) return;
        if (res?.data && Array.isArray(res.data)) {
          const published = res.data.filter(
            (f: Faq) => f.status === "published" || !f.status
          );
          const mapped: FaqItem[] = published.map((f: Faq) => ({
            id: f._id,
            q: f.question,
            a: f.answer,
          }));
          setFaqs(mapped);
        } else {
          setFaqs([]);
        }
      })
      .catch((err) => {
        console.warn("Backend FAQs API error:", err?.message);
        if (isMounted) setFaqs([]);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="faqs" className="w-full py-20 px-4 sm:px-6 max-w-4xl mx-auto border-t border-black/10 dark:border-white/10">
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-widest text-[#65a30d] dark:text-[#c6ff00] font-mono font-semibold block mb-2">
          Questions &amp; Answers
        </span>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight">
          Frequently Asked Questions
        </h2>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 animate-pulse flex items-center justify-between"
            >
              <div className="flex items-center gap-4 w-3/4">
                <div className="w-8 h-4 bg-black/10 dark:bg-white/10 rounded" />
                <div className="w-full h-4 bg-black/10 dark:bg-white/10 rounded" />
              </div>
              <div className="w-8 h-8 rounded-full bg-black/10 dark:bg-white/10" />
            </div>
          ))}
        </div>
      ) : faqs.length === 0 ? (
        <div className="text-center py-14 border border-dashed border-black/15 dark:border-white/15 rounded-3xl p-8 max-w-lg mx-auto bg-black/[0.02] dark:bg-white/[0.02]">
          <div className="w-12 h-12 rounded-full bg-[#c6ff00]/20 text-[#65a30d] dark:text-[#c6ff00] flex items-center justify-center mx-auto mb-3">
            <HelpCircle className="w-6 h-6 stroke-[2.5]" />
          </div>
          <p className="text-base font-semibold text-zinc-900 dark:text-white mb-2">
            No FAQs Published Yet
          </p>
          <p className="text-xs text-zinc-500 mb-6 max-w-sm mx-auto leading-relaxed">
            Frequently asked questions added in the Admin Dashboard will appear here dynamically.
          </p>
          <Link
            href="/admin/faqs/new"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#c6ff00] hover:bg-[#d4ff33] text-black text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#c6ff00]/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#c6ff00]/35 active:translate-y-0 active:scale-[0.98] transition-all duration-300 cursor-pointer"
          >
            Add FAQ via Admin
          </Link>
        </div>
      ) : (
        <div className="border-t border-black/10 dark:border-white/10 divide-y divide-black/10 dark:divide-white/10">
          {faqs.map((faq, idx) => (
            <AccordionItem
              key={faq.id || idx}
              number={`0${idx + 1}.`}
              title={faq.q}
              subtitle={faq.a}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? -1 : idx)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
