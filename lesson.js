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

/* ---------- Text you can edit ---------- */
const FAMILY = [
  {
    "who": "Auntie",
    "think": "First, how big is this problem?",
    "ask": "How many are coming, and how many are not?",
    "plan": "Calls every household this month and works out the percentage who will attend.",
    "good": "You know how big the problem is today.",
    "cost": "A simple count.",
    "bad": "It will not say why people stay away."
  },
  {
    "who": "Mama",
    "think": "People without steady work can't afford to come.",
    "ask": "Was being without a job more common among those who did not come?",
    "plan": "Compares those who missed most of the last five reunions with those who came to most, asking both about work in those years.",
    "good": "An answer without waiting for another summer.",
    "cost": "A few weeks of careful conversations. More time than money.",
    "bad": "People forget, or may not tell the truth about having work.",
    "third": [
      "Health.",
      "A relative who is often ill may find it hard to keep a job and hard to travel."
    ]
  },
  {
    "who": "Uncle",
    "think": "People without steady work can't afford to come.",
    "ask": "Of those who came three years ago, did those without a job then stop coming more often?",
    "plan": "Calls everyone who came three years ago, asks if they had work then, and who has stopped coming.",
    "good": "Three years of experience without waiting.",
    "cost": "Time on the phone.",
    "bad": "Memories may be wrong or incomplete.",
    "third": [
      "Health.",
      "A relative who is often ill may find it hard to keep a job and hard to travel."
    ]
  },
  {
    "who": "Big Cousin",
    "think": "People without steady work can't afford to come.",
    "ask": "From now on, will those without a job stop coming more often?",
    "plan": "Starts with everyone at the next reunion, then calls all of them before each of the following two, coming or not, about work.",
    "good": "You see what happens as it happens.",
    "cost": "Patience through two more reunions.",
    "bad": "Slow, people lose touch, and Grandma stays upset while you wait.",
    "third": [
      "Health.",
      "A relative who is often ill may find it hard to keep a job and hard to travel."
    ]
  },
  {
    "who": "Little Cousin",
    "think": "We only used the group chat. Maybe that is why.",
    "ask": "Will a personal call, added to the text, bring more people?",
    "plan": "Among those who missed, flips a coin: a text and a call, or a text only.",
    "good": "A fair test that also tries a solution.",
    "cost": "Time, and enough relatives in both groups.",
    "bad": "Relatives talk, and some may feel left out.",
    "third": [
      "Closeness.",
      "Was it the call, or were they already close? Without a coin flip, you cannot tell."
    ],
    "more": "Someone who got only the group text may stay away, and you might blame the text, when the real reason is that they were never close to the family. If Little Cousin chooses whom to call, he may pick the relatives he is closest to, who were likely to come anyway. The fix: flip a coin to decide who gets the call, so close and distant relatives have the same chance."
  }
];

const PEOPLE = [
  {
    "id": "A",
    "design": "cross",
    "think": "First, how common is this?",
    "ask": "How many students have high blood pressure right now?",
    "idea": "Checks a random sample of students once this month and works out the percentage who are high.",
    "need": [
      "now",
      "cheap"
    ],
    "ok": [],
    "good": "You know how big the problem is today.",
    "cost": "Nurses, blood pressure cuffs and a few weeks.",
    "bad": "It will not say why."
  },
  {
    "id": "B",
    "design": "cc",
    "think": "Sleeping too little raises blood pressure.",
    "ask": "Was short sleep more common among students with high blood pressure?",
    "idea": "Compares students who have high blood pressure with students who do not, asking both about their sleep over the past year.",
    "need": [
      "cases",
      "cheap",
      "rare"
    ],
    "ok": [],
    "good": "An answer soon, using students already found.",
    "cost": "Interviews and a few weeks.",
    "bad": "Memory of sleep may be wrong, especially after being told your pressure is high.",
    "third": [
      "Stress.",
      "A very stressed student may sleep less and also have higher blood pressure."
    ]
  },
  {
    "id": "C",
    "design": "retro",
    "think": "Sleeping too little raises blood pressure.",
    "ask": "Of students with normal pressure three years ago, did short sleepers develop high blood pressure more often?",
    "idea": "Uses health center forms from three years ago to sort students by sleep, then checks later records for high blood pressure.",
    "need": [
      "records",
      "before",
      "cheap"
    ],
    "ok": [],
    "good": "Three years of follow up without waiting.",
    "cost": "Permission to use records, and time to link them.",
    "bad": "Only works if sleep was written down well.",
    "third": [
      "Stress.",
      "A very stressed student may sleep less and also have higher blood pressure."
    ]
  },
  {
    "id": "D",
    "design": "pro",
    "think": "Sleeping too little raises blood pressure.",
    "ask": "From now on, will short sleepers develop high blood pressure more often?",
    "idea": "Starts with students who have normal blood pressure, records their sleep, and checks them every year for three years.",
    "need": [
      "years",
      "before"
    ],
    "ok": [],
    "good": "Sleep is recorded before any high blood pressure appears.",
    "cost": "Three years, staff and funding.",
    "bad": "Slow, and students graduate or drop out.",
    "third": [
      "Stress.",
      "A very stressed student may sleep less and also have higher blood pressure."
    ]
  },
  {
    "id": "E",
    "design": "rct",
    "think": "A sleep program might bring the pressure down.",
    "ask": "Will sleep coaching lower students' blood pressure?",
    "idea": "Among volunteers, flips a coin: sleep coaching plus usual advice, or usual advice only. Compares blood pressure later.",
    "need": [
      "assign",
      "cause"
    ],
    "ok": [
      "years",
      "before"
    ],
    "good": "A fair test that also tries a solution.",
    "cost": "A coach, money and enough volunteers.",
    "bad": "Some students may not follow the program, or may share it with friends.",
    "third": [
      "Motivation.",
      "Was it the coaching, or were they already trying to be healthy?"
    ],
    "more": "If students choose whether to join, the most health minded may sign up, and they might have improved anyway. The fix: flip a coin, so motivated and less motivated students have the same chance of getting coaching."
  }
];
const SITUATIONS = {
  now: "You need to know how common it is right now",
  cheap: "Time and money are limited",
  cases: "You already have people with the problem and want to know what was different",
  rare: "The illness is rare",
  records: "Good past records already exist",
  before: "You need to see that the habit came before the illness",
  years: "You have years and funding to follow people",
  assign: "It is safe and fair for you to decide who gets the action",
  cause: "You need the strongest proof that an action makes a difference"
};

const STEPS = [
  ["1. Objective: what do you want to achieve?", "Get the family back together.", "Reduce high blood pressure among students."],
  ["2. Question: what exactly do you need to know?", "Is it how many, why, or what would help?", "Is it how common, what is linked to it, or what lowers it?"],
  ["3. Time: has it happened, is it happening, or is it to come?", "Old reunions, this summer, or future summers.", "Old records, today's readings, or future readings."],
  ["4. Resources: what money, people and data do you have?", "Phone, photos, sign-in sheets, volunteers.", "Nurses, cuffs, health records, funding."],
  ["5. Control and ethics: may you decide who gets what?", "You may choose who gets a call. You must not create family tension to test it.", "You may offer a program. You must not ask anyone to adopt a harmful habit."],
  ["6. Incidence: do you need to count new cases over time?", "Do you need to see who newly stops coming?", "Do you need to see who newly develops high blood pressure?"],
  ["7. Rarity: is the problem or the exposure rare?", "No, many relatives are missing.", "High blood pressure may not be rare. A rare disease would change your choice."]
];

const DESIGNS = [
  { d: "cross", def: "Measures exposure and outcome in a group at one point in time. It gives prevalence, meaning how common something is.", when: "You need a picture of now.", good: "Fast and fairly cheap.", bad: "Usually cannot show which came first.", link: "Auntie, and Person A" },
  { d: "cc", def: "Starts with people who have the outcome (cases) and people who do not (controls), then looks back at their exposures.", when: "The outcome is rare, or you already have cases and need an answer soon.", good: "Efficient, especially for rare diseases.", bad: "Memory and the choice of controls can bias it. It cannot give incidence directly.", link: "Mama, and Person B" },
  { d: "retro", def: "Uses past records to group people by exposure, then traces who developed the outcome afterwards.", when: "Good records exist.", good: "Measures incidence without waiting.", bad: "Only as good as the records.", link: "Uncle, and Person C" },
  { d: "pro", def: "Groups people by their exposure now, then follows them forward to see who develops the outcome.", when: "You need exposure measured before the outcome and can wait.", good: "Measures incidence and shows the order of events.", bad: "Slow, costly, and people drop out.", link: "Big Cousin, and Person D" },
  { d: "rct", def: "Assigns an action to people by chance and compares the groups afterwards.", when: "You want to test an action and it is ethical to assign it.", good: "Strongest evidence that the action caused the change.", bad: "Can be costly. Harmful exposures must never be assigned.", link: "Little Cousin, and Person E" }
];

const WALK = [
  { d: "cc", text: "A hospital has seen {startd:25 people with a cancer of the gallbladder}. {rare:Very few people ever get this cancer}. {limits:The budget covers only one year}, so the team will {lookback:ask about what happened in people's past}." },
  { d: "cross", text: "A university president asks {burden:what percentage of students are food insecure today}. {limits:There are three weeks and little money}. Each selected student will {once:answer one short survey}." },
  { d: "retro", text: "A company used a solvent {pastexp:from 1998 to 2008}. {records:Job files and medical records from those years still exist}. The health department will {groups:compare workers who handled the solvent with those who did not} on {incidence:how many later developed kidney disease}." },
  { d: "pro", text: "A team will {free:enroll students who do not have hypertension}, {groups:record how long each one usually sleeps}, and {follow:check them every year for six years} to count {incidence:who newly develops it}." },
  { d: "rct", text: "A clinic wants to know {action:whether a new nutrition coaching program lowers blood pressure}. {assign:The team will offer it to some patients}, and {random:a computer will choose them by chance}." }
];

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

const $ = id => document.getElementById(id);
const tabRow = (box, labels, show) => labels.forEach((t, i) => box.append(button(t, () => {
  [...box.children].forEach((b, j) => b.classList.toggle("on", i === j));
  show(i);
})));
const line = (label, text) => h("p", null, h("strong", null, label + " "), text);

/* Cards and quick checks */
function cards(boxId, rowId, outId, list, name, does) {
  list.forEach(x => $(boxId).append(h("article", null, h("h3", null, name(x)),
    line("Thinks:", `"${x.think}"`), line("Asks:", `"${x.ask}"`), line("Does:", x[does]))));
  tabRow($(rowId), list.map(name), i => {
    const x = list[i];
    $(outId).replaceChildren(h("div", { class: "note" }, h("h3", null, `Trying ${name(x)}'s idea`),
      line("Advantage:", x.good), line("What it takes:", x.cost), line("Disadvantage:", x.bad)),
      x.third ? h("div", { class: "note warn" }, line("Watch for a third factor: " + x.third[0], x.third[1]),
        x.more ? h("details", null, h("summary", null, "Tell me more"), h("p", null, x.more)) : null) : null);
  });
}
cards("family", "pick", "pickOut", FAMILY, x => x.who, "plan");
cards("people", "pickHealth", "pickHealthOut", PEOPLE, x => "Person " + x.id, "idea");
const personRow = h("div", { class: "tabs" });
const personView = h("div", { "aria-live": "polite" });
$("test").append(personRow, personView);
function askPerson(i) {
  const x = PEOPLE[i];
  const boxes = Object.entries(SITUATIONS).map(([k, t]) => {
    const input = h("input", { type: "checkbox", value: k });
    return { k, input, row: h("label", { class: "tick" }, input, h("span", null, t)) };
  });
  const out = h("div");
  const check = button("Check my answer", () => {
    boxes.forEach(b => {
      b.row.classList.remove("yes", "no", "miss");
      const need = x.need.includes(b.k);
      if (need) b.row.classList.add(b.input.checked ? "yes" : "miss");
      else if (b.input.checked && !x.ok.includes(b.k)) b.row.classList.add("no");
    });
    out.replaceChildren(h("div", { class: "note" }, `Green: you got it. Orange: also a reason to use Person ${x.id}'s idea. Grey: not a reason for this idea.`));
  });
  personView.replaceChildren(line(`Person ${x.id}:`, x.idea), ...boxes.map(b => b.row), h("div", { class: "row" }, check), out);
}
tabRow(personRow, PEOPLE.map(x => "Person " + x.id), askPerson);
personRow.firstChild.click();

/* Steps table */
$("steps").append(h("thead", null, h("tr", null, h("th", null, "Step"), h("th", null, "Grandma's reunion"), h("th", null, "Campus blood pressure"))),
  h("tbody", null, ...STEPS.map(r => h("tr", null, h("td", null, h("strong", null, r[0])), h("td", null, r[1]), h("td", null, r[2])))));

/* Design definitions */
tabRow($("designTabs"), DESIGNS.map(x => NAMES[x.d]), i => {
  const x = DESIGNS[i];
  $("designView").replaceChildren(h("div", { class: "note" }, h("h3", null, NAMES[x.d]), h("p", null, x.def),
    line("Choose it when:", x.when), line("Advantage:", x.good), line("Limitation:", x.bad), line("You met this as:", x.link)));
});
$("designTabs").firstChild.click();

/* Worked scenarios */
tabRow($("tabs"), WALK.map((s, i) => `Scenario ${i + 1}: ${NAMES[s.d]}`), i => {
  const s = WALK[i], list = parts(s.text), total = list.filter(x => x.key).length, seen = new Set();
  const notes = h("div"), end = h("div");
  const text = h("div", { class: "scenario" }, ...list.map(x => !x.key ? x.text : button(x.text, e => {
    e.target.classList.add("seen");
    if (seen.has(x.text)) return;
    seen.add(x.text);
    notes.append(h("div", { class: "note" }, `Based on "${x.text}": `, h("strong", null, CLUES[x.key])));
    if (seen.size === total) end.append(h("div", { class: "note warn" }, h("h3", null, "That is why we choose a " + NAMES[s.d].toLowerCase()), h("p", null, WHY[s.d])));
  }, "clue")));
  $("walk").replaceChildren(text, notes, end);
});
$("tabs").firstChild.click();

/* Practice */
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const bank = shuffle(SCENARIOS.map((s, n) => ({ design: s[0], raw: s[1], extra: s[2], extraFirst: n % 2 === 0 })));
const results = new Map();

function play(i) {
  const s = bank[i];
  const chunks = [];
  parts(s.raw).forEach(x => {
    if (x.key) chunks.push(x);
    else (x.text.match(/[^,.]+[,.]?|[,.]/g) || []).forEach(t => chunks.push({ text: t }));
  });
  if (s.extraFirst) chunks.unshift({ text: s.extra + " " });
  else chunks.push({ text: " " + s.extra });

  const tally = () => `Designs correct: ${[...results.values()].filter(Boolean).length} of ${results.size} tried`;
  const jump = h("select", { "aria-label": "Choose a scenario", onchange: e => play(+e.target.value) },
    ...bank.map((_, k) => h("option", { value: k }, `Scenario ${k + 1}${results.has(k) ? (results.get(k) ? " ✓" : " ✗") : ""}`)));
  jump.value = i;
  const score = h("p", { class: "muted" }, tally());
  const area = h("div"), text = h("div", { class: "scenario" }), picked = new Set(), spans = [];
  let locked = false;

  chunks.forEach((c, k) => {
    const words = c.text.trim();
    if (!/\w/.test(words)) { text.append(c.text); return; }
    const toggle = () => {
      if (locked) return;
      picked.has(k) ? picked.delete(k) : picked.add(k);
      span.classList.toggle("picked");
      span.setAttribute("aria-pressed", picked.has(k));
      check.disabled = picked.size === 0;
    };
    const span = h("span", { class: "chunk", tabindex: "0", role: "button", "aria-pressed": "false", onclick: toggle,
      onkeydown: e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } } }, words);
    spans[k] = span;
    text.append(/^\s/.test(c.text) ? " " : "", span, /\s$/.test(c.text) ? " " : "");
  });

  const check = button("Check my phrases", () => {
    locked = true;
    check.disabled = true;
    let found = 0;
    const total = chunks.filter(c => c.key).length;
    chunks.forEach((c, k) => {
      if (!spans[k]) return;
      spans[k].classList.remove("picked");
      if (c.key) { spans[k].classList.add(picked.has(k) ? "right" : "missed"); if (picked.has(k)) found++; }
      else if (picked.has(k)) spans[k].classList.add("wrong");
    });
    const row = h("div", { class: "row" }), out = h("div");
    Object.entries(NAMES).forEach(([k, name]) => row.append(button(name, () => {
      [...row.children].forEach(b => b.disabled = true);
      const right = k === s.design;
      results.set(i, right);
      score.textContent = tally();
      jump.options[i].textContent = `Scenario ${i + 1} ${right ? "✓" : "✗"}`;
      out.append(
        h("div", { class: "note" + (right ? "" : " warn") }, h("h3", null, (right ? "Correct: " : "The design needed is a ") + NAMES[s.design].toLowerCase()), h("p", null, WHY[s.design])),
        h("h3", null, "Breaking down the statement"),
        h("div", { class: "table-wrap" }, h("table", null, h("tbody", null,
          ...chunks.filter(c => c.key).map(c => h("tr", null, h("th", null, c.text), h("td", null, CLUES[c.key]))),
          h("tr", null, h("th", null, s.extra), h("td", null, "Background only. It does not change the design."))))),
        h("div", { class: "row" }, button("Try again", () => play(i), "ghost"), button("Next scenario", () => play((i + 1) % bank.length))));
    }, "ghost")));
    area.append(h("p", null, `You found ${found} of ${total} key phrases. Green: found. Orange: missed. Crossed out: not needed.`),
      h("h3", null, "Based on those phrases, which study design do you think it is?"), row, out);
  });
  check.disabled = true;

  $("game").replaceChildren(jump, score, text, h("p", { class: "muted" }, "Tap the phrases that matter. Tap again to undo."),
    h("div", { class: "row" }, check), area);
}
play(0);
