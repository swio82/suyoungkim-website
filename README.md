# Suyoung Kim website

Six English pages built with Astro and exported as static HTML.

## Develop and verify

1. Use the Node.js version required by `package.json`. Run `npm ci` when dependencies are missing or the lockfile has changed.
2. Run `npm run astro -- dev --background`. Manage the server with `npm run astro -- dev status`, `npm run astro -- dev logs` and `npm run astro -- dev stop`.
3. Run `npm run build`. Check `dist/index.html` and the five section directories for their `index.html` files. Preview at desktop and mobile widths. Confirm the active navigation link, local links and resume download.
4. GitHub Actions publishes the root build for `https://suyoungkim.co.kr/`. Verify that local links and asset paths start at `/`, and that canonical URLs, Open Graph URLs and the sitemap use the custom domain.
5. Inspect `dist/` for unintended assets and personal data before publishing. Files under `public/` are copied directly into the build.

## Update public content

- Edit `src/data/profile.ts` for career, education and research. Keep the shared layout in `src/layouts/SiteLayout.astro` and base-aware links in `src/site.ts`.
- Add approved fallback artwork to `public/images/drawings/` and register its path and descriptive alt text in `src/data/drawings.ts`.
- Add a presentation from the owner-approved workbook to `src/data/presentations.ts` with its title, event, date, year, type and an optional official URL. Keep entries within each year in reverse chronological order. Use `research: true` to also show a related item on Research. Record the source in `content-review.md`.
- Replace `public/suyoung-kim-resume.pdf` with a separate one-page public export. Review the rendered page, extracted text, link targets and metadata before building. Keep the raw resume files outside `public/`.
- After approval, copy only the original Norte II photo to `public/images/`. Set `project.photo` on the Samsung E&A record with the relative path, descriptive alt text and native dimensions. Record the approval and inspect the result at both widths.

## Instagram gallery sync

1. Connect the professional Instagram account `@sdanieldrawing` to the Meta app using Unified Login. Generate a system user access token for the Instagram account with the `instagram_basic` permission. The sync reads the account's profile and media through Facebook Graph API.
2. In the GitHub repository, add the token as the Actions secret `INSTAGRAM_ACCESS_TOKEN`. Renew it in GitHub before it expires.
3. Set the repository default branch to `main` so GitHub runs the schedule from the deployment branch. In Actions, run **Deploy to GitHub Pages** on `main` to verify the first sync. Subsequent scheduled runs check Instagram every six hours.

Each configured build follows the Instagram API's pagination and links photo posts and carousels with a photo to the original posts. The build copies only image files and public post links into the site. Builds without a token use the selected artworks. A sync failure with a configured token stops deployment, preserving the last successful site.

## Design

The agreed design uses a white background, navy sans-serif typography and a centered 1,040 px layout. The home page leads with the profile and resume link, followed by biography, career, research interests and selected presentations. To replace the portrait, add an approved image under `public/images/` and set `portrait` in `src/data/profile.ts` with its path, alt text and native dimensions.
