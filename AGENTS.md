## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Public content

- Career, education and research data live in `src/data/profile.ts`. Presentation data live in `src/data/presentations.ts`. Log source and publication decisions in `content-review.md`.
- Add an owner-approved presentation with title, event, date, year, type and an optional event link. Keep internal presentations and workbook notes out of site data.
- Replace the public PDF or add the approved Norte II image using the review steps in README.md. Keep the source resume files, workbook and archive outside `public/`.
- Run `npm run build` and check all five pages, menu state, links and the asset list. Test the root and repository base as described in README.md. Preview desktop and mobile widths.
