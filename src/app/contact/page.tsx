import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ContactSection from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "KIMERIS MADEN ile iş birliği, tedarik ve genel konular için iletişim kurun.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
