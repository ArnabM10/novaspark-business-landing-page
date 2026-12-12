"use strict";

/* ========== DOM REFERENCES ========== */
const header = document.querySelector(".site-header");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const form = document.getElementById("contactForm");
const successBox = document.getElementById("formSuccess");

/* ========== MOBILE MENU ========== */
function setMenu(open) {
  navMenu.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

// Close the menu after choosing a link
navMenu
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", () => setMenu(false)));

// Close with Escape key, or when resizing to desktop width
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
window.matchMedia("(min-width: 768px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});

/* ========== HEADER SHADOW ON SCROLL ========== */
window.addEventListener(
  "scroll",
  () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
  },
  { passive: true },
);

/* ========== ANIMATED METRICS (count up when visible) ========== */
function animateCount(el) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * progress) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counters = document.querySelectorAll("[data-count]");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 },
  );
  counters.forEach((c) => observer.observe(c));
}

/* ========== FORM VALIDATION ========== */
const validators = {
  name: (v) =>
    v.trim().length >= 2
      ? ""
      : "Please enter your name (at least 2 characters).",
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
      ? ""
      : "Please enter a valid email address.",
  // Phone is optional, but if provided it must look like a phone number
  phone: (v) =>
    v.trim() === "" || /^[0-9+()\-\s]{7,20}$/.test(v.trim())
      ? ""
      : "Please enter a valid phone number.",
  message: (v) =>
    v.trim().length >= 10
      ? ""
      : "Please write a message (at least 10 characters).",
};

function validateField(field) {
  const message = validators[field.name](field.value);
  const errorEl = document.getElementById(`${field.id}-error`);
  errorEl.textContent = message;
  field.classList.toggle("invalid", Boolean(message));
  field.setAttribute("aria-invalid", message ? "true" : "false");
  return !message;
}

// Live feedback: validate on blur, then clear errors as the user fixes them
form.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("blur", () => validateField(field));
  field.addEventListener("input", () => {
    if (field.classList.contains("invalid")) validateField(field);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  successBox.hidden = true;

  // Validate every field (don't stop at the first failure)
  const results = [...form.elements]
    .filter((el) => el.name && validators[el.name])
    .map(validateField);

  if (results.includes(false)) {
    form.querySelector(".invalid")?.focus(); // send focus to the first error
    return;
  }

  // Valid: in production, send data to your backend here (e.g. fetch('/api/contact', ...))
  const firstName = form.elements.name.value.trim().split(" ")[0];
  successBox.textContent = `Thanks, ${firstName}! Your message has been sent. We’ll be in touch within one business day.`;
  successBox.hidden = false;
  form.reset();
  form
    .querySelectorAll("input, textarea")
    .forEach((f) => f.removeAttribute("aria-invalid"));
});

/* ========== FOOTER YEAR ========== */
document.getElementById("year").textContent = new Date().getFullYear();
