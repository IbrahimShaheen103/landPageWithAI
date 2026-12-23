# AI Feature Workshop landing page implementation plan

- **Repository:** `IbrahimShaheen103/landPageWithAI`
- **Working title:** Ship Saturday (demo placeholder)
- **Concept:** Option 8, AI feature workshop
- **Plan date:** 2026-12-23
- **Status:** Planning complete. Application implementation has not started.
- **Milestone:** [AI Feature Workshop landing page](https://github.com/IbrahimShaheen103/landPageWithAI/milestone/1)
- **Issues:** [Stages for this milestone](https://github.com/IbrahimShaheen103/landPageWithAI/issues?q=is%3Aissue%20milestone%3A%22AI%20Feature%20Workshop%20landing%20page%22)
- **Design source:** [.agents/skills/landing-page-design/SKILL.md](../.agents/skills/landing-page-design/SKILL.md)

## 1. Scope and locked decisions

The goal is a single landing page for a live one day AI feature workshop, built as a portfolio demo in the existing React 19, TypeScript, and Vite workspace.

| Decision | Locked value |
|---|---|
| Build type | Portfolio demo with believable sample content |
| Offer | One live online Saturday workshop |
| Audience | Product managers, founders, designers, consultants, and operators who own a workflow and have not shipped with an AI API |
| Primary action | **Reserve a seat** opens the reservation dialog |
| Conversion | A valid reservation request is submitted |
| Demo submission behavior | Simulated locally after validation. No network request, no data stored, and no seat held |
| Layout | Type B, long form story |
| Visual direction | Warm paper and yellow, Manrope only |
| Facts | Sample facts live only in `src/content/workshop.ts` with `isDemo: true` |
| SEO in demo | `noindex, nofollow`; no `Event` or `Offer` structured data |
| Backend, CMS, payments | Out of scope for this build |
| Analytics, cookie banner | Out of scope; add only with a real deployment and a real privacy review |

**Why long form:** a paid workshop needs to overcome skepticism that a non engineer can leave with something useful. The page earns that trust through a concrete agenda, specific deliverables, proof, and honest answers about production limits.

**Planning deliverable only:** this change adds documentation only. No page code, dependencies, styles, or content modules are implemented until the stage issues are worked.

## 2. Offer, audience, and conversion

- **Offer:** one live online Saturday with guided build sessions. The attendee brings one real workflow and leaves with a working prototype, a build brief, an evaluation plan, a cost estimate, and a rollout plan.
- **Audience:** people who own or can clearly describe a workflow and want a prototype without waiting for engineering capacity. They can write a clear spec but have not shipped with an AI API.
- **Not for:** ML engineers seeking model training, teams who want a strategy deck only, and anyone who cannot bring a concrete workflow and example inputs.
- **Traffic:** evergreen search, social posts, newsletter links, and direct sharing. The page is indexable only after real facts replace demo content.
- **Top objections to answer on the page:**
  1. I do not code.
  2. Will I actually leave with something usable?
  3. Can I really ship this to production?
  4. I cannot attend the whole live day.
  5. I do not have a feature idea yet.
  6. What does it cost and what is the refund policy?
- **Conversion path:** one CTA everywhere, always opening the same reservation dialog. No competing primary CTA above the fold and no dead links.

## 3. Page structure and interactions

| # | Section | Anchor | Job | Main contents |
|---|---|---|---|---|
| 0 | Skip link and navigation | `#top` | Orient and keep the CTA reachable | Wordmark, four section links, **Reserve a seat**, active section state, full screen mobile menu |
| 1 | Hero | `#hero` | State the promise and primary action | Eyebrow, H1, subheadline, microcopy, one CTA, proof quote, build board visual |
| 2 | The gap | `#gap` | Name the frustration | Problem to solution statement and comparison cards |
| 3 | Who it is for | `#who-it-is-for` | Qualify the visitor | Two columns: built for, not built for |
| 4 | What you leave with | `#outcomes` | Show tangible outcomes | Four deliverable cards |
| 5 | Tagline reveal | `#tagline` | Give the core benefit its own moment | Two line statement with word by word scroll reveal |
| 6 | How it works | `#how-it-works` | Remove uncertainty about the process | Three steps: bring, build, plan the ship |
| 7 | Schedule | `#schedule` | Make the day concrete | Sample hour by hour agenda as an ordered list |
| 8 | Proof and instructor | `#proof` | Build trust beside the claims | Instructor card, three attendee quotes, three sample builds with demo labels |
| 9 | Pricing and risk reversal | `#pricing` | Make the decision concrete | Price, date, time, seats, included items, cancellation terms, CTA |
| 10 | FAQ | `#faq` | Handle objections | Eleven plain language questions in an accordion |
| 11 | Final CTA | `#final-cta` | Repeat the promise and action | Same headline as hero, supporting line, CTA, risk microcopy |
| 12 | Footer | `contentinfo` | Finish properly | Wordmark, quick links, demo contact email, privacy and terms links, demo note |

**Reservation dialog:** global overlay opened by every **Reserve a seat** button. See section 5 for fields and state copy.

### Navigation behavior

- Desktop: compact, centered floating bar with a translucent paper surface and backdrop blur. It floats off the top edge rather than sitting flush.
- Links: **What you build** to `#outcomes`, **Schedule** to `#schedule`, **Who it is for** to `#who-it-is-for`, **FAQ** to `#faq`.
- Active link is tracked with `IntersectionObserver` and gets `aria-current="location"` plus a clear visual state. Smooth scrolling respects reduced motion.
- Mobile: full height panel with a strong backdrop blur. Menu toggle icon morphs between open and closed states. Four links enter with a 60ms stagger and 220ms duration so the sequence finishes within 400ms. The CTA sits in the panel footer outside the staggered link list.
- Mobile menu closes on Escape, on link selection, and on toggle. Focus is managed, background scroll is locked, and focus returns to the toggle on close.

### Build board tabs

The hero visual is an interactive card with three tabs: **Brief**, **Prototype**, and **Evaluate**. Use the accessible tabs pattern with roving `tabindex`, arrow key, Home, and End support, `aria-selected`, `aria-controls`, and labelled tab panels. Panel changes may fade and translate by 8px using the base motion curve. Content is real mock UI built in HTML and CSS, not stock imagery.

### FAQ accordion

All items start closed. Each question is a button inside a heading with `aria-expanded` and `aria-controls`; each answer region is labelled by its button. Multiple items may be open at once. Keep the answer layout stable and avoid animating height; a short opacity and translate reveal is sufficient.

### Reservation dialog

- Use an accessible modal dialog with an explicit accessible name and description, focus trap, Escape to close, close icon, and focus return to the trigger that opened it.
- Opening focus starts on the full name field. After successful submission, focus moves to the success heading.
- Validate on submit, then revalidate on blur and change for fields that already show an error. Never use `window.alert()`.
- In demo mode the submit handler waits about 700ms, shows a loading state shaped like the confirmation content, and then shows the demo success state. No request is sent and nothing is persisted.
- On close after success, reset the form to its initial state. Reset validation errors when the dialog closes.

## 4. Copy deck

These strings are the source of truth for `src/content/workshop.ts`. Visible copy must not contain hyphens inside sentences, headings, or labels. Use `text-wrap: balance` for headings and `text-wrap: pretty` for body copy.

### Brand and hero

- **Wordmark:** Ship Saturday
- **Eyebrow:** Live online workshop · Next cohort: Saturday, February 13, 2027
- **Headline:** Build and ship one AI feature / in a single Saturday.
  - Render a meaningful break after "feature" at the `sm` breakpoint and above.
- **Subheadline:** A hands on workshop for product managers who can write a clear spec but have never shipped with an API. Bring one real workflow; leave with a working prototype, an evaluation plan, and a rollout path.
- **Primary CTA:** Reserve a seat
- **Microcopy:** $197 · 18 seats · Full refund up to 7 days before the workshop
- **Hero proof:** "I came in with a messy support triage idea and left with a demo my engineering lead asked to keep." Priya Raman, Senior Product Manager at Halden Logistics

### The gap

- **Heading:** Most AI workshops end with notes. This one ends with a demo.
- **Body:** You do not need another tour of the model landscape. You need one Saturday of guided building, a demo you can open, and a clear answer on what shipping it would take.
- **Card one title:** A typical AI workshop
  - A broad survey of tools
  - Sample prompts you will forget
  - A certificate and a list of ideas
  - No clear next step
- **Card two title:** Your Saturday here
  - One workflow you actually own
  - A prototype built during guided sessions
  - An evaluation plan and a cost estimate
  - A rollout brief your team can review

### Who it is for

- **Heading:** Built for the person who owns the workflow.
- **Built for:**
  - Product managers who can describe a workflow and want to test a build without waiting for engineering capacity.
  - Founders and operators who keep a manual process in their head and want a prototype to show.
  - Designers and consultants who need to move from a concept to something a client or team can click.
- **Not built for:**
  - ML engineers looking for model training or infrastructure depth.
  - Teams who want a strategy deck without building anything.
  - Anyone who cannot bring one real workflow and a couple of example inputs.

### What you leave with

- **Heading:** Leave with work you can show.
- **Intro:** Four deliverables, all built around the workflow you bring.
- **Card 1:** A working prototype you can click through. Build one feature on a real workflow, with an interface and a demo you can open in the room.
- **Card 2:** A build brief your engineers can review. Scope, inputs, outputs, model choice, guardrails, and open questions, written clearly enough to hand over.
- **Card 3:** An evaluation plan you can run. Real test cases, pass criteria, and the failure modes to watch before launch.
- **Card 4:** A rollout path with a cost estimate. Estimate cost per run, name the manual steps, and choose the first measures that show whether the feature works.

### Tagline reveal

> Bring one real workflow.  
> Leave with a working prototype and a plan to ship it.

### How it works

- **Heading:** Three steps from workflow to working prototype.
- **Step 1 title:** Bring one real workflow.
  - **Step 1 body:** Before Saturday, choose a workflow you own, gather two or three example inputs, and describe what a good result looks like. We send a one page prep sheet.
- **Step 2 title:** Build it live.
  - **Step 2 body:** Guided sessions take you from a scoped feature to a working path to a simple interface. No coding required.
- **Step 3 title:** Plan the ship.
  - **Step 3 body:** Test the prototype against real examples, list its failure modes, estimate running cost, and write the rollout plan your team can review.

### Schedule

- **Eyebrow:** Sample agenda · 9:00 am to 5:30 pm Eastern
- **Heading:** A Saturday, hour by hour.
- **Intro:** Every block ends with something you can use in the next one. Breaks and lunch are built in.

| Time | Block | Output |
|---|---|---|
| 9:00 am | Scope the smallest useful feature | One sentence spec |
| 9:30 am | Write the build brief | Inputs, outputs, guardrails |
| 10:30 am | Break | |
| 10:45 am | Build the first working path | An end to end prototype |
| 12:15 pm | Lunch | |
| 1:00 pm | Add tools, data, and guardrails | Reliable behavior on real examples |
| 2:30 pm | Break | |
| 2:45 pm | Build the interface and demo | Something you can show |
| 4:00 pm | Evaluate and plan the rollout | Test set, failure list, cost estimate |
| 5:00 pm | Demos and close | Feedback and next step |

### Proof and instructor

- **Heading:** Built in the room, not just described in a slide.
- **Instructor name:** Maya Okafor
- **Instructor role:** Product lead turned facilitator
- **Instructor bio:** Maya Okafor is a product lead turned facilitator who has shipped internal AI tools for support and operations teams. She has run this workshop for 17 cohorts.
- **Sample builds heading:** Sample builds from the room
- **Sample builds note:** Demo examples of what one workflow can become in a day.
  - **Support reply drafter:** Drafts a first response from the account history and flags anything that needs a human check.
  - **Research note to ticket:** Turns an interview note into a scoped ticket with open questions and a suggested owner.
  - **Renewal risk brief:** Summarizes usage changes and open support issues before a customer call.
- **Testimonial 2:** "The evaluation clinic was worth the day on its own. We finally had a clear way to explain where the model fails without hand waving." Tomás Becker, Product Owner at Fieldnote Health
- **Testimonial 3:** "No slides about the future of work. We built, tested, and left with a plan I could put in front of my VP on Monday." Erin Whitfield, Founder at Tidewater Research

### Pricing

- **Eyebrow:** Next cohort
- **Heading:** Reserve a seat for Saturday, February 13.
- **Price:** $197
- **Details (labels: Date, Time, Format, Seats):**
  - Date: Saturday, February 13, 2027
  - Time: 9:00 am to 5:30 pm Eastern
  - Format: Live online
  - Seats: 18 total
- **Included heading:** Your seat includes
  - The live Saturday workshop
  - 90 days of replay access
  - Prompt library
  - Build brief template
  - Evaluation sheet
- **Cancellation heading:** Cancellation
- **Cancellation copy:** Full refund up to 7 days before the workshop. After that, transfer your seat to a colleague or apply the fee to the next cohort.
- **CTA:** Reserve a seat

### FAQ

- **Eyebrow:** FAQ
- **Heading:** Questions before you reserve.

1. **Do I need to know how to code?** No. You will build inside a guided AI builder and use ready templates. If you do code, optional stretch tasks are available.
2. **What will I leave with?** A working prototype of one AI feature, a build brief, an evaluation checklist, a cost estimate, and a rollout plan you can review with your team.
3. **What should I bring?** One workflow you own, two or three real examples of the inputs it handles, and a laptop. We send a one page prep sheet the week before.
4. **Which tools will we use?** We use ChatGPT, Claude, and Cursor. Every prompt, template, and recording is yours to keep.
5. **Can I attend if I cannot make the live date?** Every session is recorded, and you keep access for 90 days. We recommend joining live for the morning and the evaluation clinic.
6. **How big is the cohort?** Seats are capped at 18 so there is review time for every build.
7. **How much does the workshop cost?** A seat is $197. It includes the live Saturday, replay access, and every template used in the room.
8. **Can I ship this to production on Monday?** Not without an engineering review. You leave with a working prototype and a build brief your engineers can act on, plus the tests and questions that matter before launch.
9. **What if I do not have a feature idea yet?** Bring a workflow that slows your team down, such as turning research notes into tickets or answering repeat customer questions. You will scope it in the first session.
10. **What if my feature does not work by the end of the day?** You will leave with either a working prototype or a clear, documented blocker and the next step. The evaluation clinic is there to catch problems early.
11. **What is the cancellation policy?** Full refund up to 7 days before the workshop. After that, you can transfer your seat to a colleague or apply the fee to the next cohort.

### Final CTA

- **Eyebrow:** One workflow. One Saturday. Something you can show on Monday.
- **Heading:** Build and ship one AI feature in a single Saturday.
- **CTA:** Reserve a seat
- **Microcopy:** $197 · 18 seats · Full refund up to 7 days before the workshop
- **Support line:** Next cohort: Saturday, February 13, 2027 · 9:00 am to 5:30 pm Eastern

### Footer and 404

- **Footer description:** A live online workshop for product managers who want to ship with AI.
- **Footer quick links:** What you build, Schedule, Who it is for, FAQ, Privacy, Terms
- **Contact:** hello@shipSaturday.example (demo address)
- **Demo note:** Demo build with sample workshop content.
- **Copyright:** © 2026 Ship Saturday
- **404 heading:** This page is not on the schedule.
- **404 body:** The link may be old or mistyped. The workshop page is one click away.
- **404 CTA:** Back to the workshop

## 5. Demo facts, content data, and dialog copy

All values below belong in `src/content/workshop.ts`, not scattered across components. Names, companies, quotes, dates, prices, and tools are fictional sample content for this portfolio demo.

| Field | Demo value |
|---|---|
| `isDemo` | `true` |
| Workshop name | Ship Saturday |
| Next cohort | Saturday, February 13, 2027, 9:00 am to 5:30 pm Eastern |
| Price | $197 USD |
| Seats | 18 |
| Tools | ChatGPT, Claude, and Cursor |
| Replay access | 90 days |
| Instructor | Maya Okafor, Product lead turned facilitator, 17 cohorts taught |
| Contact email | hello@shipSaturday.example |
| Reservation mode | `demo` |
| Reservation endpoint | `null` |

**Included items:** live Saturday workshop, 90 days of replay access, prompt library, build brief template, evaluation sheet.

**Cancellation and risk reversal:** full refund up to 7 days before the workshop. After that, transfer the seat to a colleague or apply the fee to the next cohort.

### Hero build board data

| Tab | Content |
|---|---|
| Brief | Workflow: "Weekly support insight brief." Input: "Last 7 days of support tickets and saved replies." Output: "Top five themes, each with a quote and a suggested owner." Guardrails: "No customer names. Every theme cites at least two tickets." Smallest useful version: "A one page brief a product lead can scan in two minutes." |
| Prototype | Panel title: "Weekly support brief." Themes: "Billing exports fail on CSV upload" with 23 tickets and owner Billing team; "SSO setup blocked by a missing admin step" with 11 tickets and owner Onboarding; "Saved replies do not include the latest refund window" with 7 tickets and owner Support enablement. Footer: "Generated from 168 tickets · Demo data." |
| Evaluate | Summary: "11 of 12 cases passed." Checks: "Finds the top theme without a prompt nudge" passes; "Cites at least two tickets for every theme" passes; "Leaves customer names out of the brief" passes; "Keeps a minor theme from crowding out a bigger one" needs a guardrail. Caption: "Each failure becomes a rollout task, not a surprise." |

Use a monogram tile "MO" for the fictional instructor and initial tiles for attendees. Do not use real people's photos for fictional sample proof.

### Reservation dialog copy

- **Accessible name:** Reserve a seat for the AI feature workshop
- **Title:** Reserve a seat
- **Intro:** Tell us where to send your seat confirmation and one workflow you might bring.
- **Fields:**
  - `Full name` (required, text, autocomplete `name`)
  - `Work email` (required, email, autocomplete `email`, inputmode `email`)
  - `What workflow do you want to bring?` (optional, textarea). Helper: "A sentence is enough. You can refine it before Saturday."
  - Consent checkbox (required): "I agree to receive workshop details and have read the privacy notice." Link "privacy notice" to `/privacy.html`.
- **Submit button:** Request my seat
- **Submitting label:** Sending request
- **Loading state:** A compact skeleton shaped like the success panel (title bar plus two text lines), not a circular spinner. Fields and buttons are disabled while submitting.
- **Validation messages:**
  - Name: `Enter your name.`
  - Email empty: `Enter your email address.`
  - Email invalid: `Enter a valid email address.`
  - Consent: `Confirm you agree to receive workshop details.`
- **Success heading:** Seat request received.
- **Demo success body:** Demo form. No request was sent and no seat is held. In a live build, the next step would arrive at {email}.
- **Success button:** Close
- **Error banner for a future live endpoint:** We could not send your request. Check your connection and try again, or email hello@shipSaturday.example.
- **Demo note shown inside the dialog before submission:** Demo form. Nothing is sent and no seat is held.

## 6. Design system and motion

### Visual direction

**Workshop desk, not tech conference.** Warm paper, ink typography, workshop yellow, generous type, flat surfaces, and a product style build board. No stock robot imagery, no glassmorphism cards, no decorative gradients, and no fake logos.

| Token | Value | Use |
|---|---|---|
| Paper | `#F7F2E6` | Default page background |
| Ink | `#171717` | Primary text on light surfaces, dark buttons |
| Yellow | `#F2C230` | Primary buttons, highlights, small accents, pricing panel |
| Surface | `#FFFFFF` | Cards on paper |
| Line | `#DED7C7` | Full card borders and dividers |
| Muted | `#666666` | Secondary text on light surfaces |
| Night | `#181818` | Tagline, final CTA, and footer backgrounds |
| Light on night | `#F7F2E6` | Body text on dark surfaces |

- **Font:** Manrope only, self hosted with `@fontsource-variable/manrope`. Weights 400, 500, and 600. Never use italics or 700 and above.
- **Hero heading color:** light theme text gradient from `#000000` to `#666666`, left to right. On dark sections, heading gradient from `#FFFFFF` to `#9B9B9B`. These are the only gradients in the interface. Backgrounds stay flat.
- **Hero sizing:** at base use `heading-3` (36/40), at `md` use `heading-2` (48/48), at `lg` use `heading-1` (60/60). Headline and subheadline are each capped at 680px wide. The subheadline uses `title-2` (18/28 medium).
- **Section headings:** `heading-4` (30/36) at base and `heading-2` (48/48) at `md` and above. Card titles use `heading-5` (24/32) or `title-1` (20/28 medium). Eyebrows use `caption-3` or `caption-4`.
- **Body text:** long copy uses `body-3` (16/24 regular); lead paragraphs use `body-2` (16/24 medium); compact copy uses `body-5` or `body-6` (14/20); fine print uses `caption-2` or `caption-5` (14/20 or 12/16). Labels use `title-4` (14/20 medium).
- **Buttons:** primary buttons use `button-md` (16/24 semibold), compact header CTA uses `button-sm` (14/20 semibold). Main buttons have 8px vertical and 12px horizontal padding.
- **Style utilities:** implement the complete named text style set from the design skill table (Heading 1 to Heading 6, Title 1 to Title 5, Body 1 to Body 6, Button Lg to Button Xsm, Caption 1 to Caption 5) once in `src/index.css`. Never style text with loose size and weight utilities. No arbitrary font sizes or line heights.
- **Spacing:** use only Tailwind spacing steps `0`, `0.5`, `1`, `2`, `3`, `4`, `6`, `8`, `10`, `12`, `16`, `20`, and `24`, which map to 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, and 96px. Never use steps 5, 7, 9, 11, 14, 18, or arbitrary spacing values.
- **Section rhythm:** vertical section padding `py-16` on mobile and `md:py-24` on desktop. Horizontal page padding `px-6` mobile and `md:px-10` desktop within a centered content column.
- **Radii:** only Tailwind radius values. Apply the nested radius formula when a shape sits inside another shape with a gap under 32px. Example: an outer `rounded-2xl` (16px) with 8px of inner gap gets an inner `rounded-lg` (8px). If the result is 2 or less, do not round the inner shape.
- **Borders:** cards either have a full border on all sides or no border. Never apply a border to a single side of a card. No single sided accent lines on cards.
- **Icons:** Phosphor icons only, from `@phosphor-icons/react`. Do not add Material icons. Decorative icons are `aria-hidden`.
- **Accessibility:** body text ink on paper or white, and muted `#666666` only on light surfaces. Yellow is only a background or accent, never small text on white. Focus rings are 2px ink on light sections and 2px paper or yellow with a dark offset on dark sections. Minimum interactive target size is comfortable for touch; primary buttons follow the 8px by 12px padding rule.

### Motion system

- Base curve: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Layout and position transitions: 500ms. Hover color and opacity: 300ms. Scroll reveals: 700ms. Active press feedback: `scale(0.98)` or `translateY(1px)`.
- Animate only `transform` and `opacity`, except simple background or color shifts on hover. Never animate `top`, `left`, `width`, or `height`.
- Scroll reveals use one shared `IntersectionObserver` hook, reveal once on entry, rise 32px and fade in. Never attach work to an unthrottled scroll listener.
- Active navigation uses `IntersectionObserver`, not scroll handlers.
- Tagline reveal: each word starts at about 30% opacity and moves to full color as it crosses a trigger line, in reading order. Observe words individually or use one observer with a trigger root margin. Use the base curve. Under reduced motion, every word is fully visible immediately.
- `prefers-reduced-motion: reduce` disables transforms, smooth scrolling, staggers, skeleton motion, and word sequencing. Content is visible immediately.
- The build board may switch tabs with opacity and 8px translation. The native dialog opens without a scale bounce. Hover and focus cues remain clear without motion.

## 7. Technical architecture

**Stack:** existing React 19, TypeScript, and Vite. Add Tailwind CSS v4 with `@tailwindcss/vite`, `@phosphor-icons/react`, and `@fontsource-variable/manrope`. No animation library, router, state library, or backend.

### Planned files

```text
index.html                          metadata, JSON-LD, root
vite.config.ts                      add Tailwind Vite plugin
package.json                        dependencies and scripts
public/
  favicon.svg                       branded mark
  og-image.png                      1200 by 630 social card
  robots.txt                        crawl policy
  legal.css                         shared styles for static support pages
  privacy.html                      demo privacy notice
  terms.html                        demo terms and cancellation
  404.html                          branded not found page
src/
  main.tsx                          entry
  App.tsx                           page composition and dialog open state
  index.css                         tokens, named text styles, base styles, motion rules
  content/workshop.ts               typed source of all copy and demo facts
  lib/reserve.ts                    demo submission and future endpoint adapter
  hooks/
    useReveal.ts                    shared once only IntersectionObserver reveal
    useActiveSection.ts             active nav tracking
    useTaglineReveal.ts             per word tagline activation
  components/
    Nav.tsx  Hero.tsx  BuildBoard.tsx
    Gap.tsx  Audience.tsx  Outcomes.tsx  TaglineReveal.tsx
    HowItWorks.tsx  Schedule.tsx
    Proof.tsx  Pricing.tsx  Faq.tsx  FinalCta.tsx  Footer.tsx
    ReserveDialog.tsx
    ui/
      Button.tsx  SectionHeading.tsx  Reveal.tsx  Accordion.tsx  Field.tsx
```

### Architecture rules

- `src/content/workshop.ts` exports a typed `WorkshopContent` object and small typed helpers. Components receive content as props; no section hardcodes facts, dates, prices, quotes, or attendee names.
- `isDemo: true` drives dialog demo behavior and visible demo notes. `reserve.mode` is `"demo"` and `reserve.endpoint` is `null`.
- `src/lib/reserve.ts` exposes one async submit function. In demo mode it waits about 700ms and resolves with `{ ok: true, demo: true }` without calling `fetch`. The function includes a clear extension point for a real endpoint later.
- `App.tsx` owns the single reservation dialog state and passes an `onReserve` callback to all CTA locations. The dialog trigger element is remembered so focus returns correctly. Stage 3 may use a temporary callback until Stage 6 wires the dialog; the final page must have zero dead CTAs.
- Shared primitives in `src/components/ui` own button variants, named heading styles, reveal wrappers, accordion buttons, and form fields. Reuse them across sections instead of restyling from scratch.
- Hash links must target real ids with `scroll-margin-top` on sections so the floating nav does not cover headings. No link points to `#`.
- Remove the Vite starter demo content, `src/App.css` usage, and unused starter image assets. Keep only assets actually referenced.
- Avoid adding dependencies for solved problems. No icon packages beyond Phosphor, no font packages beyond Manrope, and no CSS frameworks beyond Tailwind.
- No backend, payment processing, email delivery, local storage, cookies, or analytics are added in any stage.

### Build and verification commands

- `npm install` after dependency changes
- `npm run build` for TypeScript and Vite production build
- `npm run lint` for ESLint
- `npm run preview` for production smoke checks
- Copy checks: scan visible strings in `src/content/workshop.ts` for hyphen characters, banned filler words, and placeholder braces. Scan JSX for `href="#"`.
- Keep command output filtered. Do not paste full lockfiles, bundle logs, or `node_modules` content into a model context.

## 8. SEO, structured data, legal pages, and assets

### Demo versus live mode

- **Demo build:** `<meta name="robots" content="noindex, nofollow">`. No `Event` or `Offer` JSON-LD. Keep the visible footer note "Demo build with sample workshop content." Keep the dialog demo notice. This prevents fictional dates and prices from being indexed as a real event.
- **Live switch, handled only after real facts are supplied:** replace every sample fact, change `isDemo` to `false`, remove the visible demo notes, switch robots to `index, follow`, add a canonical URL and `og:url`, and add `Event` and `Offer` JSON-LD generated from the real cohort data.
- **FAQPage JSON-LD** is allowed in demo because it mirrors the visible FAQ exactly. Only add `AggregateRating` or `Review` when real ratings exist.

### Metadata

- **Title:** `AI feature workshop: build and ship in one Saturday`
- **Meta description:** `A live, hands on workshop for product managers. Bring one workflow; leave with a working AI prototype, an evaluation plan, and a rollout path.`
- **Open Graph:** `og:type` website, `og:title`, `og:description`, `og:image` `/og-image.png`, `og:image:width` 1200, `og:image:height` 630, `og:image:alt` "Ship Saturday workshop poster with the headline Build and ship one AI feature in a single Saturday."
- **Twitter:** `summary_large_image` card with matching title, description, and image.
- **Other:** `lang="en"`, viewport, `theme-color` `#F7F2E6`, branded favicon at `/favicon.svg`. Omit canonical and `og:url` until a real deployment URL exists, then set both at release.
- **AEO:** FAQ answers start with the direct answer. Section headings match user questions. Keep "Who it is for," "What you leave with," and the agenda as clear lists.

### Assets and static pages

- **Favicon:** simple yellow rounded square with an ink mark or "S" monogram. Keep it legible at 16px.
- **OG image:** 1200 by 630 PNG on warm paper with the headline, yellow build board motif, and small demo label. Build it as a local HTML or SVG composition and rasterize with available local browser tooling. Do not use stock photography or external image URLs.
- **Privacy page:** static `public/privacy.html` with a clear demo template notice, what the demo collects (nothing is sent; the form stays in the browser), no cookies or analytics, self hosted font, and contact email. Links back to `/` and to terms.
- **Terms page:** static `public/terms.html` with a clear demo template notice, demo content disclosure, reservation and payment terms, sample cancellation policy, workshop change terms, and contact email. Links back to `/` and to privacy.
- **Shared styles:** `public/legal.css` uses the same palette, Manrope fallback stack, spacing, and focus states as the main page. Keep static pages lightweight and readable without JavaScript.
- **404 page:** `public/404.html` with the copy in section 4, consistent styling, and a working link back to `/`. Note in the README or deployment docs that the host should serve this file for unknown paths.
- **Robots:** `public/robots.txt` may allow crawling so social previews can fetch assets, while meta robots keeps the demo out of search indexes.

## 9. Model routing and token optimization

### Availability snapshot

Checked on 2026-12-23 with OpenCode v2.6.4. The only provider visible to this project is `opencode`, exposing ten free chat models. Input and output prices are currently $0 per million tokens, so token optimization here means smaller contexts, fewer steps, faster cycles, and staying inside each model's limits. Recheck availability with `opencode models` or `/models` at the start of each stage.

| Model reference | Variants | Context / output | Best fit in this plan |
|---|---|---|---|
| `opencode/deepseek-v4.1-flash-free` | `low`, `high`, `max` | 200k / 32k | Project setup, integration, hard fixes |
| `opencode/muse-ember-1.1-free` | `minimal`, `low`, `medium`, `high`, `xhigh`, `max` | 1,048,576 / 270k | Multi-section UI work, visual fallback |
| `opencode/subq-savant-1.4-free` | `low`, `high`, `max` | 4,194,304 / 4,194,304 | Reserve fallback for large cross-file review and debugging |
| `opencode/flint-v1.1-free` | none | 262k / 262k | Coding-model stage: primitives, nav, hero, build board |
| `opencode/hy4-flash-free` | `none`, `high` | 1,048,576 / 65k | Fast everyday agent work on conventional sections |
| `opencode/iceman-free` | none | 262k / 131k | Reserve only; opaque stealth model is not a primary choice |
| `opencode/nemotron-3.5-super-vl-free` | `none`, `minimal`, `low`, `medium`, `high`, `xhigh` | 1,048,576 / 131k | Screenshot and visual QA with image input |
| `opencode/mimo-v2.6-flash-free` | none | 200k / 32k | Multimodal coding agent for the focused dialog stage |
| `opencode/nemotron-3.5-lightning-free` | none | 262k / 262k | Fast agentic work: structured content and static deliverables |
| `opencode/big-pickle` | none | 200k context / 32k output | Independent deliberate final review |

### Stage assignments

| Stage | Primary model | Why this model | Fallback model |
|---|---|---|---|
| 1. Foundation and design system | `opencode/deepseek-v4.1-flash-free#high` | Improved project building and long horizon agent tasks fit config, tokens, and base CSS. High variant is enough; no need for `max`. | `opencode/muse-ember-1.1-free#low` |
| 2. Content model and sample data | `opencode/nemotron-3.5-lightning-free` | Copy is already decided. Fast, reliable agentic execution is enough for one typed content file. | `opencode/hy4-flash-free#none` |
| 3. Primitives, navigation, hero, build board | `opencode/flint-v1.1-free` | Coding focused MoE model tuned for harness work and tool calling. The stage is precise UI implementation against tokens. | `opencode/deepseek-v4.1-flash-free#high` |
| 4. Narrative, tagline, curriculum sections | `opencode/muse-ember-1.1-free#medium` | Efficient reasoning model for multi-section agent work. Medium reasoning balances typography and animation details without going to high or max. | `opencode/deepseek-v4.1-flash-free#high` |
| 5. Proof, pricing, FAQ, final CTA, footer | `opencode/hy4-flash-free#none` | Conventional cards, accordion, and footer. Low cost everyday work does not need deep reasoning. Keep thinking off for speed. | `opencode/muse-ember-1.1-free#low` |
| 6. Reservation dialog and CTA wiring | `opencode/mimo-v2.6-flash-free` | Focused coding agent work on state, validation, focus management, and loading states within a 200k context. | `opencode/deepseek-v4.1-flash-free#high` |
| 7. SEO, legal pages, 404, brand assets | `opencode/nemotron-3.5-lightning-free` | Mechanical metadata, static HTML, SVG, and link work in fast agentic steps. | `opencode/hy4-flash-free#none` |
| 8. Visual, responsive, interaction QA | `opencode/nemotron-3.5-super-vl-free#medium` | Vision language reasoning is required to inspect screenshots at multiple widths. Medium handles layout judgment; xhigh is unnecessary. | `opencode/muse-ember-1.1-free#medium` |
| 9. Final review and release gate | `opencode/big-pickle` | Deliberate multi-step analysis suits a fresh, independent audit of copy, accessibility, code, and requirements. 200k context covers the whole small repository. | `opencode/subq-savant-1.4-free#high` |

**Model labels:** each stage issue carries a `model:*` label for its primary model. The issue body records primary model, variant, fallback, and stage specific token notes. GitHub cannot assign a model as an assignee, so the label plus issue body is the assignment of record.

### Switching procedure

1. Open the stage issue and read its scope plus **only** the referenced sections of this plan.
2. Switch the session model with `/models`, or run a fresh session with `opencode run --model <provider/model#variant>`. Use the exact string from the table. For delegated work, pass that reference as the subagent `model`; do not rely on inheritance.
3. Do the stage, update the issue checklist, run the stage checks, and commit.
4. Start the next stage in a fresh session with the next model. Share only the new issue, the referenced plan sections, and a short note about files created by earlier stages. Do not carry the previous transcript.
5. If a model is unavailable, use its fallback. If the fallback fails, record the blocker on the issue instead of silently switching to a different model.

### Fallback triggers

Use the fallback when any of these happens:

- The primary model is missing from `/models` or errors twice on the same stage task.
- Two fix attempts on the same failing check still fail.
- The session approaches its context limit or repeats stale state.
- A stage unexpectedly needs broad cross-file debugging or full-repo review.

The handoff must include the issue number, exact failing command, a short error excerpt, changed file paths, and the relevant plan section. Do not paste the full previous chat.

### Token optimization rules

1. **One stage per session.** Commit at stage boundaries and start fresh with the next assigned model.
2. **Load only what the stage needs.** Read the issue and the referenced plan sections. Use `rg` to find symbols instead of loading whole files when a file is large. Never send the whole plan to every model.
3. **Match reasoning to complexity.** Use `#none` or low variants for transcription and straightforward section markup, medium for multi-section UI and visual QA, high only for integration, accessibility, or final review. Do not use `max` or `xhigh` unless a documented blocker requires it.
4. **Keep one source of truth for copy.** All strings live in `src/content/workshop.ts`. Components read from it. Never duplicate paragraphs across components or restate the plan in code comments.
5. **Use targeted edits.** Do not rewrite entire pages or files for one section. Follow the section order: hero, benefits, how it works, proof, FAQ, final CTA. Never rebuild the whole page on each iteration.
6. **Batch independent work.** Read several files in one turn, batch screenshot captures, and group related edits before running build or lint. Run build and lint at meaningful checkpoints, not after every small change.
7. **Keep tool output small.** Do not read `node_modules`, lockfiles, or full successful build logs. On failures, show only the error lines needed to fix the problem.
8. **Use the vision model only for visual evidence.** Stage 8 inspects screenshots at three widths and key interaction states. Earlier stages should not send screenshots to every coding model.
9. **Control context growth.** If context passes about 60% or the model starts repeating itself, save work, write a five line status on the issue, and continue in a fresh session with the same assigned model and a short summary.
10. **Limit parallelism to read-only work.** Do not run multiple agents editing shared files. Parallel read-only checks are fine when they save round trips.
11. **Keep verification proportional.** Each issue lists its own minimal done check. The full copy, accessibility, and visual matrix runs in stages 8 and 9, not in every stage.

## 10. Implementation stages

Each stage has a matching GitHub issue in milestone 1 with a checklist and acceptance criteria. Issues are ordered and link back to this document.

| Stage | Scope summary | Depends on | Primary model | Stage done check |
|---|---|---|---|---|
| 1 | Install Tailwind v4, Phosphor, and Manrope. Configure Vite. Replace starter CSS with tokens, named text styles, base rules, reduced motion, focus baseline. Scaffold a minimal semantic app shell. | None | `opencode/deepseek-v4.1-flash-free#high` | Build and lint pass; tokens and named styles exist; no page sections implemented |
| 2 | Create typed `src/content/workshop.ts` with all copy, demo facts, agenda, FAQ, proof, dialog strings, SEO strings. No UI. | Stage 1 workspace | `opencode/nemotron-3.5-lightning-free` | TypeScript passes; copy hygiene checks pass; every sample fact is in the content file |
| 3 | Build Button, SectionHeading, Reveal, useReveal, useActiveSection, Nav, Hero, and BuildBoard. Compose Nav and Hero in App. CTA may use a temporary callback until stage 6. | 1, 2 | `opencode/flint-v1.1-free` | Nav and mobile menu work; tabs work with keyboard; hero copy and CTA visible at 390px; build and lint pass |
| 4 | Build Gap, Audience, Outcomes, TaglineReveal, HowItWorks, and Schedule. Add them to App. | 1, 2, 3 | `opencode/muse-ember-1.1-free#medium` | Tagline activates word by word and respects reduced motion; anchors match nav links; no overflow at 390px |
| 5 | Build Proof, Pricing, Faq, FinalCta, Footer, and shared Accordion. Add them to App. CTAs call the shared reserve callback. | 2, 3 | `opencode/hy4-flash-free#none` | FAQ is keyboard accessible with correct ARIA; all anchor and legal links resolve; build and lint pass |
| 6 | Build ReserveDialog and `lib/reserve.ts`. Wire every Reserve a seat button. Implement validation, loading skeleton, demo success, reset, focus return, error copy hooks. | 3, 5 | `opencode/mimo-v2.6-flash-free` | Dialog works by keyboard, trap and return focus, validates inline, shows demo notice, sends no data |
| 7 | Add metadata, JSON-LD, OG image, favicon, robots.txt, privacy.html, terms.html, legal.css, and 404.html. Remove unused starter assets. | 2, 5, 6 | `opencode/nemotron-3.5-lightning-free` | Meta tags correct; noindex in demo; FAQ schema matches; legal and 404 pages work; OG image is 1200 by 630 |
| 8 | Run app, capture and inspect screenshots at 390, 768, and 1440 widths for key states. Check overflow, focus, clipping, motion, dialog, tabs, FAQ, and menu. Apply targeted fixes. | 3 to 7 | `opencode/nemotron-3.5-super-vl-free#medium` | QA matrix passes; fixes committed; build and lint pass |
| 9 | Fresh independent audit of repository against this plan. Verify copy, accessibility, design rules, metadata, demo safeguards, links, and build. Make minimal fixes. | 8 | `opencode/big-pickle` | No open critical or high findings; release gate checklist complete |

## 11. QA matrix and acceptance criteria

Run the full matrix in stages 8 and 9. Earlier stages run only their own done checks.

### Viewports

| Width | Height | Focus |
|---|---|---|
| 390 | 844 | No horizontal overflow, primary CTA visible in the first screen, mobile menu works, type never clips, cards stack cleanly, dialog fits and scrolls internally if needed |
| 768 | 1024 | Intermediate layouts hold, two column cards do not squeeze, nav switches cleanly at its breakpoint |
| 1440 | 900 | Hero composition feels balanced, max width caps hold, background bands span full width without overflow |

### Functional checks

- [ ] Skip link appears on focus and moves to `#main-content`.
- [ ] All four nav links scroll to the right sections and the active link updates with `aria-current="location"`.
- [ ] Mobile menu opens full screen, traps attention appropriately, closes on Escape, toggle, and link click, and returns focus to the toggle.
- [ ] Build board tabs switch with mouse and keyboard: Arrow Left, Arrow Right, Home, and End. State attributes match the active tab and panel.
- [ ] Tagline words activate individually while scrolling, once, in reading order.
- [ ] Every FAQ item opens and closes with mouse, Enter, and Space. `aria-expanded` matches the visible content.
- [ ] Every **Reserve a seat** button opens the same dialog and focus returns to the exact trigger on close.
- [ ] Empty submit shows three specific inline messages. Invalid email shows the email format message. Fixing a field clears its error on revalidation.
- [ ] Valid submit shows the loading skeleton for about 700ms, then the success panel with the demo notice. No network request is made. Closing and reopening shows a fresh form.
- [ ] Escape closes the dialog. Focus stays inside while open. Leaving the dialog open does not allow background scroll.
- [ ] Schedule anchors, footer quick links, privacy, terms, and 404 return link all resolve. No anchor uses `href="#"`.
- [ ] No console errors or React warnings on load or during the flows above.

### Accessibility and motion checks

- [ ] One H1, logical heading order, landmarks for header, nav, main, section, footer, and labelled sections.
- [ ] Visible focus ring on every interactive element in light and dark sections.
- [ ] Decorative icons are hidden from assistive tech; every meaningful visual has text or an accessible label.
- [ ] Form inputs have persistent labels, not placeholder only labels. Errors use `aria-invalid` and are linked with `aria-describedby`. Error text is not conveyed by color alone.
- [ ] Contrast passes for ink on paper, ink on yellow, muted on light surfaces, paper on night, and yellow on night.
- [ ] With `prefers-reduced-motion: reduce`, content is visible immediately, smooth scrolling is off, staggers and skeleton motion stop, and the tagline is fully colored without sequencing.
- [ ] Zoom at 200% does not clip text or hide the primary action.

### Visual system checks

- [ ] Manrope only; weights 400, 500, and 600 only; no italics.
- [ ] Every text node uses a named text style utility. No arbitrary font sizes or line heights.
- [ ] Spacing uses only the approved steps. No disallowed Tailwind steps or arbitrary spacing.
- [ ] Radii use only Tailwind radius values and follow the nested radius formula.
- [ ] Cards have full borders or no borders. No single sided card borders.
- [ ] Backgrounds are flat. The only gradients are hero heading text and dark section heading text.
- [ ] Hero headline and subheadline are each capped at 680px and break at meaningful points.
- [ ] Icons are Phosphor only.
- [ ] No stock robot illustration, fake logo strip, or fabricated ratings.
- [ ] Animations use the base curve and only transform or opacity. No unthrottled scroll listeners.

### Copy checks

- [ ] No hyphen characters inside visible strings in `src/content/workshop.ts` or JSX copy.
- [ ] No banned filler words: revolutionize, supercharge, cutting edge, effortless, transform your workflow, take it to the next level, harness the power, world class.
- [ ] Headings and buttons use sentence case. System messages are calm and specific, with no exclamation marks.
- [ ] No orphaned single word lines on key headings, buttons, and cards at the tested widths.
- [ ] All dates, times, price, seats, tools, policy text, names, and quotes match section 4 and section 5.
- [ ] No leftover placeholder braces or lorem ipsum.
- [ ] Sample builds, quotes, and instructor content are clearly marked as demo in the content file; footer and dialog demo notices are visible.

### Technical and launch readiness checks

- [ ] `npm run build` passes with no TypeScript errors.
- [ ] `npm run lint` passes with no errors.
- [ ] No unused Vite starter code, styles, or images remain. Lockfile only changes for intended dependencies.
- [ ] `index.html` has title, meta description, favicon, Open Graph tags, Twitter tags, theme color, and `noindex, nofollow` in demo.
- [ ] `public/og-image.png` exists, is 1200 by 630, and shows the headline clearly.
- [ ] FAQPage JSON-LD parses and contains exactly the visible FAQ questions and answers. No Event or Offer JSON-LD in demo.
- [ ] Privacy, terms, and 404 pages exist, match the brand, include back links, and every link resolves.
- [ ] No secrets, analytics scripts, or external tracking are introduced.
- [ ] `git diff --check` passes and no unrelated files are changed in a stage commit.

## 12. Risks, release switch, and follow ups

### Risks and mitigations

- **Free model availability can change.** Several models are marked free for a limited time. Recheck `/models` at each stage and use the listed fallback if a model disappears. Do not add a paid provider without approval.
- **Beta model status.** SubQ Savant 1.4 is marked beta and is used only as stage 9 fallback. Big Pickle is primary for final review.
- **Context and token growth.** The full plan is not repeated in every session. Each issue points to relevant sections only. Visual QA happens once in stage 8 with batched screenshots.
- **Demo details could look real.** Sample pricing and dates stay in one flagged content file, the page is `noindex`, and the footer and dialog state that the build is a demo. No Event or Offer schema is emitted.
- **Fictional proof could be misused.** Names, companies, quotes, and cohort count are demo facts only. They must be replaced before launch. No real photos are paired with fictional people.
- **No real form backend.** The dialog intentionally does not send or store data. A live launch needs an endpoint, spam protection, delivery confirmation, and a privacy review before switching the submit implementation.
- **Static hosting for 404 and static pages.** Verify how the chosen host serves `404.html` and paths like `/privacy.html`. Add host configuration only at deployment time, outside this demo scope.
- **Open Graph image generation.** If local rasterization is unavailable, the stage 7 owner must document the blocker and still deliver a 1200 by 630 PNG using available local tooling. Do not ship an SVG as `og:image`.

### Before a real launch

1. Replace brand name, instructor details, proof, builds, price, dates, seats, tools, contact email, and policies with real values. Set `isDemo` to `false`.
2. Remove the visible demo notes and testimonial or build labels that call content sample content.
3. Remove `noindex, nofollow`; add canonical and `og:url`; add real `Event` and `Offer` JSON-LD; keep FAQPage only if the FAQ stays visible.
4. Add a real reservation endpoint or checkout link, a real contact email, legal review of privacy and terms, and cookie consent if analytics or embeds are added.
5. Add deployment configuration for the custom 404 and verify preview images on social platforms.
6. Re-run stages 8 and 9 after any content or metadata switch.

## 13. References

- Design system and landing page rules: [.agents/skills/landing-page-design/SKILL.md](../.agents/skills/landing-page-design/SKILL.md)
- OpenCode models documentation: <https://opencode.ai/docs/models/>
- OpenCode agents documentation: <https://opencode.ai/docs/agents/>
- Model metadata snapshot: OpenCode `opencode` provider catalog as checked on 2026-12-23
- Stage tracking: GitHub milestone [AI Feature Workshop landing page](https://github.com/IbrahimShaheen103/landPageWithAI/milestone/1)

