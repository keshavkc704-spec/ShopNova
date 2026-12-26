const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

document.querySelectorAll("[data-product]").forEach(link => {
  link.addEventListener("click", () => {
    const message = `Hi Professor, I'm interested in ${link.dataset.product}. Please share details.`;
    const url = `https://wa.me/19898885925?text=${encodeURIComponent(message)}`;
    link.href = url;
    link.target = "_blank";
    link.rel = "noreferrer";
  });
});

document.getElementById("contact-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get("name") || "").trim();
  const message = String(form.get("message") || "").trim();
  if (!name || !message) return;
  const text = `Hi Professor, I'm ${name}. ${message}`;
  window.open(`https://wa.me/19898885925?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
