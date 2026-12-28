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

function showPage(id) {
  document.querySelector(".page.active").classList.remove("active");
  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);

  const step = story.indexOf(id);
  if (step >= 0) {
    document.querySelector("#progress span").style.width =
      (step / (story.length - 1)) * 100 + "%";
  }
}

for (const [button, page] of Object.entries(routes)) {
  document.getElementById(button).addEventListener("click", () => showPage(page));
}

function addHeart(burst) {
  const heart = document.createElement("span");
  const icons = ["❤️", "💕", "💖", "🌸"];
  heart.textContent = icons[Math.floor(Math.random() * icons.length)];
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = 14 + Math.random() * 20 + "px";
  heart.style.animationDuration = (burst ? 2.5 : 7) + Math.random() * 4 + "s";
  if (burst) heart.className = "burst";
  heart.addEventListener("animationend", () => heart.remove());
  document.getElementById("hearts").appendChild(heart);
}

setInterval(() => { if (!document.hidden) addHeart(false); }, 600);

document.getElementById("yes1Btn").addEventListener("click", () => {
  document.getElementById("message").textContent = "Oleyyyyy çoook mutlu oldumm! ❤️🥹";
  document.getElementById("yes1Btn").classList.add("hidden");
  document.getElementById("no1Btn").classList.add("hidden");
  document.getElementById("img9").classList.remove("hidden");
  for (let i = 0; i < 80; i++) setTimeout(() => addHeart(true), i * 40);
});
