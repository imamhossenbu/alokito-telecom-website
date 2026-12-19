# alokito-telecom-website

Landing page for **Alokito Telecom** (আলোকিত টেলিকম), the drive-offer and recharge app for every Bangladeshi SIM.

Built with Next.js 16, Tailwind CSS v4, GSAP ScrollTrigger and Lenis smooth scroll.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build (static export into `out/`):

```bash
npm run build
npx serve out
```

## Deploy

`.github/workflows/pages.yml` builds the static export and publishes it to GitHub Pages on every push to `main`, and once a day so the APK version from `app-config.json` stays current.

## How it works

- `lib/app-config.ts` reads the live `app-config.json` from the customer app repo at build time, so the APK version, download links and support numbers on the page stay in sync with the app. If the fetch fails, built-in fallbacks are used.
- `components/PageMotion.tsx` holds the scroll animations; `components/SmoothScroll.tsx` sets up Lenis. Both turn off when the visitor prefers reduced motion.
- `components/ScreensCarousel.tsx` is a swipe slider on phones and a 4-column grid on larger screens.
- Screenshots in `public/screens/` are real captures from the Android app.
