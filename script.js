const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");



function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

function heart(t, scale) {
  return {
    x: scale * 16 * Math.pow(Math.sin(t), 3),
    y:
      -scale *
      (13 * Math.cos(t)
      - 5 * Math.cos(2 * t)
      - 2 * Math.cos(3 * t)
      - Math.cos(4 * t))
  };
}

let t = 0;
let scale = 3.2;
let layer = 0;
const maxLayers = 5;
const speed = 0.045;

ctx.lineWidth = 0.9;
ctx.lineCap = "round";

function cx() { return canvas.width / 2; }
function cy() { return canvas.height / 2; }

function drawNeon(x, y) {
  ctx.strokeStyle = "#ff0033";
  ctx.shadowBlur = 6;
  ctx.shadowColor = "#ff0033";
  ctx.lineTo(x, y);
  ctx.stroke();
}

function animate() {
  const p = heart(t, scale);
  const x = cx() + p.x;
  const y = cy() + p.y;

  if (t === 0) {
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  drawNeon(x, y);
  t += speed;

  if (t >= Math.PI * 2) {
    t = 0;
    scale += 1.8;
    layer++;
    ctx.beginPath();

    if (layer === maxLayers) {
      startTypewriter();
      return;
    }
  }

  requestAnimationFrame(animate);
}

animate();

const message = "I love you ";
let i = 0;

function startTypewriter() {
  document.getElementById("textBox").style.opacity = 1;
  const el = document.getElementById("text");
  el.textContent = "";

  const timer = setInterval(() => {
    el.textContent += message[i];
    i++;
    if (i === message.length) clearInterval(timer);
  }, 110);
}

function createRose() {
  const rose = document.createElement("div");
  rose.className = "rose";
  rose.textContent = "🌹";

  rose.style.left = Math.random() * window.innerWidth + "px";
  rose.style.animationDuration = 4 + Math.random() * 3 + "s";
  rose.style.fontSize = 18 + Math.random() * 14 + "px";
  rose.style.opacity = Math.random();

  document.body.appendChild(rose);

  setTimeout(() => {
    rose.remove();
  }, 7000);
}

// control how many fall
setInterval(createRose, 350);
