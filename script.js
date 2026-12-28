const story = [
  "firstPage", "secondPage", "thirdPage", "fourthPage", "fifthPage",
  "sixthPage", "seventhPage", "eighthPage", "lastPage",
];

// Hangi buton hangi sayfaya götürüyor
const routes = {
  yesBtn: "secondPage",
  noBtn: "reptPage",
  nextBtn: "thirdPage",
  next2Btn: "fourthPage",
  next3Btn: "fifthPage",
  next4Btn: "sixthPage",
  next5Btn: "seventhPage",
  next6Btn: "eighthPage",
  next7Btn: "lastPage",
  no1Btn: "reptPage",
  reptBtn: "firstPage",
  rept2Btn: "firstPage",
};

// Her sayfanın kendi sahnesi: gökyüzü, parçacıklar ve sabit süsler
const scenes = {
  firstPage:   { sky: "love",    icons: ["❤️", "💕", "💖"] },
  secondPage:  { sky: "night",   icons: ["✨", "⭐"], move: "twinkle", decor: [["🌙", "moon"]] },
  thirdPage:   { sky: "sunset",  icons: ["🕊️"], move: "fly", every: 1400, decor: [["⛴️", "ferry"], ["🌊🌊🌊🌊🌊🌊🌊🌊🌊🌊🌊🌊", "sea"]] },
  fourthPage:  { sky: "rain",    icons: [""], move: "rain", every: 40 },
  fifthPage:   { sky: "morning", icons: ["✨", "🦋"], move: "float", decor: [["☀️", "sun"], ["🌈", "rainbow"]] },
  sixthPage:   { sky: "promise", icons: ["🤍", "💜", "💫"], move: "float" },
  seventhPage: { sky: "garden",  icons: ["🌸", "🌷", "🌺"], move: "fall" },
  eighthPage:  { sky: "candy",   icons: ["🫧", "🎀", "🥰"], move: "float" },
  lastPage:    { sky: "love",    icons: ["❤️", "💖", "💍"] },
  reptPage:    { sky: "sad",     icons: ["💧", "💔"], move: "fall", every: 350 },
};
let timer;

function setScene(id) {
  const scene = scenes[id];
  document.body.dataset.sky = scene.sky;
  const layer = document.getElementById("hearts");
  layer.replaceChildren();
  for (const [text, name] of scene.decor || []) {
    const item = document.createElement("div");
    item.className = "decor " + name;
    item.textContent = text;
    layer.appendChild(item);
  }
  clearInterval(timer);
  timer = setInterval(() => { if (!document.hidden) addParticle(scene.icons, scene.move); }, scene.every || 500);
  for (let i = 0; i < 6; i++) addParticle(scene.icons, scene.move);
}

function addParticle(icons, move = "float") {
  const item = document.createElement("span");
  item.textContent = icons[Math.floor(Math.random() * icons.length)];
  item.className = move;
  item.style.left = Math.random() * 100 + "%";
  item.style.fontSize = 14 + Math.random() * 20 + "px";
  if (move === "twinkle") item.style.top = Math.random() * 100 + "%";
  if (move === "fly") item.style.top = Math.random() * 45 + "%";
  const base = { float: 7, fall: 6, fly: 9, rain: 0.7, twinkle: 3, burst: 2.5 }[move];
  item.style.animationDuration = base + Math.random() * base * 0.5 + "s";
  item.addEventListener("animationend", () => item.remove());
  document.getElementById("hearts").appendChild(item);
}

function firework() {
  const box = document.createElement("div");
  box.className = "firework";
  box.style.left = 10 + Math.random() * 80 + "%";
  box.style.top = 8 + Math.random() * 45 + "%";
  box.style.color = `hsl(${Math.random() * 360} 90% 55%)`;
  for (let i = 0; i < 18; i++) {
    const dot = document.createElement("i");
    dot.style.rotate = i * 20 + "deg";
    box.appendChild(dot);
  }
  document.getElementById("hearts").appendChild(box);
  setTimeout(() => box.remove(), 1300);
}

function showPage(id) {
  document.querySelector(".page.active").classList.remove("active");
  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
  setScene(id);

  const step = story.indexOf(id);
  if (step >= 0) {
    document.querySelector("#progress span").style.width =
      (step / (story.length - 1)) * 100 + "%";
  }
}

for (const [button, page] of Object.entries(routes)) {
  document.getElementById(button).addEventListener("click", () => showPage(page));
}

document.getElementById("yes1Btn").addEventListener("click", () => {
  document.getElementById("message").textContent = "Oleyyyyy çoook mutlu oldumm! ❤️🥹";
  document.getElementById("yes1Btn").classList.add("hidden");
  document.getElementById("no1Btn").classList.add("hidden");
  document.getElementById("img9").classList.remove("hidden");
  for (let i = 0; i < 80; i++) setTimeout(() => addParticle(["❤️", "💖", "🌸"], "burst"), i * 40);
  for (let i = 0; i < 12; i++) setTimeout(firework, i * 450);
});

setScene("firstPage");
