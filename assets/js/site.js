(function () {
  "use strict";

  const clocks = document.querySelectorAll("[data-clock]");
  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  function tick() {
    const value = time.format(new Date()) + " IST";
    clocks.forEach((el) => { el.textContent = value; });
  }
  tick();
  window.setInterval(tick, 30000);

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll("[data-print]").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });
})();
