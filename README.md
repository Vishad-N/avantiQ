# AvantiQ website

Next.js (App Router, plain CSS) version of `../avantiq-landing/index.html`, revised against the client's
website review of 23 December 2026. The original HTML file is unchanged.

```
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## Before publishing

- **Demo form.** Set `DEMO_WEBHOOK_URL` (see `.env.example`). The form confirms receipt only after that
  endpoint returns 2xx; until then it says nothing was sent. The two emails in the blueprint (section C1)
  belong in the service behind the webhook.
- **Privacy and Terms.** `app/privacy` and `app/terms` are holding pages until the legal text is supplied.
- **Screenshots.** `public/shots` comes from `AvantiQ-Screenshots-Real.docx`, with the signed-in person's
  name removed.
  The page shows these screens redrawn as HTML (`components/Screens.jsx`, `components/Panels.jsx`) so text stays
  sharp; the captures are only shown under "Show original capture". Update both when a screen changes. There is no Initializr, application-workflow or trace screenshot; those visuals are
  labeled "Illustrative".
- **LinkedIn** link is left out until a URL is supplied.
- No analytics or tracking (blueprint C2) is wired yet.
