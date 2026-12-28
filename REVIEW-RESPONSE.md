# AvantiQ website: response to the pre-launch review of 26 December 2026

Status: **Done**, **Already there**, or **Open** (needs a person or information that does not exist yet).

## Positioning and buyer journey

| Review item | How it is handled | Status |
|---|---|---|
| Category "Enterprise Agentic AI Platform", multi-agent as differentiator | Hero label, page title, description, FAQ | Done; leadership to confirm |
| Executives first, developers as technical champions | Audience cards use the three suggested messages, technology leaders first; hero no longer developer-first | Done |
| Hero headline, text, supporting line, both calls to action | Used word for word | Done |
| Executive business-value section, six points | New section directly after the hero | Done |

## Platform story and proof

| Review item | How it is handled | Status |
|---|---|---|
| Keep the shared-foundation comparison; new headline | Comparison kept; headline "Build the Next AI Application. Not the Next AI Stack." | Done |
| Keep the workflow demo; let visitors choose a scenario with a traceable outcome | Invoice processing and manufacturing disruption, each with its own agents, findings and recorded outcome | Done |
| Four capabilities table | Wording added to the four capability cards | Done |
| Keep knowledge and tools distinct | "Knowledge guides ≠ Tools act" | Already there |
| Show an end-user business application | Interactive invoice exception review on the home and Solutions pages: inputs, evidence, control, human decision, result | Done as an illustration; **Open**: real application screen |
| Label dashboard figures as demo figures | Panel, tour bar and note | Done |
| Separate execution success from answer accuracy | Note under the dashboard, tour note and failure section | Done |
| Show failure investigation | "When a run does not succeed" | Done as a description; **Open**: real failed-run trace screen |
| Sanitize internal file names and identifiers | Replaced in the redrawn screens; raw captures removed from the site | Done; the captures remain in git history |
| Do not manufacture stronger metrics | Figures unchanged | Done |

## Solutions

| Review item | How it is handled | Status |
|---|---|---|
| Six market-facing solutions with value propositions | Home cards and new `/solutions` page | Done |
| Problem, how, buyer, decisions, impact, demonstration, demo link | One section per solution | Done; flows are illustrative, not screenshots |
| Qualify ERP posting and payment | Stated on the AP section and in the application | Done |
| Future industries only with a demonstrable pattern | None added | Done |
| No universal results | "Potential business impact" with a note | Done |

## Differentiation, commercial model and trust

| Review item | How it is handled | Status |
|---|---|---|
| "Why AvantiQ?" comparison | New home section with the table and the positioning caveat | Done |
| Deployment, security, ownership; connectors vs integrations vs extension points | "Deployment, connectors and ownership" on Trust | Partly. **Open**: private cloud or on-premises, data residency, model-provider data handling, operational support, certifications, contract boundary |
| Three engagement paths | Home and About | Done; **Open**: commercial confirmation |
| FAQ: licensing, deployment, training, support, ownership, existing investments, license end | New FAQ group; pricing not published | Done; **Open**: actual license, support and end-of-license terms |

## Credibility, conversion and launch

| Priority | Review item | Outcome |
|---|---|---|
| — | Soothsayer experience since 2014 on the home page | Done, attributed to Soothsayer |
| — | 75+ clients, 100+ AI deployments | Done: matches soothsayeranalytics.com/about, shown as "global clients" and "AI solutions deployed" |
| — | Authorized logos and case studies | Done: nine logos and three case study links from soothsayeranalytics.com, attributed to Soothsayer. **Open**: confirm each client permits use on the AvantiQ site |
| — | "Request a Demo"; role and area optional; direct path from solutions | Done |
| P0 | Approved Privacy Notice and Terms | **Open**: legal text. Placeholders remain; the form link works and opens in a new tab |
| P0 | Test submission, confirmation, routing, failures | Tested against a local mock: success, webhook failure, invalid input, no endpoint. **Open**: real endpoint, CRM routing and emails |
| P0 | Validate claims; sanitize and label | Sanitized and labeled. **Open**: platform and legal sign-off |
| P0 | Production domain, staging access, indexing | Hosting is SiteGround; the owner set this item aside (28 December) |
| P1 | Hero, value section, category | Done; approval open |
| P1 | Solution cards and end-user demo | Done |
| P1 | Engagement and deployment options, FAQ | Done, with the open items above |
| P1 | Soothsayer credibility and customer proof | Done |
| P2 | Animation, spacing, screenshot legibility | Done: tour opens zoomed; heading spacing unified; shorter scroll reveal that no longer overrides hover |
| P2 | Mobile, accessibility, performance, analytics | Checked at 1440 and 390 px in Chrome with axe; loads under 1 s from a local server. Google Analytics support added, off until `NEXT_PUBLIC_GA_ID` is set. **Open**: the analytics ID, real-host performance, load and security testing, manual accessibility audit |
