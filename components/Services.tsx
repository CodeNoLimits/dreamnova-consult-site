"use client";

import { useTranslations } from "next-intl";
import GlassCard from "./ui/GlassCard";
import SectionHeader from "./ui/SectionHeader";

const serviceColors = [
  { icon: "💎", accent: "var(--accent-lavender)" },
  { icon: "🔗", accent: "var(--accent-teal)" },
  { icon: "✨", accent: "var(--accent-coral)" },
];

export default function Services() {
  const t = useTranslations("services");

  const services = [
    { title: t("s1_title"), desc: t("s1_desc"), tag: t("s1_tag"), ...serviceColors[0] },
    { title: t("s2_title"), desc: t("s2_desc"), tag: t("s2_tag"), ...serviceColors[1] },
    { title: t("s3_title"), desc: t("s3_desc"), tag: t("s3_tag"), ...serviceColors[2] },
  ];

  return (
    <section id="services" className="max-w-7xl mx-auto">
      <SectionHeader label={t("label")} title={t("title")} subtitle={t("subtitle")} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((svc, i) => (
          <GlassCard key={i} className="group relative overflow-hidden">
            {/* Top border on hover */}
            <div
              className="absolute top-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-start"
              style={{ background: `linear-gradient(90deg, ${svc.accent}, transparent)` }}
            />

            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-5"
              style={{ background: `${svc.accent}20`, border: `1px solid ${svc.accent}30` }}
            >
              {svc.icon}
            </div>

            <h3 className="text-lg font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
              {svc.title}
            </h3>
            <p className="text-sm mb-6 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {svc.desc}
            </p>

            <span
              className="inline-block px-3 py-1 text-xs font-mono rounded-full"
              style={{
                background: `${svc.accent}15`,
                border: `1px solid ${svc.accent}30`,
                color: svc.accent,
              }}
            >
              {svc.tag}
            </span>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
