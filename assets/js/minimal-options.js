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

  const toast = document.querySelector(".toast");
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3000);
  }

  document.querySelectorAll("[data-pending]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("This is a mockup — the full page comes after you pick D1, D2, or D3.");
    });
  });

  const dirLinks = [...document.querySelectorAll(".review-bar-links a")];
  const dirs = [...document.querySelectorAll(".direction")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          dirLinks.forEach((link) => {
            const active = link.dataset.dir === id;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    dirs.forEach((dir) => observer.observe(dir));
  }
})();
