const letter = document.querySelector("dialog");
document.querySelector("#open").addEventListener("click", () => {
  letter.showModal();
  letter.scrollTop = 0;
});
document.querySelector("#close").addEventListener("click", () => letter.close());
letter.addEventListener("click", event => {
  if (event.target === letter) letter.close();
});

// Snow drifts at the same speed on screens with different refresh rates.
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const still = window.matchMedia("(prefers-reduced-motion: reduce)");
let w, h, flakes, last, frame;
function resize() {
  w = canvas.clientWidth;
  h = canvas.clientHeight;
  const scale = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = w * scale;
  canvas.height = h * scale;
  ctx.scale(scale, scale);
  flakes = Array.from({length: Math.min(150, Math.ceil(w*h/6700))}, () => ({
    x: Math.random()*w, y: Math.random()*h, r: .4+Math.random()**2*1.7,
    opacity: .24+Math.random()*.56, phase: Math.random()*Math.PI*2
  }));
}
function draw(time) {
  const dt = Math.min(.05, (time-last)/1000);
  last = time;
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle = "#fff4df";
  for (const f of flakes) {
    f.y += dt*(10+f.r*14);
    f.x += dt*(4+Math.sin(time/1400+f.phase)*8);
    if (f.y>h+3) {f.y=-3; f.x=Math.random()*w;}
    if (f.x>w+3) f.x=-3;
    ctx.globalAlpha = f.opacity;
    ctx.beginPath();
    ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
    ctx.fill();
  }
  frame = requestAnimationFrame(draw);
}
function refresh() {
  cancelAnimationFrame(frame);
  resize();
  if (!still.matches && !document.hidden) {
    last = performance.now();
    frame = requestAnimationFrame(draw);
  }
}
window.addEventListener("resize", refresh);
document.addEventListener("visibilitychange", refresh);
still.addEventListener("change", refresh);
refresh();
