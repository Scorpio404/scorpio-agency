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

  // ---- content pack calculator (packages page only) ----
  var cp = document.getElementById("calc-pack");
  if (cp) {
    var cm = document.getElementById("calc-market");
    var outP = document.getElementById("calc-price");
    var outD = document.getElementById("calc-days");
    var outR = document.getElementById("calc-rev");
    var ar = document.documentElement.lang === "ar";
    var data = {
      eg:   { starter: ["3,000 \u062c", "5", 1], pro: ["5,000 \u062c", "7", 2], full: ["8,000 \u062c", "10", 4] },
      intl: { starter: ["$150", "5", 1], pro: ["$299", "7", 2], full: ["$500", "10", 4] }
    };
    var days = function (n) { return ar ? n + " \u0623\u064a\u0627\u0645 \u0639\u0645\u0644" : n + " business days"; };
    var revs = function (n) {
      if (!ar) { return n === 1 ? "1 round" : n + " rounds"; }
      return n === 1 ? "\u0645\u0631\u0627\u062c\u0639\u0629 \u0648\u0627\u062d\u062f\u0629" : n === 2 ? "\u0645\u0631\u0627\u062c\u0639\u062a\u064a\u0646" : n + " \u0645\u0631\u0627\u062c\u0639\u0627\u062a";
    };
    var render = function () {
      var row = data[cm.value][cp.value];
      outP.textContent = row[0];
      outD.textContent = days(row[1]);
      outR.textContent = revs(row[2]);
    };
    cp.addEventListener("change", render);
    cm.addEventListener("change", render);
    render();
  }
})();
