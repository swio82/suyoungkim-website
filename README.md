# Suyoung Kim website

Five English pages built with Astro and exported as static HTML.

## Develop and verify

1. Use the Node.js version required by `package.json`. Run `npm ci` when dependencies are missing or the lockfile has changed.
2. Run `npm run astro -- dev --background`. Manage the server with `npm run astro -- dev status`, `npm run astro -- dev logs` and `npm run astro -- dev stop`.
3. Run `npm run build`. Check `dist/index.html` and the four section directories for their `index.html` files. Preview at desktop and mobile widths. Confirm the active navigation link, local links and resume download.
4. Check `git remote -v` before choosing a GitHub Pages base. Use `/` for a root-hosted site or custom domain. For a repository subpath, set the base to the actual repository name. In PowerShell, set `$env:ASTRO_BASE = '/repository-name'`, run `npm run build`, then clear it with `Remove-Item Env:ASTRO_BASE`. Verify that navigation, styles, the favicon and resume URL use the base. Build again with the intended deployment setting.
5. Inspect `dist/` for unintended assets and personal data before publishing. Files under `public/` are copied directly into the build.

## Update public content

- Edit `src/data/profile.ts` for career, education and research. Keep the shared layout in `src/layouts/SiteLayout.astro` and base-aware links in `src/site.ts`.
- Add a presentation from the owner-approved workbook to `src/data/presentations.ts` with its title, event, date, year, type and an optional official URL. Keep entries within each year in reverse chronological order. Use `research: true` to also show a related item on Research. Record the source in `content-review.md`.
- Replace `public/suyoung-kim-resume.pdf` with a separate one-page public export. Review the rendered page, extracted text, link targets and metadata before building. Keep the raw resume files outside `public/`.
- After approval, copy only the original Norte II photo to `public/images/`. Set `project.photo` on the Samsung E&A record with the relative path, descriptive alt text and native dimensions. Record the approval and inspect the result at both widths.

## Design

The agreed design uses a white background, navy sans-serif typography and a centered 1,040 px layout. The home page leads with the profile and resume link, followed by biography, career, research interests and selected presentations. To replace the portrait, add an approved image under `public/images/` and set `portrait` in `src/data/profile.ts` with its path, alt text and native dimensions.
