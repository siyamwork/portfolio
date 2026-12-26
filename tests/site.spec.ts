import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { projects } from "../src/lib/projects";
import { site } from "../src/lib/site";

const pages = ["/", "/resume", ...projects.map((p) => `/work/${p.slug}`)];

for (const path of pages) {
  test(`${path} loads cleanly, fits the screen and is accessible`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.emulateMedia({ reducedMotion: "reduce" });

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("every internal link and image works", async ({ page, request }) => {
  const found = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const urls = await page.$$eval("a[href], img[src]", (els) =>
      els.map((el) => (el instanceof HTMLAnchorElement ? el.href : (el as HTMLImageElement).src)),
    );
    for (const url of urls)
      if (new URL(url).origin === new URL(page.url()).origin) found.add(url.split("#")[0]);
  }
  for (const url of found) expect((await request.get(url)).status(), url).toBe(200);
});

test("a featured project opens from the home page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: `See details of ${projects[0].name}` }).click();
  await expect(page).toHaveURL(`/work/${projects[0].slug}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(projects[0].name);
});

test("the email address can be copied", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(site.email);
});

test("unknown addresses are 404 and security headers are set", async ({ request }) => {
  expect((await request.get("/work/nothing-here")).status()).toBe(404);
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("the résumé PDF and share images are served", async ({ request }) => {
  const pdf = await request.get(site.resumePdf);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  const html = await (await request.get(`/work/${projects[0].slug}`)).text();
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  expect(image).toContain(`/work/${projects[0].slug}/`);
  const { pathname, search } = new URL(image!);
  expect((await request.get(pathname + search)).headers()["content-type"]).toBe("image/png");
});
