// Guilloche: fine security-paper line work, generated once.
(function () {
  var svg = document.getElementById('guilloche');
  if (!svg) return;
  var NS = 'http://www.w3.org/2000/svg';
  var W = 600, H = 380, out = '';

  // Wave bands across the card
  for (var k = 0; k < 22; k++) {
    var d = '';
    var base = 8 + k * 17;
    for (var x = -10; x <= W + 10; x += 5) {
      var y = base
        + Math.sin(x / 46 + k * 0.42) * 9
        + Math.sin(x / 131 - k * 0.18) * 14;
      d += (x === -10 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    out += '<path d="' + d + '"/>';
  }

  // Rosette (hypotrochoid) in the lower right corner
  function rosette(cx, cy, R, r, dd, scale) {
    var p = '', steps = 1400, turns = r;
    for (var i = 0; i <= steps; i++) {
      var t = (i / steps) * Math.PI * 2 * turns;
      var px = (R - r) * Math.cos(t) + dd * Math.cos(((R - r) / r) * t);
      var py = (R - r) * Math.sin(t) - dd * Math.sin(((R - r) / r) * t);
      p += (i ? 'L' : 'M') + (cx + px * scale).toFixed(1) + ' ' + (cy + py * scale).toFixed(1);
    }
    return '<path d="' + p + '"/>';
  }
  var ros = rosette(540, 300, 11, 7, 9, 7.5) + rosette(540, 300, 13, 8, 6, 6.2);

  svg.innerHTML =
    '<g fill="none" stroke="#6A5AA8" stroke-width=".6" stroke-opacity=".24">' + out + '</g>' +
    '<g fill="none" stroke="#6A5AA8" stroke-width=".6" stroke-opacity=".3">' + ros + '</g>';
})();

// Load sequence: scan → OCR boxes → stamp. Skipped when the user prefers reduced motion.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var card = document.getElementById('cred');
  var wrap = document.getElementById('cred-wrap');
  card.classList.add('is-running');
  wrap.classList.add('is-running');
})();

// Screenshot viewers: a thumbnail swaps the large image.
document.querySelectorAll('[data-viewer]').forEach(function (viewer) {
  var main = viewer.querySelector('.viewer__main');
  var caption = viewer.querySelector('.viewer__caption');
  var buttons = viewer.querySelectorAll('.viewer__thumbs button');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      main.src = btn.dataset.src;
      main.alt = btn.dataset.alt;
      if (caption && btn.dataset.caption) caption.textContent = btn.dataset.caption;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
    });
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
