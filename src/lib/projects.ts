export type Shot = { src: string; alt: string };

export type Project = {
  slug: string;
  name: string;
  year: string;
  summary: string;
  /** Three short points shown on the home page for featured projects. */
  highlights?: string[];
  stack: string[];
  shots: Shot[];
  live?: string;
  code?: string;
  sections: { heading: string; body: string }[];
  /** The main path through the product or the code, in order. */
  flow?: { heading: string; steps: { name: string; detail: string }[] };
  /** A short excerpt from the public source. */
  excerpt?: { heading: string; note: string; file: string; href: string; code: string };
  /** An honest look at what the current version leaves open. */
  improve?: string;
  facts: { label: string; value: string }[];
};

const gh = (repo: string) => `https://github.com/yakubsiyam/${repo}`;

export const projects: Project[] = [
  {
    slug: "suredeal4u",
    name: "SureDeal4u",
    year: "2026",
    summary:
      "An online store for Bangladesh, with coupons, cash on delivery and order tracking from checkout to the door.",
    highlights: [
      "Search, filters, wishlist and coupons for shoppers",
      "Order tracking from checkout to delivery",
      "Separate access for customers, staff, riders and admins",
    ],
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
      { label: "Status", value: "Live, with demo accounts" },
    ],
    flow: {
      heading: "From search to doorstep",
      steps: [
        { name: "Find", detail: "A shopper searches or filters the catalog and fills a cart." },
        { name: "Order", detail: "They give an address, choose cash on delivery and get an order code." },
        { name: "Prepare", detail: "Staff pick the order up at the order desk." },
        { name: "Deliver", detail: "A rider takes the parcel while the shopper follows it with the code." },
      ],
    },
  },
  {
    slug: "vangari",
    name: "Vangari",
    year: "2026",
    summary:
      "A marketplace for selling household and factory scrap in Bangladesh. Sellers list it, companies make offers, and the one they choose comes to collect.",
    highlights: [
      "Sellers see an estimated price before they list",
      "Companies compete with offers for each item",
      "The sale closes only when the seller confirms weight and payment",
    ],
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
      { label: "Status", value: "Live, with sample listings" },
    ],
    flow: {
      heading: "From listing to payment",
      steps: [
        { name: "List", detail: "The seller picks materials, estimates the weight and sees a price range." },
        { name: "Compare", detail: "Companies quote for each item. The full address stays hidden." },
        { name: "Collect", detail: "The chosen company sends a driver whose name and vehicle are already known." },
        { name: "Confirm", detail: "The scrap is weighed, and the seller confirms the weight and the money." },
      ],
    },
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
    flow: {
      heading: "The path of a request",
      steps: [
        { name: "Route", detail: "Matches the address and picks the schema for that request." },
        { name: "Validate", detail: "Zod checks the body, query, params and cookies." },
        { name: "Service", detail: "The controller hands over to a service, which holds the rules." },
        { name: "Respond", detail: "Success or failure, the reply always has the same shape." },
      ],
    },
    excerpt: {
      heading: "Two records or none",
      note: "Shortened from the function that creates a student.",
      file: "user.service.ts",
      href: `${gh("university-management-auth-service")}/blob/main/src/app/modules/user/user.service.ts`,
      code: `const session = await mongoose.startSession();
try {
  session.startTransaction();

  const newStudent = await Student.create([student], { session });
  user.student = newStudent[0]._id;
  const newUser = await User.create([user], { session });

  await session.commitTransaction();
} catch (error) {
  await session.abortTransaction();
  throw error;
}`,
    },
    improve:
      "The next ID comes from reading the newest account and adding one. If two people sign up at the same moment, both can get the same number. The unique index rejects the second one, so no data is damaged, but that person has to try again. A counter that MongoDB increments atomically would fix it, and I would add automated tests around that case first.",
  },
];

export const featured = projects.filter((p) => p.highlights);
export const universityApiSlug = "university-management-api";

export type Build = {
  name: string;
  year: string;
  what: string;
  href: string;
  linkText: "Details" | "Live site" | "Source";
  preview?: string;
};

export const builds: Build[] = [
  {
    name: "Digital Healthcare",
    year: "2022",
    what: "Patients request appointments, doctors see who has booked. React, Express, MongoDB.",
    href: "/work/digital-healthcare",
    linkText: "Details",
    preview: "/work/doctors.webp",
  },
  {
    name: "University management API",
    year: "2023",
    what: "Accounts and records for students, faculty and admins. TypeScript, Express, MongoDB.",
    href: "/work/university-management-api",
    linkText: "Details",
  },
  {
    name: "Book Catalog",
    year: "2023",
    what: "Search, review and save books. React, Redux Toolkit, Express.",
    href: gh("book-catalog-client"),
    linkText: "Source",
    preview: "/work/book.webp",
  },
  {
    name: "Covid Care",
    year: "2021",
    what: "Covid guidelines, services and doctors. React, Firebase.",
    href: "https://covid-care-30833.web.app/",
    linkText: "Live site",
    preview: "/work/covid.webp",
  },
  {
    name: "Ghurbo",
    year: "2021",
    what: "Travel booking with a cart and an admin panel. React, Express, MongoDB.",
    href: gh("ghurbo-client"),
    linkText: "Source",
    preview: "/work/ghurbo.webp",
  },
  {
    name: "Light House",
    year: "2021",
    what: "A lamp shop with reviews and order management. React, Express, MongoDB.",
    href: gh("light-house-client"),
    linkText: "Source",
    preview: "/work/light.webp",
  },
];
