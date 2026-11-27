"use strict";

const places = [
  { name: "Antigonish Landing", habitat: "Wetland" },
  { name: "Pomquet Beach", habitat: "Coast" },
  { name: "Keppoch Mountain", habitat: "Woodland" },
  { name: "StFX campus", habitat: "Town" }
];
const birds = [
  "American Crow", "Bald Eagle", "Black-capped Chickadee", "Blue Jay",
  "Canada Goose", "Common Raven", "Downy Woodpecker", "Herring Gull",
  "Mallard", "White-breasted Nuthatch"
];
const samples = [
  { bird: "Mallard", place: 0, daysAgo: 0, count: 6 },
  { bird: "Black-capped Chickadee", place: 2, daysAgo: 0, count: 3 },
  { bird: "Herring Gull", place: 1, daysAgo: 1, count: 8 },
  { bird: "Bald Eagle", place: 0, daysAgo: 1, count: 1 },
  { bird: "American Crow", place: 3, daysAgo: 2, count: 4 },
  { bird: "Blue Jay", place: 2, daysAgo: 3, count: 2 }
];
const demoGroups = {
  5: { locations: [3, 0, 1, 0], species: 3 },
  20: { locations: [8, 3, 7, 0], species: 6 },
  50: { locations: [15, 9, 14, 10], species: 10 }
};

const get = (id) => document.getElementById(id);
const key = "birdtrail-journal-v1";
const dateFormat = new Intl.DateTimeFormat("en-CA", { dateStyle: "medium" });
let entries = [];
let storageAvailable = true;
try {
  const saved = JSON.parse(localStorage.getItem(key) || "[]");
  if (Array.isArray(saved)) {
    entries = saved.filter((entry) => entry && birds.includes(entry.bird) &&
      places[entry.place] && /^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
      !Number.isNaN(Date.parse(entry.date)) &&
      Number.isInteger(entry.count) && entry.count >= 1 && entry.count <= 999);
  }
} catch {
  storageAvailable = false;
  get("storage-note").textContent = "Browser storage is unavailable. Entries last until you reload.";
}

function addOption(select, label, value) {
  select.add(new Option(label, value));
}

places.forEach(({ name }, index) => {
  addOption(get("location-filter"), name, index);
  addOption(get("location"), name, index);
});
birds.forEach((name) => addOption(get("bird"), name, name));

function today() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

get("date").value = today();
get("date").max = today();

function renderReports() {
  const query = get("search").value.trim().toLowerCase();
  const place = get("location-filter").value;
  const matches = samples.filter((report) => report.bird.toLowerCase().includes(query) &&
    (place === "" || report.place === Number(place)));
  get("result-count").textContent = matches.length
    ? `${matches.length} sample ${matches.length === 1 ? "report" : "reports"}`
    : "No sample reports match. Try a different bird or location.";
  const cards = matches.map((report) => {
    const card = get("report-card").content.cloneNode(true);
    card.querySelector(".habitat").textContent = places[report.place].habitat;
    card.querySelector("h3").textContent = report.bird;
    card.querySelector(".report-place").textContent = places[report.place].name;
    const age = report.daysAgo === 0 ? "Today" : `${report.daysAgo} day${report.daysAgo === 1 ? "" : "s"} ago`;
    card.querySelector(".report-detail").textContent = `${age} · ${report.count} seen`;
    return card;
  });
  get("reports").replaceChildren(...cards);
}

function storeEntries() {
  if (storageAvailable) {
    try {
      localStorage.setItem(key, JSON.stringify(entries));
    } catch {
      storageAvailable = false;
      get("storage-note").textContent = "Browser storage is unavailable. Entries last until you reload.";
    }
  }
}

function renderJournal() {
  get("journal-empty").hidden = entries.length > 0;
  const rows = entries.map((entry, index) => {
    const row = document.createElement("li");
    const description = document.createElement("span");
    const date = dateFormat.format(new Date(`${entry.date}T12:00:00`));
    description.textContent = `${entry.bird} · ${entry.count} seen · ${places[entry.place].name} · ${date}`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${entry.bird} sighting at ${places[entry.place].name}`);
    remove.addEventListener("click", () => {
      entries.splice(index, 1);
      storeEntries();
      renderJournal();
      get("save-status").textContent = `${entry.bird} sighting removed.`;
      const nextButton = get("journal-entries").querySelectorAll("button")[index];
      (nextButton || get("bird")).focus();
    });
    row.append(description, remove);
    return row;
  });
  get("journal-entries").replaceChildren(...rows);
}

get("sighting-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const bird = get("bird").value;
  entries.unshift({
    bird,
    place: Number(get("location").value),
    date: get("date").value,
    count: Number(get("count").value)
  });
  storeEntries();
  renderJournal();
  event.currentTarget.reset();
  get("date").value = today();
  get("save-status").textContent = storageAvailable
    ? `${bird} sighting saved to your journal.`
    : `${bird} sighting added for this visit.`;
});

function renderDemo() {
  const selected = document.querySelector('input[name="group"]:checked').value;
  const { locations, species } = demoGroups[selected];
  get("demo-reports").textContent = locations.reduce((total, number) => total + number, 0);
  get("demo-sites").textContent = locations.filter((number) => number > 0).length;
  get("demo-birds").textContent = species;
  const rows = locations.map((count, index) => {
    const row = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = places[index].name;
    const bar = document.createElement("meter");
    bar.max = 15;
    bar.value = count;
    bar.setAttribute("aria-hidden", "true");
    const number = document.createElement("span");
    number.textContent = count;
    row.append(name, bar, number);
    return row;
  });
  get("demo-coverage").replaceChildren(...rows);
}

get("search").addEventListener("input", renderReports);
get("location-filter").addEventListener("change", renderReports);
document.querySelectorAll('input[name="group"]').forEach((input) => {
  input.addEventListener("change", renderDemo);
});
renderReports();
renderJournal();
renderDemo();
