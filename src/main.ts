// Import styles
import "./styles/main.css";

console.log("✨ Blazink - Building apps that matter");

// Smooth scroll behavior for any future links
document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll<HTMLAnchorElement>('a[href^="#"]')
    .forEach((anchor) => {
      anchor.addEventListener("click", function (e: Event) {
        e.preventDefault();
        const href = this.getAttribute("href");
        if (href) {
          const target = document.querySelector(href);
          target?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
});
