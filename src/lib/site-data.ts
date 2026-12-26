
export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  image: string;
  accent: string;
  description: string;
  demoUrl?: string;
};

/**
 * EverMotion Studios showcase projects.
 */
export const projects: Project[] = [
  {
    slug: "aurora",
    title: "Aurora",
    category: "E-commerce · Fashion",
    year: "2025",
    image: "/projects/aurora.png",
    accent: "#c9a27a",
    description:
      "A modern, editorial e-commerce experience built for a contemporary fashion label. Focused on clean product storytelling, smooth page transitions, and a frictionless mobile checkout flow.",
  },
  {
    slug: "monolith",
    title: "Monolith",
    category: "Fintech · SaaS Platform",
    year: "2025",
    image: "/projects/monolith.png",
    accent: "#5b9dff",
    description:
      "High-trust landing page and product showcase for a next-gen financial platform. Designed with sharp typography, interactive data previews, and clear conversion paths.",
  },
  {
    slug: "atelier",
    title: "Atelier",
    category: "Architecture · Portfolio",
    year: "2024",
    image: "/projects/atelier.png",
    accent: "#9aa3ad",
    description:
      "Minimalist, grid-driven portfolio for an architectural studio. Built to let high-resolution project photography stand out with fast image loading and subtle scroll animations.",
  },
  {
    slug: "nimbus",
    title: "Nimbus",
    category: "Product · Mobile App",
    year: "2024",
    image: "/projects/nimbus.png",
    accent: "#7c8cff",
    description:
      "Vibrant product launch website designed to drive app downloads. Features interactive UI mockups, clear feature breakdowns, and optimized mobile performance.",
  },
  {
    slug: "vertex",
    title: "Vertex",
    category: "Branding · Agency Site",
    year: "2024",
    image: "/projects/vertex.png",
    accent: "#9db4ff",
    description:
      "Bold digital identity and agency showcase combining dark-mode aesthetics with fluid micro-interactions and a streamlined client inquiry process.",
  },
  {
    slug: "pamdtx",
    title: "PAM DTX",
    category: "Auto Detailing · Automotive",
    year: "2026",
    image: "/projects/pamdtx.png",
    accent: "#c9a27a",
    description:
      "A premium automotive detailing website designed to showcase professional car care services with a sleek visual identity and modern user experience.",
    demoUrl: "https://pamdtxx.netlify.app/",
  },
];

export type Package = {
  no: string;
  title: string;
  price: string;
  tagline: string;
  summary: string;
  includes: string[];
  popular?: boolean;
  addon?: string;
};

export const packages: Package[] = [
  {
    no: "01",
    title: "Starter Landing Page",
    price: "$290",
    tagline: "Best for startups, personal brands & quick launches",
    summary:
      "A high-converting, single-page website designed and built from scratch to showcase your offer and capture leads fast.",
    includes: [
      "Custom Design & Development",
      "100% Mobile-First & Responsive",
      "Basic On-Page SEO",
      "Contact Form Integration",
      "Delivered in 48 hours",
    ],
  },
  {
    no: "02",
    title: "Business Website",
    price: "$490",
    popular: true,
    tagline: "For growing businesses",
    summary:
      "A complete, multi-page digital presence tailored to your brand — fast, modern, and built to turn visitors into clients.",
    includes: [
      "Up to 7 Custom Pages",
      "Design + Modern Framework Build",
      "Smooth Animations & Interactions",
      "Basic SEO & Speed Optimization",
      "Delivered in 48–72 hours",
    ],
  },
  {
    no: "03",
    title: "Custom & E-Commerce",
    price: "From $790",
    tagline: "For online stores & complex platforms",
    summary:
      "Tailored web solutions with advanced functionality, product catalogs, CMS integration, or custom user flows.",
    includes: [
      "Custom Architecture & UI/UX",
      "E-Commerce or CMS Setup",
      "Payment & Third-Party Integrations",
      "Full Technical SEO Setup",
      "Priority Support",
    ],
  },
  {
    no: "04",
    title: "Website Management",
    price: "$49 / month",
    addon: "Optional Add-on",
    tagline: "Peace of mind after launch",
    summary:
      "Ongoing care, content updates, security monitoring, and performance tweaks so your site stays fast and current every month.",
    includes: [],
  },
];

export type ProcessStep = {
  no: string;
  title: string;
  summary: string;
};

export const processSteps: ProcessStep[] = [
  {
    no: "01",
    title: "Discovery & Brief",
    summary:
      "Tell us about your business, goals, and style preferences through a quick form or a 15-minute call. No lengthy meetings required.",
  },
  {
    no: "02",
    title: "Design & Build",
    summary:
      "We design and develop your custom website in parallel, delivering a live working preview within 48 hours so you can see it in action.",
  },
  {
    no: "03",
    title: "Review & Launch",
    summary:
      "We refine every detail based on your feedback, connect your domain, set up basic SEO, and launch your site worldwide.",
  },
];

export type FaqItem = {
  q: string;
  a: string;
};

export const faqs: FaqItem[] = [
  {
    q: "What do you need from me to get started?",
    a: "Just a brief overview of your business, your logo (if you have one), and any text or images you want included. Don't have copy or photos yet? We can help structure the content and source high-quality visuals for you.",
  },
  {
    q: "How can you deliver a custom website in 48–72 hours?",
    a: "We work in focused, dedicated sprints without agency bloat or endless middle-management. Once we have your brief, your project gets our full attention from start to finish.",
  },
  {
    q: "Are domain name and hosting included in the price?",
    a: "Domain registration (~$12/year) and hosting are owned directly by you so you have 100% control over your assets. We guide you step-by-step through setting them up for free or at minimal cost, and handle the entire technical deployment.",
  },
  {
    q: "How many revisions do I get?",
    a: "We include unlimited design and content revisions during the build phase to make sure you are 100% happy with the result before we go live.",
  },
  {
    q: "How does payment work?",
    a: "We require a 50% deposit to book your sprint and start working, with the remaining 50% due only after you approve the final website and it's ready for launch.",
  },
];

export const navLinks = [
  { label: "work", href: "#work" },
  { label: "about", href: "#about" },
  { label: "services", href: "#services" },
  { label: "contact", href: "#contact" },
] as const;

/** Options for the contact form's Service dropdown. */
export const serviceOptions = [
  "Starter Landing Page ($290)",
  "Business Website ($490)",
  "Custom / E-Commerce ($790+)",
  "Website Management ($49/mo)",
];

export const studio = {
  name: "EverMotion Studios",
  email: "evermotionstudios@gmail.com",
  tagline: "We build digital experiences beyond ordinary.",
  description:
    "Creative web design and development for businesses looking to establish a stronger digital presence.",
  location: "Available worldwide · Remote",
};

/** Formspree endpoint that delivers inquiries to evermotionstudios@gmail.com. */
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mzerkpdq";
