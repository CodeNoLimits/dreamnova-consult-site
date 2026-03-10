"use client";

import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("hero");

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4"
    >
      {/* Decorative crystal */}
      <div
        className="crystal-shape"
        style={{ width: 300, height: 300, top: "10%", right: "-5%", opacity: 0.12 }}
      />
      <div
        className="crystal-shape"
        style={{ width: 80, height: 80, bottom: "20%", left: "5%", opacity: 0.08, animationDuration: "40s" }}
      />

      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8" style={{
          background: "var(--glass-bg)",
          border: "1px solid var(--glass-border)",
        }}>
          <span className="pulse-dot" />
          <span className="text-xs font-mono" style={{ color: "var(--accent-teal)" }}>
            {t("badge")}
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
          <span style={{ color: "var(--text-primary)" }}>{t("title1")} </span>
          <span className="shimmer-text">{t("title2")}</span>
          <br />
          <span style={{ color: "var(--text-primary)" }}>{t("title3")}</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg lg:text-xl mb-10 max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
          {t("subtitle")}
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center mb-16">
          <button
            onClick={() => scrollTo("pricing")}
            className="px-8 py-4 rounded-[var(--radius-button)] font-semibold text-white transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, var(--accent-lavender), #6A5FFF)",
              boxShadow: "0 4px 20px rgba(139,127,255,0.4)",
            }}
          >
            {t("cta1")}
          </button>
          <button
            onClick={() => scrollTo("portfolio")}
            className="px-8 py-4 rounded-[var(--radius-button)] font-semibold transition-all duration-300"
            style={{
              background: "var(--glass-bg)",
              border: "1px solid var(--glass-border)",
              color: "var(--text-primary)",
            }}
          >
            {t("cta2")}
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
          {[
            { num: t("stat1_num"), label: t("stat1_label") },
            { num: t("stat2_num"), label: t("stat2_label") },
            { num: t("stat3_num"), label: t("stat3_label") },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div
                className="text-3xl lg:text-4xl font-bold mb-1"
                style={{ fontFamily: "var(--font-space-mono)", color: "var(--accent-lavender)" }}
              >
                {stat.num}
              </div>
              <div className="text-sm" style={{ color: "var(--text-muted)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
