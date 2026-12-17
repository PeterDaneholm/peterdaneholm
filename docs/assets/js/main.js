(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  });

  const buttons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");
  buttons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    cards.forEach(card => card.hidden = filter !== "all" && !card.dataset.category.split(" ").includes(filter));
  }));

  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, obs) => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); obs.unobserve(entry.target); }
    }), { threshold: .12 });
    items.forEach(item => observer.observe(item));
  } else items.forEach(item => item.classList.add("is-visible"));
})();

/* ----------------------------------
   PHOTO COLLECTION TOGGLE
---------------------------------- */

document.querySelectorAll(".gallery-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const project = button.closest(".photo-project");
    const gallery = project.querySelector(".photo-gallery");

    const isExpanded = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!isExpanded));
    gallery.hidden = isExpanded;

    const label = button.querySelector(".gallery-label");
    if (label) {
      label.textContent = isExpanded
        ? "View collection"
        : "Close collection";
    } else {
      button.childNodes[0].textContent = isExpanded
        ? "View collection "
        : "Close collection ";
    }

    const icon = button.querySelector("span");
    if (icon) {
      icon.textContent = isExpanded ? "+" : "−";
    }
  });
});