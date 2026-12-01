import { createClient } from "@/lib/supabase/server";
import PostEditor from "@/components/admin/PostEditor";
import { redirect } from "next/navigation";

export const instant = false;

export default async function NewPostPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  return (
    <PostEditor
      initialTitle=""
      initialSlug=""
      initialExcerpt=""
      initialContent={{ type: "doc", content: [] }}
      initialCategory="Kurumsal"
      initialCoverUrl=""
      initialStatus="draft"
      initialPublishedAt={null}
      postId={null}
      authorId={user.id}
    />
  );
}