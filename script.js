const navLinks = [...document.querySelectorAll(".nav-link")];
const pages = [...document.querySelectorAll(".page")];
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function showPage(pageId) {
  const targetId = pages.some((page) => page.id === pageId) ? pageId : "home";

  pages.forEach((page) => {
    page.classList.toggle("active", page.id === targetId);
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${targetId}`);
  });
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href").slice(1);
    if (pages.some((page) => page.id === id)) {
      event.preventDefault();
      history.pushState(null, "", `#${id}`);
      showPage(id);
    }
  });
});

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

window.addEventListener("popstate", () => showPage(location.hash.slice(1)));
showPage(location.hash.slice(1));
