"use client";

import { FormEvent, useMemo, useState } from "react";
import type { BlogListBlock } from "@/types/cms";
import { BlogCard } from "./BlogCard";

type BlogListProps = {
  block: BlogListBlock;
};

export function BlogList({ block }: BlogListProps) {
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");

  const visiblePosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const indexedPosts = block.items.map((post, index) => ({
      post,
      position: index + 1
    }));

    if (!normalizedQuery) {
      return indexedPosts;
    }

    return indexedPosts.filter(({ post }) =>
      post.title.toLowerCase().includes(normalizedQuery)
    );
  }, [block.items, query]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(searchInput);
  }

  function handleSearchChange(value: string) {
    setSearchInput(value);

    if (!value.trim()) {
      setQuery("");
    }
  }

  return (
    <section className="blog-list" aria-labelledby="blog-list-title">
      <h2 className="blog-list__title" id="blog-list-title">
        {block.title}
      </h2>

      <form className="blog-search" onSubmit={handleSubmit} role="search">
        <input
          aria-label="Search posts by title"
          className="blog-search__input"
          onChange={(event) => handleSearchChange(event.target.value)}
          placeholder="Search posts..."
          type="search"
          value={searchInput}
        />
        <button className="blog-search__button" type="submit">
          Search
        </button>
      </form>

      <div className="blog-grid">
        {visiblePosts.length > 0 ? (
          visiblePosts.map(({ post, position }) => (
            <BlogCard key={post._uid} position={position} post={post} />
          ))
        ) : (
          <p className="empty-state">No posts match your search.</p>
        )}
      </div>
    </section>
  );
}
