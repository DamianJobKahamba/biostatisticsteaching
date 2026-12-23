"use strict";
const NAMES = { cross: "Cross-sectional study", cc: "Case-control study", retro: "Retrospective cohort study",
  pro: "Prospective cohort study", rct: "Randomized controlled trial" };

const CLUES = {
  burden: "Wants to know how common something is now",
  once: "Everything is measured at one point in time",
  rare: "The disease or exposure is rare",
  startd: "Starts with people who already have the disease",
  lookback: "Looks back to find past exposures",
  records: "Past records already exist",
  pastexp: "The exposure happened long ago",
  groups: "Groups are formed by exposure, which the researcher does not assign",
  incidence: "Wants new cases over time (incidence or risk)",
  free: "Starts with people who do not have the disease yet",
  follow: "Follows people forward in time",
  action: "Tests whether an action causes a change",
  assign: "The researcher gives the intervention",
  random: "Chance decides who is in each group",
  limits: "Time or money is limited"
};

const WHY = {
  cross: "You only need a snapshot of how common something is. Following people or assigning anything would add cost without answering a different question. It cannot usually show which came first.",
  cc: "You start from people who already have the disease and look back, so you do not wait for rare cases. It cannot give incidence directly, and memory and control selection can bias it.",
  retro: "Exposure and disease have already happened and are on record, so you can compare risk without waiting. It is only as good as those records.",
  pro: "You measure exposure first, then wait for disease, so you can count new cases. It is slow and costly, and people drop out.",
  rct: "The researcher assigns the intervention by chance, which gives the strongest evidence of cause. It can be costly, and harmful exposures must never be assigned."
};

const WALK = [
  { d: "cc", text: "A hospital has seen {startd:25 people with a rare cancer of the gallbladder}. The director asks what may be linked to it. {rare:Very few people ever get this cancer}. {limits:The budget covers one year}, so the team can {lookback:ask about what happened in people's past}.",
    rows: ["Find exposures linked to a disease", "Very rare", "Disease is already here; exposure is in the past", "No, cases already exist", "No, and exposures cannot be assigned", "Limited: one year"],
    need: "starts with the people who are already sick, picks similar people who are not, and looks backward to compare what each group was exposed to",
    def: "A case-control study selects people with a disease (cases) and without it (controls), then compares their past exposures. Its usual measure is the odds ratio." },
  { d: "cross", text: "A university president asks {burden:what percentage of students are food insecure today}. The answer will set this year's pantry budget. {limits:There are three weeks and little money}. Each student selected will {once:answer one short survey}.",
    rows: ["Describe how common a problem is", "Not rare", "Now", "No", "Nothing to assign", "Very limited: three weeks"],
    need: "takes one snapshot of a sample and counts how many have the problem at that moment",
    def: "A cross-sectional study measures exposure and outcome in a population at one point in time. It gives prevalence." },
  { d: "pro", text: "A public health team asks whether poor sleep raises the chance of developing hypertension. They {free:enroll students who do not have hypertension}, {groups:record how long each one usually sleeps}, and can {follow:check them again every year for six years} to count {incidence:who newly develops it}.",
    rows: ["Test a link, with exposure measured first", "Not rare", "Disease has not happened yet", "Yes", "No, you should not force poor sleep", "Long-term funding is needed"],
    need: "starts with disease-free people, notes their exposure, and follows them forward to compare how many become ill",
    def: "A prospective cohort study groups disease-free people by exposure and follows them forward. It measures incidence and relative risk." },
  { d: "rct", text: "A clinic has designed {action:a nutrition coaching program and wants to know whether it lowers blood pressure}. Nobody has had it yet. {assign:The team can offer it to some patients}, and {random:a computer can choose them by chance}.",
    rows: ["Test whether an action causes a change", "Not rare", "The intervention and outcome are still to come", "Change in outcome over time", "Yes, it is ethical and can be assigned", "Money and staff for follow-up are needed"],
    need: "lets the researcher assign the program by chance and then compares what happens in both groups",
    def: "A randomized controlled trial assigns participants to an intervention or comparison group by chance and follows them for outcomes." },
  { d: "retro", text: "A company used a solvent {pastexp:from 1998 to 2008}. {records:Job files and medical records from those years still exist}. The health department wants to {groups:compare workers who handled the solvent with those who did not} on {incidence:how many later developed kidney disease}. {limits:It needs an answer within a year}.",
    rows: ["Compare risk between exposed and unexposed", "The exposure is special to one workplace", "Exposure and disease have already happened", "Yes, and records allow it", "No, it would be unethical", "Limited time, but data exist"],
    need: "uses old records to place people in exposed and unexposed groups, then traces forward in those records to see who became ill",
    def: "A retrospective (historical) cohort study uses past records to group people by exposure and follow their outcomes up to the present." }
];
const FACTORS = ["Objective", "Rarity", "Time", "Need incidence?", "Can we assign it?", "Resources"];

function h(tag, attrs, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k.startsWith("on")) n[k] = v; else if (v != null) n.setAttribute(k, v);
  }
  n.append(...kids.filter(x => x != null));
  return n;
}
const button = (t, fn, cls) => h("button", { type: "button", class: cls, onclick: fn }, t);
const parts = text => text.split(/(\{\w+:[^}]+\})/).filter(Boolean).map(s => {
  const m = s.match(/^\{(\w+):([^}]+)\}$/);
  return m ? { key: m[1], text: m[2] } : { text: s };
});

/* ---------- Walkthrough ---------- */
const tabs = document.getElementById("tabs");
const walk = document.getElementById("walk");

function openWalk(i) {
  const s = WALK[i];
  [...tabs.children].forEach((b, j) => b.classList.toggle("on", i === j));
  const notes = h("div");
  const after = h("div");
  const seen = new Set();
  const list = parts(s.text);
  const total = list.filter(x => x.key).length;
  const go = button("Analyze the factors", () => {
    go.disabled = true;
    after.append(
      h("h3", null, "What the factors say"),
      h("div", { class: "table-wrap" }, h("table", null, h("tbody", null,
        ...FACTORS.map((f, k) => h("tr", null, h("th", null, f), h("td", null, s.rows[k])))))),
      h("div", { class: "note warn" }, h("strong", null, "So you need a study that "), s.need + "."),
      h("p", null, "Which design do you think this is? Guess before you reveal it."),
      button("Reveal the design", e => {
        e.target.disabled = true;
        after.append(h("div", { class: "note" }, h("h3", null, NAMES[s.d]), h("p", null, s.def), h("p", null, "Why here, and the trade-off: " + WHY[s.d])));
      }));
  });
  go.disabled = true;
  const text = h("div", { class: "scenario" }, ...list.map(x => !x.key ? x.text : button(x.text, e => {
    e.target.classList.add("seen");
    if (!seen.has(x.text)) {
      seen.add(x.text);
      notes.append(h("div", { class: "note" }, h("strong", null, `"${x.text}" → `), CLUES[x.key]));
    }
    if (seen.size === total) go.disabled = false;
  }, "clue")));
  walk.replaceChildren(h("h3", null, `Scenario ${i + 1}`), text, notes,
    h("p", { class: "muted" }, "Open every shaded phrase to continue."), h("div", { class: "row" }, go), after);
}
WALK.forEach((_, i) => tabs.append(button(`Scenario ${i + 1}`, () => openWalk(i))));
openWalk(0);

/* ---------- Practice ---------- */
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const bank = shuffle([...SCENARIOS]);
const results = new Map();
const game = document.getElementById("game");

function play(i) {
  const [design, raw] = bank[i];
  const chunks = [];
  parts(raw).forEach(x => {
    if (x.key) chunks.push(x);
    else (x.text.match(/[^,.]+[,.]?|[,.]/g) || []).forEach(t => chunks.push({ text: t }));
  });
  const jump = h("select", { "aria-label": "Choose a scenario", onchange: e => play(+e.target.value) },
    ...bank.map((_, k) => h("option", { value: k }, `Scenario ${k + 1}${results.has(k) ? (results.get(k) ? " ✓" : " ✗") : ""}`)));
  jump.value = i;
  const score = h("p", { class: "muted" }, `Designs chosen correctly: ${[...results.values()].filter(Boolean).length} of ${results.size} attempted`);
  const area = h("div");
  const picked = new Set();
  const spans = [];
  let locked = false;
  const text = h("div", { class: "scenario" });
  chunks.forEach((c, k) => {
    const words = c.text.trim();
    if (!/\w/.test(words)) { text.append(c.text); return; }
    const toggle = () => {
      if (locked) return;
      picked.has(k) ? picked.delete(k) : picked.add(k);
      span.classList.toggle("picked");
      span.setAttribute("aria-pressed", picked.has(k));
    };
    const span = h("span", { class: "chunk", tabindex: "0", role: "button", "aria-pressed": "false", onclick: toggle,
      onkeydown: e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } } }, words);
    spans[k] = span;
    text.append(/^\s/.test(c.text) ? " " : "", span, /\s$/.test(c.text) ? " " : "");
  });

  const clues = chunks.filter(c => c.key);
  const check = button("Check my clues", () => {
    locked = true;
    check.disabled = true;
    let found = 0;
    chunks.forEach((c, k) => {
      if (!spans[k]) return;
      spans[k].classList.remove("picked");
      if (c.key) { spans[k].classList.add(picked.has(k) ? "right" : "missed"); if (picked.has(k)) found++; }
      else if (picked.has(k)) spans[k].classList.add("wrong");
    });
    match(found);
  });

  function match(found) {
    const options = shuffle([...new Set([...clues.map(c => c.key),
      ...shuffle(Object.keys(CLUES).filter(k => !clues.some(c => c.key === k))).slice(0, 2)])]);
    const selects = [];
    const next = button("Check meanings", () => {
      let ok = 0;
      selects.forEach((sel, k) => {
        const good = sel.value === clues[k].key;
        if (good) ok++;
        sel.disabled = true;
        sel.after(h("div", { class: "muted" }, good ? "✓ Correct" : "✗ It means: " + CLUES[clues[k].key]));
      });
      next.disabled = true;
      choose(ok);
    });
    next.disabled = true;
    area.append(h("p", null, `You found ${found} of ${clues.length} clues (green). Orange ones were missed.`), h("h3", null, "What does each clue tell you?"),
      ...clues.map(c => {
        const sel = h("select", { "aria-label": "Meaning of " + c.text, onchange: () => next.disabled = selects.some(x => !x.value) },
          h("option", { value: "" }, "Choose a meaning"), ...options.map(k => h("option", { value: k }, CLUES[k])));
        selects.push(sel);
        return h("div", { class: "match" }, h("span", { class: "clue" }, c.text), sel);
      }), h("div", { class: "row" }, next));
  }

  function choose(ok) {
    const out = h("div");
    const row = h("div", { class: "row" });
    Object.entries(NAMES).forEach(([k, name]) => row.append(button(name, () => {
      [...row.children].forEach(b => b.disabled = true);
      const right = k === design;
      results.set(i, right);
      score.textContent = `Designs chosen correctly: ${[...results.values()].filter(Boolean).length} of ${results.size} attempted`;
      jump.options[i].textContent = `Scenario ${i + 1} ${right ? "✓" : "✗"}`;
      out.append(h("div", { class: "note" + (right ? "" : " warn") },
        h("strong", null, right ? "Correct. " : `Not this one. It is a ${NAMES[design].toLowerCase()}. `), WHY[design]),
        h("div", { class: "row" }, button("Try again", () => play(i), "ghost"),
          button("Next scenario", () => play((i + 1) % bank.length))));
    }, "ghost")));
    area.append(h("p", null, `Meanings correct: ${ok} of ${clues.length}.`), h("h3", null, "So which design is it?"), row, out);
  }

  game.replaceChildren(jump, score, text,
    h("p", { class: "muted" }, "Step 1: tap the phrases that help you decide. Tap again to undo."),
    h("div", { class: "row" }, check), area);
}
play(0);
