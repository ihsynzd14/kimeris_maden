import NewsShowcase from "@/components/home/NewsShowcase";
import { formatPostDate, getPublishedPosts } from "@/lib/posts";

export function NewsSectionFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Haberler yükleniyor"
      className="border-t border-hairline bg-paper"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-20 md:py-24 lg:px-12">
        <div className="motion-safe:animate-pulse">
          <div className="flex items-center justify-between gap-4 border-b border-hairline pb-3">
            <div className="h-3 w-24 rounded bg-canvas" />
            <div className="hidden h-3 w-20 rounded bg-canvas sm:block" />
            <div className="h-3 w-14 rounded bg-canvas" />
          </div>

          <div className="mt-8 grid gap-6 border-b border-hairline pb-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="h-6 w-28 rounded-full bg-canvas" />
              <div className="mt-3 h-9 w-[min(22rem,80vw)] rounded bg-canvas" />
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-hairline lg:pl-8">
              <div className="h-4 w-full max-w-md rounded bg-canvas lg:ml-auto" />
              <div className="mt-3 h-4 w-4/5 rounded bg-canvas lg:ml-auto" />
              <div className="mt-4 ml-auto h-10 w-32 rounded-full bg-canvas" />
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-ink/[0.035] p-1.5 ring-1 ring-ink/[0.06]">
            <div className="grid overflow-hidden rounded-[calc(1rem-0.375rem)] border border-hairline lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="h-6 w-28 rounded-full bg-canvas" />
                <div className="mt-4 h-8 w-[min(22rem,80vw)] rounded bg-canvas" />
                <div className="mt-3 h-4 w-full max-w-md rounded bg-canvas" />
                <div className="mt-6 h-10 w-28 rounded-full bg-canvas" />
              </div>
              <div className="min-h-[220px] border-t border-hairline bg-canvas lg:min-h-0 lg:border-l lg:border-t-0" />
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-ink/[0.035] p-1.5 ring-1 ring-ink/[0.06]">
            <div className="grid overflow-hidden rounded-[calc(1rem-0.375rem)] border-l border-t border-hairline bg-paper sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="flex min-h-[132px] gap-4 border-b border-r border-hairline bg-paper p-4 sm:p-5"
                >
                  <div className="h-20 w-20 shrink-0 border border-hairline bg-canvas sm:h-24 sm:w-24" />
                  <div className="flex flex-1 flex-col justify-center gap-2">
                    <div className="h-3 w-16 rounded bg-canvas" />
                    <div className="h-4 w-full rounded bg-canvas" />
                    <div className="h-4 w-2/3 rounded bg-canvas" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function NewsSection() {
  const posts = await getPublishedPosts();
  const items = posts.slice(0, 5).map((post) => ({
    ...post,
    dateLabel: formatPostDate(post.published_at ?? post.created_at),
  }));

  return <NewsShowcase posts={items} />;
}
