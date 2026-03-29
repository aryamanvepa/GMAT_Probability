(function () {
  "use strict";

  const links = document.querySelectorAll('.sidebar nav a[href^="#"]');
  const sections = document.querySelectorAll("main section[id]");

  function setActive() {
    let current = "";
    const y = window.scrollY + 120;
    sections.forEach(function (sec) {
      const top = sec.offsetTop;
      if (top <= y) {
        current = sec.getAttribute("id") || "";
      }
    });
    links.forEach(function (a) {
      const href = a.getAttribute("href");
      const id = href && href.slice(1);
      if (id === current) {
        a.style.borderLeftColor = "var(--accent)";
        a.style.color = "var(--accent)";
      } else {
        a.style.borderLeftColor = "transparent";
        a.style.color = "var(--ink)";
      }
    });
  }

  window.addEventListener("scroll", setActive, { passive: true });
  window.addEventListener("load", setActive);
})();
