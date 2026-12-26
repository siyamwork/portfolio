# Yakub Siyam, portfolio

Next.js, React, TypeScript, Three.js and hand-written CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
npm run typecheck
npm test        # needs a build first; checks pages, links and accessibility
npm run resume  # needs a build first; prints /resume to the PDF in public/
```

`npm test` and `npm run resume` use Playwright's browser (`npx playwright install chromium`),
or your own Chrome with `BROWSER_CHANNEL=chrome`. CI runs lint, types, build and tests on
every push.

## Where to change things

| What | File |
| --- | --- |
| Name, job, links, email | `src/lib/site.ts` |
| Projects and case studies | `src/lib/projects.ts` |
| Résumé, skills, jobs, education | `src/lib/resume.ts` |
| Timeline and home page copy | `src/app/page.tsx` |
| Colours, type and layout | `src/app/globals.css` |
| The 3D tie | `src/components/Ribbon.tsx` |

Project screenshots live in `public/work`, the portrait in `public/siyam.jpg`.

Live at https://yakubsiyam.vercel.app. If the address changes, update `url` in
`src/lib/site.ts` or set `NEXT_PUBLIC_SITE_URL`.

All motion respects the visitor's reduced-motion setting.
