# Al Futooh International Group website

Next.js (App Router), React and TypeScript. English only.

## Run
    npm install
    npm run dev       # development, http://localhost:3000

    npm run build     # production build
    npm start         # run the production build
    npm run lint      # type check

## Folders
| Folder | What is inside |
|---|---|
| `app/` | One folder per page. `layout.tsx` holds the navbar, strip and footer. |
| `components/layout/` | Header and its side panel (Drawer), Footer, Castrol strip, opening animation, back-to-top, mouse follower |
| `components/home/` | One file per home page section |
| `components/ui/` | Small reusable pieces (banner, cards, icons) |
| `components/forms/` | Enquiry form |
| `lib/home-content.ts` | Home page text, pictures and social media links (client-approved design) |
| `lib/content.ts` | Phone numbers, brands, news, the menu and the inner pages' text |
| `styles/` | CSS. Colours and spacing are at the top of `base.css`. |
| `public/images/` | Images |

## Design rules
- Home page and footer are the client-approved design: its own stylesheet rules are in `styles/reference.css` (do not edit), our few changes in `styles/reference-fit.css`. Animations use Swiper and GSAP (`components/home/HomeScripts.tsx`). Fonts DM Sans and Mona Sans.
- The header and Castrol strip are our own and stay as they are.
- Every inner page: banner, then image and text.

## Before launch
- [ ] Replace the sample news items and their placeholder summary with real articles.
- [ ] Confirm the approved home page wording: "distributo", "diest", "word-wide" and the "40k+ customers" figure (the counter says 100+ clients).
- [ ] Confirm the brand spelling (Firestone / Firstone) and that Nova means filters.
- [ ] Confirm the TÜV SÜD ISO 9001 badge is valid for the company.
- [ ] Add the real Dubai website address (it currently opens castrol.com).
- [ ] Confirm the map pin is on the correct building (`mapPin` in `lib/content.ts`).
- [ ] Add the social media addresses (`social` in `lib/home-content.ts`), working hours, privacy policy and terms.
- [ ] Connect the enquiry form to a server or form service (it now opens the visitor's email app).
- [ ] When the company domain is live: change `site.url` in `lib/content.ts` (used by the sitemap, search results and link previews) and submit `/sitemap.xml` to Google Search Console.
