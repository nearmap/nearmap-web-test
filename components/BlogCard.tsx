import type { BlogPost } from "@/types/cms";
import { formatPostDate } from "@/lib/format-date";

type BlogCardProps = {
  post: BlogPost;
  position: number;
};

export function BlogCard({ post, position }: BlogCardProps) {
  const formattedDate = formatPostDate(post.date);

  return (
    <article className="blog-card">
      <div className="blog-card__image" aria-label={post.thumbnail_alt} role="img">
        <span>Post{position}</span>
      </div>
      <div className="blog-card__body">
        {formattedDate ? <time className="blog-card__date">{formattedDate}</time> : null}
        <h2 className="blog-card__title">{post.title}</h2>
        {post.excerpt ? <p className="blog-card__excerpt">{post.excerpt}</p> : null}
        <a className="blog-card__link" href={post.url}>
          Read more -&gt;
        </a>
      </div>
    </article>
  );
}
