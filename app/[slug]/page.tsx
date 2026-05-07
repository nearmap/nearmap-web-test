import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/BlockRenderer";
import { getAllPageSlugs, getPageBySlug } from "@/lib/cms";

type PageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return getAllPageSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: PageProps) {
  const story = getPageBySlug(params.slug);

  if (!story) {
    return {};
  }

  return {
    title: `${story.name} | Nearmap`
  };
}

export default function CmsPage({ params }: PageProps) {
  const story = getPageBySlug(params.slug);

  if (!story) {
    notFound();
  }

  return (
    <main className="page-shell">
      <div className="content-frame">
        <BlockRenderer blocks={story.content.body} />
      </div>
    </main>
  );
}
