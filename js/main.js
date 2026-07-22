/* Lubricentro Ulicar — interactions */
(function () {
  "use strict";

  var header = document.getElementById("header");
  var nav = document.getElementById("nav");
  var navToggle = document.getElementById("navToggle");

  /* ---- Sticky header background on scroll ---- */
  function onScroll() {
    if (window.scrollY > 20) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav ---- */
  function closeNav() {
    nav.classList.remove("open");
    header.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú");
  }
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      header.classList.toggle("nav-open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeNav(); closeLightbox(); }
  });

  /* ---- Scroll reveal ---- */
  var revealSelectors = [
    ".section__head", ".card", ".benefit", ".step", ".product",
    ".gallery__item", ".review", ".ubic__info", ".ubic__map",
    ".faq__item", ".cta-final__inner", ".por__intro", ".hero__content", ".hero__media"
  ];
  var revealEls = document.querySelectorAll(revealSelectors.join(","));
  revealEls.forEach(function (el) { el.classList.add("reveal"); });

  // Stagger siblings inside groups
  [".cards", ".benefits", ".steps", ".products", ".gallery", ".reviews", ".faq"].forEach(function (sel) {
    var group = document.querySelector(sel);
    if (!group) return;
    var kids = group.children, d = 1;
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].classList.contains("reveal")) {
        kids[i].setAttribute("data-d", String(((d - 1) % 4) + 1));
        d++;
      }
    }
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- FAQ: single-open accordion ---- */
  var faqItems = document.querySelectorAll(".faq__item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ---- Lightbox ---- */
  var lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Imagen ampliada");
  lightbox.innerHTML =
    '<button class="lightbox__close" aria-label="Cerrar">&times;</button>' +
    '<img alt="" />';
  document.body.appendChild(lightbox);
  var lightboxImg = lightbox.querySelector("img");
  var lastFocus = null;

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (!lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    lightboxImg.src = "";
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll(".gallery__item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      lastFocus = btn;
      var img = btn.querySelector("img");
      openLightbox(btn.getAttribute("data-full"), img ? img.alt : "");
    });
  });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox || e.target.classList.contains("lightbox__close")) closeLightbox();
  });

  /* ---- Footer year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
