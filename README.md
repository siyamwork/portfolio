# Yakub Siyam, portfolio

Next.js, React, TypeScript, Three.js and hand-written CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Where to change things

| What | File |
| --- | --- |
| Name, job, links, email, résumé | `src/lib/site.ts` |
| Projects and case studies | `src/lib/projects.ts` |
| Timeline and home page copy | `src/app/page.tsx` |
| Colours, type and layout | `src/app/globals.css` |
| The 3D tie | `src/components/Ribbon.tsx` |

Project screenshots live in `public/work`, the portrait in `public/siyam.jpg`.

Live at https://yakubsiyam.vercel.app. If the address changes, update `url` in
`src/lib/site.ts` or set `NEXT_PUBLIC_SITE_URL`.

All motion respects the visitor's reduced-motion setting.
