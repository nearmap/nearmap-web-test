export type BlogPost = {
  _uid: string;
  thumbnail_alt: string;
  title: string;
  excerpt?: string;
  date: string | null;
  url: string;
};

export type SectionTitleBlock = {
  _uid: string;
  component: "section_title";
  title: string;
  subtitle: string;
  description: string;
};

export type BlogListBlock = {
  _uid: string;
  component: "blog_list";
  title: string;
  items: BlogPost[];
};

export type CmsBlock = SectionTitleBlock | BlogListBlock;

export type PageContent = {
  component: "page";
  body: CmsBlock[];
};

export type PageStory = {
  id: number;
  name: string;
  slug: string;
  content: PageContent;
};

export type PageData = {
  story: PageStory;
};
