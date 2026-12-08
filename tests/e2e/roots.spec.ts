import { expect, test } from "@playwright/test";

test.describe("ROOTS For The 22", () => {
  test("is listed under Get Involved → Initiatives", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("button", { name: "Get Involved" }).click();
    const panel = page.getByLabel("Get Involved");
    await expect(panel.getByText("Initiatives", { exact: true })).toBeVisible();
    await panel.getByRole("link", { name: "ROOTS For The 22" }).click();
    await expect(page).toHaveURL(/\/roots$/);
    await expect(page.getByRole("heading", { level: 1, name: "ROOTS For The 22" })).toBeVisible();
  });

  test("shows outreach as outreach, not partnership, and hides empty partner sections", async ({ page }) => {
    await page.goto("/roots");
    await expect(page.getByRole("heading", { name: "Initial community outreach" })).toBeVisible();
    await expect(page.getByText(/doesn.t mean an organization has partnered with, endorsed, or implemented ROOTS/)).toBeVisible();
    await expect(page.getByRole("heading", { name: "ROOTS so far" })).toHaveCount(0);
    await expect(page.getByText(/does not provide clinical mental health services/)).toBeVisible();
  });

  test("CTAs preselect the inquiry category, and the form asks nothing about children", async ({ page }) => {
    await page.goto("/roots");
    await page.getByRole("link", { name: "Bring ROOTS to Your School" }).first().click();
    await expect(page).toHaveURL(/\/roots\?topic=school#roots-form$/);
    const category = page.getByLabel(/reaching out as/);
    await expect(category).toHaveValue("ROOTS: School or District");

    const form = page.locator("#roots-form form");
    await expect(form.getByRole("textbox")).toHaveCount(4); // name, email, organization, message
    await expect(form.getByText(/don.t include students.? or children.?s names/)).toBeVisible();
  });

  test("hero offers schools, partners, and families a way in, plus crisis help", async ({ page }) => {
    await page.goto("/roots");
    await expect(page.getByRole("link", { name: "For Schools" })).toHaveAttribute("href", "/roots?topic=school#roots-form");
    await expect(page.getByRole("link", { name: "For Partners" })).toHaveAttribute("href", "/roots?topic=partner#roots-form");
    await expect(page.getByRole("link", { name: "For Families" })).toHaveAttribute("href", "/resources?need=family");
    await expect(page.getByRole("link", { name: "In crisis? Get help now" })).toHaveAttribute("href", "/crisis");
  });

  test("invites volunteers", async ({ page }) => {
    await page.goto("/roots");
    await expect(page.getByRole("heading", { name: "Volunteer with ROOTS" })).toBeVisible();
    await expect(page.locator("#get-involved").getByRole("link", { name: /^Volunteer/ })).toHaveAttribute("href", "/volunteer");
  });

  test("appears in the campaigns collection", async ({ page }) => {
    await page.goto("/campaigns");
    await expect(page.getByRole("heading", { name: "ROOTS For The 22" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Explore ROOTS/ })).toHaveAttribute("href", "/roots");
  });
});
