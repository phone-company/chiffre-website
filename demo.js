// Zeigt den Ablauf einer Beispielnotiz. Speichert und sendet nichts.
(() => {
  const demo = document.querySelector(".demo");
  const slider = demo.querySelector("input");
  const out = demo.querySelector("output");
  const choice = demo.querySelector(".choice");
  const segs = demo.querySelectorAll(".ring path");
  const show = (text) => {
    const day = Number(slider.value), left = 7 - day;
    const on = Math.ceil((left / 7) * segs.length);
    segs.forEach((s, i) => { s.style.opacity = i < on ? 1 - i * 0.065 : 0.1; });
    out.textContent = text || (left === 0 ? "Abgelaufen. Behalten oder löschen?" : left === 1 ? "läuft morgen ab" : "läuft in " + left + " Tagen ab");
    choice.hidden = left !== 0 || Boolean(text);
  };
  slider.addEventListener("input", () => show());
  demo.querySelector("[data-keep]").addEventListener("click", () => { slider.value = 0; show("Behalten. Neue Frist: eine Woche."); slider.focus(); });
  demo.querySelector("[data-delete]").addEventListener("click", () => { slider.value = 7; show("Gelöscht. Wieder etwas weniger."); slider.focus(); });
  demo.querySelector(".control").hidden = false;
  show();
})();
