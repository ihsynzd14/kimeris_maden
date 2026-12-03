import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import AboutHero from "@/components/about/AboutHero";
import AboutWhatWeDo from "@/components/about/AboutWhatWeDo";
import PendingNote from "@/components/layout/PendingNote";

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
        <div id="kurumsal-icerik">
          <PendingNote />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
