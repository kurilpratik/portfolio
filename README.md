# personal-page

Pratik Kuril's portfolio, built with Next.js. The earlier Astro site is tagged `v1.0.0`.

```
npm install
npm run dev
```

## Editing

- **Copy, work, links:** `content/site.ts`. `TODO` comments mark details still to add.
- **Projects:** `content/projects.ts`. Each entry is a homepage row and a page at `/projects/<slug>`. The first one is featured with its cover image. Screenshots go in `public/projects`.
- **Pictures:** put files in `public/pictures` and list them in `content/pictures.ts`. The current four are stock stand-ins. File sizes on the page are read from the files.
- **GitHub graph:** read from the public profile of the `github` username in `content/site.ts`, and refreshed every six hours. If GitHub cannot be reached, the section is left out.
- **Writing:** one `.mdx` file per article in `content/writing`. Add a `date` and remove `draft` to publish. The Writing section and its nav link appear with the first published article.
