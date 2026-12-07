/*
 * Health screen: demo step counter (localStorage). Not a real pedometer.
 */
(function () {
  'use strict';

  var T = window.HotelI18n.t;
  var num = window.HotelI18n.num;
  var icon = HotelApp.icon;
  var H = window.HotelHealth;
  var KEY = 'hotel.health.steps';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function readRaw() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function write(state) {
    try {
      localStorage.setItem(KEY, H.dump(state));
    } catch (e) {}
  }

  function current() {
    return H.load(readRaw());
  }

  function pct(steps) {
    var p = Math.round((steps / H.GOAL) * 100);
    if (p < 0) {
      return 0;
    }
    if (p > 100) {
      return 100;
    }
    return p;
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function celebrate() {
    if (window.HotelShell && typeof HotelShell.toast === 'function') {
      HotelShell.toast(T('health.congrats'));
    }
    if (prefersReducedMotion()) {
      return;
    }
    var old = document.getElementById('app-confetti');
    if (old) {
      old.parentNode.removeChild(old);
    }
    var layer = document.createElement('div');
    layer.id = 'app-confetti';
    layer.className = 'app-confetti';
    layer.setAttribute('aria-hidden', 'true');
    var html = '';
    var i;
    for (i = 0; i < 28; i++) {
      html += '<i style="--d:' + (Math.random() * 0.2) + 's;--dx:' + (Math.random() * 280 - 140) + 'px;--dy:' + (90 + Math.random() * 280) + 'px"></i>';
    }
    layer.innerHTML = html;
    document.body.appendChild(layer);
    window.clearTimeout(celebrate.timer);
    celebrate.timer = window.setTimeout(function () {
      if (layer.parentNode) {
        layer.parentNode.removeChild(layer);
      }
    }, 2600);
  }

  function render(main) {
    if (!main) {
      return;
    }
    var state = current();
    var p = pct(state.steps);
    var remain = Math.max(0, H.GOAL - state.steps);
    main.innerHTML = '<div class="app-stack">' +
      '<p class="app-label">' + esc(T('health.demo')) + '</p>' +
      '<div class="app-card app-health">' +
        '<div class="app-health-ring" style="--health-pct:' + p + '%" role="img" aria-label="' + esc(T('health.steps')) + ' ' + esc(num(state.steps)) + '">' +
          '<div class="app-health-inner">' +
            '<b>' + esc(num(state.steps)) + '</b>' +
            '<span>' + esc(T('health.of', num(H.GOAL))) + '</span>' +
          '</div>' +
        '</div>' +
        '<h2>' + esc(T('health.steps')) + '</h2>' +
        '<p class="app-muted">' + esc(T('health.goal', num(H.GOAL))) +
          (remain > 0 ? ' · ' + esc(T('health.left', num(remain))) : ' · ' + esc(T('health.done'))) +
        '</p>' +
      '</div>' +
      '<p class="app-muted app-small">' + esc(T('health.demo.d')) + '</p>' +
      '<button class="app-btn" type="button" data-health="add">' + esc(T('health.add', num(H.DEMO_STEPS))) + '</button>' +
      '<button class="app-btn secondary" type="button" data-health="reset">' + esc(T('health.reset')) + '</button>' +
      '</div>';
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!(t instanceof Element)) {
      return;
    }
    var b = t.closest('[data-health]');
    var main = document.getElementById('hs-main');
    if (!b || !main || !main.contains(b)) {
      return;
    }
    var act = b.getAttribute('data-health');
    if (act === 'add') {
      var before = H.load(readRaw()).steps;
      write(H.add(readRaw(), H.DEMO_STEPS));
      render(main);
      if (before < H.GOAL && H.load(readRaw()).steps >= H.GOAL) {
        celebrate();
      }
      return;
    }
    if (act === 'reset') {
      write(H.reset());
      render(main);
      return;
    }
  });

  HotelApp.renderShell('health');
  HotelApp.setScreen(render);
  HotelApp.applyLang(HotelShell.getLang());
})();
