import { cache } from "react";
import type { JSONContent } from "@tiptap/core";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export type PublicPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  cover_image_url: string | null;
  published_at: string | null;
  created_at: string;
};

export type PublicPostDetail = PublicPost & {
  content: JSONContent | null;
  updated_at: string;
};

const POST_FIELDS =
  "id, title, slug, excerpt, category, cover_image_url, published_at, created_at";

export const getPublishedPosts = cache(async () => {
  if (!isSupabaseConfigured()) return [] as PublicPost[];

  const supabase = await createClient();
  const { data } = await supabase
    .from("posts")
    .select(POST_FIELDS)
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  return (data ?? []) as PublicPost[];
});

export const getPublishedPostBySlug = cache(async (slug: string) => {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createClient();
  const { data } = await supabase
    .from("posts")
    .select(`${POST_FIELDS}, content, updated_at`)
    .eq("status", "published")
    .eq("slug", slug)
    .maybeSingle();

  if (!data) return null;

  return {
    ...data,
    content: (data.content ?? null) as JSONContent | null,
  } as PublicPostDetail;
});

export function formatPostDate(value: string | null | undefined) {
  if (!value) return "Tarih belirtilmedi";

  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  }).format(new Date(value));
}

export function getReadingMinutes(content: JSONContent | null | undefined) {
  const parts: string[] = [];

  function collect(node: JSONContent | null | undefined) {
    if (!node) return;
    if (node.type === "text" && node.text) parts.push(node.text);
    node.content?.forEach(collect);
  }

  collect(content);

  const words = parts.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
