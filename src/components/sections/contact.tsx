"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, MessageSquare, Mail } from "lucide-react";
import {
  WhatsAppIcon,
  TelegramIcon,
  FacebookIcon,
  InstagramIcon,
  XIcon,
} from "@/components/ui/icons";

export function ContactSection() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      name: formData.name,
      email: formData.email,
      subject: `Project Inquiry: ${formData.service || "Web Development"}`,
      service: formData.service || "Web Development",
      message: `Phone / WhatsApp: ${formData.phone || "N/A"}\n\nClient Project Brief:\n${formData.message}`,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to send message. Please try again or reach out on WhatsApp.");
      }

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to send message. Please try again or contact via WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="w-full py-24 px-4 sm:px-6 relative border-t border-black/10 dark:border-white/10">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          {/* Avatar with Waving Hand 👋 Badge */}
          <div className="inline-block relative mb-6">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/20 mx-auto bg-gradient-to-tr from-zinc-800 to-zinc-700 shadow-2xl relative">
              <img
                src="/joy.png"
                alt="Developer Joy"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <motion.div
              animate={{ rotate: [0, 15, -15, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1 }}
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#c6ff00] text-black flex items-center justify-center font-bold text-xs shadow-md border-2 border-[#0c0d0e]"
            >
              👋
            </motion.div>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-zinc-900 dark:text-white mb-4">
            Let&apos;s Work Together
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-lg mx-auto">
            Let&apos;s build something impactful together — whether it&apos;s your brand, your high-converting website, or your next big digital product.
          </p>

          {/* Direct Quick Contact CTAs: WhatsApp, Telegram & Email */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <a
              href="https://wa.me/8801610186886"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 dark:bg-white/[0.05] hover:bg-[#25D366]/20 border border-black/10 dark:border-white/10 hover:border-[#25D366]/40 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-all cursor-pointer"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp: +880 1610-186886</span>
            </a>
            <a
              href="https://t.me/+8801610186886"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 dark:bg-white/[0.05] hover:bg-[#0088cc]/20 border border-black/10 dark:border-white/10 hover:border-[#0088cc]/40 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-all cursor-pointer"
            >
              <TelegramIcon className="w-3.5 h-3.5 text-[#0088cc]" />
              <span>Telegram: @developerjoy</span>
            </a>
            <a
              href="mailto:workwithjoy9@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 dark:bg-white/[0.05] hover:bg-[#c6ff00]/20 border border-black/10 dark:border-white/10 hover:border-[#c6ff00]/40 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-all font-mono cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-[#65a30d] dark:text-[#c6ff00]" />
              <span>workwithjoy9@gmail.com</span>
            </a>
          </div>

          {/* Social Icons row */}
          <div className="flex items-center justify-center gap-2.5 mt-4">
            <a
              href="https://web.facebook.com/joy0870"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/[0.05] hover:bg-[#1877F2]/20 border border-black/10 dark:border-white/10 hover:border-[#1877F2]/40 text-zinc-600 dark:text-zinc-400 hover:text-[#1877F2] flex items-center justify-center transition-all cursor-pointer"
            >
              <FacebookIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.instagram.com/joykh4n_?bqrl=MTIxeTB1c2hqbjUwNg=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/[0.05] hover:bg-[#E4405F]/20 border border-black/10 dark:border-white/10 hover:border-[#E4405F]/40 text-zinc-600 dark:text-zinc-400 hover:text-[#E4405F] flex items-center justify-center transition-all cursor-pointer"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://x.com/developer_joy1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              title="X"
              className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/[0.05] hover:bg-[#c6ff00]/20 border border-black/10 dark:border-white/10 hover:border-[#c6ff00]/40 text-zinc-600 dark:text-zinc-400 hover:text-[#c6ff00] flex items-center justify-center transition-all cursor-pointer"
            >
              <XIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Contact Form Card */}
        <div className="bg-white dark:bg-[#141517] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 rounded-full bg-[#c6ff00]/10 text-[#c6ff00] flex items-center justify-center mx-auto mb-4 border border-[#c6ff00]/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
                  Thank you for reaching out!
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 max-w-md mx-auto text-sm">
                  I have received your inquiry and will respond within 24 hours to discuss details and scheduling.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2.5 rounded-full bg-[#c6ff00] hover:bg-[#d4ff33] text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#c6ff00]/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#c6ff00]/35 active:translate-y-0 active:scale-[0.98] transition-all duration-300 cursor-pointer"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-[#65a30d] dark:text-[#c6ff00] uppercase tracking-wider mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-zinc-50 dark:bg-[#1b1c20] border border-black/15 dark:border-white/10 rounded-xl px-4 py-3 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#65a30d] dark:focus:border-[#c6ff00] focus:ring-1 focus:ring-[#c6ff00] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#65a30d] dark:text-[#c6ff00] uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-zinc-50 dark:bg-[#1b1c20] border border-black/15 dark:border-white/10 rounded-xl px-4 py-3 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#65a30d] dark:focus:border-[#c6ff00] focus:ring-1 focus:ring-[#c6ff00] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-[#65a30d] dark:text-[#c6ff00] uppercase tracking-wider mb-2">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full bg-zinc-50 dark:bg-[#1b1c20] border border-black/15 dark:border-white/10 rounded-xl px-4 py-3 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#65a30d] dark:focus:border-[#c6ff00] focus:ring-1 focus:ring-[#c6ff00] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#65a30d] dark:text-[#c6ff00] uppercase tracking-wider mb-2">
                      Desired Service *
                    </label>
                    <select
                      required
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full bg-zinc-50 dark:bg-[#1b1c20] border border-black/15 dark:border-white/10 rounded-xl px-4 py-3 text-zinc-900 dark:text-white focus:outline-none focus:border-[#65a30d] dark:focus:border-[#c6ff00] focus:ring-1 focus:ring-[#c6ff00] transition-colors"
                    >
                      <option value="" disabled>
                        Select a service...
                      </option>
                      <option value="Website Design">
                        Website design
                      </option>
                      <option value="WordPress Development">
                        WordPress &amp; Elementor Pro
                      </option>
                      <option value="Next.js Web App">
                        React / Next.js Web Application
                      </option>
                      <option value="WooCommerce Store">
                        WooCommerce &amp; E-Commerce
                      </option>
                      <option value="Speed & SEO">
                        Speed Optimization &amp; SEO
                      </option>
                      <option value="Website Redesign">
                        Full Website Redesign
                      </option>
                      <option value="Malware Removal">
                        Malware removal
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#65a30d] dark:text-[#c6ff00] uppercase tracking-wider mb-2">
                    How can I help you? *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your project, timeline, and goals..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-zinc-50 dark:bg-[#1b1c20] border border-black/15 dark:border-white/10 rounded-xl px-4 py-3 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#65a30d] dark:focus:border-[#c6ff00] focus:ring-1 focus:ring-[#c6ff00] transition-colors resize-none"
                  />
                </div>

                {error && (
                  <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs sm:text-sm font-medium">
                    {error}
                  </div>
                )}

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-full bg-[#c6ff00] hover:bg-[#d4ff33] text-black font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#c6ff00]/20 hover:shadow-xl hover:shadow-[#c6ff00]/35 transition-all duration-300 disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <span className="inline-block w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4 stroke-[2.5]" />
                    </>
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
