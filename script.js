const startButton = document.getElementById("startButton");
const intro = document.getElementById("intro");
const messageScreen = document.getElementById("messageScreen");
const message = document.getElementById("message");
const flowers = document.getElementById("flowers");

let flowerInterval;

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function createFlower() {
  const flower = document.createElement("div");
  flower.className = "falling-flower";

  const colors = ["#ff9fcf", "#ffe58a", "#ff6b75", "#ffffff", "#d6a7ff"];
  const color = colors[Math.floor(Math.random() * colors.length)];

  flower.innerHTML = `
    <svg width="35" height="35" viewBox="0 0 100 100">
      <g fill="${color}">
        <ellipse cx="50" cy="25" rx="13" ry="25"/>
        <ellipse cx="50" cy="75" rx="13" ry="25"/>
        <ellipse cx="25" cy="50" rx="25" ry="13"/>
        <ellipse cx="75" cy="50" rx="25" ry="13"/>
        <ellipse cx="50" cy="50" rx="13" ry="13"/>
      </g>
      <circle cx="50" cy="50" r="8" fill="#f8d76a"/>
    </svg>
  `;

  const size = 18 + Math.random() * 25;
  flower.style.left = Math.random() * 100 + "vw";
  flower.style.width = size + "px";
  flower.style.height = size + "px";
  flower.style.animationDuration = 5 + Math.random() * 6 + "s";

  flowers.appendChild(flower);

  setTimeout(() => flower.remove(), 12000);
}

async function showMessage() {
  intro.classList.add("hidden");
  messageScreen.classList.remove("hidden");

  flowerInterval = setInterval(createFlower, 250);

  const parts = [
    { text: "You're the most important person in my life.", pause: 1100 },
    { text: " I love you babe,", pause: 750 },
    { text: " and I'm sorry ):", pause: 0 }
  ];

  message.style.opacity = "1";
  message.textContent = "";

  for (const part of parts) {
    for (const word of part.text.split(" ")) {
      message.textContent += (message.textContent ? " " : "") + word;
      await wait(350);
    }
    await wait(part.pause);
  }

  await wait(3000);

  message.style.opacity = "0";
  await wait(1200);

clearInterval(flowerInterval);
flowers.innerHTML = "";

messageScreen.classList.add("hidden");

const bouquetScreen = document.getElementById("bouquetScreen");
bouquetScreen.classList.remove("hidden");
}

startButton.addEventListener("click", showMessage);
