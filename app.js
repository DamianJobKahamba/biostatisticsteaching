"use strict";

const designs = {
  cross: { name: "Cross-sectional study", how: "Measure exposure and disease in people at one point in time.",
    ex: "You survey 500 residents this month about salt intake and check their blood pressure.",
    good: "Quick, fairly cheap, gives prevalence.", bad: "Cannot usually show which came first.",
    r: { cost: 3, speed: 3, rare: 1, inc: 1, cause: 1 } },
  cc: { name: "Case-control study", how: "Start with people who have the disease and people who do not, then look back at exposures.",
    ex: "You take 50 people with a rare disease and 100 without it and ask what they were exposed to.",
    good: "Efficient for rare diseases.", bad: "Prone to recall and selection bias. Cannot measure incidence directly.",
    r: { cost: 3, speed: 3, rare: 3, inc: 1, cause: 2 } },
  retro: { name: "Retrospective cohort study", how: "Use past records to group people by exposure, then see who later developed disease.",
    ex: "You use old employment files to compare exposed and unexposed workers.",
    good: "Faster and cheaper than waiting. Can measure incidence.", bad: "Only as good as the old records.",
    r: { cost: 2, speed: 3, rare: 1, inc: 3, cause: 2 } },
  pro: { name: "Prospective cohort study", how: "Group people by exposure now and follow them forward.",
    ex: "You follow smokers and non-smokers for 10 years.",
    good: "Exposure is measured before disease. Measures incidence.", bad: "Slow, costly, and people drop out.",
    r: { cost: 1, speed: 1, rare: 1, inc: 3, cause: 2 } },
  rct: { name: "Randomized controlled trial", how: "Randomly assign who gets an intervention, then follow both groups.",
    ex: "A computer decides who receives a new exercise program.",
    good: "Strongest evidence that an intervention caused a change.", bad: "Costly, and you may never assign a harmful exposure.",
    r: { cost: 1, speed: 1, rare: 1, inc: 3, cause: 3 } }
};
const order = ["cross", "cc", "retro", "pro", "rct"];

const criteria = {
  cost: { label: "Low cost", words: ["High cost", "Medium cost", "Lower cost"] },
  speed: { label: "Fast answer", words: ["Slow", "Medium", "Fast"] },
  rare: { label: "Works for a rare disease", words: ["Poor", "Fair", "Good"] },
  inc: { label: "Can measure incidence", words: ["No", "Partly", "Yes"] },
  cause: { label: "Strength of evidence for cause", words: ["Weak", "Moderate", "Strong"] }
};

const cases = [
  { level: "Easy", title: "Blood pressure on campus",
    text: "The student health center asks: what percentage of students have high blood pressure today? They need the answer this semester on a small budget.",
    out: { cc: "It starts by choosing people with and without disease, so it cannot tell you how common the disease is.",
      retro: "Past records cannot tell you how common high blood pressure is across students today.",
      rct: "There is no intervention to assign. You only want to measure." },
    best: ["cross"],
    fb: { cross: "A snapshot answers a 'how common is it now' question quickly and cheaply. The trade-off: it cannot tell you what caused the high blood pressure.",
      pro: "Your first measurement would give the prevalence, but following people afterwards spends time and money the question does not need." } },
  { level: "Easy", title: "The rare cancer",
    text: "Doctors have found 40 people with a very rare cancer. You must find out which past exposures may be linked to it. Money is limited and there are no old exposure records.",
    out: { cross: "A one-time survey of the general population would find almost no one with this cancer.",
      retro: "There are no old exposure records to build the groups from.",
      rct: "You cannot assign people to an exposure that might cause cancer." },
    best: ["cc"],
    fb: { cc: "You start with the cases you already have, so you do not wait for rare events. The trade-off: people may remember their past inaccurately, and choosing fair controls is hard.",
      pro: "You could follow thousands of people for years and still see only a handful of cases. The wait and the cost are very high." } },
  { level: "Medium", title: "The factory solvent",
    text: "A factory used a solvent from 1995 to 2010. Complete job records show who worked with it and who did not, and they can be linked to health records. The health department wants to compare the risk of kidney disease, within a year.",
    out: { cross: "Surveying today's workers misses those who left or died, and may not show whether exposure came first.",
      rct: "It is unethical to assign people to a possibly harmful solvent." },
    best: ["retro"],
    fb: { retro: "The history is already recorded, so you get risk in both groups without waiting. The trade-off: you cannot collect details the old records left out, such as smoking.",
      cc: "This is possible and efficient, but it does not directly give the risk in each group, which the health department asked for.",
      pro: "Following workers from today will not give an answer within a year, and the exposure ended long ago." } },
  { level: "Medium", title: "Text message reminders",
    text: "A clinic wants to know whether a new text message program improves blood pressure medicine use. No one has received it yet. They can enroll 300 patients for six months.",
    out: { cross: "A single snapshot cannot test a program that has not started.",
      cc: "There is no past exposure to the program to look back at.",
      retro: "No records of this program exist because it is new." },
    best: ["rct"],
    fb: { rct: "Random assignment balances the groups on average, including things you did not measure. The trade-off: more work, and results may not apply to patients unlike those enrolled.",
      pro: "If patients choose whether to join, motivated patients may sign up more often. You could not tell the program's effect from their motivation." } },
  { level: "Hard", title: "Vaping and lung disease",
    text: "A community group asks whether vaping leads to chronic lung disease. Disease may take many years to appear, funding is limited, and leaders want something to act on soon. Old medical records rarely mention vaping.",
    out: { cross: "A snapshot cannot tell you whether vaping came before the lung disease.",
      rct: "It is unethical to ask people to start vaping." },
    best: ["pro", "cc"],
    fb: { pro: "Defensible: you measure vaping before disease appears. The trade-off: years of waiting, high cost and people dropping out.",
      cc: "Defensible: faster and cheaper. The trade-off: recall bias, and people with lung disease may have changed their vaping habits because they were ill.",
      retro: "Weak here: the records rarely say who vaped, so you cannot reliably form the exposure groups." } }
];

const app = document.getElementById("app");
const stepNames = ["Start", "Teaser", "Learn", "Decide", "Summary"];
let state;

function reset() { state = { guess: null, learn: 0, i: 0, choices: [] }; home(); }

function el(tag, attrs, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === "onclick" || k === "oninput") node[k] = v;
    else if (v !== false && v != null) node.setAttribute(k, v === true ? "" : v);
  }
  node.append(...kids.filter(k => k != null));
  return node;
}
const p = (t, cls) => el("p", { class: cls }, t);
const btn = (t, fn, cls) => el("button", { type: "button", class: cls, onclick: fn }, t);

function show(step, ...nodes) {
  document.getElementById("steps").replaceChildren(
    ...stepNames.map((n, i) => el("span", { class: i === step ? "on" : "" }, n)));
  app.replaceChildren(el("section", { class: "card" }, ...nodes));
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function home() {
  show(0,
    el("h1", null, "Module 1: Why this study design?"),
    p("You are the investigator. You will not memorize definitions first. You will face problems, make choices and defend them."),
    p("About 20 minutes. Coming next: extent of disease, probability, confidence intervals, hypothesis testing and logistic regression.", "muted"),
    el("div", { class: "row" }, btn("Begin", teaser)));
}

function teaser() {
  const fb = el("div", { "aria-live": "polite" });
  const next = btn("Show me the designs", learn);
  next.disabled = true;
  const opts = [["pro", "Follow healthy people and wait to see who gets the cancer"],
    ["cc", "Find people who already have it and look into their past"],
    ["cross", "Survey the whole town once"],
    ["rct", "Assign people to different exposures and compare"]];
  const box = el("div", { class: "options" });
  opts.forEach(([key, label]) => {
    const b = btn(label, () => {
      state.guess = key;
      box.querySelectorAll("button").forEach(x => x.classList.toggle("selected", x === b));
      fb.replaceChildren(el("div", { class: "feedback" }, "Guess saved for this visit. You will meet this problem again, so keep your reason in mind."));
      next.disabled = false;
    }, "option");
    box.append(b);
  });
  show(1,
    el("h1", null, "First, your instinct"),
    el("div", { class: "scenario" }, "A very rare cancer has appeared and your budget is small. How would you study what is linked to it?"),
    box, fb, el("div", { class: "row" }, next));
}

function learn() {
  const d = designs[order[state.learn]];
  const last = state.learn === order.length - 1;
  show(2,
    p(`Design ${state.learn + 1} of ${order.length}`, "muted"),
    el("h1", null, d.name), p(d.how),
    el("div", { class: "scenario" }, d.ex),
    el("div", { class: "feedback good" }, "Why choose it: " + d.good),
    el("div", { class: "feedback warn" }, "Why not: " + d.bad),
    el("div", { class: "row" },
      state.learn > 0 ? btn("Back", () => { state.learn--; learn(); }, "ghost") : null,
      btn(last ? "Start deciding" : "Next design", () => {
        if (last) ruleOut(); else { state.learn++; learn(); }
      })));
}

function header(c, stage) {
  return [p(`Case ${state.i + 1} of ${cases.length} · ${c.level} · ${stage}`, "muted"),
    el("h1", null, c.title), el("div", { class: "scenario" }, c.text)];
}

function ruleOut() {
  const c = cases[state.i];
  const picked = new Set();
  const fb = el("div", { "aria-live": "polite" });
  const box = el("div", { class: "options" });
  order.forEach(key => {
    const b = el("button", { type: "button", class: "option", "aria-pressed": "false" }, designs[key].name);
    b.onclick = () => {
      picked.has(key) ? picked.delete(key) : picked.add(key);
      b.classList.toggle("selected");
      b.setAttribute("aria-pressed", picked.has(key));
    };
    box.append(b);
  });
  const next = btn("Next: what matters most?", () => priorities());
  next.hidden = true;
  const check = btn("Check", () => {
    const wrong = [...picked].filter(k => !c.out[k]);
    const missed = Object.keys(c.out).filter(k => !picked.has(k));
    const ok = !wrong.length && !missed.length;
    fb.replaceChildren(
      el("div", { class: "feedback " + (ok ? "good" : "warn") },
        ok ? "Exactly right." : "Not quite. Compare your choices with these reasons."),
      ...Object.entries(c.out).map(([k, why]) => el("div", { class: "feedback" }, `Rule out ${designs[k].name}: ${why}`)),
      ...wrong.map(k => el("div", { class: "feedback" }, `Keep ${designs[k].name} for now. It may not be ideal, but it is not ruled out yet.`)));
    box.querySelectorAll("button").forEach(x => x.disabled = true);
    check.hidden = true;
    next.hidden = false;
  });
  show(3, ...header(c, "Step 1: Rule out"),
    el("h2", null, "Which designs cannot answer this, or would be unethical or impractical?"),
    p("Select all that apply.", "muted"), box, fb, el("div", { class: "row" }, check, next));
}

function priorities() {
  const c = cases[state.i];
  const picked = [];
  const next = btn("Compare the designs", () => compare(picked));
  next.disabled = true;
  const box = el("div", { class: "options" });
  Object.entries(criteria).forEach(([key, cr]) => {
    const b = el("button", { type: "button", class: "option", "aria-pressed": "false" }, cr.label);
    b.onclick = () => {
      const at = picked.indexOf(key);
      if (at >= 0) picked.splice(at, 1);
      else if (picked.length < 2) picked.push(key);
      box.querySelectorAll("button").forEach((x, i) => {
        const on = picked.includes(Object.keys(criteria)[i]);
        x.classList.toggle("selected", on);
        x.setAttribute("aria-pressed", on);
      });
      next.disabled = picked.length === 0;
    };
    box.append(b);
  });
  show(3, ...header(c, "Step 2: Priorities"),
    el("h2", null, "What matters most here? Choose one or two."), box,
    el("div", { class: "row" }, next));
}

function compare(picked) {
  const c = cases[state.i];
  const left = order.filter(k => !c.out[k]);
  const table = el("table", null,
    el("thead", null, el("tr", null, el("th", null, "Design"), ...picked.map(k => el("th", null, criteria[k].label)))),
    el("tbody", null, ...left.map(d => el("tr", null, el("td", null, designs[d].name),
      ...picked.map(k => el("td", null, criteria[k].words[designs[d].r[k] - 1]))))));
  const reason = el("textarea", { id: "reason", placeholder: "I chose this design because..." });
  let choice = null;
  const submit = btn("Submit my decision", () => result(choice, reason.value.trim()));
  submit.disabled = true;
  const ready = () => submit.disabled = !(choice && reason.value.trim().length >= 15);
  reason.oninput = ready;
  const box = el("div", { class: "options" });
  left.forEach(k => {
    const b = btn(designs[k].name, () => {
      choice = k;
      box.querySelectorAll("button").forEach(x => x.classList.toggle("selected", x === b));
      ready();
    }, "option");
    box.append(b);
  });
  show(3, ...header(c, "Step 3: Decide"),
    el("h2", null, "How the remaining designs usually compare"),
    el("div", { class: "table-wrap" }, table),
    p("These are general ratings. Real studies can differ.", "muted"),
    el("h2", null, "Your choice"), box,
    el("label", { for: "reason" }, "Your reason (a short sentence)"), reason,
    el("div", { class: "row" }, submit, btn("Change priorities", priorities, "ghost")));
}

function result(choice, reason) {
  const c = cases[state.i];
  const ok = c.best.includes(choice);
  state.choices[state.i] = choice;
  const last = state.i === cases.length - 1;
  show(3, ...header(c, "What your choice means"),
    el("div", { class: "feedback " + (ok ? "good" : "warn") },
      el("strong", null, ok ? (c.best.length > 1 ? "A defensible choice. " : "Strong choice. ") : "Think again. "),
      `${designs[choice].name}: ${c.fb[choice]}`),
    el("div", { class: "feedback" }, el("strong", null, "Your reason: "), reason),
    ok ? null : el("div", { class: "feedback good" }, `A stronger option: ${designs[c.best[0]].name}. ${c.fb[c.best[0]]}`),
    el("div", { class: "row" },
      btn(last ? "See my summary" : "Next case", () => {
        if (last) summary(); else { state.i++; ruleOut(); }
      }),
      ok ? null : btn("Try this case again", ruleOut, "ghost")));
}

function summary() {
  const guess = state.guess === "cc"
    ? "Your first instinct on the rare cancer was case-control. Now you can explain why."
    : `Your first instinct on the rare cancer was ${designs[state.guess].name.toLowerCase()}. For that problem, case-control fits best because it starts with the cases you already have.`;
  const rows = cases.map((c, i) => el("tr", null, el("td", null, c.title), el("td", null, c.level),
    el("td", null, designs[state.choices[i]].name)));
  show(4,
    el("h1", null, "Your decisions"), p(guess),
    el("div", { class: "table-wrap" }, el("table", null,
      el("thead", null, el("tr", null, el("th", null, "Case"), el("th", null, "Level"), el("th", null, "You chose"))),
      el("tbody", null, ...rows))),
    el("div", { class: "scenario" }, "Before choosing a design, ask: What is my question? What is ethical? How common are the disease and the exposure? What data already exist? How much time and money do I have?"),
    el("div", { class: "row" }, btn("Start over", reset)));
}

reset();
