"use client";

import { useTranslations } from "next-intl";
import SectionHeader from "./ui/SectionHeader";

export default function Process() {
  const t = useTranslations("process");

  const steps = [
    { num: "01", title: t("s1_title"), desc: t("s1_desc") },
    { num: "02", title: t("s2_title"), desc: t("s2_desc") },
    { num: "03", title: t("s3_title"), desc: t("s3_desc") },
    { num: "04", title: t("s4_title"), desc: t("s4_desc") },
  ];

  return (
    <section id="process" className="max-w-7xl mx-auto">
      <SectionHeader label={t("label")} title={t("title")} />

      {/* Desktop: horizontal constellation */}
      <div className="hidden lg:block relative py-8">
        {/* Line */}
        <div className="constellation-line" style={{ position: "absolute", top: "40px", left: "12%", right: "12%" }} />

        <div className="grid grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center text-center">
              {/* Node */}
              <div
                className="w-10 h-10 rotate-45 rounded-lg mb-6 flex items-center justify-center relative z-10"
                style={{
                  background: "linear-gradient(135deg, var(--accent-lavender), var(--accent-teal))",
                  boxShadow: "0 0 20px rgba(139,127,255,0.4)",
                }}
              >
                <span className="-rotate-45 text-white text-xs font-bold">{i + 1}</span>
              </div>

              {/* Step number faded */}
              <div
                className="text-6xl font-bold absolute top-0 left-1/2 -translate-x-1/2 -z-0"
                style={{ color: "var(--glass-border)", fontFamily: "var(--font-space-mono)" }}
              >
                {step.num}
              </div>

              <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                {step.title}
              </h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: vertical */}
      <div className="lg:hidden relative">
        <div
          className="absolute top-0 bottom-0 w-px"
          style={{
            left: "20px",
            background: "linear-gradient(to bottom, var(--accent-lavender), var(--accent-teal))",
            opacity: 0.3,
          }}
        />
        <div className="space-y-8">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-6 ps-0">
              <div
                className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center z-10"
                style={{
                  background: "linear-gradient(135deg, var(--accent-lavender), var(--accent-teal))",
                  boxShadow: "0 0 15px rgba(139,127,255,0.3)",
                }}
              >
                <span className="text-white text-sm font-bold">{i + 1}</span>
              </div>
              <div className="pt-1">
                <h3 className="font-semibold mb-1" style={{ color: "var(--text-primary)" }}>{step.title}</h3>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
