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
- `production`: what is live on SiteGround. Merging `main` into it and pushing deploys the site.

```
git checkout production
git merge main
git push
git checkout main
```

## Deploying to SiteGround

`.github/workflows/deploy-siteground.yml` builds the site and copies it over SSH on every push to
`production`. Before copying, it saves the current site to `~/site-backups/` on the server.

One-time setup:

1. Make a key without a passphrase: `ssh-keygen -t ed25519 -f ~/.ssh/avantiq_deploy` (press Enter twice).
2. SiteGround Site Tools > Devs > SSH Keys Manager > Import: paste `avantiq_deploy.pub`.
   The same screen shows the host name and user name.
3. GitHub repo > Settings > Secrets and variables > Actions: add the secrets `SG_HOST`, `SG_USER` and
   `SG_SSH_KEY` (the whole private key file). If the site folder is not `www/avantiq.ai/public_html`,
   add the variable `SG_PATH`.
4. GitHub repo > Actions > Deploy to SiteGround > Run workflow, choosing the `production` branch.
5. For the demo form, create `demo-config.php` **beside** `public_html/`, not inside it:
   `<?php return 'https://your-endpoint.example/intake';`
6. In Site Tools, turn on SSL and, under Speed, the Dynamic Cache and CDN.

Files removed from the build stay on the server; delete old ones in File Manager if needed.

The site must sit at the domain root; asset paths start with `/`.

## Before publishing

- **Demo form.** See step 5 above. The form confirms receipt only after that endpoint returns 2xx; until then it says nothing was sent. The two emails in the blueprint (section C1) belong in the service behind the webhook.
- **Privacy and Terms.** `app/privacy` and `app/terms` are holding pages until the legal text is supplied.
- **Screenshots.** The page shows the admin screens redrawn as HTML (`components/Screens.jsx`,
  `components/Panels.jsx`), with internal file names and run identifiers replaced and the figures labeled
  as demo figures. The raw captures are no longer published. The end-user application
  (`components/InvoiceReview.jsx`), the workflow scenarios and the solution flows are labeled
  "Illustrative"; replace them with real application screens when available.
- **Analytics.** Add the repository variable `GA_ID` (the Google Analytics 4 ID) and run the deploy again.
  With no ID, no analytics code loads. Confirm the cookie notice and privacy wording with legal first.
- **Search indexing.** Builds on Vercel (staging) are marked `noindex`. Other builds, including the
  SiteGround one, are indexable. Protect the Vercel project with Deployment Protection if staging must be private.
- **LinkedIn** link is left out until a URL is supplied.

