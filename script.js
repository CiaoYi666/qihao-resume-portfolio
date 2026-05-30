const header = document.querySelector("[data-header]");
const glow = document.querySelector(".cursor-glow");
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const showOnScroll = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          showOnScroll.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => showOnScroll.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
});

window.addEventListener("pointermove", (event) => {
  if (!glow) return;
  glow.style.setProperty("--cursor-x", `${event.clientX}px`);
  glow.style.setProperty("--cursor-y", `${event.clientY}px`);
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
