import EntryPointCta from "@/components/ui/entry-point-cta";

export default function ContactCTA() {
  return (
    <div className="border-t border-hairline bg-paper">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:py-32 lg:px-12">
        <EntryPointCta
          href="/contact"
          theme="night"
          eyebrow="KIMERIS MADEN / İLETİŞİM"
          headline="Birlikte değerlendirebileceğimiz bir konu mu var?"
          details={[
            "İş birliği ve tedarik",
            "Kurumsal iletişim",
            "Sarıyer · İstanbul",
          ]}
        />
      </div>
    </div>
  );
}
