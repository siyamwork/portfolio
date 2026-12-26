import { site } from "@/lib/site";

export const skills = [
  { area: "Back end", items: "Java, Spring Boot, Node.js, Express, REST APIs" },
  { area: "Front end", items: "TypeScript, JavaScript, React, Next.js, Redux Toolkit, Tailwind CSS" },
  { area: "Data and sign-in", items: "MongoDB, Mongoose, Zod, JWT, Firebase Auth" },
  { area: "Tools", items: "Git, GitHub, Vercel, Render, Three.js" },
];

export const solved = [
  { judge: "Codeforces", count: 93, href: `${site.github}/codeforces-contest-solution` },
  { judge: "Dimik OJ", count: 22, href: `${site.github}/dimikoj-solution` },
  { judge: "LightOJ", count: 7, href: `${site.github}/lightOJ_solution` },
];
export const solvedTotal = solved.reduce((sum, s) => sum + s.count, 0);

export const jobs: { title: string; company: string; when: string; points?: string[] }[] = [
  { title: "Software engineer", company: site.company, when: "Present" },
];

/** Leave empty to hide the section. */
export const education: { title: string; school: string; when: string }[] = [];
