import pageData from "@/page.json";
import type { PageData, PageStory } from "@/types/cms";

const pages = [pageData as PageData];

export function getPageBySlug(slug: string): PageStory | undefined {
  return pages.find((page) => page.story.slug === slug)?.story;
}

export function getAllPageSlugs(): string[] {
  return pages.map((page) => page.story.slug);
}
