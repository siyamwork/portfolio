// Prints the /resume page to public/yakub-siyam-resume.pdf. Run `npm run build` first.
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";

const port = 4598;
const url = `http://localhost:${port}/resume`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], {
  stdio: "ignore",
});

try {
  for (let i = 0; ; i++) {
    if (await fetch(url).then((r) => r.ok, () => false)) break;
    if (i === 60) throw new Error("The site didn't start. Has it been built?");
    await new Promise((r) => setTimeout(r, 500));
  }
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  // Links in the file must point at the public site, not at this computer.
  await page.evaluate(() => {
    const home = document.querySelector('link[rel="canonical"]').href;
    for (const a of document.querySelectorAll('.resume a[href^="/"]'))
      a.href = new URL(a.getAttribute("href"), home).href;
  });
  await page.pdf({ path: "public/yakub-siyam-resume.pdf", preferCSSPageSize: true, tagged: true });
  await browser.close();
  console.log("Saved public/yakub-siyam-resume.pdf");
} finally {
  server.kill();
}
