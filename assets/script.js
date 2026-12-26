// Mobile menu
document.querySelectorAll('.menu-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var open = btn.closest('.nav').classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
});

// Countdown: <div class="countdown" data-target="2026-10-01T12:00:00+02:00">
document.querySelectorAll('.countdown[data-target]').forEach(function (el) {
  var target = new Date(el.dataset.target).getTime();
  var boxes = el.querySelectorAll('b');
  function pad(n) { return String(n).padStart(2, '0'); }
  function tick() {
    var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    var parts = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
    parts.forEach(function (v, i) { boxes[i].textContent = pad(v); });
  }
  tick();
  setInterval(tick, 1000);
});

// Schedule level filter (clicking the selected level again goes back to "All levels")
document.querySelectorAll('.filters button').forEach(function (btn, _, all) {
  btn.addEventListener('click', function () {
    var selected = btn.getAttribute('aria-pressed') === 'true' ? all[0] : btn; // all[0] = "All levels"
    all.forEach(function (b) { b.setAttribute('aria-pressed', b === selected); });
    document.querySelector('.days').dataset.level = selected.dataset.level;
  });
});
