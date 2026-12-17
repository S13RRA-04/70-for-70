import { expect, test } from "@playwright/test";

test.describe("Resource Access Network", () => {
  test("is under Volunteer in the Get Involved menu, and linked from the directory", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("button", { name: "Get Involved" }).click();
    const labels = (await page.getByLabel("Get Involved").getByRole("link").allTextContents()).map((text) => text.trim());
    expect(labels.indexOf("Resource partners")).toBe(labels.indexOf("Volunteer") + 1);
    await page.getByRole("button", { name: "Find Support" }).click();
    const findSupport = (await page.getByLabel("Find Support").getByRole("link").allTextContents()).map((text) => text.trim());
    expect(findSupport).not.toContain("Resource partners");
    await page.getByRole("button", { name: "Get Involved" }).click();
    await page.getByLabel("Get Involved").getByRole("link", { name: "Resource partners" }).click();
    await expect(page).toHaveURL(/\/resource-partners$/);
    await expect(page.getByRole("heading", { level: 1, name: "Put trusted support within reach" })).toBeVisible();

    await page.goto("/resources");
    await expect(page.getByRole("link", { name: "Share this directory with your people" })).toHaveAttribute("href", "/resource-partners");
  });

  test("shows the levels, audience links, and enrollment form", async ({ page }) => {
    await page.goto("/resource-partners");
    await expect(page.locator("#levels ol > li")).toHaveCount(3);
    const links = page.locator("#audience-links");
    await expect(links.getByRole("link", { name: /^Fire service/ })).toHaveAttribute("href", "/resources?who=fire");
    await expect(links.getByRole("link", { name: /^Children & dependents/ })).toHaveAttribute("href", "/resources?need=children");
    await expect(links.getByRole("link", { name: /^Alabama/ })).toHaveAttribute("href", "/resources/al");

    const form = page.locator("#enroll form");
    await expect(form.getByLabel(/Organization type/)).toBeVisible();
    // Submit stays disabled until Turnstile is solved where it is configured, so only check it is there.
    await expect(form.getByRole("button", { name: "Join the network" })).toBeVisible();
    await expect(form.getByLabel(/may name our organization publicly/)).not.toBeChecked();
  });

  test("organization pages exist only for approved participants", async ({ page }) => {
    const response = await page.goto("/resource-partners/not-a-participant");
    expect(response?.status()).toBe(404);
  });

  test("audience links open a pre-filtered directory", async ({ page }) => {
    await page.goto("/resources?who=fire&utm_source=ran&utm_medium=qr&utm_campaign=fire");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("the kit renders tailored, tracked QR sheets", async ({ page }) => {
    await page.goto("/resource-partners/kit?audience=fire&partner=madison-fire");
    const poster = page.locator('[data-kit-sheet="poster"]');
    await expect(poster.getByRole("heading", { name: "Support for firefighters" })).toBeVisible();
    await expect(poster.getByRole("img", { name: /QR code/ })).toBeVisible();
    await expect(page.locator('[data-kit-sheet="cards"] > div')).toHaveCount(10);
    await expect(page.locator('[data-kit-sheet="qr-sheet"] li')).toHaveCount(12);
    await expect(page.locator("#copy")).toContainText("utm_source=ran-madison-fire");
    await expect(page.locator("#graphics canvas")).toHaveCount(2);
    await expect(page.getByRole("button", { name: "Download PNG (1920 × 1080)" })).toBeEnabled();

    // A malformed partner code is dropped, not echoed.
    await page.goto("/resource-partners/kit?partner=%3Cscript%3E");
    await expect(page.locator("#copy")).toContainText("utm_source=ran&");
  });
});
