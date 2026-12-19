# Coffee Gus·To DLSU-D website

Next.js 15 (App Router, TypeScript). Same design as the artifact prototype.

## Run
```
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Where things are
- `src/data/site.ts` holds all shop content. Items marked CONFIRM need the owner's answer (hours, largest group, seat counts, class-break times).
- `src/components/` has Walk (scroll-scrubbed video), Menu (drink swipe), Reserve (booking form), Rewards, Visit, Header, Tabs.
- `src/app/api/reservations/route.ts` validates a booking on the server (phone, date window, hours, party size, honeypot, rate limit). When `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` are set (see `.env.example`) it saves the booking in Supabase through the `create_reservation` function; without them it only validates.
- `public/manifest.webmanifest` and `public/sw.js` make it installable and cache the shell (PWA). The service worker registers on HTTPS only.

## Before launch
1. Written permission from the owner and franchise for the name, logo and photos. Blur or clear anyone visible in the video.
2. Confirm hours, prices, seat counts and largest group. Do not publish prices until confirmed.
3. Set the two Supabase variables in your host. Bookings land in the `reservations` table of the Supabase project `coffee-gusto-dlsud`. Add a way to notify the shop (email or Messenger) and a staff screen to confirm bookings.
4. Remove `robots: { index: false }` in `src/app/layout.tsx` when the owner approves.
5. Domain and hosting accounts in the owner's name (a guardian may need to sign while the builder is under 18).
6. Privacy notice for the booking form (Data Privacy Act). Collect only name, phone, date, time, party size.
7. Replace the drawn cups with real drink photos.

## Security notes
No card data is handled; payments stay on the shop's Utak checkout. Security headers are set in `next.config.mjs`. Keep secrets in environment variables, never in the repo.

## Database (Supabase, project coffee-gusto-dlsud, Singapore)
- Table `public.reservations` has row level security on and no policies, so nobody can read or write it from the browser.
- The website can only call `public.create_reservation(...)`, which checks guests (1 to 20), date (today to 60 days, Manila time), time (10:00 to 21:00 on the half hour), seating area, name, phone, and refuses more than 3 requests per phone per day.
- Staff read bookings in the Supabase dashboard for now. A staff screen with login is the next step.
- This is a separate project from any other app. Do not reuse another project's database for the shop.
