import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import AboutHero from "@/components/about/AboutHero";
import AboutWhatWeDo from "@/components/about/AboutWhatWeDo";
import AboutStrategy from "@/components/about/AboutStrategy";
import AboutValues from "@/components/about/AboutValues";
import AboutWhyKimeris from "@/components/about/AboutWhyKimeris";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "KIMERIS MADEN'in kurumsal yapısı, çalışma alanları ve yaklaşımı hakkında bilgi alın.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <AboutHero />
        <AboutWhatWeDo />
        <AboutWhyKimeris />
        <AboutStrategy />
        <AboutValues />
      </main>
      <SiteFooter />
    </>
  );
}
