"use strict";

const { people, cases } = window.engineeringData;
const byId = (id) => document.getElementById(id);
const form = byId("filters");
const dialog = byId("profile");
const collator = new Intl.Collator("en-AU", { sensitivity: "base" });
const periods = ["Before 1800", "1800–1899", "1900–1949", "1950–1999", "2000–present"];
let opener;

function period(year) {
  if (year < 1800) return periods[0];
  if (year < 1900) return periods[1];
  if (year < 1950) return periods[2];
  if (year < 2000) return periods[3];
  return periods[4];
}

function addOptions(id, values) {
  for (const value of values) byId(id).add(new Option(value, value));
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function card(entry) {
  const box = element("div", "", "card");
  if (entry.fields.some((field) => ["Civil", "Structural"].includes(field))) box.dataset.bridges = "";
  const label = entry.year ? String(entry.year) : entry.community;
  const heading = element("h3");
  const button = element("button", entry.name);
  button.type = "button";
  button.addEventListener("click", () => openProfile(entry, button));
  heading.append(button);
  box.append(element("small", label), heading, element("p", entry.project));
  return box;
}

function normalise(value) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[\u2018\u2019]/g, "\x27").trim().toLowerCase();
}

function render() {
  const query = normalise(byId("search").value);
  const selectedPeriod = byId("period").value;
  const gender = byId("gender").value;
  const field = byId("field").value;
  const sort = byId("sort").value;
  const matches = people.filter((entry) => normalise(entry.name).includes(query) &&
    (!selectedPeriod || period(entry.year) === selectedPeriod) &&
    (!gender || entry.gender === gender) &&
    (!field || entry.fields.includes(field)));
  matches.sort((a, b) => {
    const byName = collator.compare(a.name, b.name);
    if (sort === "early") return a.year - b.year || byName;
    if (sort === "late") return b.year - a.year || byName;
    return byName;
  });
  byId("count").textContent = matches.length === 1 ? "1 engineer" : matches.length + " engineers";
  byId("people").replaceChildren(...(matches.length ? matches.map(card) :
    [element("p", "No engineers match. Change a filter or clear your search.")]));
}

function drawProject(entry) {
  const canvas = element("canvas");
  canvas.width = 560;
  canvas.height = 270;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", entry.diagram.alt);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#142942";
  ctx.fillRect(0, 0, 560, 270);
  ctx.strokeStyle = "#2c4763";
  ctx.lineWidth = 1;
  for (let x = 20; x < 560; x += 20) {ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,270);ctx.stroke();}
  for (let y = 15; y < 270; y += 20) {ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(560,y);ctx.stroke();}
  ctx.save();
  ctx.translate(100, 33);
  ctx.scale(3.6, 3.6);
  ctx.lineWidth = 0.95;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#d1e8fb";
  ctx.stroke(new Path2D(entry.diagram.lines));
  if (entry.diagram.accent) {
    ctx.strokeStyle = "#ffb260";
    ctx.stroke(new Path2D(entry.diagram.accent));
  }
  ctx.restore();
  return canvas;
}

function openProfile(entry, button) {
  opener = button;
  const content = byId("profile-content");
  const heading = element("h2", entry.name);
  heading.id = "profile-title";
  const meta = [entry.year || entry.community, entry.place, ...entry.fields].join(" · ");
  const figure = element("figure");
  const picture = entry.image ? element("img") : drawProject(entry);
  if (entry.image) {
    picture.src = entry.image.src;
    picture.alt = entry.image.alt;
  }
  const credit = entry.image ? entry.image.credit : "Original project illustration · Engineering Explorer · CC BY 4.0";
  const caption = element("figcaption");
  const creditLink = element("a", credit);
  creditLink.href = entry.image ? entry.image.source : "https://creativecommons.org/licenses/by/4.0/";
  creditLink.target = "_blank";
  creditLink.rel = "noopener";
  caption.append(entry.image && !entry.image.source ? credit : creditLink);
  figure.append(picture, caption);
  const sources = element("ul");
  for (const source of entry.sources) {
    const link = element("a", source.label);
    link.href = source.url;
    link.target = "_blank";
    link.rel = "noopener";
    const item = element("li");
    item.append(link);
    sources.append(item);
  }
  content.replaceChildren(heading, element("p", meta, "meta"), element("h3", entry.project),
    figure, ...entry.bio.map((paragraph) => element("p", paragraph)), element("h3", "Research sources"), sources);
  dialog.showModal();
  dialog.scrollTop = 0;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}

form.addEventListener("submit", (event) => event.preventDefault());
form.addEventListener("input", render);
form.addEventListener("reset", () => requestAnimationFrame(render));
byId("close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => opener?.focus());
addOptions("period", periods.filter((value) => people.some((entry) => period(entry.year) === value)));
addOptions("gender", [...new Set(people.map((entry) => entry.gender))].sort(collator.compare));
addOptions("field", [...new Set(people.flatMap((entry) => entry.fields))].sort(collator.compare));
byId("cases").replaceChildren(...cases.map(card));
render();