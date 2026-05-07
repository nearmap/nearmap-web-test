import type { CmsBlock } from "@/types/cms";
import { BlogList } from "./BlogList";
import { SectionTitle } from "./SectionTitle";

type BlockRendererProps = {
  blocks: CmsBlock[];
};

export function BlockRenderer({ blocks }: BlockRendererProps) {
  return (
    <>
      {blocks.map((block) => {
        switch (block.component) {
          case "section_title":
            return <SectionTitle block={block} key={block._uid} />;
          case "blog_list":
            return <BlogList block={block} key={block._uid} />;
        }
      })}
    </>
  );
}
