const IMAGE_URLS = [
  "https://www.streetbikersworld.com/wp-content/uploads/2025/05/2025-BMW-M-1000-RR.webp",
  "", "", "", "", "", "", "", "", "", "", "", "", "", "", 
  "https://www.webike.my/my_news/wp-content/uploads/2016/11/161101_49.jpg",
  ""
];

const BIKE_NAMES = [
  "2025 BMW M 1000 RR",
  "2025 Aprilia RSV4 Factory",
  "2025 Honda Fireblade SP",
  "Aprilia RS457",
  "Husqvarna Svartpilen 125",
  "Superbike X",
  "Aprilia RSV4 Xtrenta",
  "BMW R nineT",
  "MV Agusta Brutale 1000RR",
  "Desert Ride",
  "Yamaha MT-10",
  "KTM 1290 Super Duke R",
  "Kawasaki Vulcan 900",
  "Kawasaki Ninja ZX-10R",
  "2025 Ducati Panigale V4 S",
  "Webike Special",
  "Extra Bike"
];

const wrap = document.getElementById("scrollWrap");
const dotsRoot = document.getElementById("dots");
const toast = document.getElementById("toast");

BIKE_NAMES.forEach((name, i) => {
  const section = document.createElement("section");
  section.className = "section";

  const panel = document.createElement("div");
  panel.className = "panel";
  panel.style.backgroundImage =
    `url(${IMAGE_URLS[i] || ""})`;

  const title = document.createElement("div");
  title.className = "content";
  title.innerHTML = `<h2 class="title">${name}</h2>`;

  const badge = document.createElement("div");
  badge.className = "name-badge";
  badge.textContent = name;

  panel.appendChild(title);
  panel.appendChild(badge);
  section.appendChild(panel);
  wrap.appendChild(section);

  const dot = document.createElement("button");
  dot.className = "dot";
  dot.onclick = () =>
    section.scrollIntoView({ behavior: "smooth" });
  dotsRoot.appendChild(dot);
});

/* Back Button */
document.getElementById("backBtn").onclick = () => {
  wrap.scrollBy({ top: -window.innerHeight, behavior: "smooth" });
};

/* Keyboard Back */
document.addEventListener("keydown", e => {
  if (e.key.toLowerCase() === "b") {
    wrap.scrollBy({ top: -window.innerHeight, behavior: "smooth" });
  }
});
