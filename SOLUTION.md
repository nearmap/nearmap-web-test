# Solution

Built a small Next.js App Router application in TypeScript.

The page at `/ground-truth` loads content from `page.json` and renders CMS-style
blocks through `BlockRenderer`. Supported blocks are:

- `section_title` for the page header.
- `blog_list` for searchable blog cards.

Blog search is handled client-side in `BlogList`: submitting a query filters
posts by title, and clearing the input restores all posts.

The card image area is rendered as a styled placeholder (`Post1`, `Post2`, etc.)
instead of loading remote images.

Validation included:

```bash
npm test
npm run lint
npm run build
```
