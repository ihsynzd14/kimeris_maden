import Image from "next/image";

type StrategyCard = {
  title: string;
  body: string;
  /**
   * Client imagery not supplied yet. When the final photographs arrive, add
   * `image` and `alt` to the matching card; the placeholder is replaced.
   */
  image?: string;
  alt?: string;
};

const STRATEGY: StrategyCard[] = [
  {
    title: "Optimize Et",
    body: "İşimizi güvenli çalışarak, etkimizi en aza indirerek ve istikrarlı, öngörülebilir performans sunarak optimize eder; rekabet gücümüzü sürekli geliştiririz.",
    image: "/about/2women.jpg",
    alt: "Saha ekipmanını tablet üzerinden kontrol eden iki KIMERIS MADEN çalışanı",
  },
  {
    title: "Açığa Çıkar",
    body: "İşimizin tam değerini insanlarımız, inovasyon, projeler ve teknoloji aracılığıyla açığa çıkarırız.",
    image: "/about/woman.jpg",
    alt: "Saha önünde gülümseyen KIMERIS MADEN çalışanı",
  },
  {
    title: "Belirle",
    body: "Geleceği sürdürülebilir biçimde yeniden şekillendirecek fırsatları belirler; kalıcı sosyal, çevresel ve ekonomik değer yaratmak için bu fırsatların peşinden gideriz.",
    image: "/about/hand.jpg",
    alt: "Eldivenli bir elin tuttuğu maden numunesi",
  },
];

function StrategyPlaceholder() {
  return (
    <svg
      viewBox="0 0 480 360"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      fill="none"
      className="absolute inset-0 h-full w-full"
    >
      <g
        stroke="var(--soft)"
        strokeWidth="1"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        opacity="0.75"
      >
        <path d="M12 118c28-42 82-64 140-62 62 2 104 28 112 62 8 36-38 68-110 70-76 2-130-28-142-70Z" />
        <path d="M42 120c24-32 68-49 114-47 50 2 84 22 90 49 6 28-32 53-92 54-62 1-100-22-112-56Z" />
        <path d="M74 121c18-22 50-35 84-33 36 2 61 16 65 35 4 20-25 37-70 38-46 1-68-15-79-40Z" />
        <path d="M106 122c12-13 33-21 56-20 24 1 40 10 43 22 2 12-18 22-47 23-31 0-44-9-52-25Z" />
      </g>

      <g
        stroke="var(--soft)"
        strokeWidth="1"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        opacity="0.6"
      >
        <path d="M268 272c22-34 66-50 112-46 46 4 78 26 82 56 4 30-34 54-84 54-54 0-96-24-110-64Z" />
        <path d="M294 276c18-24 50-37 86-34 36 3 60 19 62 42 2 22-28 38-66 38-40 0-70-17-82-46Z" />
        <path d="M320 278c13-15 36-23 60-21 24 2 39 11 40 24 1 14-20 23-47 23-27 0-44-9-53-26Z" />
      </g>

      <g
        stroke="var(--ink)"
        strokeWidth="0.9"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        opacity="0.14"
      >
        <path d="M-20 206c58-22 120-10 180-2s126 4 190-14 108-14 150-2" />
        <path d="M-20 232c60-20 122-8 182 0s126 4 188-12 108-12 150 0" />
        <path d="M-20 258c58-18 124-6 184 2s126 2 186-12 106-10 150 2" />
      </g>
    </svg>
  );
}

export default function AboutStrategy() {
  return (
    <section id="stratejimiz" className="border-t border-hairline bg-paper">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[46rem] text-center">
          <h2 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance text-ink">
            Stratejimiz
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">
            Amacımız basit ama güçlü bir stratejiyle destekleniyor.
          </p>
        </div>

        <div aria-hidden="true" className="mt-12 md:mt-16">
          <svg
            viewBox="0 0 1184 36"
            preserveAspectRatio="none"
            className="h-8 w-full"
            fill="none"
            shapeRendering="crispEdges"
          >
            <path
              d="M0 18h1184"
              stroke="var(--hairline)"
              strokeWidth="1"
              pathLength="1"
              className="strata-draw"
              style={{ animationDelay: "0.12s" }}
            />
            <g stroke="var(--hairline)" strokeWidth="1">
              {[292, 444, 740, 888].map((x, i) => (
                <path
                  key={x}
                  d={`M${x} 13v10`}
                  pathLength="1"
                  className="strata-draw"
                  style={{ animationDelay: `${0.22 + i * 0.05}s` }}
                />
              ))}
            </g>
            <g stroke="var(--seam)" strokeWidth="1.6">
              {[197, 592, 987].map((x, i) => (
                <path
                  key={x}
                  d={`M${x} 8v20`}
                  pathLength="1"
                  className="strata-draw"
                  style={{ animationDelay: `${0.32 + i * 0.1}s` }}
                />
              ))}
            </g>
          </svg>
        </div>

        <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3 lg:gap-8">
          {STRATEGY.map((card, index) => (
            <article
              key={card.title}
              className="group overflow-hidden rounded-md border border-hairline bg-paper transition-colors duration-300 hover:border-seam"
            >
              <figure className="relative aspect-[4/3] border-b border-hairline bg-canvas">
                {card.image ? (
                  <Image
                    src={card.image}
                    alt={card.alt ?? ""}
                    fill
                    sizes="(min-width: 768px) 30vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-[1.05]"
                  />
                ) : (
                  <StrategyPlaceholder />
                )}
                {!card.image && (
                  <figcaption className="absolute bottom-3 left-4 text-[10px] font-medium tracking-[0.16em] text-soft">
                    TEMSİLİ GÖRSEL
                  </figcaption>
                )}
              </figure>

              <div className="p-7 md:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[11px] font-bold tracking-[0.14em] text-muted transition-colors duration-300 group-hover:text-seam">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" className="h-px w-5 bg-hairline" />
                </div>
                <h3 className="mt-3 font-display text-[1.5rem] font-extrabold leading-tight tracking-[-0.025em] text-ink">
                  {card.title}
                </h3>
                <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-muted">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
