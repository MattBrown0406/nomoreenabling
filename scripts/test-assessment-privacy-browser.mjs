// Owned local build only. Every non-local request is intercepted; no data is sent to a live service.
import assert from "node:assert/strict";
import { chromium } from "@playwright/test";

const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:4173";
assert.ok(["localhost", "127.0.0.1", "[::1]"].includes(new URL(origin).hostname), "use a local preview");
const quiz = "/family-situation-assessment";
const crisis = "/topic-hubs/crisis-and-safety";
const article = "/articles/paying-rent-for-addicted-adult-child";
const google = /googletagmanager|google-analytics|googlesyndication|doubleclick/;
const browser = await chromium.launch({
  executablePath: process.env.BROWSER_EXECUTABLE || undefined,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
});

try {
  for (const width of [390, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: "block" });
    try {
      const events = [];
      const adOrAnalyticsRequests = [];
      const newsletterRequests = [];
      await context.route("**/*", async (route) => {
        const req = route.request();
        if (new URL(req.url()).origin === origin && req.method() === "GET") return route.continue();
        if (google.test(req.url())) adOrAnalyticsRequests.push(req.url());
        if (req.url().includes("/functions/v1/newsletter-signup")) newsletterRequests.push(req.url());
        if (req.url().includes("/functions/v1/track-funnel-event") && req.method() === "POST") {
          events.push(req.postDataJSON());
          return route.fulfill({ json: { success: true }, headers: { "Access-Control-Allow-Origin": "*" } });
        }
        return route.abort();
      });
      const page = await context.newPage();
      const errors = [];
      const documents = [];
      page.on("pageerror", e => errors.push(e.message));
      page.on("request", r => {
        if (r.isNavigationRequest() && r.frame() === page.mainFrame()) documents.push(new URL(r.url()).pathname);
      });
      const noGoogle = async () => {
        assert.deepEqual(await page.evaluate(() => ({
          config: document.documentElement.dataset.nmeAssessmentPrivacy,
          gtag: typeof window.gtag,
          adSlots: document.querySelectorAll("ins.adsbygoogle").length,
          referrer: document.querySelector('meta[name="referrer"]')?.content,
        })), { config: "true", gtag: "undefined", adSlots: 0, referrer: "no-referrer" });
      };
      const count = event_name => ({ event_name, page_path: quiz, source: "family_situation_assessment" });
      const answer = async (first) => {
        for (const label of [first, "Boundaries collapse", "Rescuing and overfunctioning", "They go back and forth", "Boundary language that holds"]) {
          await page.getByRole("button", { name: new RegExp(label, "i") }).click();
        }
      };

      await page.goto(origin + article, { waitUntil: "networkidle" });
      assert.ok(adOrAnalyticsRequests.some(x => /googlesyndication/.test(x)), "ordinary article still loads AdSense");
      const articleGoogleCount = adOrAnalyticsRequests.length;
      // The article shares the site's assessment entry; its header may be collapsed on mobile.
      const visibleCTA = page.locator(`main a[href="${quiz}"]:visible`).first();
      if (await visibleCTA.count()) await visibleCTA.click();
      else {
        const headerAssessment = page.locator(`header a[href="${quiz}"]:visible`).first();
        if (!await headerAssessment.count()) await page.locator("header button[aria-label]").first().click();
        await page.locator(`header a[href="${quiz}"]:visible`).first().click();
      }

      await page.waitForLoadState("networkidle");
      await page.getByRole("heading", { name: "Find the right next step before you react again" }).waitFor();
      assert.equal(documents.at(-1), quiz, "SPA entry must request a clean document");
      await noGoogle();
      await answer("It is confusing, not immediately dangerous");
      await page.getByRole("heading", { name: "Your route is ready" }).waitFor();
      await page.getByRole("button", { name: /Skip for now/ }).click();
      await page.getByRole("link", { name: /See why .* fits/ }).waitFor();
      await page.waitForLoadState("networkidle");
      assert.deepEqual(events.filter(e => e.page_path === quiz), [count("assessment_started"), count("assessment_completed"), count("email_capture_failure")]);
      assert.equal(adOrAnalyticsRequests.length, articleGoogleCount, "no Google requests in the assessment");

      events.length = 0;
      await page.goto(origin + quiz, { waitUntil: "networkidle" });
      await noGoogle();
      await answer("Someone may be in immediate danger");
      await page.getByRole("heading", { name: "You are in a safety-first situation" }).waitFor();
      await page.getByText(/call 911 now/i).waitFor();
      assert.equal(await page.getByRole("button", { name: /Reveal my route/ }).count(), 0);
      await page.getByRole("link", { name: "Read the crisis and safety hub" }).click();
      await page.getByRole("heading", { level: 1, name: /Crisis and safety/i }).waitFor();
      await page.waitForLoadState("networkidle");
      assert.equal(new URL(page.url()).pathname, crisis);
      await noGoogle();
      assert.deepEqual(events.filter(e => e.source === "family_situation_assessment"), [count("assessment_started"), count("assessment_completed")]);
      assert.equal(adOrAnalyticsRequests.length, articleGoogleCount, "no Google requests in safety result or crisis hub");
      await page.goto(origin + crisis, { waitUntil: "networkidle" });
      await noGoogle();
      assert.deepEqual(newsletterRequests, []);
      assert.deepEqual(errors, []);
      console.log(`Passed direct and linked assessment/crisis routes at ${width}px`);
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
