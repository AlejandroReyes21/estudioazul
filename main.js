(function () {
  "use strict";

  // Sticky header shadow
  var header = document.getElementById("siteHeader");
  var onScroll = function () {
    if (window.scrollY > 12) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav toggle
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  toggle.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("open");
    toggle.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll reveal
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Quote form -> WhatsApp deep link (no backend needed)
  var WHATSAPP_NUMBER = "525544886830";
  var form = document.getElementById("quoteForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.name.value.trim();
      var company = form.company.value.trim();
      var eventType = form.eventType.value;
      var date = form.date.value;
      var message = form.message.value.trim();

      var lines = [
        "Hola, me gustaría cotizar un evento con Estudio Azul.",
        "",
        "Nombre: " + name
      ];
      if (company) lines.push("Empresa: " + company);
      if (eventType) lines.push("Tipo de evento: " + eventType);
      if (date) lines.push("Fecha tentativa: " + date);
      lines.push("", "Detalles: " + message);

      var text = encodeURIComponent(lines.join("\n"));
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + text;

      var mailFallback = document.getElementById("mailFallback");
      if (mailFallback) {
        var subject = encodeURIComponent("Cotización de evento — " + name);
        mailFallback.href = "mailto:areyes@estudioazul.mx?subject=" + subject + "&body=" + text;
      }

      window.open(url, "_blank", "noopener");
    });
  }
})();
