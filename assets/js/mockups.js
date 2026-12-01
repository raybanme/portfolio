/* Design-review interactions: clocks, active nav, pending-link feedback. */
(function () {
  "use strict";

  /* Local time in Hyderabad */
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

  /* Toast for links whose pages come after direction selection */
  const toast = document.querySelector(".toast");
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
  }

  document.querySelectorAll("[data-pending]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("That page comes after you pick a direction — A, B, or C.");
    });
  });

  /* Highlight the direction currently in view */
  const dirLinks = [...document.querySelectorAll(".review-bar-links a")];
  const dirSections = [...document.querySelectorAll(".direction")];
  if ("IntersectionObserver" in window) {
    const dirObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id.replace("dir-", "");
          dirLinks.forEach((link) => {
            const active = link.dataset.dir === id;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    dirSections.forEach((section) => dirObserver.observe(section));

    /* Highlight sections inside mockup B's own rail */
    const bLinks = [...document.querySelectorAll(".con-nav a")];
    const bSections = [...document.querySelectorAll(".con-section")];
    const bObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          bLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    bSections.forEach((section) => bObserver.observe(section));
  }
})();
