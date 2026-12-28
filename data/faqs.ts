import type { FAQ } from "@/types";

// The office address and email come from Site Settings, so these answers follow admin edits.
export function homepageFAQs({ address, email }: { address: string; email: string }): FAQ[] {
  return [
    {
      question: "What services does Design Hub offer in Peshawar?",
      answer:
        "We are a full-service branding, printing, signage and digital marketing agency. Specialisms include logo and identity design, graphic design, offset and large-format printing, flex banners, 3D and acrylic signage, vehicle branding, and Facebook / Instagram advertising. One studio, every touchpoint.",
    },
    {
      question: "Where is Design Hub located?",
      answer:
        `Our office is at ${address}. We work with clients across the city — Saddar, Hayatabad, Phase 5, Ring Road, Hayatabad Industrial Estate — and across Khyber Pakhtunkhwa. Country-wide delivery is available for printing.`,
    },
    {
      question: "How do I get a quote?",
      answer:
        `Use the Get a Quote form on this site, send a WhatsApp message to our team, or email ${email} with a one-line description of your project. Most quotes come back inside one working day.`,
    },
    {
      question: "What does a typical project cost?",
      answer:
        "Pricing is published in each service's FAQ section as a guide. Logo kits start around PKR 25,000, full identity systems run higher, and printing is quoted by quantity, paper stock and finish. We never start work without a written, fixed quote.",
    },
    {
      question: "Do you work with businesses outside Peshawar?",
      answer:
        "Yes. While our office is in Peshawar, we serve clients across KP and country-wide via courier and remote project management. Site visits are free for signage projects within Peshawar; outside the city we cost the visit separately.",
    },
    {
      question: "How fast can you turn around urgent work?",
      answer:
        "Standard banners can be printed and finished the same day if briefed before noon. Logo design takes 7 to 14 days, brand identity 6 to 10 weeks, signage installations 2 to 4 weeks. Rush slots are available — call us and we will be honest about what is possible.",
    },
  ];
}

export const whyChooseUs = [
  {
    title: "Design + production under one roof",
    description:
      "Identity, brochures, signage, vehicle wraps and ads — handled by one studio. Fewer vendors, fewer handoffs, more accountability.",
  },
  {
    title: "Local market context",
    description:
      "Serving Peshawar since 2013, we design for businesses in retail, food, real estate, education and healthcare. We know what works on University Road and what does not.",
  },
  {
    title: "Print-tested artwork",
    description:
      "Every file passes through our pre-flight checklist before it reaches a press, vinyl printer or signage CNC. Re-print rate stays in the low single digits.",
  },
  {
    title: "Fixed quotes, transparent pricing",
    description:
      "No \"final cost when ready\" surprises. Every project starts with a written, fixed quote and a clear scope.",
  },
  {
    title: "Senior designers on every project",
    description:
      "You will not be handed off to a junior after the kickoff call. The senior who scoped your project owns delivery.",
  },
  {
    title: "On-time delivery, every time",
    description:
      "Our internal SLA is to either deliver on the agreed date or proactively flag a delay 48 hours in advance. We track it; you can audit it.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Brief",
    description:
      "Quick discovery call or WhatsApp conversation to capture scope, audience, deadline and budget. A written brief is produced and signed off.",
  },
  {
    number: "02",
    title: "Concept",
    description:
      "Direction-setting work — sketches, moodboards, layouts or campaign outlines — for your sign-off before full production starts.",
  },
  {
    number: "03",
    title: "Production",
    description:
      "Final design, printing, fabrication, ad build or video shoot. Senior review on every deliverable before it reaches you.",
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "Installation, handover, file delivery or campaign launch — followed by a written wrap-up of what was delivered and what is next.",
  },
];
