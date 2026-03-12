


// Sticky nav
window.addEventListener("scroll", () => {
  document
    .getElementById("nav")
    .classList.toggle("scrolled", window.scrollY > 60);
});

// Hamburger menu
const hamburger = document.getElementById("hamburger");
const drawer = document.getElementById("mobileDrawer");
function toggleMenu(open) {
  hamburger.classList.toggle("open", open);
  drawer.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
}
hamburger.addEventListener("click", () =>
  toggleMenu(!drawer.classList.contains("open")),
);
document.querySelectorAll(".drawer-link").forEach((el) => {
  el.addEventListener("click", () => toggleMenu(false));
});
document.getElementById('drawerClose').addEventListener('click', () => toggleMenu(false));

// Loading screen
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
    setTimeout(() => {
      document.getElementById('loader').remove();
    }, 600);
  }, 2200);
});