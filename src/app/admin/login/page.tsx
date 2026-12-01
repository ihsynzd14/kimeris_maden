"use client";

import { createClient } from "@/lib/supabase/client";
import SetupNotice from "@/components/admin/SetupNotice";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { useRouter } from "next/navigation";
import { useState } from "react";

const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

const BARCODE =
  "repeating-linear-gradient(90deg, var(--ink) 0 2px, transparent 2px 5px, var(--ink) 5px 6px, transparent 6px 11px, var(--ink) 11px 14px, transparent 14px 16px)";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  if (!isSupabaseConfigured()) return <SetupNotice />;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError("GİRİŞ BAŞARISIZ — E-POSTA VEYA ŞİFRE HATALI");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="relative flex min-h-dvh flex-col bg-paper text-ink">
      {/* Blueprint grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--hairline) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      {/* Mechanical grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.04]"
        style={{ backgroundImage: NOISE }}
      />

      {/* Top ticker */}
      <header className="relative z-10 flex items-stretch justify-between border-b-2 border-ink font-mono text-[10px] uppercase tracking-[0.18em]">
        <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
          <span aria-hidden="true" className="h-2.5 w-2.5 bg-seam" />
          <span className="font-display text-[11px] font-extrabold tracking-[0.08em]">
            KIMERIS MADEN <sup>®</sup>
          </span>
        </div>
        <div className="hidden items-center gap-6 border-l-2 border-ink px-4 py-3 md:flex">
          <span>TERMINAL / ADMIN</span>
          <span>TR-TR</span>
          <span className="text-muted">LOCAL // SECURE</span>
        </div>
        <div className="flex items-center border-l-2 border-ink px-4 py-3 text-seam">
          REV 2.6
        </div>
      </header>

      {/* Main document split */}
      <main className="relative z-10 grid flex-1 border-b-2 border-ink lg:grid-cols-[1.15fr_1fr]">
        {/* Left: macro typography + telemetry */}
        <section className="relative flex flex-col justify-between border-b-2 border-ink p-6 sm:p-10 lg:border-b-0 lg:border-r-2">
          <div>
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-seam">
              <span aria-hidden="true">[</span>
              // ACCESS CONTROL TERMINAL
              <span aria-hidden="true">]</span>
            </p>

            <h1
              className="mt-6 font-display font-extrabold uppercase leading-[0.85] tracking-[-0.04em]"
              style={{ fontSize: "clamp(3.4rem, 9vw, 7.5rem)" }}
            >
              KIMERIS
              <br />
              <span className="mt-2 inline-block bg-seam px-2 pb-1 text-paper">
                MADEN
              </span>
            </h1>

            <p className="mt-6 border-t-2 border-ink pt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Yönetim Paneli / Administrative Access
            </p>
          </div>

          <div className="mt-10">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-2 border-t-2 border-ink pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <div className="flex justify-between gap-2">
                <dt>UNIT</dt>
                <dd className="text-ink">CMS-01</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt>CLEARANCE</dt>
                <dd className="text-ink">ADMIN</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt>LOC</dt>
                <dd className="text-ink">39°55&apos;N</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt>STATUS</dt>
                <dd className="text-seam">STANDBY</dd>
              </div>
            </dl>

            <div className="mt-4 flex items-end justify-between gap-4">
              <div
                aria-hidden="true"
                className="h-8 w-44"
                style={{ backgroundImage: BARCODE }}
              />
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-soft">
                SEQ / 00-2611-CMS
              </p>
            </div>
          </div>
        </section>

        {/* Right: authentication form */}
        <section className="flex items-center justify-center p-6 sm:p-10">
          <div className="relative w-full max-w-md border-2 border-ink bg-paper">
            <span aria-hidden="true" className="absolute -left-[9px] -top-[9px]">
              +
            </span>
            <span aria-hidden="true" className="absolute -right-[9px] -top-[9px]">
              +
            </span>
            <span aria-hidden="true" className="absolute -bottom-[9px] -left-[9px]">
              +
            </span>
            <span aria-hidden="true" className="absolute -bottom-[9px] -right-[9px]">
              +
            </span>

            <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-paper">
              <span>// Authentication</span>
              <span className="text-seam-bright">[ 01 ]</span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-5 sm:p-6">
              {error && (
                <div
                  role="alert"
                  className="border-2 border-seam bg-seam/10 px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-seam"
                >
                  ⚠ {error}
                </div>
              )}

              <label htmlFor="admin-email" className="flex flex-col gap-2">
                <span className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                  <span>01 / E-posta</span>
                  <span className="text-seam">*</span>
                </span>
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="ADMIN@KIMERIS.COM"
                  className="h-12 w-full rounded-none border-2 border-ink bg-paper px-3 font-mono text-sm tracking-[0.06em] text-ink outline-none transition-colors placeholder:text-soft focus-visible:border-seam"
                />
              </label>

              <label htmlFor="admin-password" className="flex flex-col gap-2">
                <span className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                  <span>02 / Şifre</span>
                  <span className="text-seam">*</span>
                </span>
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="h-12 w-full rounded-none border-2 border-ink bg-paper px-3 font-mono text-sm tracking-[0.06em] text-ink outline-none transition-colors focus-visible:border-seam"
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="flex h-12 w-full items-center justify-between rounded-none border-2 border-ink bg-ink px-4 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-paper transition-colors hover:border-seam hover:bg-seam active:bg-seam-deep disabled:opacity-60"
              >
                <span>{loading ? "Doğrulanıyor…" : "Giriş Yap"}</span>
                <span aria-hidden="true">&gt;&gt;&gt;</span>
              </button>

              <p className="border-t border-hairline pt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-soft">
                Authorized personnel only // Yetkili personel
              </p>
            </form>
          </div>
        </section>
      </main>

      {/* Footer telemetry */}
      <footer className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:px-6">
        <span>© 2026 KIMERIS MADEN</span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-2 w-2 bg-seam" />
          SYSTEM / NOMINAL
        </span>
        <span className="text-soft">/// CMS-ADMIN</span>
      </footer>
    </div>
  );
}