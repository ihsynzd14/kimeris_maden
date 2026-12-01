import { createClient } from "@/lib/supabase/server";
import PostEditor from "@/components/admin/PostEditor";
import { notFound, redirect } from "next/navigation";

export const instant = false;

type Params = { params: Promise<{ id: string }> };

export default async function EditPostPage({ params }: Params) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  if (!post) notFound();

  return (
    <PostEditor
      initialTitle={post.title}
      initialSlug={post.slug}
      initialExcerpt={post.excerpt}
      initialContent={post.content}
      initialCategory={post.category}
      initialCoverUrl={post.cover_image_url || ""}
      initialStatus={post.status}
      initialPublishedAt={post.published_at}
      postId={post.id}
      authorId={user.id}
    />
  );
}