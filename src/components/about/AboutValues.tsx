import Image from "next/image";

const VALUES = [
  {
    title: "Özen",
    body: "İnsanlara, parçası olduğumuz topluluklara ve bağlı olduğumuz dünyaya özen gösteririz.",
    icon: "/svg/Growth.svg",
    width: 83,
    height: 90,
  },
  {
    title: "Güven",
    body: "Verdiğimiz sözlerin arkasında durur, doğru olanı yapmak için birbirimize güveniriz.",
    icon: "/svg/Modern-Slavery.svg",
    width: 83,
    height: 91,
  },
  {
    title: "Birliktelik",
    body: "Farklılığa değer verir, açıkça dinler ve paylaşırız, birlikte daha iyi olduğumuzu biliriz.",
    icon: "/svg/Togetherness.svg",
    width: 83,
    height: 90,
  },
  {
    title: "Mükemmellik",
    body: "Cesur olur, önemli olan alanlarda en iyi olmak için kendimize meydan okuruz.",
    icon: "/svg/Excellence.svg",
    width: 83,
    height: 90,
  },
];

export default function AboutValues() {
  return (
    <section id="degerlerimiz" className="border-t border-hairline bg-paper">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[46rem] text-center">
          <h2 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance text-ink">
            Değerlerimiz
          </h2>
          <p className="mx-auto mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">
            Stratejimiz, amacımıza ulaşmak için ne yapacağımızı çizer,
            değerlerimiz ise bunu nasıl yapacağımıza yön verir. Değerlerimiz,
            davranış biçimimizi ve kendimiz ile başkaları için koyduğumuz
            standartları şekillendirir.
          </p>
        </div>

        <ul className="mt-14 grid gap-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-8">
          {VALUES.map((value) => (
            <li key={value.title} className="text-center">
              <span className="mx-auto flex h-20 w-20 items-center justify-center">
                <Image
                  src={value.icon}
                  alt=""
                  width={value.width}
                  height={value.height}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </span>
              <h3 className="mt-10 font-display text-[1.5rem] font-extrabold leading-tight tracking-[-0.025em] text-ink">
                {value.title}
              </h3>
              <p className="mx-auto mt-3 max-w-[36ch] text-[15px] leading-relaxed text-muted">
                {value.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
