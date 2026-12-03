"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";

type Stage = {
  title: string;
  note: string;
  body: string;
  image: string;
  alt: string;
};

const STAGES: Stage[] = [
  {
    title: "Arama",
    note: "Explore",
    body: "Türkiye’nin jeolojik çeşitliliğinden doğan potansiyeli, saha jeolojisi, jeokimya ve jeofizik çalışmalarla araştırıyoruz. Odağımız, küresel enerji dönüşümü için kritik olan mineraller ve metaller.",
    image: "/about/explore.jpg",
    alt: "Arazi çalışması yapan jeolog ve arama sahası illüstrasyonu",
  },
  {
    title: "Geliştirme",
    note: "Develop",
    body: "Büyüme hattımız, enerji dönüşümü için kritik baz metallere odaklanır. Doğrulanan potansiyeli mühendislik ve çevresel değerlendirmelerle olgun projelere dönüştürürken “yeni nesil maden” tasarım ilkelerini uygulamayı hedefliyoruz.",
    image: "/about/develop.jpg",
    alt: "İnşaat vinci ve saha çalışanıyla geliştirme aşaması illüstrasyonu",
  },
  {
    title: "Madencilik ve İşleme",
    note: "Mine / Process",
    body: "Boksit, bakır, çinko, kurşun, gümüş ve manganez üretir ve işleriz. Çalışanlarımızın, yüklenicilerimizin, ziyaretçilerimizin ve toplulukların sağlığı, güvenliği ve refahı tüm sahalarımızda önceliğimizdir.",
    image: "/about/mine_process.webp",
    alt: "Açık ocakta çalışan iş makinesi ve kamyon illüstrasyonu",
  },
  {
    title: "Rafinasyon ve İzabe",
    note: "Refine / Smelt",
    body: "Operasyonlarımızın çevresel etkisini azaltmak için karbonsuzlaştırma girişimlerini değerlendiriyor ve hayata geçiriyoruz. Önceliğimiz, en yüksek emisyona sahip tesislerde ölçülebilir iyileşme sağlamak.",
    image: "/about/refine_smelt.webp",
    alt: "Rafineri ve izabe tesisini gösteren illüstrasyon",
  },
  {
    title: "Pazarlama",
    note: "Market",
    body: "Ürettiğimiz emtiayı küresel bir müşteri tabanına sunar, ham madde ve tedarik ihtiyaçlarımızı küresel piyasalardan karşılarız. Emtia ve piyasa analizleri stratejik iş planlamamıza yön verir.",
    image: "/about/market.jpg",
    alt: "Tren, liman ve ihracat hattını gösteren pazarlama illüstrasyonu",
  },
  {
    title: "Rehabilitasyon ve Kapanış",
    note: "Rehabilitate / Close",
    body: "Aramadan kapanışa kadar faaliyetlerimizin çevre ve topluluklar üzerindeki olumsuz etkilerini en aza indirmeyi hedefleriz. Aşamalı rehabilitasyon uygular, kapanış planlarımızı ev sahibi toplulukların ve ülkelerin beklentileri doğrultusunda şekillendiririz.",
    image: "/about/rehabilitate_close.webp",
    alt: "Rehabilite edilmiş arazi ve ağaçlandırma illüstrasyonu",
  },
];

export default function AboutWhatWeDo() {
  const [active, setActive] = useState(0);
  const [playOverride, setPlayOverride] = useState<boolean | null>(null);
  const [inView, setInView] = useState(false);
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const explorerRef = useRef<HTMLDivElement | null>(null);
  const stage = STAGES[active];

  const reducedMotion = useSyncExternalStore(
    (callback) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      query.addEventListener("change", callback);
      return () => query.removeEventListener("change", callback);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
  const playing = playOverride ?? !reducedMotion;

  useEffect(() => {
    const node = explorerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setActive((current) => (current + 1) % STAGES.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [playing, inView, active]);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    tabRefs.current[active]?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [active]);

  const select = (index: number) => {
    const next = (index + STAGES.length) % STAGES.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        select(index + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        select(index - 1);
        break;
      case "Home":
        event.preventDefault();
        select(0);
        break;
      case "End":
        event.preventDefault();
        select(STAGES.length - 1);
        break;
    }
  };

  return (
    <section id="ne-yapiyoruz" className="border-t border-hairline bg-canvas">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:py-28 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.28em] text-seam">
              <span aria-hidden="true" className="h-px w-8 bg-seam" />
              NE YAPIYORUZ
            </p>
            <h2 className="mt-5 max-w-[22ch] font-display text-[clamp(1.9rem,3.4vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-balance text-ink">
              Maden yaşam döngüsünün her aşamasında değer üretiyoruz.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-12">
            <p className="max-w-[52ch] text-lg leading-relaxed text-muted">
              Faaliyetlerimizin etkisini en aza indirmek için çalışıyor;
              aramadan kapanışa kadar her aşamada paydaşlarımız için kalıcı
              değer yaratmayı hedefliyoruz.
            </p>
            <Link href="/activities" className="link-quiet mt-6">
              Faaliyetlerimizi inceleyin
            </Link>
          </div>
        </div>

        <div
          ref={explorerRef}
          className="mt-14 md:mt-20"
        >
          <div
            role="tablist"
            aria-label="Maden yaşam döngüsü aşamaları"
            aria-orientation="horizontal"
            className="no-scrollbar -mx-6 flex snap-x snap-proximity overflow-x-auto border-y border-hairline px-6 md:mx-0 md:grid md:grid-cols-6 md:overflow-visible md:px-0"
          >
            {STAGES.map((item, index) => {
              const selected = index === active;

              return (
                <button
                  key={item.title}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${index}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={`relative flex w-[172px] shrink-0 snap-start flex-col gap-1.5 border-l border-hairline px-4 py-4 text-left transition-colors duration-200 first:border-l-0 md:w-auto md:px-5 md:py-5 ${
                    selected ? "bg-paper" : "hover:bg-paper/60"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-0.5 transition-colors duration-200 ${
                      selected ? "bg-seam" : "bg-transparent"
                    }`}
                  />
                  <span
                    className={`font-display text-[11px] font-bold tracking-[0.14em] transition-colors duration-200 ${
                      selected ? "text-seam" : "text-soft"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-display text-[14px] font-bold leading-tight tracking-[-0.01em] transition-colors duration-200 md:text-[15px] ${
                      selected ? "text-ink" : "text-muted"
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className="hidden text-[10px] font-semibold tracking-[0.16em] text-soft md:block">
                    {item.note.toUpperCase()}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-${active}`}
            tabIndex={0}
            className="border-x border-b border-hairline bg-paper"
          >
            <div className="grid lg:grid-cols-12">
              <figure className="relative order-1 aspect-[16/11] overflow-hidden border-b border-hairline bg-white p-6 md:p-10 lg:col-span-7 lg:border-b-0 lg:border-r">
                {STAGES.map((item, index) => {
                  const selected = index === active;

                  return (
                    <div
                      key={item.image}
                      aria-hidden={!selected}
                      className={`absolute inset-6 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none md:inset-10 ${
                        selected
                          ? "scale-100 opacity-100"
                          : "pointer-events-none scale-[0.98] opacity-0"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 1024px) 58vw, 92vw"
                        className="object-contain"
                      />
                    </div>
                  );
                })}

                <p className="absolute bottom-3 left-4 text-[10px] font-semibold tracking-[0.16em] text-soft md:bottom-4 md:left-6">
                  TEMSİLİ GÖRSEL
                </p>
              </figure>

              <div className="relative order-2 flex flex-col justify-between gap-10 overflow-hidden p-7 md:p-10 lg:col-span-5">
                <div key={active} className="stage-enter relative">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-[11px] font-bold tracking-[0.14em] text-ink">
                      {String(active + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="h-px w-5 bg-hairline" />
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-seam">
                      {stage.note.toUpperCase()}
                    </p>
                  </div>
                  <h3 className="mt-4 max-w-[16ch] font-display text-[clamp(1.6rem,2.6vw,2.35rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink">
                    {stage.title}
                  </h3>
                  <p className="mt-5 max-w-[46ch] leading-relaxed text-muted">
                    {stage.body}
                  </p>
                </div>

                <div className="relative flex items-center justify-between gap-4 border-t border-hairline pt-5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActive((active - 1 + STAGES.length) % STAGES.length)}
                      aria-label="Önceki aşama"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-hairline text-ink transition-colors duration-200 hover:border-seam hover:text-seam active:translate-y-px"
                    >
                      <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" fill="none">
                        <path
                          d="M17 6H1m0 0l5-5M1 6l5 5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActive((active + 1) % STAGES.length)}
                      aria-label="Sonraki aşama"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-hairline text-ink transition-colors duration-200 hover:border-seam hover:text-seam active:translate-y-px"
                    >
                      <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" fill="none">
                        <path
                          d="M1 6h16m0 0l-5-5m5 5l-5 5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlayOverride(!playing)}
                      aria-label={
                        playing
                          ? "Otomatik geçişi duraklat"
                          : "Otomatik geçişi başlat"
                      }
                      className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-hairline text-ink transition-colors duration-200 hover:border-seam hover:text-seam active:translate-y-px"
                    >
                      {playing ? (
                        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="none">
                          <path
                            d="M3.5 1.5v9M8.5 1.5v9"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      ) : (
                        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="none">
                          <path
                            d="M2.5 1.6v8.8L10 6 2.5 1.6z"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <div aria-hidden="true" className="hidden items-center gap-1.5 sm:flex">
                      {STAGES.map((item, index) => (
                        <span
                          key={item.title}
                          className={`h-0.5 w-3 transition-colors duration-300 md:w-4 ${
                            index === active ? "bg-seam" : "bg-hairline"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="whitespace-nowrap font-display text-[11px] font-bold tracking-[0.14em] text-muted">
                      {String(active + 1).padStart(2, "0")}
                      <span className="text-soft"> / 06</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
