"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ExternalLink,
} from "lucide-react";
import ScrollReveal from "@/app/component/ScrollReveal";

interface ProjectGalleryProps {
  images: string[];
  projectTitle: string;
}

export default function ProjectGallery({
  images,
  projectTitle,
}: ProjectGalleryProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const handleClose = useCallback(() => {
    setActiveIdx(null);
  }, []);

  const handlePrev = useCallback(() => {
    if (activeIdx === null) return;
    setActiveIdx((prev) => (prev! > 0 ? prev! - 1 : images.length - 1));
  }, [activeIdx, images.length]);

  const handleNext = useCallback(() => {
    if (activeIdx === null) return;
    setActiveIdx((prev) => (prev! < images.length - 1 ? prev! + 1 : 0));
  }, [activeIdx, images.length]);

  // Keyboard navigation
  useEffect(() => {
    if (activeIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIdx, handleClose, handleNext, handlePrev]);

  // Prevent background scroll when modal open
  useEffect(() => {
    if (activeIdx !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIdx]);

  if (!images || images.length === 0) return null;

  return (
    <>
      {/* Gallery Grid (360x355 boxes with smooth top-to-bottom scroll on hover) */}
      <div
        className={`grid gap-6 justify-items-center ${
          images.length === 1
            ? "grid-cols-1 max-w-[360px] mx-auto"
            : images.length === 2
              ? "grid-cols-1 sm:grid-cols-2 max-w-[760px] mx-auto"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {images.map((imgUrl, idx) => (
          <ScrollReveal key={`${imgUrl}-${idx}`} delay={idx * 0.08} className="w-full flex justify-center">
            <div
              onClick={() => setActiveIdx(idx)}
              className="group relative w-full max-w-[360px] h-[355px] cursor-pointer overflow-hidden rounded-2xl border border-divider bg-default-100 shadow-md transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
            >
              <img
                src={imgUrl}
                alt={`${projectTitle} Showcase ${idx + 1}`}
                className="w-full h-auto min-h-full object-cover object-top translate-y-0 transition-transform duration-[3500ms] ease-in-out group-hover:-translate-y-[calc(100%-355px)] will-change-transform"
                loading="lazy"
              />

              {/* Subtle View Full Pill on Hover (keeps scrolling preview unobstructed) */}
              <div className="pointer-events-none absolute bottom-3 right-3 z-10 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg border border-white/20 backdrop-blur-sm">
                  <Maximize2 size={12} className="text-primary" />
                  <span>View Full</span>
                </span>
              </div>

              {/* Image index badge */}
              <div className="absolute bottom-3 left-3 z-10 rounded-md bg-black/70 px-2 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm pointer-events-none">
                {idx + 1} / {images.length}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-md animate-in fade-in duration-200"
          onClick={handleClose}
        >
          {/* Top Header Bar */}
          <div
            className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold tracking-wide text-white/90 max-w-[200px] sm:max-w-md truncate">
                {projectTitle}
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-white/70">
                {activeIdx + 1} / {images.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={images[activeIdx]}
                target="_blank"
                rel="noopener noreferrer"
                title="Open original in new tab"
                className="rounded-full bg-white/10 p-2 text-white/80 hover:bg-white/20 hover:text-white transition-colors"
              >
                <ExternalLink size={16} />
              </a>
              <button
                type="button"
                onClick={handleClose}
                title="Close (Esc)"
                className="rounded-full bg-white/10 p-2 text-white/80 hover:bg-white/20 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Active Image Container */}
          <div
            className="relative max-h-[85vh] max-w-[90vw] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[activeIdx]}
              alt={`${projectTitle} Showcase ${activeIdx + 1}`}
              className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
            />
          </div>

          {/* Previous Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              title="Previous image (Left arrow)"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white/90 backdrop-blur-sm border border-white/10 hover:bg-black/80 hover:scale-110 transition-all"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {/* Next Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              title="Next image (Right arrow)"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white/90 backdrop-blur-sm border border-white/10 hover:bg-black/80 hover:scale-110 transition-all"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>
      )}
    </>
  );
}
