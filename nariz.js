
(() => {
  const svg = document.querySelector(".tigresa");
  if (!svg) return;
  const cara = svg.querySelector('.sigue[data-f="18"]');   // nariz y bigotes
  const crear = (tipo, attrs) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tipo);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  };

  // Boca abierta con lengua y colmillos (escondida hasta que muerde)
  const boca = crear("g", {});
  boca.innerHTML =
    '<path d="M166,232 Q223,218 280,232 Q278,318 223,322 Q168,318 166,232Z" fill="#6b1119" stroke="#3f1c0d" stroke-width="8" stroke-linejoin="round"/>' +
    '<ellipse cx="223" cy="296" rx="32" ry="17" fill="#e8647f"/>' +
    '<path d="M180,232 L192,266 L204,229Z M242,229 L254,266 L266,232Z M190,308 L200,283 L211,314Z M235,314 L246,283 L256,308Z" fill="#fff" stroke="#3f1c0d" stroke-width="3" stroke-linejoin="round"/>';
  boca.style.cssText = "transform-origin:223px 230px; transform:scaleY(0); opacity:0;";
  cara.insertBefore(boca, cara.firstChild.nextSibling);

  // Zona que se puede tocar (un poco más grande que la nariz, para el dedo)
  const nariz = crear("circle", { cx: 223, cy: 205, r: 42, fill: "transparent" });
  nariz.style.cssText = "cursor:pointer; touch-action:none;";
  cara.appendChild(nariz);

  let mordiendo = false;
  nariz.addEventListener("pointerdown", e => {
    if (mordiendo) return;
    mordiendo = true;

    // La cabeza se lanza hacia donde está el dedo o el cursor
    const n = nariz.getBoundingClientRect();
    const dx = (e.clientX - (n.x + n.width / 2)) * 0.8;
    const dy = (e.clientY - (n.y + n.height / 2)) * 0.8 - n.height * 0.5;
    svg.style.transformOrigin = "50% 33%";
    svg.style.position = "relative";
    svg.style.zIndex = 30;

    svg.animate([
      { translate: "0 0", scale: 1 },
      { translate: "0 8px", scale: 0.94, offset: 0.2 },                // toma impulso
      { translate: `${dx}px ${dy}px`, scale: 1.3, offset: 0.45 },      // ataca
      { translate: `${dx}px ${dy}px`, scale: 1.3, offset: 0.65 },
      { translate: "0 0", scale: 1 }
    ], { duration: 750, easing: "ease-in-out" });

    boca.animate([
      { transform: "scaleY(0)", opacity: 0 },
      { transform: "scaleY(1)", opacity: 1, offset: 0.25 },            // abre la boca
      { transform: "scaleY(1)", opacity: 1, offset: 0.48 },
      { transform: "scaleY(0.1)", opacity: 1, offset: 0.55 },          // ¡cierra!
      { transform: "scaleY(0.6)", opacity: 1, offset: 0.7 },
      { transform: "scaleY(0)", opacity: 0 }
    ], { duration: 750 });

    // Letrero "¡ÑAM!" donde fue la mordida
    setTimeout(() => {
      const t = document.createElement("div");
      t.textContent = "¡ÑAM!";
      t.style.cssText = `position:fixed; left:${e.clientX}px; top:${e.clientY}px; translate:-50% -120%;
        font:900 2rem sans-serif; color:#d7261e; -webkit-text-stroke:1px #fff; pointer-events:none; z-index:100;`;
      document.body.appendChild(t);
      t.animate([{ scale: 0.4, opacity: 1 }, { scale: 1.3, opacity: 1, offset: 0.4 }, { scale: 1, opacity: 0, transform: "translateY(-50px)" }],
                { duration: 800 }).onfinish = () => t.remove();
      navigator.vibrate?.(80);                                          // vibra en Android
    }, 400);

    setTimeout(() => (mordiendo = false), 850);
  });
})();
