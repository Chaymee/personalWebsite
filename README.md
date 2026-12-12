# jamiesonwalker.com

Personal website for **Jamieson Walker** — Senior Developer Advocate, former Sales Engineer, and z/OS Software Engineer in Chicago.

Built with **Astro** (static HTML/CSS output), Markdown content collections, and automated **GitHub Pages** deployment.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

To generate and preview the static production build locally:

```bash
npm run build
npm run preview
```

## Filling Out & Publishing Blog Scaffolds

Six topic scaffolds live in `src/content/blog/` with `status: 'under-construction'` (so they appear cleanly marked **Under construction** on `/blog` and are excluded from `/rss.xml` until published):

1. Open any `.md` file in `src/content/blog/` and replace the `*Under construction ...*` sections with your writing.
2. Add a publish date in frontmatter (for example `pubDate: 2026-12-15`).
3. Change `status: 'under-construction'` to `status: 'published'`.

## Updating Unaddressed Links & Projects

- **Profile, GitHub URL & Resume Data:** `src/data/site.ts` (fill in `githubUrl` when ready so GitHub links go live on `/links` and in the footer).
- **Projects:** `src/content/projects/` (flip `status: 'under-construction'` to `'published'` as you add deep-dives, photos, or public links).
- **Color tokens & typography:** `src/styles/tokens.css`

## Deploying to GitHub Pages (`jamiesonwalker.com`)

1. Push this repository to GitHub (default branch `main` or `master`).
2. In your GitHub repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes `dist/` automatically on every push.
4. `public/CNAME` is already configured for `jamiesonwalker.com`. At your DNS registrar, point:
   - Apex domain (`@`) `A` records to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`)
   - `www` `CNAME` record to `<your-github-username>.github.io`
5. Enable **Enforce HTTPS** in **Settings → Pages** once DNS propagates.
