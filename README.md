# AvantiQ website

Next.js (App Router, plain CSS) version of `../avantiq-landing/index.html`, revised against the client's
website reviews of December 2026 (latest: the review tracker and blueprint v1.2; earlier ones in `REVIEW-RESPONSE.md`). The original HTML file is unchanged.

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
   - `BREVO_API_KEY`, `DEMO_FROM_EMAIL`: demo request emails (see below).
   - `NEXT_PUBLIC_GA_ID`: Google Analytics 4 ID. Changing it needs a new deploy.
4. Attach `avantiq.ai` to the app and turn on SSL with HTTPS enforcement.

Every push to `production` then builds and deploys.

## Demo request emails (Brevo)

Each enquiry sends two plain-text emails through [Brevo](https://www.brevo.com):

- To the team, with Reply-To set to the visitor's work email and the subject `New AvantiQ demo request: {company}, {name}`.
- To the visitor, an acknowledgment signed by Gaurav Agrawal and Eric Christopher.

The form confirms once the team email is accepted. A failed acknowledgment is only logged.

| Variable | Needed | Value |
|---|---|---|
| `BREVO_API_KEY` | yes | A Brevo API key. Set it in the host only, never in the repository. |
| `DEMO_FROM_EMAIL` | yes | A sender verified in Brevo, for example `AvantiQ <demo@soothsayeranalytics.com>`. |
| `DEMO_TO_EMAIL` | no | Team recipients, comma separated. Default `info@soothsayeranalytics.com,eric@soothsayeranalytics.com`. The first is the acknowledgment's Reply-To. |
| `DEMO_WEBHOOK_URL` | no | Used only when `BREVO_API_KEY` is not set: the enquiry is posted there as JSON instead. |

1. Create a Brevo account and complete any activation it asks for before transactional email can be sent.
2. Under Senders and domains, add and authenticate the sending domain with the DNS records Brevo shows
   (brevo-code, DKIM, DMARC), then add the sender.
3. Create an API key.
4. Under Security > Authorized IPs, make sure blocking of unknown IP addresses is off for API keys: Vercel has
   no fixed outbound address, so requests would be rejected.
5. Set the variables in Vercel (Project Settings > Environment Variables) and SiteGround, then redeploy.

Vercel preview deployments with the key set send real email. Give `DEMO_TO_EMAIL` a test inbox there; the
acknowledgment goes to whatever address is typed in the form.

For testing without sending, `BREVO_API_BASE` can point at a stand-in such as `http://127.0.0.1:4010`
(local addresses only). Leave it unset on hosts.

## Before publishing

- **Demo form.** It confirms receipt only after Brevo (or the webhook) accepts the enquiry. With the webhook,
  the two emails in the blueprint (section C1) belong in the service behind it.
- **Privacy and Terms.** `app/privacy` and `app/terms` are holding pages until the legal text is supplied.
- **Screenshots.** The page shows the admin screens redrawn as HTML (`components/Screens.jsx`,
  `components/Panels.jsx`), with internal file names and run identifiers replaced and the figures labeled
  as demo figures. The raw captures are no longer published. The end-user application
  (`components/InvoiceReview.jsx`), the workflow scenarios and the solution flows are labeled
  "Illustrative"; replace them with real application screens when available.
- **Analytics.** With no `NEXT_PUBLIC_GA_ID`, no analytics code loads. Confirm the cookie notice and privacy wording with legal first.
- **Search indexing.** Builds on Vercel (staging) are marked `noindex`. Other builds, including the
  SiteGround one, are indexable. Protect the Vercel project with Deployment Protection if staging must be private.

## Held back until confirmed

`lib/confirm.js` has one switch per item the client has not confirmed (figures, client logos, case studies,
licensing and deployment FAQs, Dealership Intelligence, reusable capabilities, data-flow diagram, legal
page links). Content behind a `false` switch is not rendered. Client logo files are kept outside
this repository until each permission is confirmed; add the permitted ones to `public/clients` before switching logos on.
