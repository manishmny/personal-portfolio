import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const sectionIds = [
  "home",
  "projects",
  "experience",
  "contributions",
  "contact",
];
const endpoint = "https://formspree.io/f/automated-test";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
};
async function fillForm(page: Page) {
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.getByLabel(/Full name/).fill("Test Recruiter");
  await page.getByLabel(/Email address/).fill("test@example.com");
  await page.getByLabel(/Subject/).fill("Engineering opportunity");
  await page
    .getByLabel(/^Message/)
    .fill("I would like to discuss a software engineering opportunity.");
}
type MockResponse = { status: number; body: string };
async function interceptForm(
  page: Page,
  respond: (
    data: Record<string, string>,
  ) => MockResponse | Promise<MockResponse>,
) {
  await page.route(endpoint, async (route) => {
    if (route.request().method() === "OPTIONS") {
      await route.fulfill({ status: 204, headers: cors });
      return;
    }
    const data = route.request().postDataJSON() as Record<string, string>;
    const result = await respond(data);
    await route.fulfill({
      ...result,
      headers: cors,
      contentType: "application/json",
    });
  });
}
test("the single page has valid anchors, one full-stack resume, static metadata, and no GitHub API", async ({
  page,
  request,
}) => {
  const calls: string[] = [];
  page.on("request", (req) => {
    if (req.url().includes("api.github.com")) calls.push(req.url());
  });
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page).toHaveTitle(/Manish Kamalwa/);
  for (const id of sectionIds)
    await expect(page.locator(`section#${id}`)).toHaveCount(1);
  for (const href of await page
    .locator('a[href^="#"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")!)))
    expect(await page.locator(href).count(), href).toBe(1);
  await expect(page.locator("#skills, #about, #education")).toHaveCount(0);
  await expect(page.locator('a[href*="frontend.pdf"]')).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Download resume" }),
  ).toHaveAttribute("href", "/resumes/manish-kamalwa-full-stack.pdf");
  const pdf = await request.get("/resumes/manish-kamalwa-full-stack.pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/og-image.png",
    "/favicon.svg",
  ])
    expect((await request.get(path)).status()).toBe(200);
  const html = await (await request.get("/")).text();
  expect(html).not.toContain("data-netlify");
  expect(html).not.toContain("__SITE_URL__");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://manish-portfolio-rdz.vercel.app/",
  );
  expect(calls).toEqual([]);
  await page.screenshot({
    path: "test-results/home-light.png",
    fullPage: true,
  });
});
test("navigation scrolls and updates the active section", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", {
    name: "Main navigation",
    exact: true,
  });
  await nav.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(
    nav.getByRole("link", { name: "Projects", exact: true }),
  ).toHaveAttribute("aria-current", "location");
  await nav.getByRole("link", { name: "Contributions", exact: true }).click();
  await expect(page).toHaveURL(/#contributions$/);
  await nav.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page.getByLabel(/Full name/)).toBeInViewport();
});
test("mobile navigation traps focus, supports Escape, and closes after navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.screenshot({
    path: "test-results/home-mobile.png",
    fullPage: true,
  });
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.click();
  await expect(page.getByRole("dialog", { name: "Navigation" })).toBeVisible();
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() => !!document.activeElement?.closest("dialog")),
    ).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  await trigger.click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.getByRole("dialog")).not.toBeVisible();
});
test("project details stay on the page, scroll, and restore focus", async ({
  page,
}) => {
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const name of ["NILE", "LONY"]) {
    const trigger = page.getByRole("button", { name: `View ${name} details` });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: `${name}.`, exact: true });
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("heading", { name: "My contribution" }),
    ).toBeVisible();
    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(
        () => !!document.activeElement?.closest(".project-dialog"),
      ),
    ).toBe(true);
    await dialog
      .getByRole("heading", { name: "Verified project scope" })
      .scrollIntoViewIfNeeded();
    await expect(
      dialog.getByRole("heading", { name: "Verified project scope" }),
    ).toBeInViewport();
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  }
});
test("theme toggle persists light and dark preferences", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", {
    name: /switch to (light|dark) theme/i,
  });
  await toggle.click();
  const isDark = await page
    .locator("html")
    .evaluate((el) => el.classList.contains("dark"));
  await page.screenshot({
    path: "test-results/home-dark.png",
    fullPage: !isDark,
  });
  await page.reload();
  if (isDark) {
    await expect(page.locator("html")).toHaveClass(/dark/);
  } else {
    await expect(page.locator("html")).toHaveClass(/light/);
  }
  await page
    .getByRole("button", { name: /switch to (light|dark) theme/i })
    .click();
  const isDarkAfter = await page
    .locator("html")
    .evaluate((el) => el.classList.contains("dark"));
  expect(isDarkAfter).toBe(!isDark);
  await page.screenshot({
    path: "test-results/home-light.png",
    fullPage: !isDarkAfter,
  });
});
test("invalid enquiries make no provider request", async ({ page }) => {
  let count = 0;
  await interceptForm(page, () => {
    count++;
    return { status: 200, body: '{"ok":true}' };
  });
  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("form").getByRole("alert")).toHaveCount(4);
  expect(count).toBe(0);
});
test("Formspree receives JSON fields and duplicate submissions are blocked", async ({
  page,
}) => {
  let count = 0;
  let release: () => void = () => {};
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  await interceptForm(page, async (data) => {
    count++;
    expect(data._gotcha).toBe("");
    expect(data.email).toBe("test@example.com");
    expect(data.subject).toBe("Engineering opportunity");
    await held;
    return { status: 200, body: '{"ok":true}' };
  });
  await page.goto("/");
  await fillForm(page);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("button", { name: "Sending" })).toBeDisabled();
  release();
  await expect(page.getByRole("status")).toContainText(
    "your message has been submitted",
  );
  expect(count).toBe(1);
  await expect(page.getByLabel(/^Message/)).toHaveValue("");
});
test("failed or malformed responses preserve the enquiry and never show success", async ({
  page,
}) => {
  for (const result of [
    { status: 429, body: '{"errors":[{"message":"Limit reached"}]}' },
    { status: 200, body: "<html>Not a submission response</html>" },
  ]) {
    await page.unrouteAll({ behavior: "wait" });
    await interceptForm(page, () => result);
    await page.goto("/");
    await fillForm(page);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("form").getByRole("alert")).toContainText(
      "could not be submitted",
    );
    await expect(page.getByLabel(/^Message/)).not.toHaveValue("");
    await expect(
      page.getByRole("link", { name: "email me directly" }),
    ).toHaveAttribute("href", "mailto:kamalwamanish@gmail.com");
  }
});
test("all requested widths fit the page and both project dialogs", async ({
  page,
}) => {
  test.setTimeout(90000);
  for (const width of [320, 360, 375, 390, 640, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `page at ${width}px`,
    ).toBe(true);
    for (const name of ["NILE", "LONY"]) {
      await page.getByRole("button", { name: `View ${name} details` }).click();
      expect(
        await page
          .getByRole("dialog")
          .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
        `${name} at ${width}px`,
      ).toBe(true);
      await page.keyboard.press("Escape");
    }
  }
});
test("page, project dialogs, and mobile menu pass automated WCAG A/AA scans", async ({
  page,
}) => {
  test.setTimeout(120000);
  for (const theme of ["dark", "light"]) {
    await page.addInitScript((value) => {
      window.localStorage.setItem("portfolio-theme", value);
    }, theme);
    await page.goto("/");
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expect(page.getByRole("form")).toBeVisible();
    const check = async (label: string) => {
      const r = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        r.violations,
        `${theme} ${label}: ${JSON.stringify(r.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })))}`,
      ).toEqual([]);
    };
    await check("page");
    for (const name of ["NILE", "LONY"]) {
      await page.getByRole("button", { name: `View ${name} details` }).click();
      await check(name);
      await page.keyboard.press("Escape");
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Open navigation" }).click();
    await check("mobile menu");
    await page.keyboard.press("Escape");
    await page.setViewportSize({ width: 1280, height: 720 });
  }
});
