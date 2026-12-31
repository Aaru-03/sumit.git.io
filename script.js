// Personalise these two values before publishing.
const GIRLFRIEND_NAME = "Aarju";
const YOUR_NAME = "Yours, always";

document.title = `Happy New Year, ${GIRLFRIEND_NAME} ❤️`;
document.querySelectorAll("#herName").forEach(el => el.textContent = GIRLFRIEND_NAME);
document.querySelector(".letter-hi").textContent = `My dearest ${GIRLFRIEND_NAME},`;
document.querySelector(".final-section > .script").textContent = `One last thing, ${GIRLFRIEND_NAME}…`;
document.querySelector(".signature").innerHTML = `${YOUR_NAME} <span>♥</span>`;

function updateCountdown() {
  const now = new Date();
  // New Year 2027 in the visitor's local time.
  const target = new Date(2027, 0, 1, 0, 0, 0);
  let diff = target - now;
  if (diff <= 0) {
    document.getElementById("countdownLabel").textContent = "2027 is here! Let the beautiful memories begin. ❤️";
    diff = 0;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const minutes = Math.floor((diff / 60000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

document.querySelectorAll(".reason-card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("open");
    card.setAttribute("aria-expanded", String(card.classList.contains("open")));
  });
});

document.getElementById("surpriseBtn").addEventListener("click", () => {
  document.getElementById("surpriseMessage").classList.add("show");
  launchFireworks(100);
  document.getElementById("surpriseBtn").textContent = "A little love, just for you ♥";
});

// Lightweight canvas fireworks. No external library required.
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let particles = [];
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(innerWidth * dpr);
  canvas.height = Math.floor(innerHeight * dpr);
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);
function launchFireworks(count = 55) {
  const x = innerWidth * (.2 + Math.random() * .6);
  const y = innerHeight * (.15 + Math.random() * .45);
  const colors = ["#ff9fbd", "#f6d79a", "#ffffff", "#d6a6ff"];
  for (let i = 0; i < count; i++) {
    const angle = Math.PI * 2 * i / count;
    const speed = 1.2 + Math.random() * 3.4;
    particles.push({x, y, vx:Math.cos(angle)*speed, vy:Math.sin(angle)*speed, life:55+Math.random()*25, color:colors[Math.floor(Math.random()*colors.length)], size:1+Math.random()*2});
  }
}
let lastAuto = 0;
function animate(time) {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  if (time - lastAuto > 2400) { launchFireworks(36); lastAuto = time; }
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy; p.vy += .018; p.vx *= .985; p.vy *= .985; p.life--;
    ctx.globalAlpha = Math.max(0, p.life / 75);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
