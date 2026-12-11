"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

class Element {
  constructor() {
    this.children = [];
    this.listeners = {};
    this.hidden = false;
    this.textContent = "";
    this.className = "";
    this.classList = { add: (name) => { this.className += ` ${name}`; } };
  }

  addEventListener(name, listener) {
    this.listeners[name] = listener;
  }

  append(...children) {
    this.children.push(...children);
  }

  replaceChildren(...children) {
    this.children = children;
  }
}

function createApp(random = () => 0) {
  const elements = new Map();
  const document = {
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, new Element());
      return elements.get(id);
    },
    createElement() {
      return new Element();
    }
  };
  const math = Object.create(Math);
  math.random = random;
  const context = vm.createContext({ document, Math: math });
  const source = fs.readFileSync(path.join(__dirname, "..", "script.js"), "utf8");
  vm.runInContext(source, context);
  return { context, elements };
}

function findByClass(element, name) {
  if (element.className.split(" ").includes(name)) return element;
  for (const child of element.children) {
    const found = findByClass(child, name);
    if (found) return found;
  }
  return null;
}

test("walidacja akceptuje zero, ale odrzuca błędne wagi", () => {
  const { context } = createApp();
  const data = (probability) => ({ teams: [{ name: "A", probability, leagues: ["Liga"] }] });
  assert.equal(context.validateData(data(0))[0].probability, 0);
  assert.equal(context.validateData(data(1))[0].probability, 1);
  for (const invalid of [-1, 0.1, "0", null, undefined]) {
    assert.throws(() => context.validateData(data(invalid)), /nieujemną liczbę całkowitą/);
  }
});

test("losowanie pomija zerowe wagi, także przy granicach przedziałów", () => {
  let random = 0;
  const { context } = createApp(() => random);
  const teams = [
    { name: "Zero przed", probability: 0 },
    { name: "A", probability: 1 },
    { name: "Zero między", probability: 0 },
    { name: "B", probability: 3 },
    { name: "Zero po", probability: 0 }
  ];
  assert.equal(context.weightedRandomWinner(teams).name, "A");
  random = 0.249999;
  assert.equal(context.weightedRandomWinner(teams).name, "A");
  random = 0.25;
  assert.equal(context.weightedRandomWinner(teams).name, "B");
  random = 0.999999;
  assert.equal(context.weightedRandomWinner(teams).name, "B");
  assert.equal(context.weightedRandomWinner([teams[0], teams[2]]), null);
});

test("wczytanie i ponowne losowanie zachowuje ligi, wagi i szanse", async () => {
  let random = 0;
  const { elements } = createApp(() => random);
  const input = elements.get("jsonFile");
  const file = {
    text: async () => JSON.stringify({
      teams: [
        { name: "Zero", probability: 0, leagues: ["Mieszana", "Zerowa"] },
        { name: "A", probability: 1, leagues: ["Mieszana"] },
        { name: "B", probability: 3, leagues: ["Mieszana"] }
      ]
    })
  };
  await input.listeners.change({ target: { files: [file], value: "plik.json" } });

  const grid = elements.get("leagueGrid");
  assert.equal(grid.children.length, 2);
  assert.equal(elements.get("resultsView").hidden, false);
  assert.equal(findByClass(grid.children[0], "winner-name").textContent, "A");
  const participants = findByClass(grid.children[0], "participant-list").children;
  assert.deepEqual(participants.map((item) => findByClass(item, "probability").textContent), ["0.00%", "25.00%", "75.00%"]);
  assert.equal(findByClass(grid.children[1], "winner-name").textContent, "Brak — wszystkie wagi wynoszą 0");
  assert.equal(findByClass(grid.children[1], "probability").textContent, "0.00%");
  assert.ok(!findByClass(grid.children[1], "is-winner"));

  random = 0.5;
  elements.get("rerollButton").listeners.click();
  assert.equal(findByClass(grid.children[0], "winner-name").textContent, "B");
  assert.equal(findByClass(grid.children[1], "winner-name").textContent, "Brak — wszystkie wagi wynoszą 0");
  const rerolled = findByClass(grid.children[0], "participant-list").children;
  assert.deepEqual(rerolled.map((item) => findByClass(item, "probability").textContent), ["0.00%", "25.00%", "75.00%"]);
});
