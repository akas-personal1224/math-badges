"use strict";

/* ============================================================
   1. SETTINGS - change these to make the game easier or harder
   ============================================================ */
const QUESTIONS_PER_ROUND = 10;
const STREAK_FOR_BADGE = 5;
const STORAGE_KEY = "math-badges";

const TOPICS = {
  addsub:   { makeQuestion: makeAddSubQuestion,   color: "orange" },
  tables:   { makeQuestion: makeTablesQuestion,   color: "pink" },
  bigmult:  { makeQuestion: makeBigMultQuestion,  color: "green" },
  division: { makeQuestion: makeDivisionQuestion, color: "blue" },
  primes:   { makeQuestion: makePrimesQuestion,   color: "yellow" },
};

const CHEERS = [
  "Yes! You got it!",
  "Blast off! That's right!",
  "Super work!",
  "Out of this world!",
  "Correct! Zoom zoom!",
  "You're a math star!",
  "Nailed it!",
];

const BADGES = [
  {
    id: "first-star",
    name: "First Star",
    rule: "Get your first correct answer",
    art: '<path d="M50 6 L63 36 L95 39 L71 60 L78 92 L50 75 L22 92 L29 60 L5 39 L37 36 Z" fill="#ffd23c" stroke="#12205c" stroke-width="5" stroke-linejoin="round"/>',
  },
  {
    id: "hot-streak",
    name: "Hot Streak",
    rule: "Get 5 correct in a row",
    art: '<path d="M52 5 C56 28 84 38 82 65 C80 85 66 95 50 95 C34 95 18 85 18 64 C18 50 27 42 31 30 C36 36 38 40 40 46 C48 36 52 22 52 5 Z" fill="#ff8f2b" stroke="#12205c" stroke-width="5" stroke-linejoin="round"/><path d="M51 52 C54 64 66 66 65 77 C64 86 58 90 50 90 C42 90 36 85 36 77 C36 67 47 64 51 52 Z" fill="#ffd23c"/>',
  },
  {
    id: "perfect-round",
    name: "Perfect Round",
    rule: "Get 10 out of 10",
    art: '<circle cx="50" cy="50" r="30" fill="#ff6fac" stroke="#12205c" stroke-width="5"/><path d="M24 62 C4 74 0 82 6 85 C16 90 52 74 74 54 C94 36 100 22 94 17 C90 13 82 16 73 26" fill="none" stroke="#12205c" stroke-width="13" stroke-linecap="round"/><path d="M24 62 C4 74 0 82 6 85 C16 90 52 74 74 54 C94 36 100 22 94 17 C90 13 82 16 73 26" fill="none" stroke="#35c8ff" stroke-width="6" stroke-linecap="round"/>',
  },
];

/* ============================================================
   2. QUESTIONS
   Each function returns:
     text   - what the child sees
     answer - the right answer (a number, or "prime"/"composite")
     hint   - a kind nudge that does not give the answer away
     solved - the full answer, shown after a second miss
   ============================================================ */

// A random whole number from min to max, including both ends.
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function numberQuestion(text, answer, hint) {
  return { type: "number", text, answer, hint, solved: `${text} = ${answer}` };
}

function makeAddSubQuestion() {
  return Math.random() < 0.5 ? makeAddition() : makeSubtraction();
}

function makeAddition() {
  const total = randomInt(5, 100);
  const a = randomInt(1, total - 1);
  const b = total - a;
  const big = Math.max(a, b);
  const small = Math.min(a, b);
  const tensA = a - (a % 10);
  const tensB = b - (b % 10);

  let hint;
  if (small < 10) {
    hint = `Start at ${big} and count up ${small} more.`;
  } else if (a % 10 === 0 || b % 10 === 0) {
    const roundOne = a % 10 === 0 ? a : b;
    const other = a % 10 === 0 ? b : a;
    hint = `Start at ${other} and jump up by tens, ${roundOne / 10} times.`;
  } else {
    hint = `Add the tens: ${tensA} + ${tensB} = ${tensA + tensB}. ` +
           `Then add the ones: ${a % 10} + ${b % 10}. Now put them together.`;
  }
  return numberQuestion(`${a} + ${b}`, total, hint);
}

function makeSubtraction() {
  const a = randomInt(5, 100);
  const b = randomInt(1, a);
  const tens = b - (b % 10);
  const ones = b % 10;

  let hint;
  if (a === b) {
    hint = `You have ${a} and you take them all away. What is left?`;
  } else if (b < 10) {
    hint = `Start at ${a} and count back ${b}.`;
  } else if (ones === 0) {
    hint = `Start at ${a} and jump back by tens, ${tens / 10} times.`;
  } else {
    hint = `Take away the tens first: ${a} − ${tens} = ${a - tens}. Then take away ${ones} more.`;
  }
  return numberQuestion(`${a} − ${b}`, a - b, hint);
}

function makeTablesQuestion() {
  const table = randomInt(1, 15);
  const times = randomInt(1, 10);
  const hint = times === 1
    ? `This is just one group of ${table}.`
    : `${table} × ${times - 1} = ${table * (times - 1)}. Now add one more ${table}.`;
  return numberQuestion(`${table} × ${times}`, table * times, hint);
}

function makeBigMultQuestion() {
  const big = randomInt(100, 999);
  const small = randomInt(2, 9);
  // 324 becomes [300, 20, 4]; zeros are left out.
  const parts = [big - (big % 100), (big % 100) - (big % 10), big % 10].filter((p) => p > 0);
  const hint = parts.length === 1
    ? `Work out ${big / 100} × ${small}, then put two zeros on the end.`
    : `Break it up: ${parts.map((p) => `${p} × ${small} = ${p * small}`).join(", ")}. Now add them.`;
  return numberQuestion(`${big} × ${small}`, big * small, hint);
}

function makeDivisionQuestion() {
  const divisor = randomInt(1, 10);
  const answer = randomInt(1, 10);
  const total = divisor * answer;

  let hint;
  if (divisor === 1) {
    hint = `Put ${total} into just 1 group. How many are in it?`;
  } else if (answer > 5) {
    hint = `${divisor} × 5 = ${divisor * 5}. Keep adding ${divisor} until you reach ${total}.`;
  } else {
    hint = `Think: ${divisor} times what number makes ${total}?`;
  }
  return numberQuestion(`${total} ÷ ${divisor}`, answer, hint);
}

// The smallest number (bigger than 1) that divides n evenly.
// If that number is n itself, then n is prime.
function smallestFactor(n) {
  for (let f = 2; f * f <= n; f++) {
    if (n % f === 0) return f;
  }
  return n;
}

function makePrimesQuestion() {
  // Decide the answer first so that both answers come up equally often.
  const wantPrime = Math.random() < 0.5;
  let n;
  do {
    n = randomInt(2, 50);
  } while ((smallestFactor(n) === n) !== wantPrime);

  const factor = smallestFactor(n);
  let hint;
  if (!wantPrime) {
    hint = `Try sharing ${n} into ${factor} equal groups. Is anything left over?`;
  } else if (n <= 7) {
    hint = `A prime number has just two factors: 1 and itself. What multiplies to make ${n}?`;
  } else {
    hint = `Try sharing ${n} into 2, 3, 5 or 7 equal groups. Does it ever work with nothing left over?`;
  }
  return {
    type: "choice",
    text: `Is ${n} prime or composite?`,
    answer: wantPrime ? "prime" : "composite",
    hint,
    solved: wantPrime
      ? `${n} is prime: only 1 × ${n} makes ${n}`
      : `${n} is composite: ${factor} × ${n / factor} = ${n}`,
  };
}

// 10 different questions for one round.
function makeRound(topicId) {
  const questions = [];
  const used = new Set();
  while (questions.length < QUESTIONS_PER_ROUND) {
    const question = TOPICS[topicId].makeQuestion();
    if (!used.has(question.text)) {
      used.add(question.text);
      questions.push(question);
    }
  }
  return questions;
}

/* ============================================================
   3. SAVED BADGES
   Kept in this browser only. Nothing is sent anywhere.
   ============================================================ */
let earnedBadges = loadBadges();

function loadBadges() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    // Ignore anything that is not one of our badges.
    return Array.isArray(saved) ? BADGES.map((b) => b.id).filter((id) => saved.includes(id)) : [];
  } catch {
    return []; // Storage is blocked or damaged: start with no badges.
  }
}

function saveBadges() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(earnedBadges));
  } catch {
    // Storage is blocked: badges still work until the page is closed.
  }
}

// Gives the badge and returns true, or returns false if it was already earned.
function earnBadge(id) {
  if (earnedBadges.includes(id)) return false;
  earnedBadges.push(id);
  saveBadges();
  return true;
}

/* ============================================================
   4. GAME STATE
   ============================================================ */
let topicId = null;
let questions = [];
let position = 0;        // which question we are on, starting from 0
let triesUsed = 0;       // wrong tries on this question
let answered = false;    // true once this question is finished
let answeredAt = 0;      // when it was finished (see goNext)
let firstTryCount = 0;
let secondTryCount = 0;
let missed = [];         // questions to look at again
let streak = 0;          // first-try correct answers in a row; carries on between rounds
let lastCheer = "";

/* ============================================================
   5. SHOWING THINGS ON THE PAGE
   ============================================================ */
const $ = (id) => document.getElementById(id);
const keypadButtons = document.querySelectorAll("#keypad button");
const choiceButtons = document.querySelectorAll("#choices button");

function showScreen(id) {
  for (const screen of document.querySelectorAll(".screen")) {
    screen.hidden = screen.id !== id;
  }
  window.scrollTo(0, 0);
}

function badgeHtml(badge) {
  return `<li class="badge">
    <svg viewBox="0 0 100 100" aria-hidden="true">${badge.art}</svg>
    <span class="badge-name">${badge.name}</span>
    <span class="badge-rule">${badge.rule}</span>
  </li>`;
}

function showHome() {
  $("badge-shelf").innerHTML = BADGES.map((badge) =>
    earnedBadges.includes(badge.id)
      ? badgeHtml(badge)
      : `<li class="badge empty"><span class="badge-rule">Empty spot</span><span class="badge-name">${badge.rule}</span></li>`
  ).join("");
  showScreen("home-screen");
}

function setFeedback(message, style) {
  $("feedback").textContent = message;
  $("feedback").className = `feedback ${style}`;
}

function showStreak() {
  $("streak-text").textContent = streak >= 2 ? `${streak} in a row!` : "";
}

function showQuestion() {
  const question = questions[position];
  const isNumber = question.type === "number";
  triesUsed = 0;
  answered = false;

  $("progress-text").textContent = `Question ${position + 1} of ${QUESTIONS_PER_ROUND}`;
  $("rocket").style.setProperty("--step", position);
  showStreak();

  $("question").textContent = isNumber ? `${question.text} = ?` : question.text;
  $("question").classList.toggle("words", !isNumber);
  setFeedback("", "");

  $("answer-input").hidden = !isNumber;
  $("answer-input").value = "";
  $("answer-input").readOnly = false;
  $("keypad").hidden = !isNumber;
  $("choices").hidden = isNumber;
  for (const button of [...keypadButtons, ...choiceButtons]) button.disabled = false;

  $("action-button").textContent = "Check";
  $("action-button").classList.remove("next");
  $("action-button").hidden = !isNumber; // Prime/Composite buttons answer by themselves

  (isNumber ? $("answer-input") : $("question")).focus({ preventScroll: true });
}

function showResults() {
  $("results-title").textContent =
    firstTryCount === QUESTIONS_PER_ROUND ? "A perfect landing!" : "You landed!";
  $("results-score").textContent = `${firstTryCount} out of ${QUESTIONS_PER_ROUND} on the first try`;
  $("results-detail").textContent =
    secondTryCount > 0 ? `And ${secondTryCount} more on the second try. Good sticking with it!` : "";

  $("review").hidden = missed.length === 0;
  $("review-list").replaceChildren(...missed.map((question) => {
    const item = document.createElement("li");
    item.textContent = question.solved;
    return item;
  }));

  showScreen("results-screen");
  $("results-title").focus({ preventScroll: true });
}

function showNewBadges(ids) {
  if (ids.length === 0) return;
  $("badge-dialog-title").textContent =
    ids.length === 1 ? "You earned a badge!" : `You earned ${ids.length} badges!`;
  $("new-badges").innerHTML = BADGES.filter((b) => ids.includes(b.id)).map(badgeHtml).join("");
  $("badge-dialog").showModal();
}

/* ============================================================
   6. PLAYING THE GAME
   ============================================================ */
function startRound(id) {
  topicId = id;
  questions = makeRound(id);
  position = 0;
  firstTryCount = 0;
  secondTryCount = 0;
  missed = [];
  $("destination").className = `planet destination ${TOPICS[id].color}`;
  showScreen("quiz-screen");
  showQuestion();
}

// Checks what was typed. Blank or non-number answers do not use up a try.
function checkTypedAnswer() {
  const typed = $("answer-input").value.trim();
  if (typed === "") {
    setFeedback("Type a number first, then press Check.", "hint");
  } else if (!/^[0-9]+$/.test(typed)) {
    setFeedback("Oops, use numbers only. Try again!", "hint");
    $("answer-input").select();
  } else {
    checkAnswer(Number(typed));
  }
}

function checkAnswer(given) {
  if (answered) return;
  const question = questions[position];

  if (given === question.answer) {
    handleCorrect();
    return;
  }

  triesUsed++;
  streak = 0;
  showStreak();

  if (triesUsed === 1) {
    setFeedback(`Not quite. ${question.hint}`, "hint");
    if (question.type === "number") $("answer-input").select();
  } else {
    missed.push(question);
    setFeedback(`Good try! ${question.solved}. You'll get the next one.`, "hint");
    finishQuestion();
  }
}

function handleCorrect() {
  const newBadges = [];
  const firstTry = triesUsed === 0;

  if (firstTry) {
    firstTryCount++;
    streak++;
  } else {
    secondTryCount++;
    missed.push(questions[position]);
  }

  // The three badge rules
  if (earnBadge("first-star")) newBadges.push("first-star");
  if (streak >= STREAK_FOR_BADGE && earnBadge("hot-streak")) newBadges.push("hot-streak");
  if (firstTryCount === QUESTIONS_PER_ROUND && earnBadge("perfect-round")) newBadges.push("perfect-round");

  // Pick a cheer that is different from the last one.
  const options = CHEERS.filter((cheer) => cheer !== lastCheer);
  lastCheer = options[randomInt(0, options.length - 1)];
  setFeedback(lastCheer, "good");

  showStreak();
  finishQuestion();
  showNewBadges(newBadges);
}

function finishQuestion() {
  answered = true;
  answeredAt = Date.now();
  $("rocket").style.setProperty("--step", position + 1);
  $("answer-input").readOnly = true;
  for (const button of [...keypadButtons, ...choiceButtons]) button.disabled = true;

  const isLast = position === QUESTIONS_PER_ROUND - 1;
  $("action-button").textContent = isLast ? "Finish" : "Next";
  $("action-button").classList.add("next");
  $("action-button").hidden = false;
  $("action-button").focus({ preventScroll: true });
}

function goNext() {
  // A quick double tap on Check should not skip past the message.
  if (Date.now() - answeredAt < 500) return;
  position++;
  if (position < QUESTIONS_PER_ROUND) {
    showQuestion();
  } else {
    showResults();
  }
}

/* ============================================================
   7. BUTTONS AND KEYS
   ============================================================ */
for (const button of document.querySelectorAll(".topic")) {
  button.addEventListener("click", () => startRound(button.dataset.topic));
}

$("answer-form").addEventListener("submit", (event) => {
  event.preventDefault(); // stop the browser from reloading the page
  if (answered) {
    goNext();
  } else if (questions[position].type === "number") {
    checkTypedAnswer();
  }
});

for (const button of keypadButtons) {
  // Keep the typing cursor in the answer box when a key is tapped.
  button.addEventListener("mousedown", (event) => event.preventDefault());
  button.addEventListener("click", () => {
    const input = $("answer-input");
    const key = button.dataset.key;
    // Highlighted text (after a wrong try) is replaced, just like real typing.
    const allSelected = input.value !== "" &&
      input.selectionStart === 0 && input.selectionEnd === input.value.length;
    const current = allSelected ? "" : input.value;

    if (key === "clear") input.value = "";
    else if (key === "back") input.value = current.slice(0, -1);
    else if (current.length < input.maxLength) input.value = current + key;
    input.setSelectionRange(input.value.length, input.value.length);
  });
}

for (const button of choiceButtons) {
  button.addEventListener("click", () => {
    checkAnswer(button.dataset.choice);
    if (!answered) button.disabled = true; // this one was wrong, so try the other
  });
}

$("quit-button").addEventListener("click", showHome);
$("home-button").addEventListener("click", showHome);
$("again-button").addEventListener("click", () => startRound(topicId));
$("badge-close").addEventListener("click", () => $("badge-dialog").close());

// Holding down Enter should not race through the questions.
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.repeat) event.preventDefault();
});

showHome();
