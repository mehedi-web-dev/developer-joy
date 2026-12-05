"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ShieldCheck, ChevronLeft, ChevronRight } from "lucide-react";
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

const AUTOPLAY_MS = 5000;

export function ReviewsSection() {
  const [reviews, setReviews] = React.useState<ReviewItem[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [currentIndex, setCurrentIndex] = React.useState<number>(0);
  const [itemsPerView, setItemsPerView] = React.useState<number>(3);
  const [isPaused, setIsPaused] = React.useState<boolean>(false);
  const touchStartX = React.useRef<number | null>(null);

  React.useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerView(3);
      } else if (window.innerWidth >= 640) {
        setItemsPerView(2);
      } else {
        setItemsPerView(1);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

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

  const maxIndex = Math.max(0, reviews.length - itemsPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);

  const handlePrev = React.useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : Math.min(prev, maxIndex) - 1));
  }, [maxIndex]);

  const handleNext = React.useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  // Auto-advance carousel every 5s when there are more reviews than fit on screen
  React.useEffect(() => {
    if (loading || maxIndex <= 0 || isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [loading, maxIndex, isPaused]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || maxIndex <= 0) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = touchStartX.current - endX;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 40) {
      if (deltaX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <section id="reviews" className="w-full py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-black/10 dark:border-white/10 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <span className="text-xs uppercase tracking-widest text-[#65a30d] dark:text-[#c6ff00] font-mono font-semibold block mb-2">
          Testimonials
        </span>
        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight mb-4">
          What My Clients Say
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm">
          Real feedback from entrepreneurs, agency founders, and business owners worldwide.
        </p>
      </motion.div>

      {/* Highlights Banner Cards */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8"
      >
        <div className="p-8 rounded-3xl bg-white dark:bg-white text-black shadow-xl border border-black/10 dark:border-white/10 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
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

        <div className="p-8 rounded-3xl bg-[#c6ff00] text-black shadow-xl flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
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
      </motion.div>

      {/* Testimonial Cards Carousel or Empty State */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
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
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="overflow-hidden py-2 -my-2">
            <motion.div
              className="flex"
              animate={{ x: `-${safeIndex * (100 / itemsPerView)}%` }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            >
              {reviews.map((rev, cardIdx) => (
                <div
                  key={rev.id}
                  className="shrink-0 px-3"
                  style={{ width: `${100 / itemsPerView}%` }}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(cardIdx, 2) * 0.08,
                      ease: "easeOut",
                    }}
                    className="group h-full p-6 rounded-2xl bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 shadow-md flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#65a30d]/50 dark:hover:border-[#c6ff00]/45 hover:shadow-[0_14px_32px_-12px_rgba(198,255,0,0.18)]"
                  >
                    <div>
                      <div className="flex items-center gap-1 text-[#65a30d] dark:text-[#c6ff00] mb-3">
                        {[...Array(rev.rating || 5)].map((_, idx) => (
                          <Star
                            key={idx}
                            style={{ transitionDelay: `${idx * 35}ms` }}
                            className="w-4 h-4 fill-current transition-transform duration-200 group-hover:scale-115"
                          />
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
                            className="w-9 h-9 rounded-full object-cover shrink-0 border border-black/10 dark:border-white/10 transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 flex items-center justify-center text-xs font-bold shrink-0 transition-colors duration-300 group-hover:bg-[#c6ff00] group-hover:text-black">
                            {rev.author.charAt(0)}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">{rev.author}</p>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">{rev.role}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Auto-play Progress Bar & Carousel Controls */}
          {maxIndex > 0 && (
            <div className="mt-8 space-y-4">
              {/* Thin Auto-Play Progress Track */}
              <div className="h-[2px] w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                {!isPaused && (
                  <motion.div
                    key={safeIndex}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                    style={{ transformOrigin: "left" }}
                    className="h-full w-full bg-[#65a30d] dark:bg-[#c6ff00]"
                  />
                )}
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        safeIndex === idx
                          ? "w-7 bg-[#65a30d] dark:bg-[#c6ff00]"
                          : "w-2 bg-black/20 dark:bg-white/20 hover:bg-black/40 dark:hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous review"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#141517] text-zinc-800 dark:text-zinc-200 hover:border-[#65a30d] dark:hover:border-[#c6ff00] hover:text-[#65a30d] dark:hover:text-[#c6ff00] active:scale-95 transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next review"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#141517] text-zinc-800 dark:text-zinc-200 hover:border-[#65a30d] dark:hover:border-[#c6ff00] hover:text-[#65a30d] dark:hover:text-[#c6ff00] active:scale-95 transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </section>
  );
}
