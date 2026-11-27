/* Building blocks: working drawings. A toggle button on Interaction states turns on and off. */
(() => {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-b-toggle]");
    if (b) b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
  });
})();
