"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  ArrowUpRight,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Globe,
  Lock,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import { getPublicProjects } from "@/lib/api";
import {
  WhatsAppIcon,
  TelegramIcon,
  FacebookIcon,
  InstagramIcon,
  XIcon,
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
  metrics?: string;
}

const ALL_PROJECTS_DATA: PortfolioItem[] = [
  {
    id: "1",
    title: "Apex Logistics & Global Supply Chain",
    category: "WordPress & Elementor",
    badge: "WordPress & Enterprise Design",
    description:
      "Enterprise corporate portal with interactive freight calculators, multilingual WPML support, custom post types, and dynamic fleet tracking modules.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
    slug: "apex-logistics",
    technologies: ["WordPress", "Elementor Pro", "ACF Pro", "WPML", "PHP"],
    liveUrl: "https://example.com/apex-logistics",
    metrics: "2.4x Lead Inquiries",
  },
  {
    id: "2",
    title: "Lumina Home & Architectural Decor",
    category: "WooCommerce",
    badge: "WooCommerce & E-Commerce",
    description:
      "High-converting lifestyle e-commerce store with custom Ajax instant search, product swatch configurator, and Stripe 1-click checkout.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop",
    slug: "lumina-home",
    technologies: ["WooCommerce", "WordPress", "Stripe API", "jQuery", "Tailwind CSS"],
    liveUrl: "https://example.com/lumina-home",
    metrics: "+42% Conversion Rate",
  },
  {
    id: "3",
    title: "Salondor Luxury Salon & Booking",
    category: "Full-Stack & Web Apps",
    badge: "Full-Stack Web App",
    description:
      "Modern salon booking platform featuring real-time stylist schedule sync, automated SMS reminders, customer appointment history, and client dashboard.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop",
    slug: "salondor-booking",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    liveUrl: "https://example.com/salondor",
    metrics: "1,200+ Bookings/Mo",
  },
  {
    id: "4",
    title: "EcoPulse Clean Energy Analytics",
    category: "Full-Stack & Web Apps",
    badge: "Next.js & Frontend Engineering",
    description:
      "Renewable energy analytics dashboard with live energy consumption metrics, solar yield estimations, and smooth Framer Motion data charts.",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1200&auto=format&fit=crop",
    slug: "ecopulse-saas",
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Chart.js"],
    liveUrl: "https://example.com/ecopulse",
    metrics: "Sub-Second Latency",
  },
  {
    id: "5",
    title: "MalwareShield Emergency Cleanup & Hardening",
    category: "Bug Fixing & Security",
    badge: "Malware Removal & Security",
    description:
      "Emergency remediation for an e-commerce platform hit by Japanese SEO spam and redirect malware. Cleaned infected core files and installed ironclad WAF.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop",
    slug: "malware-cleanup-case-study",
    technologies: ["Malware Cleanup", "WAF Firewall", "Backdoor Removal", "SSL/TLS", "PHP Hardening"],
    liveUrl: "https://example.com/security",
    metrics: "100% Clean & Whitelisted",
  },
  {
    id: "6",
    title: "VogueNest High-Speed Fashion Boutique",
    category: "WooCommerce",
    badge: "WooCommerce Store",
    description:
      "Modern multi-currency apparel store optimized for high-volume flash sales. Re-engineered WooCommerce database queries to handle 50,000+ daily visitors.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
    slug: "voguenest-fashion",
    technologies: ["WooCommerce", "WordPress", "Redis Cache", "PayPal", "Cloudflare CDN"],
    liveUrl: "https://example.com/voguenest",
    metrics: "0.8s Page Load",
  },
  {
    id: "7",
    title: "UrbanArch Modern Architecture Studio",
    category: "WordPress & Elementor",
    badge: "Elementor Pro & CPT",
    description:
      "Minimalist, typography-rich portfolio for an award-winning architecture firm. Features bespoke Elementor Pro filterable gallery and blueprint view modal.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    slug: "urbanarch-studio",
    technologies: ["Elementor Pro", "WordPress", "JetEngine", "Figma to WP", "GSAP"],
    liveUrl: "https://example.com/urbanarch",
    metrics: "Framer-Grade Motion",
  },
  {
    id: "8",
    title: "SpeedMax 99+ Core Web Vitals Overhaul",
    category: "Bug Fixing & Security",
    badge: "Speed Optimization & Fixes",
    description:
      "Full performance rebuild resolving critical render-blocking scripts, unoptimized database transients, and cumulative layout shifts (CLS) on WooCommerce.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    slug: "speedmax-optimization",
    technologies: ["Core Web Vitals", "Litespeed Cache", "Critical CSS", "Image WebP", "Database Cleanup"],
    liveUrl: "https://example.com/speedmax",
    metrics: "99/100 Mobile Score",
  },
];

const CATEGORIES = [
  "All Projects",
  "WordPress & Elementor",
  "WooCommerce",
  "Bug Fixing & Security",
  "Full-Stack & Web Apps",
];

export function PortfolioClient() {
  const [projects, setProjects] = React.useState<PortfolioItem[]>(ALL_PROJECTS_DATA);
  const [activeCategory, setActiveCategory] = React.useState<string>("All Projects");
  const [searchQuery, setSearchQuery] = React.useState<string>("");

  React.useEffect(() => {
    let isMounted = true;
    getPublicProjects({ limit: 100 })
      .then((res) => {
        if (isMounted && res?.data && Array.isArray(res.data) && res.data.length > 0) {
          const published = res.data.filter((p) => p.status === "published" || !p.status);
          if (published.length > 0) {
            const mapped: PortfolioItem[] = published.map((p, idx) => ({
              id: p._id || String(idx + 1),
              title: p.title,
              category: p.category || "WordPress & Elementor",
              badge: p.category || "WordPress",
              description: p.shortDescription || p.description || "",
              image: p.thumbnail || ALL_PROJECTS_DATA[idx % ALL_PROJECTS_DATA.length].image,
              slug: p.slug,
              technologies: Array.isArray(p.technologies) && p.technologies.length > 0
                ? p.technologies
                : ["WordPress", "Elementor Pro", "WooCommerce"],
              liveUrl: p.liveUrl,
            }));

            // Merge dynamic projects with curated fallbacks ensuring uniqueness by slug
            const merged = [...mapped];
            for (const fallback of ALL_PROJECTS_DATA) {
              if (!merged.some((m) => m.slug === fallback.slug)) {
                merged.push(fallback);
              }
            }
            setProjects(merged);
          }
        }
      })
      .catch((err) => {
        console.warn("Backend API unavailable, using rich curated portfolio:", err?.message);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Filter projects by category and search keyword
  const filteredProjects = React.useMemo(() => {
    return projects.filter((item) => {
      const matchesCategory =
        activeCategory === "All Projects" ||
        item.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
        item.badge.toLowerCase().includes(activeCategory.toLowerCase());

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
          PORTFOLIO ARCHIVE / SELECTED WORKS
        </span>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight text-zinc-900 dark:text-white uppercase leading-[0.9] mb-6">
          ALL PROJECTS &amp; CASE STUDIES
        </h1>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
          Explore over 450+ delivered WordPress websites, high-converting WooCommerce stores, malware removal case studies, and scalable modern web applications crafted with precision.
        </p>

        {/* Stats Pill Bar */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-6 mt-8 pt-8 border-t border-black/10 dark:border-white/10 text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#c6ff00] shadow-[0_0_8px_#c6ff00]" />
            <span className="font-bold text-zinc-900 dark:text-white">450+</span> Delivered Projects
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
        {/* Category Pills */}
        <div className="flex items-center flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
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
            placeholder="Search by keyword, tech..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-full bg-black/5 dark:bg-white/[0.05] border border-black/10 dark:border-white/10 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-[#65a30d] dark:focus:border-[#c6ff00] transition-colors"
          />
        </div>
      </div>

      {/* ================= PROJECTS GRID ================= */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-24 border border-dashed border-black/15 dark:border-white/15 rounded-3xl p-8">
          <p className="text-lg font-semibold text-zinc-800 dark:text-zinc-200 mb-2">No projects match your filter</p>
          <p className="text-xs text-zinc-500 mb-6">Try searching for a different keyword or select &quot;All Projects&quot;.</p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All Projects");
              setSearchQuery("");
            }}
            className="px-6 py-2.5 rounded-full bg-[#c6ff00] text-black text-xs font-bold uppercase tracking-wider"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id || project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative flex flex-col justify-between bg-white dark:bg-[#141517] rounded-[28px] sm:rounded-[32px] border border-black/10 dark:border-white/10 overflow-hidden shadow-xl hover:border-[#c6ff00]/60 transition-all duration-300"
            >
              {/* Card Image */}
              <div className="relative w-full h-[240px] sm:h-[300px] overflow-hidden bg-zinc-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-[#c6ff00] font-mono">
                    {project.badge}
                  </span>
                  {project.metrics && (
                    <span className="px-3 py-1.5 rounded-full bg-white/90 text-black text-[11px] font-bold font-mono">
                      {project.metrics}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 bg-gradient-to-br from-zinc-50/50 to-white dark:from-[#141517] dark:to-[#111214]">
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-extrabold text-zinc-900 dark:text-white mb-3 group-hover:text-[#65a30d] dark:group-hover:text-[#c6ff00] transition-colors leading-tight">
                    {project.title}
                  </h3>

                  <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech stack */}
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

                  {/* Actions */}
                  <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-3">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-900 dark:text-white hover:text-[#65a30d] dark:hover:text-[#c6ff00] transition-colors"
                    >
                      <span>View Case Study</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500 hover:text-black dark:hover:text-[#c6ff00] transition-colors"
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#c6ff00] hover:bg-[#d4ff33] text-black font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp: +880 1610-186886</span>
            </a>
            <a
              href="mailto:joykhanfiverr@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono text-xs transition-colors"
            >
              joykhanfiverr@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}