export const site = {
  name: "Yakub Siyam",
  role: "Full-stack software engineer",
  company: "Amromed LLC",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/yakubsiyam",
  x: "https://x.com/YakubSiyam",
  /** Add an address here and an "Email me" link appears in the contact section. */
  email: "yakubalisiyam@gmail.com",
  /** Add a file to /public (for example "/resume.pdf") and a résumé link appears. */
  resume: "",
  url: process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  description:
    "Full-stack software engineer in Dhaka. Java, Spring Boot, TypeScript and Next.js, from API to interface.",
};
