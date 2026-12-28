# AvantiQ website

Next.js (App Router, plain CSS) version of `../avantiq-landing/index.html`, revised against the client's
website reviews of 23 and 26 December 2026 (see `REVIEW-RESPONSE.md`). The original HTML file is unchanged.

```
npm install
npm run dev              # http://localhost:3000
npm run build            # static site in out/
npm start                # serve out/ with PHP, so the form works too
```

## Branches

- `main`: day-to-day work. Vercel deploys it as the preview.
- `production`: what is live on SiteGround. When `main` is approved, merge it into `production`, then build and upload from there.

## Deploying to SiteGround

1. `git checkout production`, then `npm install` and `npm run build`
2. Upload everything inside `out/` (including the hidden `.htaccess`) to `public_html/`.
3. For the demo form, create `demo-config.php` **beside** `public_html/`, not inside it:
   `<?php return 'https://your-endpoint.example/intake';`
4. In Site Tools, turn on SSL and, under Speed, the Dynamic Cache and CDN.

The site must sit at the domain root; asset paths start with `/`.

## Before publishing

- **Demo form.** See step 3 above. The form confirms receipt only after that endpoint returns 2xx; until then it says nothing was sent. The two emails in the blueprint (section C1) belong in the service behind the webhook.
- **Privacy and Terms.** `app/privacy` and `app/terms` are holding pages until the legal text is supplied.
- **Screenshots.** The page shows the admin screens redrawn as HTML (`components/Screens.jsx`,
  `components/Panels.jsx`), with internal file names and run identifiers replaced and the figures labeled
  as demo figures. The raw captures are no longer published. The end-user application
  (`components/InvoiceReview.jsx`), the workflow scenarios and the solution flows are labeled
  "Illustrative"; replace them with real application screens when available.
- **Analytics.** Set `NEXT_PUBLIC_GA_ID` to the Google Analytics 4 ID and rebuild before uploading.
  With no ID, no analytics code loads. Confirm the cookie notice and privacy wording with legal first.
- **Search indexing.** Builds on Vercel (staging) are marked `noindex`. Other builds, including the
  SiteGround one, are indexable. Protect the Vercel project with Deployment Protection if staging must be private.
- **LinkedIn** link is left out until a URL is supplied.

