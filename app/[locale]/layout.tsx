import type { Metadata } from "next";
import { Outfit, Space_Mono, Heebo } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import "../globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const heebo = Heebo({
  subsets: ["hebrew"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-heebo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DreamNova Consult — AI Agency Jerusalem",
  description:
    "We build AI-powered websites, automation systems, and social media strategies for small businesses. Based in Jerusalem.",
  openGraph: {
    title: "DreamNova Consult",
    description: "AI Agency Jerusalem — Websites, Automation, Social Media",
    type: "website",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={locale === "he" ? "rtl" : "ltr"}
      className={`${outfit.variable} ${spaceMono.variable} ${heebo.variable}`}
    >
      <body
        style={{
          fontFamily:
            locale === "he"
              ? "var(--font-heebo), var(--font-outfit), sans-serif"
              : "var(--font-outfit), var(--font-heebo), sans-serif",
        }}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          {/* Space background */}
          <div className="bg-canvas" aria-hidden="true">
            <div className="bg-orb bg-orb-1" />
            <div className="bg-orb bg-orb-2" />
            <div className="bg-orb bg-orb-3" />
          </div>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
