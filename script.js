const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const againButton = document.getElementById("againButton");
const questionScreen = document.getElementById("questionScreen");
const loveMessage = document.getElementById("loveMessage");
const toast = document.getElementById("toast");
const loveSong = document.getElementById("loveSong");

let toastTimer;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1400);
}

function moveNoButton() {
  const margin = 18;
  const buttonWidth = noButton.offsetWidth;
  const buttonHeight = noButton.offsetHeight;

  const maxX = Math.max(margin, window.innerWidth - buttonWidth - margin);
  const maxY = Math.max(margin, window.innerHeight - buttonHeight - margin);

  const x = margin + Math.random() * (maxX - margin);
  const y = margin + Math.random() * (maxY - margin);

  noButton.classList.add("fleeing");
  noButton.style.left = `${x}px`;
  noButton.style.top = `${y}px`;

  showToast("Nope! 😜 Try YES ❤️");
}

noButton.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") moveNoButton();
});

noButton.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  moveNoButton();
});

noButton.addEventListener("click", (event) => {
  event.preventDefault();
  moveNoButton();
});

yesButton.addEventListener("click", () => {
  questionScreen.classList.add("hidden");
  loveMessage.classList.remove("hidden");
  createHearts(45);
});

againButton.addEventListener("click", () => {
  loveMessage.classList.add("hidden");
  questionScreen.classList.remove("hidden");

  noButton.classList.remove("fleeing");
  noButton.style.left = "";
  noButton.style.top = "";

  createHearts(20);
});

function createHearts(amount) {
  const symbols = ["❤️", "💕", "💗", "💖", "💘"];

  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.fontSize = `${16 + Math.random() * 28}px`;
    heart.style.setProperty("--duration", `${2.4 + Math.random() * 2.6}s`);
    heart.style.animationDelay = `${Math.random() * 1.2}s`;

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6500);
  }
}

function createSparkles() {
  for (let i = 0; i < 10; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.textContent = Math.random() > 0.5 ? "✦" : "✧";

    sparkle.style.left = `${5 + Math.random() * 90}%`;
    sparkle.style.top = `${5 + Math.random() * 90}%`;
    sparkle.style.fontSize = `${12 + Math.random() * 12}px`;
    sparkle.style.animationDelay = `${Math.random() * 2.5}s`;

    document.body.appendChild(sparkle);
  }
}

createSparkles();
