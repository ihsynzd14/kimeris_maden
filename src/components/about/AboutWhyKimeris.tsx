import Image from "next/image";
import Link from "next/link";

const INDUSTRIES = ["Enerji", "Ulaşım", "İnşaat", "Elektronik"];

const PILLARS = [
  {
    title: "Düşük karbonlu geleceğin mineralleri",
    body: "Portföyümüzü, temiz enerji ve elektrifikasyonun ihtiyaç duyduğu mineraller ve metaller etrafında şekillendiriyoruz.",
    image: "/svg/critical-metals-8.png",
    width: 2160,
    height: 2160,
    svg: false,
  },
  {
    title: "Yüksek kaliteli büyüme seçenekleri",
    body: "Geliştirme projeleri ve yeşil saha arama fırsatlarıyla bir sonraki nesil madenleri keşfediyoruz.",
    image: "/svg/investors-8.png",
    width: 2160,
    height: 2160,
    svg: false,
  },
  {
    title: "Disiplinli kaynak yönetimi",
    body: "Yatırımlarımızı ölçülebilir sonuçlar, iş güvenliği ve uzun vadeli değer üzerinden yönetiyoruz.",
    image: "/svg/Growth.svg",
    width: 83,
    height: 90,
    svg: true,
  },
];

export default function AboutWhyKimeris() {
  return (
    <section id="neden-kimeris" className="on-ink border-t border-white/10 bg-ink-strong">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:py-28 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.28em] text-paper/60">
              <span aria-hidden="true" className="h-px w-8 bg-seam-bright" />
              NEDEN KIMERIS MADEN
            </p>
            <h2 className="mt-6 max-w-[19ch] font-display text-[clamp(2.2rem,5vw,4.4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance text-paper">
              Modern yaşamın ihtiyaç duyduğu kaynakları üretirken{" "}
              <span className="text-seam-bright">değer yaratıyoruz.</span>
            </h2>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
              {INDUSTRIES.map((industry) => (
                <li
                  key={industry}
                  className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-paper/55"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-seam-bright"
                  />
                  {industry.toUpperCase()}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:pt-2">
            <p className="max-w-[46ch] text-lg leading-relaxed text-soft">
              Küresel bir maden ve metal şirketi olarak portföyümüzü, enerji
              dönüşümünün ihtiyaç duyduğu mineraller etrafında şekillendiriyor;
              her aşamada ölçülebilir değer üretmeyi hedefliyoruz.
            </p>

            <figure className="lg:mt-auto">
              <div className="relative aspect-[4/3] overflow-hidden border border-white/10">
                <Image
                  src="/about/man_controlling.png"
                  alt="Saha ekipmanını inceleyen KIMERIS MADEN çalışanı"
                  fill
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[10px] font-medium tracking-[0.16em] text-paper/45">
                SAHA OPERASYONU — EKİPMAN KONTROLÜ
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-16 border-t border-white/15 md:mt-20 md:grid md:grid-cols-3 md:divide-x md:divide-white/10">
          {PILLARS.map((pillar, index) => (
            <article
              key={pillar.title}
              className="group border-b border-white/10 py-9 first:pt-8 md:border-b-0 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex items-start justify-between gap-6">
                <span className="pt-1 font-display text-[11px] font-bold tracking-[0.18em] text-paper/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex h-14 w-14 items-center justify-center">
                  <Image
                    src={pillar.image}
                    alt=""
                    width={pillar.width}
                    height={pillar.height}
                    unoptimized={pillar.svg}
                    className="h-full w-full brightness-0 object-contain invert opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </span>
              </div>

              <h3 className="mt-10 max-w-[18ch] font-display text-[clamp(1.25rem,1.9vw,1.5rem)] font-extrabold leading-snug tracking-[-0.02em] text-paper">
                {pillar.title}
              </h3>
              <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-soft">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <p className="text-[11px] font-medium tracking-[0.18em] text-paper/45">
            ARAMADAN KAPANIŞA — TEK BİR DEĞER ZİNCİRİ
          </p>
          <Link
            href="/activities"
            className="group inline-flex min-h-11 items-center gap-3 font-display text-[14px] font-bold text-paper transition-colors duration-200 hover:text-seam-bright active:text-paper"
          >
            Faaliyetlerimizi keşfedin
            <svg
              width="18"
              height="12"
              viewBox="0 0 18 12"
              aria-hidden="true"
              fill="none"
              className="text-seam-bright transition-transform duration-300 ease-out group-hover:translate-x-1"
            >
              <path
                d="M1 6h16m0 0l-5-5m5 5l-5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
