export default function SetupNotice() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-paper px-4">
      <div className="w-full max-w-lg rounded-md border border-hairline bg-canvas p-8 sm:p-10">
        <h1 className="font-display text-xl font-bold text-ink">
          Supabase yapilandirmasi gerekli
        </h1>
        <p className="mt-2 text-muted" style={{ fontSize: "1rem" }}>
          Yonetim panelini kullanmak icin once baglantiyi kurun.
        </p>
        <ol className="mt-6 flex list-decimal flex-col gap-3 pl-5 text-sm text-ink">
          <li>
            <code className="rounded bg-paper px-1.5 py-0.5">.env.local</code>{" "}
            dosyasini <code className="rounded bg-paper px-1.5 py-0.5">.env.local.example</code>{" "}
            uzerinden olusturun.
          </li>
          <li>
            Supabase panelinden{" "}
            <code className="rounded bg-paper px-1.5 py-0.5">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
            ve{" "}
            <code className="rounded bg-paper px-1.5 py-0.5">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
            degerlerini girin.
          </li>
          <li>
            <code className="rounded bg-paper px-1.5 py-0.5">scripts/01-migration.sql</code>{" "}
            dosyasini Supabase SQL Editor&apos;de calistirin.
          </li>
          <li>Sunucuyu yeniden baslatin: <code className="rounded bg-paper px-1.5 py-0.5">npm run dev</code></li>
        </ol>
      </div>
    </div>
  );
}