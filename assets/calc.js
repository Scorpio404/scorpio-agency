/* Scorpio — content pack calculator.
   Reads the prices, delivery and revisions straight from the page's own
   pricing tables, so changing a number on the page changes the calculator.
   No libraries. ~1KB. */
(function () {
  "use strict";
  var cp = document.getElementById("calc-pack");
  var cm = document.getElementById("calc-market");
  if (!cp || !cm) { return; }

  // drop any earlier listeners by replacing the nodes, then re-query
  [cp, cm].forEach(function (el) {
    var clone = el.cloneNode(true);
    el.parentNode.replaceChild(clone, el);
  });
  cp = document.getElementById("calc-pack");
  cm = document.getElementById("calc-market");

  var outP = document.getElementById("calc-price");
  var outD = document.getElementById("calc-days");
  var outR = document.getElementById("calc-rev");
  var keys = ["starter", "pro", "full"];

  var readTable = function (tbl) {
    var out = {};
    var i = 0;
    tbl.querySelectorAll("tr").forEach(function (tr) {
      var td = tr.querySelectorAll("td");
      if (td.length >= 4 && i < keys.length) {
        out[keys[i]] = [
          td[1].textContent.trim(),
          td[2].textContent.trim(),
          td[3].textContent.trim()
        ];
        i++;
      }
    });
    return out;
  };

  var priced = [];
  document.querySelectorAll("table").forEach(function (t) {
    var head = t.querySelector("tr");
    if (head && head.querySelectorAll("th").length >= 4 && priced.length < 2) {
      priced.push(t);
    }
  });
  var data = {
    eg: priced[0] ? readTable(priced[0]) : null,
    intl: priced[1] ? readTable(priced[1]) : (priced[0] ? readTable(priced[0]) : null)
  };

  var render = function () {
    var set = data[cm.value] || data.eg;
    if (!set) { return; }
    var row = set[cp.value];
    if (!row) { return; }
    var ar = document.documentElement.lang === "ar";
    var revs = String(row[2]).trim();
    var n = parseInt(revs, 10);
    if (!isNaN(n) && /^\d+$/.test(revs)) {
      if (ar) {
        revs = n === 1 ? "\u0645\u0631\u0627\u062c\u0639\u0629 \u0648\u0627\u062d\u062f\u0629"
             : n === 2 ? "\u0645\u0631\u0627\u062c\u0639\u062a\u064a\u0646"
             : n + " \u0645\u0631\u0627\u062c\u0639\u0627\u062a";
      } else {
        revs = n === 1 ? "1 round" : n + " rounds";
      }
    }
    outP.textContent = row[0];
    outD.textContent = row[1];
    outR.textContent = revs;
  };

  cp.addEventListener("change", render);
  cm.addEventListener("change", render);
  render();
})();
