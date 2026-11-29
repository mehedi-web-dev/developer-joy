"use client";

import * as React from "react";
import Link from "next/link";
import { Star, ShieldCheck, ExternalLink } from "lucide-react";
import { getPublicTestimonials } from "@/lib/api";
import type { Testimonial } from "@/types/cms";

interface ReviewItem {
  id: string;
  author: string;
  role: string;
  text: string;
  rating?: number;
  photo?: string;
  clientUrl?: string;
}

export function ReviewsSection() {
  const [reviews, setReviews] = React.useState<ReviewItem[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);

  React.useEffect(() => {
    let isMounted = true;
    getPublicTestimonials({ limit: 50 })
      .then((res) => {
        if (!isMounted) return;
        if (res?.data && Array.isArray(res.data)) {
          const published = res.data.filter(
            (t: Testimonial) => t.status === "published" || !t.status
          );
          const mapped: ReviewItem[] = published.map((t: Testimonial) => ({
            id: t._id,
            author: t.clientName,
            role: [t.designation, t.company].filter(Boolean).join(", ") || "Client",
            text: t.content,
            rating: t.rating || 5,
            photo: t.photo,
            clientUrl: t.clientUrl,
          }));
          setReviews(mapped);
        } else {
          setReviews([]);
        }
      })
      .catch((err) => {
        console.warn("Backend testimonials API error:", err?.message);
        if (isMounted) setReviews([]);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="reviews" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-black/10 dark:border-white/10">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs uppercase tracking-widest text-[#65a30d] dark:text-[#c6ff00] font-mono font-semibold block mb-2">
          Testimonials
        </span>
        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight mb-4">
          What My Clients Say
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm">
          Real feedback from entrepreneurs, agency founders, and business owners worldwide.
        </p>
      </div>

      {/* Highlights Banner Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <div className="p-8 rounded-3xl bg-white dark:bg-white text-black shadow-xl border border-black/10 dark:border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1 text-[#0c0d0e] mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current text-[#65a30d] dark:text-[#0c0d0e]" />
              ))}
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-black">
              Over {reviews.length > 4 ? `${reviews.length}+` : "500+"} 5-Star Reviews Worldwide
            </h3>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-black/60 mt-6">
            100% Satisfaction Rate
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-[#c6ff00] text-black shadow-xl flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center mb-3">
              <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-black">
              200% Dedication to Every Project
            </h3>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-black/70 mt-6">
            100% Commitment &amp; Guarantee
          </p>
        </div>
      </div>

      {/* Testimonial Cards Grid or Empty State */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 animate-pulse h-48 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-20 h-4 bg-black/10 dark:bg-white/10 rounded" />
                <div className="w-full h-3 bg-black/10 dark:bg-white/10 rounded" />
                <div className="w-4/5 h-3 bg-black/10 dark:bg-white/10 rounded" />
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-black/10 dark:bg-white/10" />
                <div className="space-y-1 flex-1">
                  <div className="w-16 h-3 bg-black/10 dark:bg-white/10 rounded" />
                  <div className="w-12 h-2.5 bg-black/10 dark:bg-white/10 rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-14 border border-dashed border-black/15 dark:border-white/15 rounded-3xl p-8 max-w-lg mx-auto bg-black/[0.02] dark:bg-white/[0.02]">
          <div className="w-12 h-12 rounded-full bg-[#c6ff00]/20 text-[#65a30d] dark:text-[#c6ff00] flex items-center justify-center mx-auto mb-3">
            <Star className="w-6 h-6 stroke-[2.5]" />
          </div>
          <p className="text-base font-semibold text-zinc-900 dark:text-white mb-2">
            No Testimonials Found
          </p>
          <p className="text-xs text-zinc-500 mb-6 max-w-sm mx-auto leading-relaxed">
            Reviews added in the Admin Dashboard will appear here dynamically.
          </p>
          <Link
            href="/admin/testimonials/new"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#c6ff00] hover:bg-[#d4ff33] text-black text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#c6ff00]/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#c6ff00]/35 active:translate-y-0 active:scale-[0.98] transition-all duration-300 cursor-pointer"
          >
            Add Testimonial via Admin
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-2xl bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#65a30d] dark:text-[#c6ff00] mb-3">
                  {[...Array(rev.rating || 5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed italic mb-4">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {rev.photo ? (
                    <img
                      src={rev.photo}
                      alt={rev.author}
                      className="w-9 h-9 rounded-full object-cover shrink-0 border border-black/10 dark:border-white/10"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 flex items-center justify-center text-xs font-bold shrink-0">
                      {rev.author.charAt(0)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">{rev.author}</p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">{rev.role}</p>
                  </div>
                </div>
                {rev.clientUrl && (
                  <a
                    href={rev.clientUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-[#65a30d] dark:hover:text-[#c6ff00] shrink-0"
                    aria-label="Visit client website"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
