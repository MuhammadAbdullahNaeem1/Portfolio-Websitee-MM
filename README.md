# Maryam Mustafa: academic website (design proposal)

A redesign of [maryamustafa.com](https://www.maryamustafa.com/) for Dr. Maryam Mustafa, Associate Professor of
Computer Science at LUMS, Director of the National AI Hub and founder of Awaaz-e-Sehat.

**Status: unlisted proposal.** The site sends `noindex` (meta tag, `X-Robots-Tag` header and `robots.txt`) and
shows a small "Design proposal" note until Dr. Mustafa approves it. See [Going public](#going-public).

## The idea: a Field Journal

This branch (`redesign/field-journal`) is a second, completely different
direction from the 3D version on `main`. It reads like a printed research
journal rather than a tech demo:

- **Warm paper and ink**, set in Newsreader (editorial serif) and Instrument Sans.
- **Ajrak as the design language.** Ajrak is the indigo-and-madder block-printed
  cloth of Sindh. Its grid of stars, rosettes and "dots between two lines"
  borders is redrawn as original SVG tiles (`src/pattern.ts`). Borders are
  "block printed" in segment by segment as they scroll into view, and the hero's
  indigo cloth is re-dyed madder under the pointer.
- **Voices as chapter breaks.** Three of her paper titles quote the people her
  studies listened to ("Stalking is immoral but not illegal"; "I chose to fight,
  be brave, and to deal with it"; "Ask this from the person who has private
  stuff"). They appear as giant pull quotes whose words set one by one.
- **Four chapters**: Care, Safety, Space, Scale, each linking into its papers.
- **Awaaz-e-Sehat** as an indigo-dyed feature spread; the **National AI Hub** as
  a 2026 ledger, with its four languages in their own scripts.
- **Publications as a library card catalogue**: theme drawers, search, index
  cards with a red header rule, one-click citations.
- No WebGL and no heavy animation: just CSS and IntersectionObserver, so it is
  light and fast on phones.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project**, import the repository, and keep the detected **Vite** preset.
   `vercel.json` already sets the build command, the output folder, security and cache headers, and `noindex`.
3. Deploy. You get a `*.vercel.app` link to share.

Or use the CLI: `npx vercel` (preview) and then `npx vercel --prod`.

## Going public

When Dr. Mustafa approves:

1. Remove the `X-Robots-Tag` header in `vercel.json`, the robots meta tag in `index.html`, and `public/robots.txt`
   (or change it to `Allow: /`).
2. Remove `ProposalNote` in `src/App.tsx` (it also carries the designer credit, so the credit goes with it).
3. Point her domain at the Vercel project.
4. Replace `public/maryam-mustafa.jpg` (the 288 px LUMS profile photo) with a higher-resolution portrait, and swap
   the Google Scholar search link in `src/data/content.ts` for her profile URL.

## Content sources

The content comes from her current site, her LUMS faculty profile and LUMS news, awaazesehat.com,
thenationalaihub.com and the Gates Foundation story. Please have her check the dates, titles and statistics before
the site goes public, especially the 2026 Hub milestones and the Awaaz-e-Sehat deployment figures.
