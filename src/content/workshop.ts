// Typed source of truth for the Ship Saturday demo landing page.

// === Type definitions ===

export interface Headline {
  lead: string
  rest: string
}

export interface GapCard {
  title: string
  items: string[]
}

export interface OutcomeCard {
  title: string
  body: string
}

export interface AgendaRow {
  time: string
  block: string
  output: string
  isBreak?: boolean
}

export interface BuildItem {
  title: string
  description: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface BuildBoardBriefField {
  label: string
  value: string
}

export interface BuildBoardTheme {
  title: string
  tickets: string
  owner: string
}

export interface BuildBoardCheck {
  label: string
  passed: boolean
  status: string
}

export interface BuildBoardTab {
  id: 'brief' | 'prototype' | 'evaluate'
  label: string
  panelLabel: string
}

export interface SEOData {
  title: string
  metaDescription: string
  ogTitle: string
  ogDescription: string
  ogImagePath: string
  ogImageWidth: number
  ogImageHeight: number
  ogImageAlt: string
  twitterCard: string
  themeColor: string
  robots: string
  lang: string
  faqPageData: Array<{ question: string; answer: string }>
}

// === Brand and Hero ===

export const wordmark = 'Ship Saturday'

export const eyebrow = 'Live online workshop · Next cohort: Saturday, February 13, 2027'

export const headline: Headline = {
  lead: 'Build and ship one AI feature',
  rest: 'in a single Saturday.',
}

export const subheadline: string =
  'A hands on workshop for product managers who can write a clear spec but have never shipped with an API. Bring one real workflow; leave with a working prototype, an evaluation plan, and a rollout path.'

export const primaryCTA = 'Reserve a seat'

export const microcopy = '$197 · 18 seats · Full refund up to 7 days before the workshop'

export const proofQuote = 'I came in with a messy support triage idea and left with a demo my engineering lead asked to keep.'

export const proofAuthor = 'Priya Raman'

export const proofRoleCompany = 'Senior Product Manager at Halden Logistics'

// === The Gap ===

export const gapHeading = 'Most AI workshops end with notes. This one ends with a demo.'

export const gapBody = 'You do not need another tour of the model landscape. You need one Saturday of guided building, a demo you can open, and a clear answer on what shipping it would take.'

export const gapCards: GapCard[] = [
  {
    title: 'A typical AI workshop',
    items: ['A broad survey of tools', 'Sample prompts you will forget', 'A certificate and a list of ideas', 'No clear next step'],
  },
  {
    title: 'Your Saturday here',
    items: ['One workflow you actually own', 'A prototype built during guided sessions', 'An evaluation plan and a cost estimate', 'A rollout brief your team can review'],
  },
]

// === Who it is for ===

export const audienceHeading = 'Built for the person who owns the workflow.'

export const builtFor = [
  'Product managers who can describe a workflow and want to test a build without waiting for engineering capacity.',
  'Founders and operators who keep a manual process in their head and want a prototype to show.',
  'Designers and consultants who need to move from a concept to something a client or team can click.',
]

export const notBuiltFor = [
  'ML engineers looking for model training or infrastructure depth.',
  'Teams who want a strategy deck without building anything.',
  'Anyone who cannot bring one real workflow and a couple of example inputs.',
]

// === What you leave with ===

export const outcomesHeading = 'Leave with work you can show.'

export const outcomesIntro = 'Four deliverables, all built around the workflow you bring.'

export const outcomeCards: OutcomeCard[] = [
  {
    title: 'A working prototype you can click through.',
    body:
      'Build one feature on a real workflow, with an interface and a demo you can open in the room.',
  },
  {
    title: 'A build brief your engineers can review.',
    body:
      'Scope, inputs, outputs, model choice, guardrails, and open questions, written clearly enough to hand over.',
  },
  {
    title: 'An evaluation plan you can run.',
    body:
      'Real test cases, pass criteria, and the failure modes to watch before launch.',
  },
  {
    title: 'A rollout path with a cost estimate.',
    body:
      'Estimate cost per run, name the manual steps, and choose the first measures that show whether the feature works.',
  },
]

// === Tagline reveal ===

export const taglineLine1 = 'Bring one real workflow.'

export const taglineLine2 = 'Leave with a working prototype and a plan to ship it.'

// === How it works ===

export const worksHeading = 'Three steps from workflow to working prototype.'

export const step1Title = 'Bring one real workflow.'

export const step1Body = 'Before Saturday, choose a workflow you own, gather two or three example inputs, and describe what a good result looks like. We send a one page prep sheet.'

export const step2Title = 'Build it live.'

export const step2Body = 'Guided sessions take you from a scoped feature to a working path to a simple interface. No coding required.'

export const step3Title = 'Plan the ship.'

export const step3Body = 'Test the prototype against real examples, list its failure modes, estimate running cost, and write the rollout plan your team can review.'

// === Schedule ===

export const scheduleEyebrow = 'Sample agenda · 9:00 am to 5:30 pm Eastern'

export const scheduleHeading = 'A Saturday, hour by hour.'

export const scheduleIntro = 'Every block ends with something you can use in the next one. Breaks and lunch are built in.'

export const agendaRows: AgendaRow[] = [
  { time: '9:00 am', block: 'Scope the smallest useful feature', output: 'One sentence spec' },
  { time: '9:30 am', block: 'Write the build brief', output: 'Inputs, outputs, guardrails' },
  { time: '10:30 am', block: 'Break', output: '', isBreak: true },
  { time: '10:45 am', block: 'Build the first working path', output: 'An end to end prototype' },
  { time: '12:15 pm', block: 'Lunch', output: '', isBreak: true },
  { time: '1:00 pm', block: 'Add tools, data, and guardrails', output: 'Reliable behavior on real examples' },
  { time: '2:30 pm', block: 'Break', output: '', isBreak: true },
  { time: '2:45 pm', block: 'Build the interface and demo', output: 'Something you can show' },
  { time: '4:00 pm', block: 'Evaluate and plan the rollout', output: 'Test set, failure list, cost estimate' },
  { time: '5:00 pm', block: 'Demos and close', output: 'Feedback and next step' },
]

// === Proof and instructor ===

export const proofHeading = 'Built in the room, not just described in a slide.'

export const instructorName = 'Maya Okafor'

export const instructorRole = 'Product lead turned facilitator'

export const instructorBio =
  'Maya Okafor is a product lead turned facilitator who has shipped internal AI tools for support and operations teams. She has run this workshop for 17 cohorts.'

export const sampleBuildsHeading = 'Sample builds from the room'

export const sampleBuildsNote = 'Demo examples of what one workflow can become in a day.'

export const sampleBuilds: BuildItem[] = [
  {
    title: 'Support reply drafter',
    description:
      'Drafts a first response from the account history and flags anything that needs a human check.',
  },
  {
    title: 'Research note to ticket',
    description:
      'Turns an interview note into a scoped ticket with open questions and a suggested owner.',
  },
  {
    title: 'Renewal risk brief',
    description:
      'Summarizes usage changes and open support issues before a customer call.',
  },
]

export const testimonial1 = {
  quote:
    'I came in with a messy support triage idea and left with a demo my engineering lead asked to keep.',
  name: 'Priya Raman',
  roleCompany: 'Senior Product Manager at Halden Logistics',
}

export const testimonial2 = {
  quote:
    'The evaluation clinic was worth the day on its own. We finally had a clear way to explain where the model fails without hand waving.',
  name: 'Tomás Becker',
  roleCompany: 'Product Owner at Fieldnote Health',
}

export const testimonial3 = {
  quote:
    'No slides about the future of work. We built, tested, and left with a plan I could put in front of my VP on Monday.',
  name: 'Erin Whitfield',
  roleCompany: 'Founder at Tidewater Research',
}

// === Pricing ===

export const pricingEyebrow = 'Next cohort'

export const pricingHeading = 'Reserve a seat for Saturday, February 13.'

export const price = '$197'

export const date = 'Saturday, February 13, 2027'

export const time = '9:00 am to 5:30 pm Eastern'

export const format = 'Live online'

export const seats = '18 total'

export const includedHeading = 'Your seat includes'

export const includedItems = [
  'The live Saturday workshop',
  '90 days of replay access',
  'Prompt library',
  'Build brief template',
  'Evaluation sheet',
]

export const cancellationHeading = 'Cancellation'

export const cancellationCopy =
  'Full refund up to 7 days before the workshop. After that, transfer your seat to a colleague or apply the fee to the next cohort.'

export const pricingCTA = 'Reserve a seat'

// === FAQ ===

export const faqEyebrow = 'FAQ'

export const faqHeading = 'Questions before you reserve.'

export const faq = [
  {
    question: 'Do I need to know how to code?',
    answer:
      'No. You will build inside a guided AI builder and use ready templates. If you do code, optional stretch tasks are available.',
  },
  {
    question: 'What will I leave with?',
    answer:
      'A working prototype of one AI feature, a build brief, an evaluation checklist, a cost estimate, and a rollout plan you can review with your team.',
  },
  {
    question: 'What should I bring?',
    answer:
      'One workflow you own, two or three real examples of the inputs it handles, and a laptop. We send a one page prep sheet the week before.',
  },
  {
    question: 'Which tools will we use?',
    answer:
      'We use ChatGPT, Claude, and Cursor. Every prompt, template, and recording is yours to keep.',
  },
  {
    question: 'Can I attend if I cannot make the live date?',
    answer:
      'Every session is recorded, and you keep access for 90 days. We recommend joining live for the morning and the evaluation clinic.',
  },
  {
    question: 'How big is the cohort?',
    answer:
      'Seats are capped at 18 so there is review time for every build.',
  },
  {
    question: 'How much does the workshop cost?',
    answer:
      'A seat is $197. It includes the live Saturday, replay access, and every template used in the room.',
  },
  {
    question: 'Can I ship this to production on Monday?',
    answer:
      'Not without an engineering review. You leave with a working prototype and a build brief your engineers can act on, plus the tests and questions that matter before launch.',
  },
  {
    question: 'What if I do not have a feature idea yet?',
    answer:
      'Bring a workflow that slows your team down, such as turning research notes into tickets or answering repeat customer questions. You will scope it in the first session.',
  },
  {
    question: 'What if my feature does not work by the end of the day?',
    answer:
      'You will leave with either a working prototype or a clear, documented blocker and the next step. The evaluation clinic is there to catch problems early.',
  },
  {
    question: 'What is the cancellation policy?',
    answer:
      'Full refund up to 7 days before the workshop. After that, you can transfer your seat to a colleague or apply the fee to the next cohort.',
  },
]

// === Final CTA ===

export const finalCTAEyebrow = 'One workflow. One Saturday. Something you can show on Monday.'

export const finalCTAHeading = 'Build and ship one AI feature in a single Saturday.'

export const finalCTALabel = 'Reserve a seat'

export const finalCTAMicrocopy =
  '$197 · 18 seats · Full refund up to 7 days before the workshop'

export const supportLine =
  'Next cohort: Saturday, February 13, 2027 · 9:00 am to 5:30 pm Eastern'

// === Footer ===

export const footerDescription = 'A live online workshop for product managers who want to ship with AI.'

export const footerLinks = [
  { label: 'What you build', href: '#outcomes' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Who it is for', href: '#who-it-is-for' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Privacy', href: '/privacy.html' },
  { label: 'Terms', href: '/terms.html' },
]

export const footerContact = 'hello@shipSaturday.example (demo address)'

export const demoNote = 'Demo build with sample workshop content.'

export const copyright = '© 2026 Ship Saturday'

// === 404 ===

export const page404Heading = 'This page is not on the schedule.'

export const page404Body = 'The link may be old or mistyped. The workshop page is one click away.'

export const page404CTALabel = 'Back to the workshop'

export const page404CTAHref = '/'

// === Reservation dialog ===

export const dialogAccessibleName = 'Reserve a seat for the AI feature workshop'

export const dialogTitle = 'Reserve a seat'

export const dialogIntro = 'Tell us where to send your seat confirmation and one workflow you might bring.'

export const fieldFullName = {
  label: 'Full name',
  placeholder: 'Your full name',
  autocomplete: 'name',
  required: true,
}

export const fieldWorkEmail = {
  label: 'Work email',
  placeholder: 'your.email@company.com',
  autocomplete: 'email',
  inputmode: 'email',
  required: true,
}

export const fieldWorkflow = {
  label: 'What workflow do you want to bring?',
  helper: 'A sentence is enough. You can refine it before Saturday.',
  required: false,
}

export type ConsentLink = {
  prefix: string
  linkLabel: string
  suffix: string
}

export const consentLink = {
  prefix: 'I agree to receive workshop details and have read the ',
  linkLabel: 'privacy notice',
  suffix: '.',
}

export const consentRequired = true

export type SubmitLabel = {
  label: string
  submitting: string
}

export const submitLabel = {
  label: 'Request my seat',
  submitting: 'Sending request',
}

export type LoadingState = {
  accessibleLabel: string
}

export const loadingState = {
  accessibleLabel: 'Sending request',
}

// Validation messages (sentence case, no exclamation marks)
export type ValidationMessages = {
  name: string
  emailEmpty: string
  emailInvalid: string
  consent: string
}

export const validationMessages: ValidationMessages = {
  name: 'Enter your name.',
  emailEmpty: 'Enter your email address.',
  emailInvalid: 'Enter a valid email address.',
  consent: 'Confirm you agree to receive workshop details.',
}

// Success content - body does NOT contain {email} literal braces
export type SuccessContent = {
  heading: string
  body: string
  button: string
}

export const successContent: SuccessContent = {
  heading: 'Seat request received.',
  body:
    'Demo form. No request was sent and no seat is held. In a live build, the next step would arrive at',
  button: 'Close',
}

// Error banner for future live endpoint
export const errorBanner =
  'We could not send your request. Check your connection and try again, or email hello@shipSaturday.example.'

// Demo note shown inside the dialog before submission
export const dialogDemoNote = 'Demo form. Nothing is sent and no seat is held.'

// === Hero build board ===

export const buildBoard: {
  label: string
  tabsLabel: string
  tabs: BuildBoardTab[]
  brief: { fields: BuildBoardBriefField[] }
  prototype: { panelTitle: string; themes: BuildBoardTheme[]; footer: string }
  evaluate: { summary: string; checks: BuildBoardCheck[]; caption: string }
} = {
  label: 'Saturday build board',
  tabsLabel: 'Build board stages',
  tabs: [
    { id: 'brief', label: 'Brief', panelLabel: 'Build brief' },
    { id: 'prototype', label: 'Prototype', panelLabel: 'Prototype preview' },
    { id: 'evaluate', label: 'Evaluate', panelLabel: 'Evaluation results' },
  ],
  brief: {
    fields: [
      { label: 'Workflow', value: 'Weekly support insight brief.' },
      { label: 'Input', value: 'Last 7 days of support tickets and saved replies.' },
      {
        label: 'Output',
        value: 'Top five themes, each with a quote and a suggested owner.',
      },
      {
        label: 'Guardrails',
        value: 'No customer names. Every theme cites at least two tickets.',
      },
      {
        label: 'Smallest useful version',
        value: 'A one page brief a product lead can scan in two minutes.',
      },
    ],
  },
  prototype: {
    panelTitle: 'Weekly support brief',
    themes: [
      {
        title: 'Billing exports fail on CSV upload',
        tickets: '23 tickets',
        owner: 'Billing team',
      },
      {
        title: 'SSO setup blocked by a missing admin step',
        tickets: '11 tickets',
        owner: 'Onboarding',
      },
      {
        title: 'Saved replies do not include the latest refund window',
        tickets: '7 tickets',
        owner: 'Support enablement',
      },
    ],
    footer: 'Generated from 168 tickets · Demo data.',
  },
  evaluate: {
    summary: '11 of 12 cases passed.',
    checks: [
      {
        label: 'Finds the top theme without a prompt nudge',
        passed: true,
        status: 'Pass',
      },
      {
        label: 'Cites at least two tickets for every theme',
        passed: true,
        status: 'Pass',
      },
      {
        label: 'Leaves customer names out of the brief',
        passed: true,
        status: 'Pass',
      },
      {
        label: 'Keeps a minor theme from crowding out a bigger one',
        passed: false,
        status: 'Needs a guardrail',
      },
    ],
    caption: 'Each failure becomes a rollout task, not a surprise.',
  },
}

// === Shared interface labels ===

export const interfaceLabels = {
  skipLink: 'Skip to main content',
  primaryNav: 'Primary navigation',
  mobileNav: 'Mobile navigation',
  footerNav: 'Footer navigation',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  primaryCtaGroup: 'Reservation',
}

// === SEO ===

export const seo: SEOData = {
  title: 'AI feature workshop: build and ship in one Saturday',
  metaDescription:
    'A live, hands on workshop for product managers. Bring one workflow; leave with a working AI prototype, an evaluation plan, and a rollout path.',
  ogTitle: 'AI feature workshop: build and ship in one Saturday',
  ogDescription:
    'A live, hands on workshop for product managers. Bring one workflow; leave with a working AI prototype, an evaluation plan, and a rollout path.',
  ogImagePath: '/og-image.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt:
    'Ship Saturday workshop poster with the headline Build and ship one AI feature in a single Saturday.',
  twitterCard: 'summary_large_image',
  themeColor: '#F7F2E6',
  robots: 'noindex, nofollow',
  lang: 'en',
  faqPageData: faq.map(({ question, answer }) => ({ question, answer })),
}

// === Workshop content object (single source of truth) ===

export const workshopContent = {
  // Brand and hero
  wordmark,
  eyebrow,
  headline,
  subheadline,
  primaryCTA,
  microcopy,
  heroProof: {
    quote: proofQuote,
    author: proofAuthor,
    roleCompany: proofRoleCompany,
  },
  buildBoard,
  interfaceLabels,

  // The gap
  gap: {
    heading: gapHeading,
    body: gapBody,
    cards: gapCards,
  },

  // Who it is for
  audience: {
    heading: audienceHeading,
    builtForLabel: 'Built for',
    notBuiltForLabel: 'Not built for',
    builtFor,
    notBuiltFor,
  },

  // What you leave with
  outcomes: {
    heading: outcomesHeading,
    intro: outcomesIntro,
    cards: outcomeCards,
  },

  // Tagline reveal
  tagline: [taglineLine1, taglineLine2],

  // How it works
  howItWorks: {
    heading: worksHeading,
    steps: [
      { title: step1Title, body: step1Body },
      { title: step2Title, body: step2Body },
      { title: step3Title, body: step3Body },
    ],
  },

  // Schedule
  schedule: {
    eyebrow: scheduleEyebrow,
    heading: scheduleHeading,
    intro: scheduleIntro,
    labels: {
      time: 'Time',
      block: 'Block',
      output: 'Output',
    },
    agenda: agendaRows,
  },

  // Proof and instructor
  proofSection: {
    heading: proofHeading,
    instructor: {
      name: instructorName,
      role: instructorRole,
      bio: instructorBio,
    },
    sampleBuilds: {
      heading: sampleBuildsHeading,
      note: sampleBuildsNote,
      builds: sampleBuilds,
    },
    testimonials: [testimonial1, testimonial2, testimonial3],
  },

  // Pricing
  pricing: {
    eyebrow: pricingEyebrow,
    heading: pricingHeading,
    price,
    date,
    time: time,
    format,
    seats,
    labels: {
      date: 'Date',
      time: 'Time',
      format: 'Format',
      seats: 'Seats',
    },
    included: {
      heading: includedHeading,
      items: includedItems,
    },
    cancellation: {
      heading: cancellationHeading,
      copy: cancellationCopy,
    },
    cta: pricingCTA,
  },

  // FAQ
  faqSection: {
    eyebrow: faqEyebrow,
    heading: faqHeading,
    items: faq,
  },

  // Final CTA
  finalCTA: {
    eyebrow: finalCTAEyebrow,
    heading: finalCTAHeading,
    cta: finalCTALabel,
    microcopy: finalCTAMicrocopy,
    supportLine,
  },

  // Footer
  footer: {
    description: footerDescription,
    quickLinks: footerLinks,
    contact: footerContact,
    demoNote,
    copyright,
  },

  // 404
  page404: {
    heading: page404Heading,
    body: page404Body,
    cta: {
      label: page404CTALabel,
      href: page404CTAHref,
    },
  },

  // Reservation dialog
  reservationDialog: {
    accessibleName: dialogAccessibleName,
    title: dialogTitle,
    intro: dialogIntro,
    closeLabel: 'Close reservation dialog',
    fields: {
      fullName: fieldFullName,
      workEmail: fieldWorkEmail,
      workflow: fieldWorkflow,
    },
    consent: {
      prefix: consentLink.prefix,
      linkLabel: consentLink.linkLabel,
      suffix: consentLink.suffix,
      required: consentRequired,
    },
    submit: {
      label: submitLabel.label,
      submitting: submitLabel.submitting,
    },
    loading: {
      accessibleLabel: loadingState.accessibleLabel,
    },
    validation: {
      name: validationMessages.name,
      emailEmpty: validationMessages.emailEmpty,
      emailInvalid: validationMessages.emailInvalid,
      consent: validationMessages.consent,
    },
    success: {
      heading: successContent.heading,
      body: successContent.body,
      button: successContent.button,
    },
    error: errorBanner,
    demoNote: dialogDemoNote,
  },

  // Facts/config
  isDemo: true,
  workshopName: 'Ship Saturday',
  nextCohort: 'Saturday, February 13, 2027, 9:00 am to 5:30 pm Eastern',
  price: '$197',
  seats: 18,
  tools: ['ChatGPT', 'Claude', 'Cursor'],
  replayAccess: '90 days',
  instructor: {
    name: 'Maya Okafor',
    role: 'Product lead turned facilitator',
    cohortsTaught: 17,
  },
  contactEmail: 'hello@shipSaturday.example',
  reserve: {
    mode: 'demo' as 'demo' | 'live',
    endpoint: null as string | null,
  },
  cancellationRiskMicrocopy:
    'Full refund up to 7 days before the workshop. After that, transfer the seat to a colleague or apply the fee to the next cohort.',
  includedItemsDetail: [
    'live Saturday workshop',
    '90 days of replay access',
    'prompt library',
    'build brief template',
    'evaluation sheet',
  ],
  sampleProof: {
    instructor: 'Maya Okafor',
    builds: sampleBuilds,
    testimonials: [testimonial1, testimonial2, testimonial3],
  },
}

