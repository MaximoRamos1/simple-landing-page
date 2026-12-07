const header = document.querySelector(".header");
const toggleButton = header.querySelector(".header__toggle-btn");
const menu = header.querySelector("#main-menu");
const mobileLayout = window.matchMedia("(max-width: 579.98px)");

function setMenuOpen(open) {
  header.classList.toggle("header-open", open);
  toggleButton.setAttribute("aria-expanded", String(open));
  toggleButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.inert = mobileLayout.matches && !open;
}

toggleButton.addEventListener("click", () => {
  setMenuOpen(!header.classList.contains("header-open"));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header.classList.contains("header-open")) {
    setMenuOpen(false);
    toggleButton.focus();
  }
});

mobileLayout.addEventListener("change", () => setMenuOpen(false));
setMenuOpen(false);

document.querySelector("#features-button")?.addEventListener("click", () => {
  window.location.hash = "features";
});

document.querySelector("#contact-button")?.addEventListener("click", () => {
  window.location.assign("./contact.html");
});
