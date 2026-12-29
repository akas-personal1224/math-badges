// Shared steps, so the tests can read like test cases.
const { expect } = require("@playwright/test");

// Works out the answer from the question on the screen, as a child would.
// It never reads the answer from script.js, so a wrong answer there is caught.
async function solve(page) {
  const text = await page.locator("#question").innerText(); // "12 + 7 = ?"
  const [left, sign, right] = text.split(" ");
  const a = Number(left);
  const b = Number(right);
  return { "+": a + b, "−": a - b, "×": a * b, "÷": a / b }[sign];
}

async function submit(page, value) {
  await page.locator("#answer-input").fill(String(value));
  await page.getByRole("button", { name: "Check" }).click();
}

async function closeBadgePopup(page) {
  const button = page.getByRole("button", { name: "Hooray!" });
  if (await button.isVisible()) await button.click();
}

async function next(page) {
  await page.waitForTimeout(550); // the site ignores double taps for half a second
  await page.locator("#action-button").click();
}

// Answers this many questions correctly, moving on after each one.
async function answerCorrectly(page, count) {
  for (let i = 0; i < count; i++) {
    await submit(page, await solve(page));
    await expect(page.locator("#feedback")).toHaveClass(/good/);
    await closeBadgePopup(page);
    await next(page);
  }
}

async function missQuestion(page) {
  const wrong = (await solve(page)) + 1;
  await submit(page, wrong);
  await submit(page, wrong);
  await next(page);
}

async function startTopic(page, name) {
  await page.goto("./");
  await page.getByRole("button", { name }).click();
}

function earnedBadge(page, name) {
  return page.locator("#badge-shelf .badge:not(.empty)", { hasText: name });
}

module.exports = { solve, submit, closeBadgePopup, next, answerCorrectly, missQuestion, startTopic, earnedBadge };
