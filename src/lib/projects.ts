export type Shot = { src: string; alt: string };

export type Project = {
  slug: string;
  name: string;
  year: string;
  summary: string;
  stack: string[];
  shots: Shot[];
  live?: string;
  code?: string;
  sections: { heading: string; body: string }[];
  facts: { label: string; value: string }[];
};

const gh = (repo: string) => `https://github.com/yakubsiyam/${repo}`;

export const projects: Project[] = [
  {
    slug: "vangari",
    name: "Vangari",
    year: "2026",
    summary:
      "A marketplace for selling household and factory scrap in Bangladesh. Sellers list it, companies make offers, and the one they choose comes to collect.",
    stack: ["Java", "Spring Boot", "Next.js"],
    shots: [
      {
        src: "/work/vangari.webp",
        alt: "Vangari home page with a hanging scale weighing 20 kg of iron and a cash memo estimating its price",
      },
      {
        src: "/work/vangari-rates.webp",
        alt: "Iron and steel rate page listing published prices, their dates and their sources",
      },
    ],
    live: "https://vangaribd.vercel.app/",
    sections: [
      {
        heading: "The price comes first",
        body: "The home page is a scale. Pick what you have from 12 kinds of scrap, set the weight, and the needle moves while a cash memo works out what it should fetch at today's rates.",
      },
      {
        heading: "From offer to payment",
        body: "Companies quote a price for each item. The seller's full address stays hidden until they choose one, and they see the driver's name, phone and vehicle number before anyone arrives. The sale closes only when the seller confirms the weight and the money.",
      },
      {
        heading: "Rates you can check",
        body: "Every material has a page showing the guide range next to published prices, each with its source and date.",
      },
      {
        heading: "Bangla first",
        body: "The site opens in Bangla, numerals included, and switches to English with one tap.",
      },
    ],
    facts: [
      { label: "Roles", value: "Seller, company, admin" },
      { label: "Languages", value: "Bangla and English" },
    ],
  },
  {
    slug: "suredeal4u",
    name: "SureDeal4u",
    year: "2026",
    summary:
      "An online store for Bangladesh, with coupons, cash on delivery and order tracking from checkout to the door.",
    stack: ["Java", "Spring Boot", "Next.js"],
    shots: [
      {
        src: "/work/suredeal.webp",
        alt: "SureDeal4u home page with the headline Real deals you can be sure of",
      },
      {
        src: "/work/suredeal-products.webp",
        alt: "Electronics category with filters on the left and a grid of phones and headphones",
      },
    ],
    live: "https://suredeal4u.vercel.app/",
    sections: [
      {
        heading: "Finding the right thing",
        body: "Shoppers can search, browse by category, or narrow the catalog by type, brand, price, rating and stock. They can also save products to a wishlist and compare similar ones side by side.",
      },
      {
        heading: "One order, four roles",
        body: "Customers order and follow the parcel with an order code. Staff work the order desk, riders handle deliveries, and admins have full access. Each role has a demo account on the sign-in page.",
      },
      {
        heading: "How it fits together",
        body: "A Next.js storefront talks to a Spring Boot API, which handles the catalog, offers and orders, and keeps everything private behind sign-in.",
      },
    ],
    facts: [
      { label: "Roles", value: "Customer, staff, rider, admin" },
      { label: "Payment", value: "Cash on delivery" },
    ],
  },
  {
    slug: "insurance-credentialing-form",
    name: "Insurance credentialing form",
    year: "2022",
    summary:
      "The paperwork a medical practice completes to enrol with insurers, turned into a five-step web form for Amromed.",
    stack: ["JavaScript", "jQuery", "Bootstrap", "Canvas"],
    shots: [
      {
        src: "/work/form.webp",
        alt: "First step of the Amromed insurance credentialing form, asking for practice information",
      },
      {
        src: "/work/form-sign.webp",
        alt: "Fourth step of the form, where the provider signs an authorization",
      },
    ],
    live: "https://yakubsiyam.github.io/multi-stepper-form/",
    code: gh("multi-stepper-form"),
    sections: [
      {
        heading: "The job",
        body: "Credentialing asks a provider for a lot: practice details, provider details, a long confidential questionnaire, a signature and a payment. On one page that is overwhelming, so the form is split into five steps with a progress bar that shows what is done and what is left.",
      },
      {
        heading: "Signing on screen",
        body: "The authorization step needs a real signature. Providers can draw one on a canvas or upload an image of it, and clear it to try again.",
      },
    ],
    facts: [
      { label: "Steps", value: "5" },
      { label: "Made for", value: "Amromed LLC" },
    ],
  },
  {
    slug: "therapy-center-dashboard",
    name: "Therapy center dashboard",
    year: "2022",
    summary:
      "Billing, sessions and staff for a behavioral therapy center on one screen, with a companion table for batching claims.",
    stack: ["React", "Chart.js", "React Table", "Bootstrap"],
    shots: [
      {
        src: "/work/dashboard.webp",
        alt: "Dashboard with patient, staff, session and claim totals above three billing charts and report tables",
      },
      {
        src: "/work/claims.webp",
        alt: "Claims table listing patients, therapists, amounts, dates and countries with a filter on each column",
      },
    ],
    live: "https://admin-dashboard-task.netlify.app/",
    code: gh("admin-dashboard"),
    sections: [
      {
        heading: "The dashboard",
        body: "Totals sit at the top, three charts compare billed, charged and paid amounts, and the tables below count what needs attention: expiring authorizations, missing credentials, follow-ups. It runs on sample data.",
      },
      {
        heading: "The claims table",
        body: "A second app handles batching. Each choice reveals the next, from sort order to patient to date, and then the claims appear in a table that sorts and filters on every column.",
      },
    ],
    facts: [
      { label: "Apps", value: "2, linked together" },
      { label: "Data", value: "Sample data" },
    ],
  },
  {
    slug: "digital-healthcare",
    name: "Digital Healthcare",
    year: "2022",
    summary:
      "A site where patients browse doctors and request appointments, and doctors see the ones booked with them.",
    stack: ["React", "Firebase Auth", "Express", "MongoDB"],
    shots: [
      {
        src: "/work/doctors.webp",
        alt: "Doctors page with three doctor profiles, each with a Make Appointment button",
      },
      {
        src: "/work/health.webp",
        alt: "Digital Healthcare home page with the headline Providing Best Medical Care",
      },
    ],
    live: "https://digital-healthcare-80879.web.app/",
    code: gh("digital-healthcare"),
    sections: [
      {
        heading: "Three kinds of user",
        body: "Patients, doctors and admins share one dashboard with different pages inside it. Patients follow their appointments, doctors see the appointments made with them, and admins manage services and promote accounts.",
      },
      {
        heading: "How it fits together",
        body: "The React client signs people in with Firebase and talks to an Express API backed by MongoDB. Protected routes check the signed-in user, and admin routes check their role as well.",
      },
    ],
    facts: [
      { label: "Roles", value: "Patient, doctor, admin" },
      { label: "Type", value: "Full stack" },
    ],
  },
  {
    slug: "university-management-api",
    name: "University management API",
    year: "2023",
    summary:
      "A TypeScript service that manages accounts and records for students, faculty and admins.",
    stack: ["TypeScript", "Express", "MongoDB", "Zod", "JWT"],
    shots: [],
    code: gh("university-management-auth-service"),
    sections: [
      {
        heading: "Accounts that can't be half created",
        body: "A new student needs two records: a profile and a login. Both are written inside one MongoDB transaction, so if either fails, neither is saved.",
      },
      {
        heading: "Readable IDs",
        body: "Every account gets an ID a person can read out loud. A student's holds their entry year, their term and a five-digit sequence. Faculty and admin IDs start with F or A.",
      },
      {
        heading: "The same shape everywhere",
        body: "Each module has its own route, controller, service, model and validation file. Zod checks requests before they reach a controller, and one error handler turns every failure into the same response format.",
      },
      {
        heading: "Signing in",
        body: "Passwords are hashed with bcrypt. Logging in returns a short access token and a refresh token, and the refresh step checks that the account still exists before issuing a new one.",
      },
    ],
    facts: [
      { label: "Modules", value: "9" },
      { label: "Type", value: "Back end" },
    ],
  },
];

export const products = projects.slice(0, 2);
export const healthcare = projects.slice(2, 5);
export const universityApi = projects[5];

export type Build = {
  name: string;
  year: string;
  what: string;
  href: string;
  linkText: "Live site" | "Source";
  preview: string;
};

export const builds: Build[] = [
  {
    name: "Book Catalog",
    year: "2023",
    what: "Search, review and save books. TypeScript on both ends.",
    href: gh("book-catalog-client"),
    linkText: "Source",
    preview: "/work/book.webp",
  },
  {
    name: "Covid Care",
    year: "2021",
    what: "Guidelines, services and doctors behind a Firebase sign-in.",
    href: "https://covid-care-30833.web.app/",
    linkText: "Live site",
    preview: "/work/covid.webp",
  },
  {
    name: "Ghurbo",
    year: "2021",
    what: "Travel destinations with a cart and an admin panel.",
    href: gh("ghurbo-client"),
    linkText: "Source",
    preview: "/work/ghurbo.webp",
  },
  {
    name: "Light House",
    year: "2021",
    what: "A lamp shop with reviews and order management.",
    href: gh("light-house-client"),
    linkText: "Source",
    preview: "/work/light.webp",
  },
  {
    name: "Titan Fitness Club",
    year: "2021",
    what: "A gym site built with React.",
    href: gh("titan-fitness-club"),
    linkText: "Source",
    preview: "/work/titan.webp",
  },
  {
    name: "Honda CBR",
    year: "2021",
    what: "A product page in HTML and CSS.",
    href: "https://yakubsiyam.github.io/honda-cbr/",
    linkText: "Live site",
    preview: "/work/honda.webp",
  },
];
