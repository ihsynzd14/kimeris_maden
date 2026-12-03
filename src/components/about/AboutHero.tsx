import Image from "next/image";

const CHAPTERS = [
  { label: "Doğal kaynaklar", note: "Arama, geliştirme ve üretim" },
  { label: "Sorumlu işletme", note: "İş güvenliği, çevre ve toplum" },
  { label: "Uzun vadeli değer", note: "Yerel istihdam ve kalıcı altyapı" },
];

export default function AboutHero() {
  return (
    <section className="on-ink relative isolate flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden bg-ink-strong max-md:min-h-[calc(100dvh-5rem)]">
      <div className="relative min-h-[320px] w-full flex-1 overflow-hidden">
        <Image
          src="/01-banner_about.jpg"
          alt="KIMERIS MADEN saha ekibi"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_22%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-ink-strong/25" />
      </div>

      <div className="relative z-10 -mt-14 border-t-2 border-seam bg-ink-strong md:-mt-20">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <div className="grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-semibold tracking-[0.28em] text-paper/60">
                KIMERIS MADEN — KURUMSAL
              </p>
              <h1 className="mt-6 max-w-[20ch] font-display text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance text-paper">
                Yerin altındaki değeri birlikte büyütüyoruz.
              </h1>
              <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-soft">
                KIMERIS MADEN&rsquo;in faaliyet alanlarını, çalışma yaklaşımını ve
                kurumsal yapısını bu bölümde bulabilirsiniz. Projelerimizle ilgili
                teknik ve güncel bilgilere ilgili sayfalardan ulaşabilirsiniz.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:pt-1">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {CHAPTERS.map((chapter, index) => (
                  <li
                    key={chapter.label}
                    className="flex items-baseline gap-5 py-5"
                  >
                    <span
                      aria-hidden="true"
                      className="font-display text-[12px] font-bold tracking-[0.12em] text-seam-bright"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[17px] font-bold leading-snug text-paper">
                        {chapter.label}
                      </span>
                      <span className="mt-1 block text-[14px] leading-relaxed text-soft">
                        {chapter.note}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-[11px] font-medium tracking-[0.18em] text-paper/55">
                  SARIYER / İSTANBUL
                </p>
                <a
                  href="#kurumsal-icerik"
                  className="group inline-flex min-h-11 items-center gap-2.5 text-[12px] font-semibold tracking-[0.18em] text-paper/70 transition-colors duration-200 hover:text-paper active:text-seam-bright"
                >
                  <svg
                    width="10"
                    height="12"
                    viewBox="0 0 10 12"
                    aria-hidden="true"
                    fill="none"
                    className="cue-nudge text-seam-bright transition-colors duration-200 group-hover:text-paper"
                  >
                    <path
                      d="M5 1v9m0 0L1.5 6.5M5 10l3.5-3.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  OKUMAYA BAŞLA
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
