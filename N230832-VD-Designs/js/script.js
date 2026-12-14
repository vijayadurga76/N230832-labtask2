// Simple Lab Task 2 interactions: menu, welcome, form confirmation and footer year.
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const form = document.getElementById("enquiryForm");
  const formMessage = document.getElementById("formMessage");
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Button click responds by opening and closing the mobile navigation.
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("open");
      const isOpen = mainNav.classList.contains("open");
      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.textContent = isOpen ? "×" : "☰";
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // A simple welcome message demonstrates a DOM text update.
  const heroTitle = document.querySelector(".hero-overline");
  if (heroTitle) {
    heroTitle.addEventListener("click", function () {
      heroTitle.textContent = "WELCOME TO VD DESIGNS — LET’S CREATE.";
    });
  }

  // The academic task requires a confirmation only; no details are transmitted.
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const visitorName = document.getElementById("name").value.trim();
      formMessage.textContent = "Thank you" + (visitorName ? ", " + visitorName : "") +
        "! Your enquiry has been noted for this demo. Let’s create something memorable.";
      form.reset();
    });
  }
});