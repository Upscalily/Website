export const site = {
  name: "Upscalily",
  url: "https://upscalily.in",
  email: "soham@upscalily.in",
  description:
    "Upscalily designs new websites and redesigns outdated ones for therapists, counsellors, psychologists and private practitioners.",
  tagline: "Websites for therapists, counsellors & private practitioners.",
};

export const web3FormsAccessKey = "2502115b-5aca-4626-bad1-b59b671d5664";

export const navLinks = [
  { href: "/#offers", label: "Offers" },
  { href: "/#process", label: "Process" },
  { href: "/#work", label: "Work" },
  { href: "/#faq", label: "FAQ" },
];

export type Offer = {
  id: string;
  eyebrow: string;
  name: string;
  price: string;
  forWhom: string;
  description: string;
  features: string[];
  cta: string;
};

export const offers: Offer[] = [
  {
    id: "new-website",
    eyebrow: "No website yet",
    name: "New website",
    price: "$500",
    forWhom: "For practitioners starting from scratch.",
    description:
      "A complete, custom website built around your practice — designed, built and ready to launch.",
    features: [
      "Up to 7 pages",
      "Custom website design",
      "Mobile optimization",
      "Contact & booking forms",
      "Hosting set up for you",
      "Logo & branding support where needed",
      "3–5 working day delivery",
    ],
    cta: "Start a new website",
  },
  {
    id: "redesign",
    eyebrow: "Outdated website",
    name: "Website redesign",
    price: "$350",
    forWhom: "For practitioners whose site isn't working for them anymore.",
    description:
      "A complete visual and structural redesign of the site you already have — not a downgrade, a different fix for a different problem.",
    features: [
      "Complete visual redesign",
      "Responsive, mobile-first layout",
      "Improved structure & navigation",
      "Stronger calls to action",
      "Existing content preserved & reorganized",
      "Existing branding incorporated",
      "3–5 working day delivery",
    ],
    cta: "Start a redesign",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Tell us about your practice",
    body: "A short form (or a quick call) about who you see, how clients usually find you, and what isn't working today.",
  },
  {
    number: "02",
    title: "We design and build",
    body: "You'll see the design before anything is final. Most projects take 3–5 working days from kickoff to first review.",
  },
  {
    number: "03",
    title: "Review and launch",
    body: "We make adjustments together, then launch it live — with hosting already set up on your domain.",
  },
];

export const faqs = [
  {
    question: "Do you work with practices outside the US?",
    answer:
      "Right now most of our work is with practitioners in the United States. We're opening up to the UK and Australia soon — get in touch and we'll let you know when.",
  },
  {
    question: "What if I'm not sure whether I need a new site or a redesign?",
    answer:
      "Send us a link to your current site — or tell us you don't have one — and we'll tell you plainly which option fits. No upsell.",
  },
  {
    question: "Do you write the copy for my site too?",
    answer:
      "We'll help shape and organize your content so it reads clearly and represents your practice well. If you already have copy, we'll work with what you have.",
  },
  {
    question: "What do you need from me to get started?",
    answer:
      "A short form about your practice, any existing branding or content you'd like kept, and your availability for one or two short calls.",
  },
  {
    question: "Who will actually be working on my site?",
    answer:
      "Upscalily is an independent studio — you'll be working directly with the person designing and building your site, start to finish.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Your site is yours, hosted and ready to go. If you need changes down the line, just reach out.",
  },
];
