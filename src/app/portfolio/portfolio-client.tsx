"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  ArrowUpRight,
  Search,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Globe,
  ChevronRight,
  ArrowLeft,
  FolderOpen,
} from "lucide-react";
import { getPublicProjects } from "@/lib/api";
import {
  WhatsAppIcon,
  TelegramIcon,
} from "@/components/ui/icons";

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  badge: string;
  description: string;
  image: string;
  slug: string;
  technologies: string[];
  liveUrl?: string;
}

export function PortfolioClient() {
  const [projects, setProjects] = React.useState<PortfolioItem[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [activeCategory, setActiveCategory] = React.useState<string>("All Projects");
  const [searchQuery, setSearchQuery] = React.useState<string>("");

  React.useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getPublicProjects({ limit: 100 })
      .then((res) => {
        if (!isMounted) return;

        if (res?.data && Array.isArray(res.data)) {
          const published = res.data.filter((p) => p.status === "published" || !p.status);
          const mapped: PortfolioItem[] = published.map((p, idx) => ({
            id: p._id || String(idx + 1),
            title: p.title,
            category: p.category || "WordPress Website",
            badge: p.category || "WordPress",
            description: p.shortDescription || p.description || "",
            image: p.thumbnail || "/developer-desk.jpg",
            slug: p.slug,
            technologies: Array.isArray(p.technologies) ? p.technologies : [],
            liveUrl: p.liveUrl,
          }));
          setProjects(mapped);
        } else {
          setProjects([]);
        }
      })
      .catch((err) => {
        console.warn("Backend API unavailable:", err?.message);
        if (isMounted) {
          setProjects([]);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Compute categories dynamically from real projects in the database
  const categories = React.useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((p) => p.category).filter(Boolean))
    );
    return ["All Projects", ...unique];
  }, [projects]);

  // Filter projects by category and search keyword
  const filteredProjects = React.useMemo(() => {
    return projects.filter((item) => {
      const matchesCategory =
        activeCategory === "All Projects" ||
        item.category.toLowerCase().trim() === activeCategory.toLowerCase().trim() ||
        item.badge.toLowerCase().trim() === activeCategory.toLowerCase().trim();

      const query = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.technologies.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && matchesQuery;
    });
  }, [projects, activeCategory, searchQuery]);

  return (
    <div className="w-full min-h-screen pt-28 sm:pt-36 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto selection:bg-[#c6ff00] selection:text-black">
      {/* ================= PAGE HEADER ================= */}
      <div className="max-w-4xl mb-12 sm:mb-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white mb-6 transition-colors group cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </Link>

        <span className="text-xs uppercase tracking-widest text-[#65a30d] dark:text-[#c6ff00] font-mono font-bold block mb-3">
          PORTFOLIO ARCHIVE / LIVE WORKS
        </span>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight text-zinc-900 dark:text-white uppercase leading-[0.9] mb-6">
          ALL PROJECTS &amp; CASE STUDIES
        </h1>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
          Explore over 500+ delivered WordPress websites, high-converting WooCommerce stores, malware removal case studies, and scalable modern web applications crafted with precision.
        </p>

        {/* Stats Pill Bar */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-6 mt-8 pt-8 border-t border-black/10 dark:border-white/10 text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#c6ff00] shadow-[0_0_8px_#c6ff00]" />
            <span className="font-bold text-zinc-900 dark:text-white">500+</span> Delivered Projects
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#c6ff00] shadow-[0_0_8px_#c6ff00]" />
            <span className="font-bold text-zinc-900 dark:text-white">5+</span> Years Experience
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#c6ff00] shadow-[0_0_8px_#c6ff00]" />
            <span className="font-bold text-zinc-900 dark:text-white">100%</span> Client Satisfaction
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#c6ff00] shadow-[0_0_8px_#c6ff00]" />
            <span className="font-bold text-zinc-900 dark:text-white">7-10 Days</span> Fast Guarantee
          </div>
        </div>
      </div>

      {/* ================= CONTROLS: CATEGORIES & SEARCH ================= */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-12 pb-6 border-b border-black/10 dark:border-white/10">
        {/* Category Pills (Dynamic from Backend Data) */}
        <div className="flex items-center flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer select-none ${
                  isActive
                    ? "bg-[#c6ff00] text-black shadow-md shadow-[#c6ff00]/20"
                    : "bg-black/5 dark:bg-white/[0.05] border border-black/5 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:border-black/20 dark:hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Live Search Input */}
        <div className="relative w-full md:w-72 shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-full bg-black/5 dark:bg-white/[0.05] border border-black/10 dark:border-white/10 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-[#65a30d] dark:focus:border-[#c6ff00] transition-colors"
          />
        </div>
      </div>

      {/* ================= PROJECTS GRID OR SKELETON / EMPTY STATE ================= */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="animate-pulse rounded-[28px] border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 h-[420px] overflow-hidden p-6 flex flex-col justify-between"
            >
              <div className="w-full h-48 bg-black/10 dark:bg-white/10 rounded-2xl mb-4" />
              <div className="space-y-3">
                <div className="w-1/3 h-4 bg-black/10 dark:bg-white/10 rounded" />
                <div className="w-2/3 h-6 bg-black/10 dark:bg-white/10 rounded" />
                <div className="w-full h-3 bg-black/10 dark:bg-white/10 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-black/15 dark:border-white/15 rounded-3xl p-8 max-w-xl mx-auto">
          <FolderOpen className="w-12 h-12 text-zinc-400 mx-auto mb-4 stroke-1" />
          <h3 className="text-xl font-display font-extrabold text-zinc-800 dark:text-zinc-200 mb-2">
            {projects.length === 0 ? "No Projects Published Yet" : "No Matching Projects Found"}
          </h3>
          <p className="text-xs text-zinc-500 mb-6 leading-relaxed">
            {projects.length === 0
              ? "New projects added from your Admin Dashboard will appear here automatically."
              : "Try adjusting your search terms or selecting another category above."}
          </p>
          {projects.length > 0 ? (
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All Projects");
                setSearchQuery("");
              }}
              className="px-6 py-2.5 rounded-full bg-[#c6ff00] hover:bg-[#d4ff33] text-black text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#c6ff00]/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#c6ff00]/35 active:translate-y-0 active:scale-[0.98] transition-all duration-300 cursor-pointer"
            >
              Reset Filters
            </button>
          ) : (
            <Link
              href="/admin/projects/new"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#c6ff00] hover:bg-[#d4ff33] text-black text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#c6ff00]/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#c6ff00]/35 active:translate-y-0 active:scale-[0.98] transition-all duration-300 cursor-pointer"
            >
              Add Project via Admin
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id || project.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group relative flex flex-col justify-between bg-white dark:bg-[#141517] rounded-[28px] sm:rounded-[32px] border border-black/10 dark:border-white/10 overflow-hidden shadow-xl hover:border-[#c6ff00]/60 transition-all duration-300 cursor-pointer"
            >
              {/* Full-card stretched link */}
              <Link
                href={`/portfolio/${project.slug}`}
                aria-label={`View ${project.title} case study`}
                className="absolute inset-0 z-10"
              />

              {/* Card Image */}
              <div className="relative w-full h-[220px] sm:h-[240px] overflow-hidden bg-zinc-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-[#c6ff00] font-mono">
                    {project.badge}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col justify-between flex-1 bg-gradient-to-br from-zinc-50/50 to-white dark:from-[#141517] dark:to-[#111214]">
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-extrabold text-zinc-900 dark:text-white mb-3 group-hover:text-[#65a30d] dark:group-hover:text-[#c6ff00] transition-colors leading-tight">
                    {project.title}
                  </h3>

                  {project.description && (
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                      {project.description}
                    </p>
                  )}
                </div>

                <div>
                  {/* Tech stack */}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.slice(0, 5).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-black/5 dark:bg-white/[0.04] border border-black/5 dark:border-white/5 text-[11px] font-mono text-zinc-700 dark:text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className="px-2 py-1 rounded-md bg-black/5 dark:bg-white/[0.04] text-[10px] font-mono text-zinc-500">
                          +{project.technologies.length - 5}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-900 dark:text-white group-hover:text-[#65a30d] dark:group-hover:text-[#c6ff00] transition-colors">
                      <span>View Case Study</span>
                      <ChevronRight className="w-4 h-4" />
                    </span>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-20 inline-flex items-center gap-1 text-xs font-mono text-zinc-500 hover:text-black dark:hover:text-[#c6ff00] transition-colors"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* ================= GUARANTEE QUALITY STANDARDS ================= */}
      <div className="mt-24 pt-16 border-t border-black/10 dark:border-white/10">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#65a30d] dark:text-[#c6ff00] font-mono font-bold block mb-2">
            QUALITY &amp; ENGINEERING STANDARDS
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight">
            How Every Website Is Built
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-[#c6ff00]/20 flex items-center justify-center text-[#65a30d] dark:text-[#c6ff00] mb-4">
              <Zap className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-2">Lightning Fast Speed</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Every site is optimized for 90+ Google PageSpeed scores, zero bloated plugins, and sub-second loading.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-[#c6ff00]/20 flex items-center justify-center text-[#65a30d] dark:text-[#c6ff00] mb-4">
              <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-2">Ironclad Security</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Hardened WordPress login, automated firewalls, SSL encryption, and complete malware protection.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-[#c6ff00]/20 flex items-center justify-center text-[#65a30d] dark:text-[#c6ff00] mb-4">
              <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-2">Conversion Focused</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Engineered user journeys, streamlined checkout paths, and clear calls-to-action that drive real revenue.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-[#c6ff00]/20 flex items-center justify-center text-[#65a30d] dark:text-[#c6ff00] mb-4">
              <Globe className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-2">7-10 Days Delivery</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Disciplined agile workflow with fixed quotes, clear milestones, and guaranteed timely launch.
            </p>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM CTA BANNER ================= */}
      <div className="mt-20 p-8 sm:p-12 rounded-[32px] bg-gradient-to-br from-zinc-900 to-black text-white relative overflow-hidden shadow-2xl">
        <div className="max-w-2xl relative z-10">
          <span className="text-xs uppercase tracking-widest text-[#c6ff00] font-mono font-bold block mb-2">
            START YOUR PROJECT
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight mb-4">
            Need a high-converting website or urgent WordPress bug fix?
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-8">
            Let&apos;s discuss your requirements today. Fast communication via WhatsApp, transparent pricing, and guaranteed delivery within 7-10 days.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://wa.me/8801610186886"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#c6ff00] hover:bg-[#d4ff33] text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#c6ff00]/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#c6ff00]/35 active:translate-y-0 active:scale-[0.98] transition-all duration-300 cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp: +880 1610-186886</span>
            </a>
            <a
              href="mailto:workwithjoy9@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono text-xs transition-colors"
            >
              workwithjoy9@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
