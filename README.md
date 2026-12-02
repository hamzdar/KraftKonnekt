# KraftKonnekt

Static rebuild of the four public pages at https://www.kraftkonnekt.de/, captured on 2 December 2026. Images and fonts are included locally. The source uses plain HTML, CSS and JavaScript with a small Node build script and zero third-party dependencies.

## Run locally

Requires Node.js 20 or newer. Run `npm run dev`, then open http://localhost:4173. After editing a file, run `npm run build` and refresh the browser. `npm run build` creates the deployable `dist` folder.

## Edit the website

| File | Content |
| --- | --- |
| `src/pages/home.html` | Home page sections, testimonials and main phone number |
| `src/pages/contact.html` | Contact page, second phone number and form |
| `src/pages/imprint.html` | Existing imprint wording |
| `src/pages/privacy.html` | Existing privacy wording |
| `src/partials/header.html` | Shared navigation |
| `src/partials/footer.html` | Shared footer and privacy dialog |
| `assets/style.css` | Layout, responsive styling and fonts |
| `assets/main.js` | Menu, dialog and email-form behavior |
| `assets/images/` | Original site photographs and illustration |
| `site.json` | Site URL, email, metadata and search indexing setting |

## Current preview behavior

- The contact form opens a prepared email in the visitor's email application. The visitor sends it there. A hosted form endpoint can replace this when hosting is chosen.
- Email links now target the displayed `info@kraftkonnekt.de`, and phone links dial their displayed numbers.
- The original home page shows `+49 1515 0117916`. The contact page shows `+4917656997148`. Both have been preserved for owner review.
- The original generic social links are preserved. The original contact page does not display a street address. Its map points to Berlin Alexanderplatz. The preview offers a link to those same coordinates after clicking the map's consent button.
- The privacy dialog describes the preview's behavior. Analytics and third-party map embeds are inactive.
- The footer, privacy page and imprint reproduce the original wording. Some text refers to analytics and an unregistered business, so the owners should update it to reflect the chosen production setup and current business details.
- `indexable` is `false` while this is a review copy. When moving the real domain to this site, set it to `true`, confirm `url` and rebuild. This updates the robots meta tags and `robots.txt`. A sitemap, canonical URLs and social preview metadata are included.

## GitHub ownership

Create the `kraftkonnekt` repository under the partner's GitHub account and add Burçak's account as a collaborator with write access. Push this source folder to that repository once repository access is available. The project is ready for either account to maintain.

## Hosting later

For Cloudflare Pages, select the repository, use `npm run build` as the build command, and `dist` as the output directory. Set Node.js to version 20 or newer. Review the site on a preview URL before connecting the existing domain. The website code and the domain subscription are managed separately.

The source images and text came from the business's current website for this requested migration. Their use remains subject to the business's existing rights and asset licenses.

## Verification

The production build and JavaScript syntax checks pass. Local file references and section anchors have been checked. The execution environment blocked local server binding and local browser file access, so visual comparison of the rebuilt pages and browser interaction checks remain pending.
