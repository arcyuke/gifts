const letter = document.querySelector("dialog");
const get = id => document.getElementById(id);
const gifts = [...letter.querySelectorAll(".gift")];
const next = get("next");
let current = 0;
let smiling = false;
function showPage(index) {
  current = index;
  const gift = gifts[index-1];
  get("burst").replaceChildren();
  get("message").hidden = !!index;
  get("parcel").hidden = !index;
  letter.querySelector("article").classList.toggle("parcels", !!index);
  gifts.forEach(page => page.hidden = page !== gift);
  if (index) {
    letter.querySelector(".count").textContent = "Подарок " + index + " из " + gifts.length;
    updateButton();
  }
  const heading = gift ? gift.querySelector("h2") : get("dear");
  letter.setAttribute("aria-labelledby", heading.id);
  heading.focus({preventScroll:true});
  letter.scrollTop = 0;
}
function updateButton() {
  const surprise = current === 4 && get("volume").hidden;
  const selfie = current === 6 && !smiling;
  next.classList.toggle("action", surprise || selfie);
  next.textContent = surprise ? "Что?" : selfie ? "Сы-ы-ыр!" :
    current === 6 ? "К открытке ♡" : "Дальше →";
}
function burst() {
  const layer = get("burst");
  layer.replaceChildren();
  const reactions = ["😲","😳","😮","🤯","😱","😧"];
  const count = still.matches ? 14 : 42;
  for(let i=0;i<count;i++){
    const emoji = document.createElement("span");
    emoji.textContent = reactions[i%reactions.length];
    const x = (i%2===0 ? 1 : 78)+Math.random()*11;
    emoji.style.setProperty("--left",x+"%");
    emoji.style.setProperty("--top",(12+Math.random()*74)+"%");
    emoji.style.setProperty("--size",(20+Math.random()*17)+"px");
    emoji.style.setProperty("--angle",(Math.random()*100-50)+"deg");
    emoji.style.setProperty("--delay",Math.random()*.55+"s");
    if (still.matches) emoji.style.opacity = "1";
    layer.append(emoji);
    setTimeout(()=>emoji.remove(),3000);
  }
}
function takePhoto(){
  smiling = true;

  letter.querySelector(".camera").setAttribute("hidden","");
  letter.querySelector(".selfie").hidden = false;
  get("caption").textContent = "Вот мы и нашлись. А твоя улыбка в этой вселенной всё равно моя любимая.";
  updateButton();
}
get("open").onclick = () => {
  get("volume").hidden = true;
  smiling = false;
  letter.querySelector(".camera").removeAttribute("hidden");
  letter.querySelector(".selfie").hidden = true;
  get("caption").textContent = originalCaption;
  letter.showModal();
  showPage(0);
};
const originalCaption = get("caption").textContent;
get("close").onclick = () => letter.close();
letter.addEventListener("click", event => {
  if (event.target === letter) letter.close();
});
get("start").onclick = () => showPage(1);
get("prev").onclick = () => showPage(current - 1);
next.onclick = () => {
  if(current === 4 && get("volume").hidden){
    get("volume").hidden = false;
    burst();
    updateButton();
  } else if(current === 6 && !smiling) takePhoto();
  else if(current === gifts.length) letter.close();
  else showPage(current + 1);
};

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


