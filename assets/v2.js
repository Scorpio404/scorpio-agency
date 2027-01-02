/* Scorpio v2 — small behaviours: reveal on scroll, menu close, WhatsApp form. */
(function () {
  "use strict";

  // close the mobile menu after a link tap
  document.querySelectorAll(".v2 .mob nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      var d = a.closest("details");
      if (d) { d.open = false; }
    });
  });

  // contact form -> WhatsApp with a prefilled message (no backend needed)
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var val = function (n) { var el = form.elements[n]; return el ? String(el.value || "").trim() : ""; };
      var lang = document.documentElement.lang === "ar";
      var lines = lang
        ? ["السلام عليكم، عايز أبدأ مع سكوربيو.",
           "الاسم: " + val("name"),
           "النشاط: " + val("business"),
           "المدينة: " + val("city"),
           "محتاج: " + val("need"),
           "التفاصيل: " + val("details")]
        : ["Hello, I would like to start with Scorpio.",
           "Name: " + val("name"),
           "Business: " + val("business"),
           "City: " + val("city"),
           "I need: " + val("need"),
           "Details: " + val("details")];
      var text = lines.filter(function (l) { return l.split(":").slice(1).join(":").trim() !== "" || l.indexOf(":") === -1; }).join("\n");
      var url = "https://wa.me/201212030491?text=" + encodeURIComponent(text);
      var out = document.getElementById("contact-fallback");
      if (out) {
        out.hidden = false;
        out.querySelector("a").href = url;
      }
      window.open(url, "_blank", "noopener");
    });
  }

  // ---- counters + reveal (only run where the markup asks for them) ----
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nums = document.querySelectorAll("[data-count]");
  if (nums.length && "IntersectionObserver" in window && !reduce) {
    var runCount = function (el) {
      var target = parseFloat(el.getAttribute("data-count")) || 0;
      var start = null, dur = 900;
      var step = function (t) {
        if (!start) { start = t; }
        var p = Math.min((t - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString("en-US");
        if (p < 1) { requestAnimationFrame(step); }
      };
      requestAnimationFrame(step);
    };
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { co.observe(n); });
  }
})();
