(function () {
  var root = document.querySelector('[data-builder]');
  if (!root) return;

  var L = {
    head: root.getAttribute('data-msg-head'),
    sector: root.getAttribute('data-msg-sector'),
    need: root.getAttribute('data-msg-need'),
    goal: root.getAttribute('data-msg-goal'),
    fallback: root.getAttribute('data-msg-fallback'),
    sep: root.getAttribute('data-msg-sep'),
    wa: root.getAttribute('data-wa'),
    join: root.getAttribute('data-msg-join') || '\u060c '
  };

  var preview = root.querySelector('.preview');
  var link = root.querySelector('[data-wa-link]');
  var copyBtn = root.querySelector('[data-copy]');
  var detail = root.querySelector('input[type=text]');
  var copiedLabel = copyBtn ? copyBtn.getAttribute('data-copied') : '';
  var copyLabel = copyBtn ? copyBtn.textContent : '';

  function selected(group) {
    return Array.prototype.slice
      .call(root.querySelectorAll('.chip[data-group="' + group + '"][aria-pressed="true"]'))
      .map(function (b) { return b.getAttribute('data-value'); });
  }

  function build() {
    var sectors = selected('sector');
    var needs = selected('service');
    var lines = [L.head];
    if (sectors.length) lines.push(L.sector + L.sep + sectors.join(L.join));
    lines.push(L.need + L.sep + (needs.length ? needs.join(L.join) : L.fallback));
    if (detail && detail.value.trim()) lines.push(L.goal + L.sep + detail.value.trim());
    return lines.join('\n');
  }

  function render() {
    var text = build();
    if (preview) preview.textContent = text;
    if (link) link.setAttribute('href', 'https://wa.me/' + L.wa + '?text=' + encodeURIComponent(text));
  }

  root.addEventListener('click', function (e) {
    var chip = e.target.closest('.chip');
    if (chip) {
      var group = chip.getAttribute('data-group');
      var on = chip.getAttribute('aria-pressed') === 'true';
      if (group === 'sector') {
        Array.prototype.forEach.call(root.querySelectorAll('.chip[data-group="sector"]'), function (b) {
          b.setAttribute('aria-pressed', 'false');
        });
        chip.setAttribute('aria-pressed', on ? 'false' : 'true');
      } else {
        chip.setAttribute('aria-pressed', on ? 'false' : 'true');
      }
      render();
      return;
    }
    if (e.target.closest('[data-copy]')) {
      var t = build();
      var done = function () {
        copyBtn.textContent = copiedLabel;
        setTimeout(function () { copyBtn.textContent = copyLabel; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(done, function () {});
      }
    }
  });

  if (detail) detail.addEventListener('input', render);
  render();
})();

/* Google Analytics 4 (gtag). Measurement ID: G-NYJHXLG567 */
(function () {
  var ID = 'G-NYJHXLG567';
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID);
})();
