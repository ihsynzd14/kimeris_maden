"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import {
  CONTACT_EMAIL,
  CONTACT_TOPICS,
} from "@/components/contact/contact-content";

type FieldName = "name" | "email" | "message";
type Values = {
  name: string;
  company: string;
  email: string;
  topic: string;
  message: string;
};
type Errors = Partial<Record<FieldName, string>>;

const EMPTY_VALUES: Values = {
  name: "",
  company: "",
  email: "",
  topic: CONTACT_TOPICS[0],
  message: "",
};

function validateField(field: FieldName, values: Values) {
  if (field === "name" && !values.name.trim()) {
    return "Adınızı ve soyadınızı yazın.";
  }
  if (field === "email") {
    if (!values.email.trim()) return "E-posta adresinizi yazın.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      return "Geçerli bir e-posta adresi yazın.";
    }
  }
  if (field === "message" && !values.message.trim()) {
    return "Mesajınızı yazın.";
  }
  return "";
}

function DottedRule() {
  return (
    <div
      role="separator"
      aria-hidden="true"
      className="h-4 w-full text-seam/25"
      style={{
        backgroundImage:
          "radial-gradient(circle, currentColor 0.8px, transparent 0.8px)",
        backgroundSize: "6px 100%",
        maskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
      }}
    />
  );
}

function Label({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted"
    >
      {children}
    </label>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY_VALUES);
  const [errors, setErrors] = useState<Errors>({});
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const hasErrors = Object.keys(errors).length > 0;

  const inputClass = (invalid: boolean) =>
    cn(
      "min-h-11 w-full rounded-md border bg-canvas/60 px-4 py-2.5 text-sm text-ink outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-soft focus:bg-paper focus:ring-2 focus:ring-seam/10",
      invalid ? "border-seam" : "border-hairline focus:border-seam",
    );

  const update = (
    field: keyof Values,
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (field === "name" || field === "email" || field === "message") {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const blur = (field: FieldName) => {
    const message = validateField(field, values);
    setErrors((current) => ({ ...current, [field]: message || undefined }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const next: Errors = {};
    for (const field of ["name", "email", "message"] as const) {
      const message = validateField(field, values);
      if (message) next[field] = message;
    }

    setErrors(next);

    if (Object.keys(next).length > 0) {
      if (next.name) nameRef.current?.focus();
      else if (next.email) emailRef.current?.focus();
      else messageRef.current?.focus();
      return;
    }

    const subject = encodeURIComponent(
      `KIMERIS MADEN iletişim — ${values.topic}`,
    );
    const body = encodeURIComponent(
      [
        `Ad Soyad: ${values.name}`,
        `Şirket: ${values.company || "Belirtilmedi"}`,
        `E-posta: ${values.email}`,
        `Konu: ${values.topic}`,
        "",
        values.message,
      ].join("\n"),
    );
    const href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setMailtoHref(href);
    window.location.href = href;
  };

  return (
    <form
      noValidate
      onSubmit={submit}
      className="flex flex-col gap-5 rounded-md border border-hairline bg-paper p-6 shadow-[0_40px_90px_-80px_rgba(32,26,24,0.55)] sm:p-8"
    >
      <div>
        <h2 className="font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
          Mesaj gönderin
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          Formu doldurun; talebinizi ilgili ekibe ileteceğiz.
        </p>
      </div>

      <DottedRule />

      {hasErrors && (
        <p
          role="alert"
          className="rounded-md border border-seam/25 bg-seam/[0.06] px-4 py-3 text-sm text-seam"
        >
          Lütfen işaretli alanları kontrol edin.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-name">Ad soyad</Label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event)}
            onBlur={() => blur("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Adınız Soyadınız"
            className={inputClass(Boolean(errors.name))}
          />
          {errors.name && (
            <p id="contact-name-error" className="text-xs font-medium text-seam">
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-company">Şirket</Label>
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update("company", event)}
            placeholder="Şirket adı"
            className={inputClass(false)}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-email">E-posta</Label>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event)}
            onBlur={() => blur("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="ad@sirket.com"
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p id="contact-email-error" className="text-xs font-medium text-seam">
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-topic">Konu</Label>
          <div className="relative">
            <select
              id="contact-topic"
              name="topic"
              value={values.topic}
              onChange={(event) => update("topic", event)}
              className={cn(inputClass(false), "appearance-none pr-10")}
            >
              {CONTACT_TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            >
              <path
                d="m5 7.5 5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-message">Mesaj</Label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => update("message", event)}
          onBlur={() => blur("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="Talebinizden kısaca bahsedin."
          className={cn(inputClass(Boolean(errors.message)), "resize-none")}
        />
        {errors.message && (
          <p id="contact-message-error" className="text-xs font-medium text-seam">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="submit"
          className="group inline-flex min-h-11 w-fit items-center gap-3 rounded-md bg-ink px-6 py-2.5 font-display text-sm font-bold text-paper transition-colors duration-200 hover:bg-seam active:bg-seam-deep"
        >
          Mesajı gönder
          <svg
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          >
            <path
              d="M3 10h13m0 0-5-5m5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {mailtoHref ? (
          <p role="status" className="text-xs leading-relaxed text-muted">
            E-posta uygulamanız açıldı. Açılmadıysa{" "}
            <a
              href={mailtoHref}
              className="font-medium text-seam underline underline-offset-2"
            >
              bu bağlantıyı kullanın
            </a>
            .
          </p>
        ) : (
          <p className="text-xs leading-relaxed text-soft">
            Gönder&apos;e bastığınızda e-posta uygulamanız açılır.
          </p>
        )}
      </div>
    </form>
  );
}
