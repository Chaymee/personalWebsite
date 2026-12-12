# jamiesonwalker.com

Personal website for **Jamieson Walker** — Senior Developer Advocate, former Sales Engineer, and z/OS Software Engineer in Chicago.

Built with **Astro** (static HTML/CSS output), Markdown content collections, and GitHub Pages deployment.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in a browser.

To build and preview the static site locally:

```bash
npm run build
npm run preview
```

## Content & Configuration

- **Profile, links & resume data:** `src/data/site.ts`
- **Blog posts & drafts:** `.md` files in `src/content/blog/` (posts marked `status: 'under-construction'` display an Under Construction badge on `/blog` and are excluded from `/rss.xml` until switched to `status: 'published'` with a `pubDate`)
- **Projects:** `.md` files in `src/content/projects/`
- **Color tokens & typography:** `src/styles/tokens.css`

## GitHub Pages Deployment (`jamiesonwalker.com`)

1. Enable **GitHub Actions** under **Settings → Pages → Source**.
2. `.github/workflows/deploy.yml` builds and publishes `dist/` on pushes to `main`.
3. `public/CNAME` configures the custom domain `jamiesonwalker.com` alongside apex `A` records (`185.199.108.153`–`185.199.111.153`) and `www` `CNAME` (`chaymee.github.io`), with **Enforce HTTPS** enabled.
