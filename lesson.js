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
  { who: "Auntie", ask: "How many are even planning to come this year?",
    plan: "Call every household once this month and work out the percentage who say yes.",
    good: "You quickly know where things stand today.", cost: "Phone time and one or two weekends. Very little money.",
    bad: "It will not tell you why people stay away, and plans can change." },
  { who: "Mama", ask: "What is different about the ones who did not come last year?",
    plan: "List who came and who did not, then ask both groups about travel, money, work and family tension before that reunion. Compare them.",
    good: "You can look for reasons right away, without waiting for another summer.", cost: "A few weeks of careful conversations. Little money, but a lot of tact.",
    bad: "People may not remember accurately, or may not want to say the real reason." },
  { who: "Uncle", ask: "Did the ones who came as children keep coming?",
    plan: "Use old photos, sign-in sheets and T-shirt orders. Sort relatives by whether they came as children, then count who came as adults.",
    good: "Years of history are already there, so there is no long wait.", cost: "Time digging through boxes and checking names.",
    bad: "It only works if the old records exist and are fairly complete." },
  { who: "Big Cousin", ask: "If people help plan, will they keep showing up?",
    plan: "Note who is on the committee now and who is not, then check who attends for the next three years.",
    good: "You see what happens after people get involved.", cost: "Three summers of patience and someone who keeps the list.",
    bad: "It is slow, people move away, and the helpers may already be the most committed." },
  { who: "Little Cousin", ask: "Would a phone call work better than the group chat?",
    plan: "Draw names from a hat. Half get a call and half get the chat message. Compare who says yes.",
    good: "A fair test of whether the call itself makes the difference.", cost: "Time to make the calls, and enough relatives to compare two groups.",
    bad: "Relatives talk to each other, and some may feel left out." }
];

const PEOPLE = [
  { id: "A", design: "cross", idea: "Check the blood pressure of a random sample of students once this month and work out the percentage who are high.",
    need: ["now", "cheap"], ok: [] },
  { id: "B", design: "cc", idea: "Take students who have high blood pressure and students who do not, then ask both groups about their sleep, salt and energy drinks over the past year.",
    need: ["cases", "cheap", "rare"], ok: [] },
  { id: "C", design: "retro", idea: "Use health center records from three years ago to sort students by energy drink use, then see in later records who developed high blood pressure.",
    need: ["records", "before", "cheap"], ok: [] },
  { id: "D", design: "pro", idea: "Take students with normal blood pressure, record how they sleep now, and check them every year for three years.",
    need: ["years", "before"], ok: [] },
  { id: "E", design: "rct", idea: "Offer a cooking and exercise program to half of the volunteers, chosen by chance, and compare blood pressure later.",
    need: ["assign", "cause"], ok: ["years", "before"] }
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

/* Family branches and quick check */
FAMILY.forEach(f => $("family").append(h("article", null, h("h3", null, f.who + " asks"), h("p", { class: "ask" }, `"${f.ask}"`), line("Solution:", f.plan))));
tabRow($("pick"), FAMILY.map(f => f.who), i => {
  const f = FAMILY[i];
  $("pickOut").replaceChildren(h("div", { class: "note" }, h("h3", null, `Trying ${f.who}'s idea`),
    line("Advantage:", f.good), line("What it takes:", f.cost), line("Disadvantage:", f.bad)));
});

/* Health problem: five people and the situation test */
PEOPLE.forEach(x => $("people").append(h("article", null, h("h3", null, "Person " + x.id), h("p", null, x.idea))));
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
