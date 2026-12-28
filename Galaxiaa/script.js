const mensajes = document.querySelectorAll(".mensaje");
const boton = document.getElementById("continuar");
let actual = 0, reloj;

function mostrar(n) {
  actual = Math.min(n, mensajes.length - 1);
  mensajes.forEach((m, i) => m.classList.toggle("activo", i === actual));
  clearTimeout(reloj);
  const espera = mensajes[actual].dataset.segundos * 1000;
  if (actual < mensajes.length - 1) reloj = setTimeout(() => mostrar(actual + 1), espera);
  
  else setTimeout(() => boton.classList.add("visible"), 4000);
}
mostrar(0);

addEventListener("click", e => { if (e.target !== boton && actual < mensajes.length - 1) mostrar(actual + 1); });


const FOTO = { ancho: 2158, alto: 1836, nucleoX: 920, nucleoY: 880 };
const cielo = document.getElementById("cielo");
const galaxia = document.getElementById("galaxia");
const estrellas = document.getElementById("estrellas");
const canvas = document.getElementById("polvo");
const ctx = canvas.getContext("2d");
let W, H, motas = [];

function colocar() {
  W = innerWidth; H = innerHeight;
  const escala = (H / FOTO.alto) * 1.08;
  const an = FOTO.ancho * escala, al = FOTO.alto * escala;
  const x = W / 2 - FOTO.nucleoX * escala;
  const y = H / 2 - FOTO.nucleoY * escala;
  for (const capa of [galaxia, estrellas]) {
    Object.assign(capa.style, { width: an + "px", height: al + "px", left: x + "px", top: y + "px" });
  }
  galaxia.style.transformOrigin = `${FOTO.nucleoX * escala}px ${FOTO.nucleoY * escala}px`;

  canvas.width = W; canvas.height = H;
  motas = Array.from({ length: 90 }, () => ({
    x: Math.random() * W, y: Math.random() * H, p: Math.random()
  }));
}
addEventListener("resize", colocar);
colocar();

const dedo = { x: 0, y: 0 }, suave = { x: 0, y: 0 };
addEventListener("pointermove", e => {
  dedo.x = e.clientX / W * 2 - 1;
  dedo.y = e.clientY / H * 2 - 1;
});
const calma = matchMedia("(prefers-reduced-motion: reduce)").matches;

function animar(ms) {
  const t = calma ? 0 : ms / 1000;
  suave.x += (dedo.x - suave.x) * .03;
  suave.y += (dedo.y - suave.y) * .03;
  const mx = calma ? 0 : suave.x + Math.sin(t * .25) * .5;
  const my = calma ? 0 : suave.y + Math.cos(t * .2) * .4;

  cielo.style.transform = `translate(${mx * -5}px, ${my * -4}px)`;
  galaxia.style.transform = `translate(${mx * -12}px, ${my * -9}px) rotate(${Math.sin(t * .12) * 4}deg) scale(${1 + Math.sin(t * .2) * .025})`;
  estrellas.style.transform = `translate(${mx * -22}px, ${my * -16}px)`;
  estrellas.style.filter = `brightness(${1.1 + Math.sin(t * 1.6) * .2})`;

  ctx.clearRect(0, 0, W, H);
  for (const m of motas) {
    ctx.fillStyle = `rgba(220,232,255,${.2 + .5 * Math.abs(Math.sin(t * (.4 + m.p) + m.p * 9))})`;
    ctx.beginPath();
    ctx.arc(m.x - mx * m.p * 35, (m.y - t * (2 + m.p * 6) % H + H) % H, .4 + m.p * 1.1, 0, 7);
    ctx.fill();
  }
  requestAnimationFrame(animar);
}
requestAnimationFrame(animar);