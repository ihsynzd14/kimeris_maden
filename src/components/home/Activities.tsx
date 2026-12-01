import Link from "next/link";
import Reveal from "@/components/news/Reveal";
import StrataField from "@/components/ui/StrataField";

const STAGES = [
  {
    index: "01",
    title: "Arama",
    body: "Saha jeolojisi, jeokimya ve jeofizik çalışmalarla kaynak potansiyeli araştırılır; elde edilen veriler projelerin ileriki aşamalarının temelini oluşturur.",
  },
  {
    index: "02",
    title: "Geliştirme",
    body: "Doğrulanan potansiyel, mühendislik çalışmaları ve çevresel değerlendirmelerle uygun bir proje kapsamına dönüştürülür.",
  },
  {
    index: "03",
    title: "Üretim",
    body: "Yürütülen faaliyetler; iş sağlığı ve güvenliği, çevre yönetimi ve toplumla ilişkiler esaslarına göre planlanır ve izlenir.",
  },
];

export default function Activities() {
  return (
    <section
      id="activities"
      aria-labelledby="activities-heading"
      className="scroll-mt-20 border-t border-hairline bg-canvas"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:py-32 lg:px-12">
        <Reveal>
          <div className="flex items-center justify-between gap-6 border-b border-hairline pb-5">
            <p className="flex items-center gap-3 font-display text-[12px] font-bold tracking-[0.24em] text-muted">
              <span aria-hidden="true" className="h-px w-8 bg-seam" />
              FAALİYET ALANLARI
            </p>
            <p className="font-display text-[12px] font-bold tracking-[0.2em] text-muted tabular-nums">
              01 — 03
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <h2
              id="activities-heading"
              className="max-w-[15ch] font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink lg:col-span-7"
            >
              Faaliyet Alanlarımız
            </h2>
            <p className="max-w-[48ch] text-lg leading-relaxed text-muted lg:col-span-5">
              Her projenin kendine özgü jeolojik, teknik ve çevresel koşulları
              vardır. Bu bölümde çalışmalarımızın kapsamını ve yayımlanmış proje
              bilgilerini bir arada sunuyoruz.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:auto-rows-fr lg:grid-cols-12">
          {STAGES.map((stage, i) => {
            const featured = i === 0;

            return (
              <Reveal
                key={stage.title}
                delay={i * 80}
                className={featured ? "lg:col-span-7 lg:row-span-2" : "lg:col-span-5"}
              >
                <Link
                  href="/activities"
                  aria-label={`${stage.title} faaliyetini incele`}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-md border border-hairline bg-paper transition-colors duration-300 hover:border-seam/40 ${
                    featured ? "p-7 md:p-10 lg:p-12" : "p-7 md:p-9"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-seam transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />

                  {featured ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[46%] opacity-[0.2] transition-opacity duration-500 group-hover:opacity-[0.3] lg:block"
                    >
                      <StrataField variant="core" className="h-full w-full" />
                    </span>
                  ) : null}

                  <span className="relative flex items-center gap-4">
                    <span className="font-display text-[12px] font-bold tracking-[0.24em] text-seam tabular-nums">
                      {stage.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-hairline transition-colors duration-300 group-hover:bg-seam/25"
                    />
                  </span>

                  <div
                    className={`relative ${
                      featured ? "mt-12 max-w-[46ch] lg:mt-16" : "mt-9 max-w-[40ch]"
                    }`}
                  >
                    <h3
                      className={`font-display font-extrabold tracking-[-0.035em] text-ink ${
                        featured
                          ? "text-[clamp(2.6rem,4vw,3.75rem)] leading-[0.98]"
                          : "text-[1.75rem] leading-[1.1]"
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p
                      className={`leading-relaxed text-muted ${
                        featured ? "mt-5 text-lg" : "mt-3 text-[15px]"
                      }`}
                    >
                      {stage.body}
                    </p>
                  </div>

                  <span className="relative mt-auto flex items-end justify-between gap-6 pt-10">
                    <span className="link-row text-[17px] group-hover:text-seam">
                      İncele
                      <svg
                        width="18"
                        height="12"
                        viewBox="0 0 18 12"
                        aria-hidden="true"
                        fill="none"
                        className="shrink-0 text-seam transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <path
                          d="M0 6h16M11 1l5 5-5 5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    {featured ? (
                      <span className="hidden text-[11px] uppercase tracking-[0.14em] text-muted lg:block">
                        Temsili katman çizimi
                      </span>
                    ) : null}
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={280} className="mt-10">
          <p className="flex max-w-[64ch] gap-4 border-t border-hairline pt-6 text-[14px] leading-relaxed text-muted">
            <span
              aria-hidden="true"
              className="mt-[0.55em] h-px w-6 shrink-0 bg-seam"
            />
            Doğrulanmış proje bilgileri, ilgili sahalarda yayımlanmaya
            başlandıkça bu alanda listelenecektir.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
