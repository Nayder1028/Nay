/* Botón "Menú" que aparece arriba a la izquierda en cada página */
(() => {
  const a = document.createElement("a");
  a.href = new URL("index.html", document.currentScript.src).href;
  a.textContent = "☰ Menú";
  a.style.cssText = "position:fixed; left:12px; top:calc(12px + env(safe-area-inset-top, 0px)); z-index:2000;" +
    "padding:9px 16px; border-radius:30px; background:#171020d9; color:#fff; border:1px solid #ffc4d3aa;" +
    "font:600 15px system-ui,sans-serif; text-decoration:none;";
  document.body.appendChild(a);
})();
