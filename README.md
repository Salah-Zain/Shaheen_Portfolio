# Shaheen KP founder portfolio (Next.js + TypeScript)

Next.js 16 (App Router), React 19, TypeScript. No UI framework. Smooth scrolling with Lenis.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Deploys as-is to Vercel, Netlify or any Node host. The page is fully static.

## Where things are

| Path | What it holds |
|---|---|
| `lib/content.ts` | Every piece of text, link, number and photo slot. Edit here first. |
| `app/page.tsx` | Section order |
| `app/globals.css` | All styling and brand colours |
| `components/Orb.tsx` | The dot orb that morphs: ball, voice wave, ring, then one green dot |
| `components/HorizontalPin.tsx` | Sections that stay in place while scrolling down moves them fully left |
| `components/MotionEngine.tsx` | Smooth scroll, scroll speed, cursor, magnetic buttons, tilt cards |
| `components/Hero.tsx` | Name, parallax "VOICE", portrait, and the "Press and hold" button that makes the orb ripple |
| `public/photos/` | Drop real photos here |

## Swapping the demo images

1. Put the photo in `public/photos/`, for example `portrait.jpg`.
2. In `lib/content.ts`, add `photo: '/photos/portrait.jpg'` to that slot.
Slots without a photo show the green demo image.

## Sections

Hero, two speed-reactive marquees, story (words light up as you scroll), four sides (founder, speaker, community builder, builder), counters, pinned sideways journey, what I build (ZLAQA AI, Mindi Thudangam, Neuraq), stage and recognition marquees, stacked quote cards, pinned sideways gallery with a full-size photo view, contact with social links, floating WhatsApp button, footer credit.

Motion turns off for visitors who set "reduce motion" on their device.

Developed by Hausy System Technologies.
