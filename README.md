# Al Futooh International Group website

Next.js (App Router), React and TypeScript. English at `/`, Arabic at `/ar`.

## Run
    npm install
    npm run dev       # development, http://localhost:3000

    npm run build     # production build
    npm start         # run the production build
    npm run lint      # type check

## Folders
| Folder | What is inside |
|---|---|
| `app/[lang]/` | One folder per page. `layout.tsx` holds the navbar, strip and footer. |
| `components/layout/` | Header, Footer, Castrol strip, opening animation, back-to-top |
| `components/home/` | One file per home page section |
| `components/ui/` | Small reusable pieces (banner, cards, icons) |
| `components/forms/` | Enquiry form |
| `lib/content.ts` | All English text, phone numbers, brands, news and the menu |
| `lib/ar.ts` | Arabic text |
| `styles/` | CSS. Colours and spacing are at the top of `base.css`. |
| `public/images/` | Images |

## Design rules
- One green palette, one font family per language, one button shape, one card style.
- Every inner page: banner, then image and text.

## Before launch
- [ ] Replace the sample news items with real articles.
- [ ] Confirm the brand spelling (Firestone / Firstone) and that Nova means filters.
- [ ] Confirm the TÜV SÜD ISO 9001 badge is valid for the company.
- [ ] Add the real Dubai website address (it currently opens castrol.com).
- [ ] Confirm the map pin is on the correct building (`mapPin` in `lib/content.ts`).
- [ ] Have a native speaker check the Arabic text.
- [ ] Add social media links, working hours, privacy policy and terms.
- [ ] Connect the enquiry form to a server or form service (it now opens the visitor's email app).
- [ ] When the domain is known: add a sitemap and a social sharing image.
