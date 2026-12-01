"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  variant?: "default" | "icon";
};

export default function LogoutButton({ variant = "default" }: Props) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogout() {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  if (variant === "icon") {
    return (
      <button
        onClick={handleLogout}
        disabled={loading}
        aria-label="Çıkış Yap"
        title="Çıkış Yap"
        className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-soft/50 transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.08] hover:text-paper active:scale-[0.94] disabled:opacity-40"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M12 3.5v8" />
          <path d="M7.25 6.75a7 7 0 1 0 9.5 0" />
        </svg>
      </button>
    );
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="min-h-[44px] rounded-md px-4 text-sm font-medium text-muted transition-colors hover:bg-canvas hover:text-ink"
    >
      Çıkış Yap
    </button>
  );
}
