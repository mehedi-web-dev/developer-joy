import type { Metadata } from "next";
import { PortfolioClient } from "./portfolio-client";

export const metadata: Metadata = {
  title: "All Portfolio Projects & Case Studies | Developer Joy",
  description:
    "Explore over 450+ delivered WordPress websites, WooCommerce e-commerce stores, malware cleanup case studies, and full-stack web applications by Developer Joy, WordPress Developer.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "All Portfolio Projects & Case Studies | Developer Joy",
    description:
      "Explore over 450+ delivered WordPress websites, WooCommerce stores, malware removal case studies, and web applications by Developer Joy.",
    url: "/portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "All Portfolio Projects & Case Studies | Developer Joy",
    description:
      "Explore over 450+ delivered WordPress websites, WooCommerce stores, and web applications by Developer Joy.",
  },
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
