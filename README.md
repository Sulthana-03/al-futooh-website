# Al Futooh International Group website

Next.js (App Router), React and TypeScript. English only.

## Run
    npm install
    npm run dev       # development, http://localhost:3000

    npm run build     # writes the whole website as plain files to out/
    npm start         # preview out/ with Firebase's local server (needs the Firebase CLI)
    npm run lint      # type check

## Hosting (Firebase, free Spark plan)
The site is a static export: no server is needed. `firebase.json` holds the redirects and caching rules.

Deploying is automatic. Every push to the `main` branch on GitHub runs `.github/workflows/firebase-hosting-merge.yml`,
which builds the site and publishes it to Firebase Hosting (project `al-futooh-website`). Pull requests get a temporary
preview link. The key GitHub uses is stored as the repository secret `FIREBASE_SERVICE_ACCOUNT_AL_FUTOOH_WEBSITE`.
Check each deploy on the repository's Actions tab.

To deploy by hand instead: `firebase login`, `npm run build`, then `firebase deploy --only hosting`.

Pictures are not resized by a server, so save new ones at about the size they are shown (WebP).

## Folders
| Folder | What is inside |
|---|---|
| `app/` | One folder per page. `layout.tsx` holds the navbar, strip and footer. |
| `components/layout/` | Header and its side panel (Drawer), Footer, Castrol strip, opening animation, back-to-top, mouse follower |
| `components/home/` | One file per home page section |
| `components/ui/` | Small reusable pieces (banner, brand and product cards, icons, management rows, thank-you pop-up) |
| `components/forms/` | Enquiry form (Contact page) and the job vacancies with application form (Careers page) |
| `lib/home-content.ts` | Home page text, pictures and social media links (client-approved design) |
| `lib/content.ts` | Phone numbers, brands, news, the menu and the inner pages' text |
| `lib/products.ts` | Product catalogue: the products of each brand and their types |
| `lib/pages.ts` | Page titles and descriptions for search engines |
| `styles/` | CSS. Colours and spacing are at the top of `base.css`. |
| `public/images/` | Images. Product pictures are in `products/<brand>/`. |

## Menu and pages
- **About Us** (opens a drop-down): Who We Are (`/about`) and Management (`/about/management`).
- **Media** (opens a drop-down): News (`/news`) and Careers (`/careers`).
- The menu is the `nav` list in `lib/content.ts`; the footer and the side panel use the same list.
- **Job vacancies:** add a job to the `jobs` list in `lib/content.ts`. It then shows as a card on `/careers` and in the form's Position list. While the list is empty the page says there are no openings.
- **Management people:** the `management` list in `lib/content.ts`.

## Forms (front end only for now)
The Careers application form and the Contact enquiry form check the details and show a thank-you pop-up, but send nothing yet.
When the backend is ready, send the form data where the comment "No server yet" is in `components/forms/CareersBoard.tsx` and `components/forms/EnquiryForm.tsx`
(the CV file is in the form data too; the form accepts PDF, DOC and DOCX up to 5 MB).

## Products
Pages go brand → product → type, for example `/products/castrol/edge/5w-30-a5-b5`.
To add a product or a type, edit `lib/products.ts` and put its picture (800 × 679, white background) in
`public/images/products/<brand>/`, named `<product>.webp` or `<product>-<type>.webp`.
The pages, links and sitemap are made automatically.

## Design rules
- Home page and footer are the client-approved design: its own stylesheet rules are in `styles/reference.css` (do not edit), our few changes in `styles/reference-fit.css`. Animations use Swiper and GSAP (`components/home/HomeScripts.tsx`). Fonts DM Sans and Mona Sans.
- The header and Castrol strip are our own and stay as they are.
- Inner pages start with a title banner.

## Before launch
- [ ] Confirm the product list, and permission to use the Castrol, Varta and Firestone pictures.
- [ ] Replace the Nova air filter render and cartridge filter drawing with real photos.
- [ ] Replace the sample news items and their placeholder summary with real articles.
- [ ] Confirm the "40k+ customers" figure on the home page (the counter says 100+ clients).
- [ ] Confirm the brand spelling (Firestone / Firstone) and that Nova means filters.
- [ ] Confirm the TÜV SÜD ISO 9001 badge is valid for the company.
- [ ] Add the real Dubai website address (it currently opens castrol.com).
- [ ] Confirm the map pin is on the correct building (`mapPin` in `lib/content.ts`).
- [ ] Add the social media addresses (`social` in `lib/home-content.ts`), working hours, privacy policy and terms.
- [ ] Connect the enquiry form and the Careers application form (with the CV upload) to the backend. For now they only check the details and show a thank-you box.
- [ ] Replace the two sample job vacancies (`jobs` in `lib/content.ts`) with real ones.
- [ ] Add the real photo and message of Adel Ammar and the managers' photos (`management` in `lib/content.ts`), and have the shortened messages approved.
- [ ] Have the new wording "Four Businesses, One Trusted Group" approved.
- [ ] When the company domain is live: change `site.url` in `lib/content.ts` (used by the sitemap, search results and link previews) and submit `/sitemap.xml` to Google Search Console.
