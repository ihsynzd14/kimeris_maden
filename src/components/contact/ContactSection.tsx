import Reveal from "@/components/news/Reveal";
import WireGlobe from "@/components/contact/WireGlobe";
import ContactForm from "@/components/contact/ContactForm";
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_MAP_HREF,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from "@/components/contact/contact-content";

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2.5"
        y="4.5"
        width="15"
        height="11"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="m3.5 6 6.5 4.6L16.5 6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5.1 3.5h2.2l1.1 3.4-1.6 1.2a10.5 10.5 0 0 0 4.1 4.1l1.2-1.6 3.4 1.1v2.2a2 2 0 0 1-2.2 2A13.5 13.5 0 0 1 3.1 5.7a2 2 0 0 1 2-2.2Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 17s5.5-4.7 5.5-9a5.5 5.5 0 1 0-11 0c0 4.3 5.5 9 5.5 9Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle
        cx="10"
        cy="8"
        r="2"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 15 15 5M7 5h8v8"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CHANNELS = [
  {
    label: "Genel e-posta",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: MailIcon,
    external: false,
  },
  {
    label: "Telefon",
    value: CONTACT_PHONE,
    href: CONTACT_PHONE_HREF,
    icon: PhoneIcon,
    external: false,
  },
  {
    label: "Merkez ofis",
    value: CONTACT_ADDRESS,
    href: CONTACT_MAP_HREF,
    icon: PinIcon,
    external: true,
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden border-b border-hairline bg-canvas"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-hairline" />

      <div className="relative mx-auto w-full max-w-7xl px-6 py-14 md:py-16 lg:px-12">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h1
            id="contact-heading"
            className="font-display text-[clamp(2.4rem,5.4vw,4.4rem)] font-extrabold leading-[1.05] tracking-[-0.045em] text-ink"
          >
            Bize <span className="text-seam">ulaşın</span>.
          </h1>

          <p className="mx-auto mt-5 max-w-[56ch] text-base leading-[1.75] text-muted">
            İş birliği, tedarik ve diğer talepleriniz için ilgili ekibimize
            ulaşabilirsiniz. Size en uygun kanalı seçin ya da formu doldurun.
          </p>
        </Reveal>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
          <Reveal>
            <h2 className="font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
              Doğrudan iletişim
            </h2>
            <p className="mt-1.5 max-w-[42ch] text-sm leading-relaxed text-muted">
              Sorunuzu doğrudan ilgili kanala iletebilirsiniz.
            </p>

            <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
              {CHANNELS.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="group flex min-h-[72px] items-center gap-4 py-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-hairline bg-paper text-muted transition-[border-color,background-color,color] duration-200 group-hover:border-seam/30 group-hover:bg-seam/[0.06] group-hover:text-seam">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-soft">
                        {label}
                      </span>
                      <span className="mt-1 block text-sm font-medium leading-snug text-ink transition-colors duration-200 group-hover:text-seam">
                        {value}
                      </span>
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline text-ink transition-[transform,background-color,color,border-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-0.5 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                      <ArrowIcon className="h-2.5 w-2.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <div className="relative mx-auto aspect-square w-full max-w-[320px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(150,79,76,0.12),rgba(150,79,76,0.03)_48%,transparent_70%)]"
                />
                <WireGlobe className="relative" />
              </div>
              <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-soft">
                Sarıyer / İstanbul · 41.0°N 29.0°E
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
