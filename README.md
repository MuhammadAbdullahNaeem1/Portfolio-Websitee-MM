# Maryam Mustafa: academic website (design proposal)

A redesign of [maryamustafa.com](https://www.maryamustafa.com/) for Dr. Maryam Mustafa, Associate Professor of
Computer Science at LUMS, Director of the National AI Hub and founder of Awaaz-e-Sehat.

**Status: unlisted proposal.** The site sends `noindex` (meta tag, `X-Robots-Tag` header and `robots.txt`) and
shows a small "Design proposal" note until Dr. Mustafa approves it. See [Going public](#going-public).

## The idea

One GPU particle field (about 18,000 points, 9,000 on phones) sits behind the page and changes shape as you scroll.
The shapes follow her career:

| Section | Shape | Why |
| --- | --- | --- |
| Hero, About | Live EEG channels with travelling spikes | Her PhD, *ElectroEncephaloGraphics* (TU Braunschweig) |
| Research | A rotating community network | HCI4D: designing with communities |
| Awaaz-e-Sehat | A speech waveform. **Visitors can speak to it** (mic stays in the browser) | Voice AI for maternal health workers |
| National AI Hub | A borderless constellation of Hub cities, partner arcs and the Indus | National scale-up across provinces |
| Everything after | Quiet ambient dust | Lets the reading sections breathe |

Other interactions:

- The cursor pushes particles aside. Clicking empty space sends out a ripple.
- Hovering a research theme pings the network. Hovering a city in the Hub section pulses that city on the map.
- Clicking a research theme jumps to the publications, filtered to that theme.
- Publications have a per-year bar chart (click a year), theme chips, search and "copy citation".
- Talk videos load only when clicked (`youtube-nocookie`), so the page stays fast.

## Built for real-world use

- The text is plain HTML and renders first. Three.js loads in a separate lazy chunk, and if WebGL or that chunk
  fails, the page keeps working without the background.
- Respects `prefers-reduced-motion`: reveals, camera drift and pointer effects are off, and particle motion is slowed.
- Keyboard and screen-reader friendly: skip link, focus styles, labelled controls, and `aria-live` result counts.
- The email address is put together at runtime rather than written into the HTML.

## Stack

Vite, React 19, TypeScript, Three.js through `@react-three/fiber`, with custom GLSL shaders. Fonts (Fraunces,
Inter) are self-hosted through Fontsource. No analytics and no trackers.

```
src/
  data/content.ts        all text, publications, people, links (edit this to update the site)
  scene/shapes.ts        point-cloud generators for the five shapes
  scene/shaders.ts       morphing, EEG/voice animation, pointer repel, ripples
  scene/ParticleField.tsx  render loop and layout of the figure
  hooks.ts               scroll-to-morph mapping, pointer, microphone level
  components/            page sections
```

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
