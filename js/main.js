// i18n System
let currentLanguage = "en";
let translations = {};

// Load translations
async function loadTranslations() {
  try {
    const enResponse = await fetch("./locales/en.json");
    const esResponse = await fetch("./locales/es.json");

    translations.en = await enResponse.json();
    translations.es = await esResponse.json();

    // Initialize page content
    updateLanguage();
    generatePricingContent();
    generateFAQContent();
    generateBusinessTypeOptions();
  } catch (error) {
    console.error("Error loading translations:", error);
  }
}

// Get nested translation value
function t(key) {
  const keys = key.split(".");
  let value = translations[currentLanguage];

  for (const k of keys) {
    if (value && value[k]) {
      value = value[k];
    } else {
      return key; // Return key if translation not found
    }
  }

  return value;
}

// Toggle language
function toggleLanguage() {
  currentLanguage = currentLanguage === "en" ? "es" : "en";
  updateLanguage();
  generatePricingContent();
  generateFAQContent();
  generateBusinessTypeOptions();
}

// Update all translatable elements
function updateLanguage() {
  const elements = document.querySelectorAll("[data-i18n]");
  const langButton = document.getElementById("langText");

  elements.forEach((element) => {
    const key = element.getAttribute("data-i18n");
    const translation = t(key);

    if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
      element.placeholder = translation;
    } else {
      element.textContent = translation;
    }
  });

  langButton.textContent = currentLanguage === "en" ? "ES" : "EN";
  document.documentElement.lang = currentLanguage;
}

// Generate pricing cards dynamically
function generatePricingContent() {
  const pricingGrid = document.getElementById("pricingGrid");
  if (!pricingGrid || !translations[currentLanguage]) return;

  // Solo dos planes: Free y Pro
  const plans = {
    free: {
      name: currentLanguage === "es" ? "Gratis" : "Free",
      description:
        currentLanguage === "es"
          ? "Ideal para probar InventaTrack sin costo."
          : "Perfect for trying InventaTrack at no cost.",
      price_monthly: "0",
      price_annual: "0",
      features: [
        currentLanguage === "es" ? "Hasta 100 productos" : "Up to 100 products",
        currentLanguage === "es"
          ? "Alertas básicas por email"
          : "Basic email alerts",
        currentLanguage === "es" ? "Reportes mensuales" : "Monthly reports",
        currentLanguage === "es" ? "Soporte por email" : "Email support",
      ],
      cta: currentLanguage === "es" ? "Comenzar Gratis" : "Start Free",
      badge: "",
    },
    pro: {
      name: currentLanguage === "es" ? "Pro" : "Pro",
      description:
        currentLanguage === "es"
          ? "Para negocios que buscan crecer y optimizar."
          : "For businesses looking to grow and optimize.",
      price_monthly: "49",
      price_annual: "39",
      features: [
        currentLanguage === "es"
          ? "Hasta 5,000 productos"
          : "Up to 5,000 products",
        currentLanguage === "es"
          ? "Alertas avanzadas (email y SMS)"
          : "Advanced alerts (email & SMS)",
        currentLanguage === "es"
          ? "Reportes semanales y mensuales"
          : "Weekly & monthly reports",
        currentLanguage === "es" ? "Soporte prioritario" : "Priority support",
        currentLanguage === "es"
          ? "Integraciones personalizadas"
          : "Custom integrations",
      ],
      cta: currentLanguage === "es" ? "Comenzar Pro" : "Start Pro",
      badge: currentLanguage === "es" ? "Más Popular" : "Most Popular",
    },
  };

  const planKeys = ["free", "pro"];
  pricingGrid.innerHTML = "";

  planKeys.forEach((planKey) => {
    const plan = plans[planKey];
    const isPro = planKey === "pro";

    const card = document.createElement("div");
    card.className = `pricing-card ${isPro ? "featured" : ""}`;

    card.innerHTML = `
            ${isPro ? `<div class="popular-badge">${plan.badge}</div>` : ""}
            <div class="pricing-header">
                <h3>${plan.name}</h3>
                <p>${plan.description}</p>
            </div>
            <div class="pricing-price">
                <span class="currency">$</span>
                <span class="amount monthly-price">${plan.price_monthly}</span>
                <span class="amount annual-price" style="display: none;">${
                  plan.price_annual
                }</span>
                <span class="period">${
                  currentLanguage === "es" ? "/mes" : "/month"
                }</span>
            </div>
            <ul class="pricing-features">
                ${plan.features
                  .map((feature) => `<li>✔ ${feature}</li>`)
                  .join("")}
            </ul>
            <button class="pricing-btn ${
              isPro ? "btn-primary" : "btn-secondary"
            }">${plan.cta}</button>
        `;

    pricingGrid.appendChild(card);
  });
}

// Generate FAQ content dynamically
function generateFAQContent() {
  const faqGrid = document.getElementById("faqGrid");
  if (!faqGrid || !translations[currentLanguage]) return;

  const faqItems = translations[currentLanguage].pricing.faq.items;

  faqGrid.innerHTML = "";

  faqItems.forEach((item) => {
    const faqItem = document.createElement("div");
    faqItem.className = "faq-item";

    faqItem.innerHTML = `
            <h4>${item.question}</h4>
            <p>${item.answer}</p>
        `;

    faqGrid.appendChild(faqItem);
  });
}

// Generate business type options
function generateBusinessTypeOptions() {
  const businessTypeSelect = document.getElementById("businessType");
  if (!businessTypeSelect || !translations[currentLanguage]) return;

  const options =
    translations[currentLanguage].contact.form.business_type.options;
  const placeholder =
    translations[currentLanguage].contact.form.business_type.placeholder;

  businessTypeSelect.innerHTML = `<option value="">${placeholder}</option>`;

  Object.entries(options).forEach(([key, value]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = value;
    businessTypeSelect.appendChild(option);
  });
}

// Handle pricing toggle
function initPricingToggle() {
  const toggle = document.getElementById("billingToggle");

  if (!toggle) return;

  toggle.addEventListener("change", function () {
    const monthlyPrices = document.querySelectorAll(".monthly-price");
    const annualPrices = document.querySelectorAll(".annual-price");

    if (this.checked) {
      // Show annual prices
      monthlyPrices.forEach((price) => (price.style.display = "none"));
      annualPrices.forEach((price) => (price.style.display = "inline"));
    } else {
      // Show monthly prices
      monthlyPrices.forEach((price) => (price.style.display = "inline"));
      annualPrices.forEach((price) => (price.style.display = "none"));
    }
  });
}

// Form handling
function handleContactForm() {
  const form = document.getElementById("contactForm");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = {
      firstName: document.getElementById("firstName").value,
      lastName: document.getElementById("lastName").value,
      email: document.getElementById("email").value,
      company: document.getElementById("company").value,
      businessType: document.getElementById("businessType").value,
      message: document.getElementById("message").value,
    };

    // Show success message
    showFormSuccess();

    // Reset form
    form.reset();

    // In a real application, you would send this data to your server
    console.log("Form submitted:", formData);
  });
}

function showFormSuccess() {
  const submitBtn = document.querySelector("#contactForm .btn-primary");
  if (!submitBtn) return;

  const originalText = submitBtn.textContent;
  const successText = t("contact.form.success");

  submitBtn.textContent = successText;
  submitBtn.style.background = "var(--secondary-color)";

  setTimeout(() => {
    submitBtn.textContent = originalText;
    submitBtn.style.background = "";
  }, 3000);
}

function toggleMobileMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("active");
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        // Close mobile menu if open
        const navLinks = document.getElementById("navLinks");
        navLinks.classList.remove("active");
      }
    });
  });
}

// Header scroll effect
function initHeaderScrollEffect() {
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
}

// Initialize animations on scroll
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-on-scroll");
      }
    });
  }, observerOptions);

  // Observe elements that should animate
  document
    .querySelectorAll(".feature-card, .industry-card, .contact-card")
    .forEach((el) => {
      observer.observe(el);
    });
}

// Close mobile menu when clicking outside
function initMobileMenuClose() {
  document.addEventListener("click", (e) => {
    const navLinks = document.getElementById("navLinks");
    const mobileMenu = document.querySelector(".mobile-menu");

    if (!navLinks.contains(e.target) && !mobileMenu.contains(e.target)) {
      navLinks.classList.remove("active");
    }
  });
}

// Add floating label effect for form inputs
function initFloatingLabels() {
  const formInputs = document.querySelectorAll(
    ".form-group input, .form-group textarea"
  );

  formInputs.forEach((input) => {
    // Check if input has value on page load
    if (input.value.trim() !== "") {
      input.classList.add("has-value");
    }

    input.addEventListener("blur", function () {
      if (this.value.trim() !== "") {
        this.classList.add("has-value");
      } else {
        this.classList.remove("has-value");
      }
    });

    input.addEventListener("focus", function () {
      this.classList.add("has-value");
    });
  });
}

// Add typing effect to hero title
function initTypingEffect() {
  const heroTitle = document.querySelector(".hero-text h1");
  if (!heroTitle) return;

  function typeText(element, text, speed = 50) {
    element.textContent = "";
    let i = 0;

    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }

    type();
  }

  // Initial typing effect
  setTimeout(() => {
    const heroText = t("hero.title");
    if (heroText) {
      typeText(heroTitle, heroText);
    }
  }, 500);
}

// Add pricing card animations
function initPricingAnimations() {
  setTimeout(() => {
    const pricingCards = document.querySelectorAll(".pricing-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.style.opacity = "1";
              entry.target.style.transform = "translateY(0)";
            }, index * 200);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    pricingCards.forEach((card) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(30px)";
      card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(card);
    });
  }, 100);
}

// Initialize particle background effect for hero section
function initParticleEffect() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const particlesContainer = document.createElement("div");
  particlesContainer.className = "particles-container";
  particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
        z-index: 0;
    `;

  // Create floating particles
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            animation: float ${5 + Math.random() * 5}s infinite ease-in-out;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 5}s;
        `;
    particlesContainer.appendChild(particle);
  }

  hero.insertBefore(particlesContainer, hero.firstChild);

  // Add CSS animation for particles
  if (!document.querySelector("#particle-styles")) {
    const style = document.createElement("style");
    style.id = "particle-styles";
    style.textContent = `
            @keyframes float {
                0%, 100% {
                    transform: translateY(0px) translateX(0px);
                    opacity: 0.3;
                }
                50% {
                    transform: translateY(-20px) translateX(10px);
                    opacity: 0.8;
                }
            }
        `;
    document.head.appendChild(style);
  }
}

// Add loading animation
function initLoadingAnimation() {
  window.addEventListener("load", () => {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.5s ease";

    setTimeout(() => {
      document.body.style.opacity = "1";
    }, 100);
  });
}

// Initialize all functions when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Load translations first
  loadTranslations().then(() => {
    initSmoothScrolling();
    initHeaderScrollEffect();
    initScrollAnimations();
    initMobileMenuClose();
    initFloatingLabels();
    handleContactForm();
    initTypingEffect();
    initParticleEffect();
    initLoadingAnimation();
    initPricingToggle();
    initPricingAnimations();

    console.log("InventaTrack website initialized successfully with i18n!");
  });
});

// Handle window resize
window.addEventListener("resize", () => {
  // Close mobile menu on resize
  const navLinks = document.getElementById("navLinks");
  if (window.innerWidth > 768) {
    navLinks.classList.remove("active");
  }
});

// Add keyboard navigation support
document.addEventListener("keydown", (e) => {
  // Close mobile menu on escape
  if (e.key === "Escape") {
    const navLinks = document.getElementById("navLinks");
    navLinks.classList.remove("active");
  }

  // Toggle language with Ctrl+L
  if (e.ctrlKey && e.key === "l") {
    e.preventDefault();
    toggleLanguage();
  }
});

// Export functions for global access (if needed)
window.InventaTrack = {
  toggleLanguage,
  toggleMobileMenu,
  updateLanguage,
  t,
};
