import { notFound, redirect } from "next/navigation";
import { GuideArticle, GuideShell } from "@/components/GuideChrome";
import { isAdmin } from "@/lib/auth";
import { getAllGuides } from "@/lib/guides";

export const dynamic = "force-dynamic";

/** Shows a guide exactly as visitors will see it, drafts included. Admin only. */
export default async function PreviewPage({ params }: { params: { slug: string } }) {
  if (!isAdmin()) redirect("/admin/login");
  const guide = (await getAllGuides()).find((g) => g.slug === params.slug);
  if (!guide) notFound();

  return (
    <GuideShell>
      {!guide.published && (
        <p className="label bg-ink px-4 py-3 text-center text-paper">
          Draft preview: only you can see this page
        </p>
      )}
      <GuideArticle guide={guide} />
    </GuideShell>
  );
}
