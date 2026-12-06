
"use strict";

// Проверяем загрузку сайта
document.addEventListener("DOMContentLoaded", () => {
  console.log("Mustafo Website успешно загружен!");

  // Плавное появление секций при прокрутке
  const sections = document.querySelectorAll(".section");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    sections.forEach((section) => observer.observe(section));
  } else {
    sections.forEach((section) => section.classList.add("visible"));
  }
});
