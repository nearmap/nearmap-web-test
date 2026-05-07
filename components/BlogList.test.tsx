import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { BlogList } from "./BlogList";
import type { BlogListBlock } from "@/types/cms";

const block: BlogListBlock = {
  _uid: "blog-list",
  component: "blog_list",
  title: "Latest from Nearmap",
  items: [
    {
      _uid: "first",
      thumbnail_alt: "Aerial imagery over a city",
      title: "How AI is transforming roof inspections",
      excerpt: "Machine learning models can now detect damage.",
      date: "2024-03-15",
      url: "/ground-truth/blog/ai-roof-inspections"
    },
    {
      _uid: "second",
      thumbnail_alt: "3D model of a building",
      title: "Why oblique imagery matters for insurance",
      date: "2024-02-28",
      url: "/ground-truth/blog/oblique-imagery-insurance"
    }
  ]
};

describe("BlogList", () => {
  it("filters posts by title after submitting a search", async () => {
    const user = userEvent.setup();
    render(<BlogList block={block} />);

    await user.type(screen.getByRole("searchbox"), "oblique");
    await user.click(screen.getByRole("button", { name: /search/i }));

    expect(
      screen.getByRole("heading", {
        name: "Why oblique imagery matters for insurance"
      })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", {
        name: "How AI is transforming roof inspections"
      })
    ).not.toBeInTheDocument();
  });

  it("restores all posts when the search input is cleared", async () => {
    const user = userEvent.setup();
    render(<BlogList block={block} />);

    const input = screen.getByRole("searchbox");

    await user.type(input, "oblique");
    await user.click(screen.getByRole("button", { name: /search/i }));
    await user.clear(input);

    expect(
      screen.getByRole("heading", {
        name: "Why oblique imagery matters for insurance"
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "How AI is transforming roof inspections"
      })
    ).toBeInTheDocument();
  });
});
