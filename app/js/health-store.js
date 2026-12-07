/*
 * Demo step totals for the Health tab. Pure helpers: no DOM, no localStorage.
 * Real pedometer data needs a native app (HealthKit / Health Connect).
 */
(function (global) {
  'use strict';

  var GOAL = 8000;
  var DEMO_STEPS = 1000;
  var MAX_STEPS = 1000000;

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function today(now) {
    var d = now || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function load(raw, now) {
    var day = today(now);
    var out = { date: day, steps: 0 };
    if (!raw) {
      return out;
    }
    try {
      var p = JSON.parse(raw);
      if (!p || p.date !== day || typeof p.steps !== 'number' || !isFinite(p.steps) || p.steps < 0) {
        return out;
      }
      out.steps = Math.min(MAX_STEPS, Math.floor(p.steps));
    } catch (e) {
      return out;
    }
    return out;
  }

  function dump(state) {
    return JSON.stringify({ date: state.date, steps: state.steps });
  }

  function add(raw, n, now) {
    var state = load(raw, now);
    var delta = typeof n === 'number' && isFinite(n) ? Math.floor(n) : 0;
    state.steps = Math.max(0, Math.min(MAX_STEPS, state.steps + delta));
    return state;
  }

  function reset(now) {
    return { date: today(now), steps: 0 };
  }

  var api = {
    GOAL: GOAL,
    DEMO_STEPS: DEMO_STEPS,
    today: today,
    load: load,
    dump: dump,
    add: add,
    reset: reset
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.HotelHealth = api;
  }
})(typeof window !== 'undefined' ? window : this);
