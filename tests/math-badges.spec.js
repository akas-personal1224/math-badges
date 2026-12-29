// Each test starts with the requirement ID it proves (see docs/1-inception.md).
const { test, expect } = require("@playwright/test");
const { solve, submit, closeBadgePopup, answerCorrectly, missQuestion, startTopic, earnedBadge } = require("./helpers");

test("R1 the home page shows all five topics @smoke", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".topic")).toHaveCount(5);
});

for (const topic of ["Add and subtract", "Times tables", "Big multiplying", "Division"]) {
  test(`R1 ${topic} accepts the right answer @smoke`, async ({ page }) => {
    await startTopic(page, topic);
    await submit(page, await solve(page));
    await expect(page.locator("#feedback")).toHaveClass(/good/);
  });
}

test("R2 a round has 10 questions", async ({ page }) => {
  await startTopic(page, "Times tables");
  await expect(page.locator("#progress-text")).toHaveText("Question 1 of 10");
  await answerCorrectly(page, 10);
  await expect(page.locator("#results-screen")).toBeVisible();
});

test("R3 a wrong answer gives a hint and one more try", async ({ page }) => {
  await startTopic(page, "Add and subtract");
  const right = await solve(page);
  await submit(page, right + 1);
  await expect(page.locator("#feedback")).toContainText("Not quite");
  await submit(page, right);
  await expect(page.locator("#feedback")).toHaveClass(/good/);
});

for (const bad of ["", "abc", "1a", "-5"]) {
  test(`R4 typing "${bad}" does not use up a try`, async ({ page }) => {
    await startTopic(page, "Add and subtract");
    await submit(page, bad);
    await expect(page.locator("#feedback")).not.toContainText("Not quite");
    await submit(page, (await solve(page)) + 1);
    await expect(page.locator("#feedback")).toContainText("Not quite"); // still the first try
  });
}

test("R5 First Star appears only after a correct answer", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("#badge-shelf .badge.empty")).toHaveCount(3);
  await startTopic(page, "Division");
  await submit(page, await solve(page));
  await closeBadgePopup(page);
  await page.getByRole("button", { name: "Home" }).click();
  await expect(earnedBadge(page, "First Star")).toBeVisible();
  await expect(earnedBadge(page, "Hot Streak")).toHaveCount(0);
});

test("R6 Hot Streak needs 5 in a row, not 4", async ({ page }) => {
  await startTopic(page, "Times tables");
  await answerCorrectly(page, 4);
  await page.getByRole("button", { name: "Home" }).click();
  await expect(earnedBadge(page, "Hot Streak")).toHaveCount(0);
  await startTopic(page, "Times tables");
  await answerCorrectly(page, 5);
  await page.getByRole("button", { name: "Home" }).click();
  await expect(earnedBadge(page, "Hot Streak")).toBeVisible();
});

test("R7 Perfect Round needs 10 out of 10, not 9", async ({ page }) => {
  await startTopic(page, "Division");
  await missQuestion(page);
  await answerCorrectly(page, 9);
  await page.getByRole("button", { name: "Pick another planet" }).click();
  await expect(earnedBadge(page, "Perfect Round")).toHaveCount(0);
  await page.getByRole("button", { name: "Division" }).click();
  await answerCorrectly(page, 10);
  await page.getByRole("button", { name: "Pick another planet" }).click();
  await expect(earnedBadge(page, "Perfect Round")).toBeVisible();
});

test("R8 badges are still there after a refresh", async ({ page }) => {
  await startTopic(page, "Division");
  await submit(page, await solve(page));
  await page.reload();
  await expect(earnedBadge(page, "First Star")).toBeVisible();
});
