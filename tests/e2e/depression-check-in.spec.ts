import { expect, test, type Page } from "@playwright/test";

/** The check-in's crisis panel (Next's route announcer is also role="alert"). */
function crisisAlert(page: Page) {
  return page.getByRole("alert").filter({ hasText: "carry this alone" });
}

/** Answers every PHQ-9 question with the given option label, in order. */
async function answerAll(page: Page, labels: string[]) {
  for (const [index, label] of labels.entries()) {
    const question = page.getByRole("group", { name: new RegExp(`^Question ${index + 1} of 9`) });
    await question.getByText(label, { exact: true }).click();
  }
}

test.describe("depression check-in", () => {
  test("is linked from the directory", async ({ page }) => {
    await page.goto("/resources");
    await page.getByRole("link", { name: /Take the check-in/i }).click();
    await expect(page).toHaveURL(/\/resources\/check-in$/);
    await expect(page.getByRole("heading", { name: "Signs of depression" })).toBeVisible();
  });

  test("shows crisis help the moment question 9 is answered above zero", async ({ page }) => {
    await page.goto("/resources/check-in");
    await expect(crisisAlert(page)).toHaveCount(0);

    await page.getByRole("group", { name: /^Question 9 of 9/ }).getByText("Several days", { exact: true }).click();
    const alert = crisisAlert(page);
    await expect(alert).toBeVisible();
    await expect(alert.getByRole("link", { name: "Call 988, press 1" })).toHaveAttribute("href", "tel:988");

    // It stays at the top of the results, whatever the total score.
    await answerAll(page, [...Array(8).fill("Not at all"), "Several days"]);
    await page.getByRole("button", { name: "See my results" }).click();
    await expect(page.getByRole("heading", { name: "Minimal" })).toBeVisible();
    await expect(crisisAlert(page)).toBeVisible();
  });

  test("scores with the standard PHQ-9 bands and suggests programs for the chosen audience", async ({ page }) => {
    await page.goto("/resources/check-in");
    const submit = page.getByRole("button", { name: "See my results" });
    await expect(submit).toBeDisabled();

    await page.getByText("First responder", { exact: true }).click();
    // 2 × 6 + 0 × 3 = 12 → Moderate (10–14).
    await answerAll(page, [
      "More than half the days", "More than half the days", "More than half the days",
      "More than half the days", "More than half the days", "More than half the days",
      "Not at all", "Not at all", "Not at all",
    ]);
    await submit.click();

    await expect(page.getByRole("heading", { name: "Moderate" })).toBeVisible();
    await expect(page.getByText("Score: 12 of 27")).toBeVisible();
    await expect(crisisAlert(page)).toHaveCount(0);
    // Moderate and above lead with counseling.
    await expect(page.getByRole("heading", { level: 3 }).first()).toHaveText("Counseling and care");
    await expect(page.getByRole("link", { name: "See all mental health programs" })).toHaveAttribute("href", "/resources?need=mental");
  });
});
