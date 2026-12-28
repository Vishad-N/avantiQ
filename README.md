# AvantiQ website

Next.js (App Router, plain CSS) version of `../avantiq-landing/index.html`, revised against the client's
website reviews of 23 and 26 December 2026 (see `REVIEW-RESPONSE.md`). The original HTML file is unchanged.

```
npm install
npm run dev              # http://localhost:3000
npm run build
npm start                # the production server, form included
```

## Branches

- `main`: day-to-day work. Vercel deploys it as the preview.
- `production`: what is live on SiteGround. Merging `main` into it and pushing deploys the site.

```
git checkout production
git merge main
git push
git checkout main
```

## Deploying to SiteGround (Node.js project)

1. Client Area > Websites > Node.js Projects: connect this GitHub repository and pick the `production` branch.
2. Build command `npm run build`, start command `npm start`, Node.js 20.9 or later.
3. Environment variables (set before the first build):
   - `DEMO_WEBHOOK_URL`: where demo requests are sent.
   - `NEXT_PUBLIC_GA_ID`: Google Analytics 4 ID. Changing it needs a new deploy.
4. Attach `avantiq.ai` to the app and turn on SSL with HTTPS enforcement.

Every push to `production` then builds and deploys.

## Before publishing

- **Demo form.** It confirms receipt only after `DEMO_WEBHOOK_URL` returns 2xx; until then it says nothing was sent. The two emails in the blueprint (section C1) belong in the service behind the webhook.
- **Privacy and Terms.** `app/privacy` and `app/terms` are holding pages until the legal text is supplied.
- **Screenshots.** The page shows the admin screens redrawn as HTML (`components/Screens.jsx`,
  `components/Panels.jsx`), with internal file names and run identifiers replaced and the figures labeled
  as demo figures. The raw captures are no longer published. The end-user application
  (`components/InvoiceReview.jsx`), the workflow scenarios and the solution flows are labeled
  "Illustrative"; replace them with real application screens when available.
- **Analytics.** With no `NEXT_PUBLIC_GA_ID`, no analytics code loads. Confirm the cookie notice and privacy wording with legal first.
- **Search indexing.** Builds on Vercel (staging) are marked `noindex`. Other builds, including the
  SiteGround one, are indexable. Protect the Vercel project with Deployment Protection if staging must be private.
- **LinkedIn** link is left out until a URL is supplied.

