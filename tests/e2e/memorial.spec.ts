import { expect, test } from "@playwright/test";

const VALID = {
  honoreeName: "Test Honoree",
  serviceType: "military",
  bio: "A test entry.",
  submitterName: "Test Submitter",
  submitterEmail: "test@example.com",
  consent: true,
  companyWebsite: "",
  turnstileToken: "",
};

test.describe("memorial wall", () => {
  test("page explains review and privacy, and offers the form", async ({ page }) => {
    await page.goto("/memorial");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Remembering Those We've Lost/i);
    await expect(page.getByRole("link", { name: "Honor someone" })).toHaveAttribute("href", "#share");

    const form = page.locator("#share form");
    for (const label of ["Their full name", "They served as", "Tell us about them", "Your name", "Your email"]) {
      await expect(form.getByLabel(label, { exact: false }).first()).toBeVisible();
    }
    await expect(form.getByRole("checkbox")).toBeVisible();
    await expect(form).toContainText("Never shown publicly");
    await expect(page.locator("main")).toContainText("Call 988");
  });

  test("is listed under Find Support", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("button", { name: "Find Support" }).click();
    await expect(page.getByLabel("Find Support").getByRole("link", { name: "Memorial wall" })).toHaveAttribute("href", "/memorial");
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "Memorial wall" })).toHaveAttribute("href", "/memorial");
  });

  test("does not scroll sideways on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto("/memorial");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("API rejects a submission without consent", async ({ request }) => {
    const res = await request.post("/api/memorials", {
      data: { ...VALID, consent: false, renderedAt: Date.now() - 60_000 },
    });
    expect(res.status()).toBe(400);
  });

  test("API silently drops a too-fast (bot) submission", async ({ request }) => {
    // Filled faster than a human could: answered as success but never stored.
    const res = await request.post("/api/memorials", { data: { ...VALID, renderedAt: Date.now() } });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });
});
