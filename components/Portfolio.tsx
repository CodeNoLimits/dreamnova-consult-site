"use client";

import { useTranslations } from "next-intl";
import GlassCard from "./ui/GlassCard";
import SectionHeader from "./ui/SectionHeader";

const projects = [
  {
    gradient: "linear-gradient(135deg, rgba(255,217,61,0.15), rgba(255,138,128,0.15))",
    tags: ["Next.js", "Supabase", "Vercel", "E-Commerce"],
    url: "https://barukh-sagit-jewelry.vercel.app",
    emoji: "💍",
  },
  {
    gradient: "linear-gradient(135deg, rgba(100,223,223,0.15), rgba(139,127,255,0.15))",
    tags: ["HTML5", "Netlify", "AI Lead Gen", "Solar API"],
    url: "#",
    emoji: "☀️",
  },
  {
    gradient: "linear-gradient(135deg, rgba(255,138,128,0.15), rgba(255,217,61,0.15))",
    tags: ["Shopify", "Next.js", "Supabase", "Community"],
    url: "https://ultime-esther-ifra-breslev.vercel.app",
    emoji: "📚",
  },
  {
    gradient: "linear-gradient(135deg, rgba(139,127,255,0.15), rgba(100,223,223,0.15))",
    tags: ["React", "Vite", "E-Commerce", "Breslev"],
    url: "https://haesh-sheli-new.vercel.app",
    emoji: "🔥",
  },
];

export default function Portfolio() {
  const t = useTranslations("portfolio");

  const items = [
    { title: t("p1_title"), desc: t("p1_desc"), ...projects[0] },
    { title: t("p2_title"), desc: t("p2_desc"), ...projects[1] },
    { title: t("p3_title"), desc: t("p3_desc"), ...projects[2] },
    { title: t("p4_title"), desc: t("p4_desc"), ...projects[3] },
  ];

  return (
    <section id="portfolio" className="max-w-7xl mx-auto">
      <SectionHeader label={t("label")} title={t("title")} subtitle={t("subtitle")} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item, i) => (
          <GlassCard key={i} className="overflow-hidden">
            {/* Preview area */}
            <div
              className="h-48 rounded-2xl mb-5 flex items-center justify-center relative overflow-hidden"
              style={{ background: item.gradient }}
            >
              <span className="text-6xl">{item.emoji}</span>
              <div
                className="absolute inset-0 rounded-2xl"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
              />
              {item.url !== "#" && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 flex items-end p-4 opacity-0 hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(6,6,12,0.7)" }}
                >
                  <span
                    className="text-xs font-mono px-3 py-1.5 rounded-full"
                    style={{ background: "var(--accent-lavender)", color: "#fff" }}
                  >
                    View Live →
                  </span>
                </a>
              )}
            </div>

            <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
              {item.title}
            </h3>
            <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
              {item.desc}
            </p>

            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-full font-mono"
                  style={{
                    background: "rgba(100,223,223,0.1)",
                    border: "1px solid rgba(100,223,223,0.2)",
                    color: "var(--accent-teal)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
