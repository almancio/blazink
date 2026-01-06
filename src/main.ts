// Import styles
import "./styles/main.css";

// Simple console log
console.log("✨ Blazink - Creamos apps que importan");

// Optional: Add smooth scroll behavior for any future links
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
