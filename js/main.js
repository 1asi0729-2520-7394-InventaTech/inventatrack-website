let currentLanguage = "en";

document.addEventListener("DOMContentLoaded", () => {
  loadLanguage(currentLanguage);

  document.getElementById("langSwitcher").addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "es" : "en";
    loadLanguage(currentLanguage);
  });
});

async function loadLanguage(lang) {
  try {
    const response = await fetch(`locales/${lang}.json`);
    const translations = await response.json();

    document.querySelectorAll("[data-key]").forEach((element) => {
      const keys = element.getAttribute("data-key").split(".");
      let text = translations;

      keys.forEach((k) => {
        if (text && text[k]) text = text[k];
      });

      if (typeof text === "string") {
        element.textContent = text;
      }
    });

    document.getElementById("langText").textContent =
      lang === "en" ? "ES" : "EN";
    document.documentElement.lang = lang;
  } catch (error) {
    console.error("Error loading language:", error);
  }
}

function toggleMobileMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("active");
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Header scroll effect
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.style.background = "rgba(255, 255, 255, 0.95)";
    header.style.backdropFilter = "blur(10px)";
  } else {
    header.style.background = "#ffffff";
    header.style.backdropFilter = "none";
  }
});

// Animations
const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("animate-on-scroll");
  });
}, observerOptions);

document.querySelectorAll(".feature-card, .industry-card").forEach((el) => {
  observer.observe(el);
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  const navLinks = document.getElementById("navLinks");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (!navLinks.contains(e.target) && !mobileMenu.contains(e.target)) {
    navLinks.classList.remove("active");
  }
});
