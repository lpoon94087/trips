(function () {
  "use strict";
  var T = window.TRIP, DAYS = window.DAYS, STAYS = window.STAYS;

  // ---------- icons ----------
  var I = {
    today: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-5h4v5"/>',
    days: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M8 14h3M8 17h6"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    stays: '<path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    ship: '<path d="M3 15h18l-3 5H6z"/><path d="M6 15v-4h10l2 4M10 11V6h3v5"/>',
    lantern: '<path d="M9 4h6M9 20h6M12 2v2M12 20v2"/><rect x="6" y="4" width="12" height="16" rx="6"/><path d="M6 10h12M6 14h12"/>',
    places: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    hike: '<path d="M5 19c6 0 12-5 13-14-8 1-13 6-13 14z"/><path d="M5 19 13 11"/>',
    bird: '<path d="M4 15c3 0 5-1 7-4l2-3a3 3 0 0 1 5 1l2 1-2 1c0 5-4 8-9 8H6"/><path d="M11 19l-1 2M14 18l1 3"/>',
    onsen: '<path d="M8 4c-1 1.5 1 2.5 0 4M12 3c-1 1.5 1 2.5 0 4M16 4c-1 1.5 1 2.5 0 4"/><path d="M4 13c0 4 3.5 7 8 7s8-3 8-7"/><path d="M3 12h18"/>',
    town: '<path d="M3 21h18M5 21V11l7-5 7 5v10"/><path d="M3 12l9-7 9 7M10 21v-5h4v5"/>',
    plane: '<path d="M3 13l18-6-3 5-6 2-3 5-1-4z"/>',
    torii: '<path d="M3 6.5c6-1.6 12-1.6 18 0"/><path d="M5 10h14"/><path d="M7 6v14M17 6v14"/>',
    mountain: '<path d="M2 20l7-12 4 6 3-4 6 10z"/>',
    trees: '<path d="M7 3 3 11h8z M7 9 3 16h8z M7 16v5"/><path d="M17 5l-3 6h6z M17 10l-3 6h6z M17 16v5"/>',
    house: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-5h4v5"/>',
    castle: '<path d="M4 21h16M6 21v-6h12v6M8 15v-4h8v4M10 11V7h4v4"/><path d="M5 15h14M7 11h10M9 7h6M12 4v3"/>',
    tower: '<path d="M12 2v4M10 6h4l-1 5h-2zM11 11l-2 10M13 11l2 10M8 21h8M10 16h4"/>',
    bus: '<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 21v-4M16 21v-4"/>',
    cloud: '<path d="M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 9a4.5 4.5 0 0 1 0 9z"/>',
    yen: '<path d="M6 4l6 8 6-8M12 12v8M8 13h8M8 16h8"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    phone: '<path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    pass: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h5M7 14h8"/>',
    locate: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>'
  };
  function icon(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (I[name] || "") + "</svg>"; }
  window.NK_ICON = icon;

  // ---------- dates ----------
  // The phone's own date: right in Toronto, Japan and Korea alike.
  function localToday() {
    var q = new URLSearchParams(location.search).get("date");
    if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    return localDate();
  }
  function localDate() {
    var n = new Date();
    return n.getFullYear() + "-" + ("0" + (n.getMonth() + 1)).slice(-2) + "-" + ("0" + n.getDate()).slice(-2);
  }
  function parse(d) { var p = d.split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function diffDays(a, b) { return Math.round((parse(b) - parse(a)) / 86400000); }
  function addDays(d, n) { var t = new Date(parse(d) + n * 86400000); return t.toISOString().slice(0, 10); }
  function fmt(d, opts) { return new Date(parse(d)).toLocaleDateString("en-US", Object.assign({ timeZone: "UTC" }, opts)); }
  function longDate(d) { return fmt(d, { weekday: "short", month: "short", day: "numeric" }); }
  var today = localToday();
  // Installed apps stay open overnight; refresh when the date has moved on.
  var openedOn = localDate();
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && localDate() !== openedOn) location.reload();
  });
  var todayDay = DAYS.find(function (d) { return d.date === today; }) || null;
  var phase = today < T.start ? "before" : today > T.end ? "after" : "during";
  window.NK = { today: today, todayDay: todayDay, phase: phase, longDate: longDate, icon: icon };

  // ---------- speech (built-in Japanese and Korean voices; work offline on iPhone) ----------
  var voices = {};
  var canSpeak = "speechSynthesis" in window;
  function pickVoice() {
    ["ja", "ko"].forEach(function (l) {
      var vs = speechSynthesis.getVoices().filter(function (v) { return v.lang.toLowerCase().indexOf(l) === 0; });
      voices[l] = vs.find(function (v) { return v.localService; }) || vs[0] || null;
    });
  }
  if (canSpeak) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  // Read an address the way people say it: no postal code, and "1-1" as "1の1" (Korean: "23 다시 1").
  function spokenAddress(a, lang) {
    return a.replace(/〒\s*\d{3}-\d{4}\s*/g, "").replace(/(\d)\s*[-−ー]\s*(?=\d)/g, lang === "ko" ? "$1 다시 " : "$1の").replace(/\s+/g, " ").trim();
  }
  function speak(text, btn, lang) {
    if (!canSpeak) return;
    lang = lang || "ja";
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "ko" ? "ko-KR" : "ja-JP"; u.rate = 0.8;
    if (voices[lang]) u.voice = voices[lang];
    if (btn) { btn.classList.add("on"); u.onend = u.onerror = function () { btn.classList.remove("on"); }; }
    speechSynthesis.speak(u);
  }
  var SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  window.NK.speak = speak; window.NK.canSpeak = canSpeak; window.NK.SPK = SPK;

  // ---------- to-do state (per device) ----------
  function doneKey(n, i) { return "jk27-done-" + n + "-" + i; }
  function isDone(n, i) { try { return localStorage.getItem(doneKey(n, i)) === "1"; } catch (e) { return false; } }
  function setDone(n, i, v) { try { v ? localStorage.setItem(doneKey(n, i), "1") : localStorage.removeItem(doneKey(n, i)); } catch (e) {} }
  function countDone(d) { var c = 0; d.plan.forEach(function (p, i) { if (isDone(d.n, i)) c++; }); return c; }
  var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function todoItem(d, p, i, withNote) {
    var on = isDone(d.n, i);
    return '<li class="todo' + (on ? " done" : "") + (p.optional ? " opt" : "") + '">' +
      '<button type="button" class="chk" role="checkbox" aria-checked="' + on + '" data-n="' + d.n + '" data-i="' + i + '" aria-label="' + esc(p.t + ", " + p.what) + '">' + CHECK + "</button>" +
      '<span class="t">' + esc(p.t) + '</span><span><span class="w">' + esc(p.what) + "</span>" +
      (withNote && p.note ? '<span class="n">' + esc(p.note) + "</span>" : "") + "</span></li>";
  }
  function progressText(d) { var c = countDone(d); return c + " of " + d.plan.length + " done"; }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".chk[data-n]"); if (!b) return;
    var n = +b.dataset.n, i = +b.dataset.i, on = b.getAttribute("aria-checked") !== "true";
    setDone(n, i, on);
    document.querySelectorAll('.chk[data-n="' + n + '"][data-i="' + i + '"]').forEach(function (x) {
      x.setAttribute("aria-checked", on); x.closest(".todo").classList.toggle("done", on);
    });
    var d = DAYS.find(function (x) { return x.n === n; });
    document.querySelectorAll('[data-progress="' + n + '"]').forEach(function (x) { x.textContent = progressText(d); });
  });

  // ---------- bookings and packing (ticks and notes stay on this device) ----------
  function getTick(id) { try { return localStorage.getItem("jk27-tick-" + id) === "1"; } catch (e) { return false; } }
  function setTick(id, v) { try { v ? localStorage.setItem("jk27-tick-" + id, "1") : localStorage.removeItem("jk27-tick-" + id); } catch (e) {} }
  function getNote(id) { try { return localStorage.getItem("jk27-note-" + id) || ""; } catch (e) { return ""; } }
  function setNote(id, v) { try { v ? localStorage.setItem("jk27-note-" + id, v) : localStorage.removeItem("jk27-note-" + id); } catch (e) {} }
  function tickBtn(id, label) {
    return '<button type="button" class="chk" role="checkbox" aria-checked="' + getTick(id) + '" data-tick="' + id + '" aria-label="' + esc(label) + '">' + CHECK + "</button>";
  }
  function renderPrep() {
    var bk = document.getElementById("bookings"), pk = document.getElementById("packing");
    function counts() {
      document.getElementById("bk-count").textContent = window.BOOKINGS.filter(function (b) { return getTick(b.id); }).length + " of " + window.BOOKINGS.length + " done";
      var all = 0, on = 0;
      window.PACKING.forEach(function (g) { g.items.forEach(function (p) { all++; if (getTick(p[0])) on++; }); });
      document.getElementById("pk-count").textContent = on + " of " + all + " packed";
    }
    bk.innerHTML = window.BOOKINGS.map(function (b) {
      var late = today <= T.end && b.by < today && !getTick(b.id);
      return '<li class="todo bk' + (getTick(b.id) ? " done" : "") + (late ? " late" : "") + '">' + tickBtn(b.id, b.what) +
        '<div><p class="bk-when">' + esc(b.when) + (late ? '<span class="overdue"> (date has passed)</span>' : "") + '</p><p class="w">' + esc(b.what) + "</p>" +
        (b.how ? '<p class="n">' + esc(b.how) + "</p>" : "") +
        (b.note ? '<label class="bk-note"><span>Confirmation or time</span><input type="text" autocomplete="off" data-note="' + b.id + '" value="' + esc(getNote(b.id)) + '"></label>' : "") + "</div></li>";
    }).join("");
    pk.innerHTML = window.PACKING.map(function (g) {
      return '<h3 class="sub">' + esc(g.title) + '</h3><ul class="plan pack">' + g.items.map(function (p) {
        return '<li class="todo' + (getTick(p[0]) ? " done" : "") + '">' + tickBtn(p[0], p[1]) + '<span><span class="w">' + esc(p[1]) + "</span>" +
          (p[2] ? '<span class="n">' + esc(p[2]) + "</span>" : "") + "</span></li>";
      }).join("") + "</ul>";
    }).join("");
    document.querySelectorAll("[data-note]").forEach(function (i) {
      if (i.tagName === "TEXTAREA") i.value = getNote(i.dataset.note);
      i.addEventListener("input", function () { setNote(i.dataset.note, i.value); });
    });
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-tick]"); if (!b) return;
      var on = b.getAttribute("aria-checked") !== "true";
      setTick(b.dataset.tick, on);
      b.setAttribute("aria-checked", on); b.closest(".todo").classList.toggle("done", on);
      counts();
    });
    counts();
  }

  function stayFor(id) { return STAYS.find(function (s) { return s.id === id; }); }
  function tonightStay() {
    return STAYS.find(function (s) { return today >= s.from && today < addDays(s.from, s.nights); });
  }
  function f(c) { return Math.round(c * 9 / 5 + 32); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---------- tab bar ----------
  var page = document.body.dataset.page;
  var tabs = [["index.html", "today", "Today"], ["days.html", "days", "Days"], ["places.html", "places", "Places"], ["map.html", "map", "Map"], ["stays.html", "stays", "Hotels"], ["info.html", "info", "Info"]];
  var nav = document.createElement("nav");
  nav.className = "tabbar";
  nav.setAttribute("aria-label", "Sections");
  nav.innerHTML = tabs.map(function (t) {
    return '<a href="' + t[0] + '"' + (page === t[1] ? ' aria-current="page"' : "") + ">" + icon(t[1]) + "<span>" + t[2] + "</span></a>";
  }).join("");
  document.body.appendChild(nav);

  // ---------- home ----------
  function renderHome() {
    var el = document.getElementById("today");
    if (!el) return;
    var html = "";
    if (phase === "before") {
      var n = diffDays(today, T.start);
      html += '<p class="kicker">' + (n === 1 ? "Departure is tomorrow" : n + " days until departure") + "</p>";
      var next = window.BOOKINGS.filter(function (b) { return !getTick(b.id); }).slice(0, 4);
      if (next.length) {
        html += "<h2>Next to sort out</h2>";
        html += '<p class="where">In date order. Times are Toronto time unless marked.</p>';
        html += '<ol class="due">' + next.map(function (b) {
          return "<li" + (b.by < today ? ' class="late"' : "") + "><b>" + esc(b.when) + "</b><span>" + esc(b.what) + "</span></li>";
        }).join("") + "</ol>";
      } else {
        html += "<h2>Everything is booked</h2>" + '<p class="where">Nothing left on the checklist but packing.</p>';
      }
      html += '<div class="btn-row"><a class="btn" href="prep.html">Bookings and packing</a><a class="btn ghost" href="days.html#day-1">See the whole trip</a></div>';
    } else if (phase === "after") {
      html += '<p class="kicker">Welcome home</p><h2>That was Japan and Korea</h2>';
      html += '<p class="where">April 12–27, 2027. Everything is still here to look back on.</p>';
      html += '<div class="btn-row"><a class="btn" href="days.html">Look back at the days</a></div>';
    } else {
      var d = todayDay;
      var st = d && d.stay ? stayFor(d.stay) : null;
      html += '<p class="kicker">Today, day ' + d.n + " of " + DAYS.length + "</p>";
      html += "<h2>" + esc(d.title) + "</h2>";
      html += '<p class="where">' + longDate(d.date) + ", " + esc(d.where) + "</p>";
      html += '<div class="wx" id="wx" hidden></div>';
      html += '<div class="plan-head"><span class="progress" data-progress="' + d.n + '">' + progressText(d) + "</span></div>";
      html += '<ul class="plan">' + d.plan.map(function (p, i) { return todoItem(d, p, i, false); }).join("") + "</ul>";
      html += '<div class="btn-row"><a class="btn" href="days.html#day-' + d.n + '">Full day plan</a>' +
        (st ? '<a class="btn ghost" href="stays.html#' + st.id + '">Tonight: ' + esc(st.area) + "</a>" : "") + "</div>";
      liveWeather(d);
    }
    el.innerHTML = html;

    var strip = document.getElementById("route-strip");
    if (strip) {
      var stops = [["Tokyo", 2, "tower"], ["Kusatsu Onsen", 4, "onsen"], ["Kanazawa", 5, "castle"], ["Shirakawa-go", 7, "house"],
        ["Kobe", 8, "ship"], ["Fukuoka", 9, "lantern"], ["Seoul", 12, "tower"], ["Home", 16, "plane"]];
      strip.innerHTML = stops.map(function (s, i) {
        var next = stops[i + 1] ? stops[i + 1][1] : 17;
        var isT = todayDay && todayDay.n >= s[1] && todayDay.n < next;
        var dayLabel = s[1] === next - 1 ? "Day " + s[1] : "Days " + s[1] + "–" + (next - 1);
        return '<a href="days.html#day-' + s[1] + '"' + (isT ? ' class="is-today"' : "") + '><span class="dot">' + icon(s[2]) +
          '</span><span class="nm">' + s[0] + '</span><span class="dy">' + dayLabel + "</span></a>";
      }).join("");
    }
  }
  function liveWeather(d) {
    if (!navigator.onLine) return;
    var url = "https://api.open-meteo.com/v1/forecast?latitude=" + d.lat + "&longitude=" + d.lng +
      "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=2";
    fetch(url).then(function (r) { return r.json(); }).then(function (j) {
      var i = j.daily.time.indexOf(d.date); if (i < 0) return;
      var hi = Math.round(j.daily.temperature_2m_max[i]), lo = Math.round(j.daily.temperature_2m_min[i]), pop = j.daily.precipitation_probability_max[i];
      var el = document.getElementById("wx");
      if (el) el.hidden = false;
      if (el) el.innerHTML = '<span class="wxpill"><strong>' + hi + "° / " + lo + "°C</strong> " + f(hi) + "° / " + f(lo) + "°F</span><span>" + pop + "% chance of rain</span><span>Live forecast</span>";
    }).catch(function () {});
  }

  // ---------- days ----------
  function renderDays() {
    var chips = document.getElementById("chips"), list = document.getElementById("days");
    if (!chips || !list) return;
    chips.innerHTML = DAYS.map(function (d) {
      return '<a class="chip' + (todayDay && d.n === todayDay.n ? " is-today" : "") + '" href="#day-' + d.n + '" data-n="' + d.n + '"><b>' + d.n +
        "</b><span>" + fmt(d.date, { month: "short", day: "numeric" }) + "</span></a>";
    }).join("");
    list.innerHTML = DAYS.map(function (d) {
      var isT = todayDay && d.n === todayDay.n;
      var st = d.stay ? stayFor(d.stay) : null;
      var h = '<section class="day' + (isT ? " is-today" : "") + '" id="day-' + d.n + '" aria-labelledby="h-' + d.n + '">';
      h += '<p class="day-num">' + (isT ? "Today, day " : "Day ") + d.n + "</p>";
      h += '<h2 id="h-' + d.n + '">' + esc(d.title) + "</h2>";
      h += '<div class="meta"><span>' + longDate(d.date) + "</span><span>" + esc(d.where) + "</span>" + "</div>";
      h += '<div class="tags">' + d.cats.map(function (c) { return '<span class="tag ' + c + '">' + window.CATS[c].label + "</span>"; }).join("") + "</div>";
      h += '<div class="plan-head"><h3 class="sub">Plan and to-dos</h3><span class="progress" data-progress="' + d.n + '">' + progressText(d) + "</span></div>";
      h += '<ul class="plan">' + d.plan.map(function (p, i) { return todoItem(d, p, i, true); }).join("") + "</ul>";
      (d.tips || []).forEach(function (t) { h += '<p class="callout ' + t.kind + '">' + esc(t.text) + "</p>"; });
      if (d.eats && d.eats.length) {
        h += '<h3 class="sub">Where to eat</h3><ul class="linklist">' + d.eats.map(function (name) {
          var p = window.PLACES.find(function (x) { return x.name === name; });
          return '<li><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(name) + "</a>" + (p.note ? '<span class="meal">' + esc(p.note) + "</span>" : "") + "</li>";
        }).join("") + "</ul>";
      }
      if (d.links && d.links.length) {
        h += '<h3 class="sub">Links</h3><ul class="linklist">' + d.links.map(function (l) {
          return '<li><a href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.text) + "</a></li>";
        }).join("") + "</ul>";
      }
      if (st) {
        h += '<a class="stay-link" href="stays.html#' + st.id + '"><span><small>Tonight</small><strong>' + esc(st.name) + "</strong><small>Check-in " +
          esc(st.in) + "</small></span>" + icon("chevron") + "</a>";
      }
      if (!d.noMap) h += '<p style="margin:12px 0 0"><a class="btn ghost small" href="map.html?day=' + d.n + '">Show on map</a></p>';
      return h + "</section>";
    }).join("");

    var target = location.hash ? document.querySelector(location.hash) : todayDay ? document.getElementById("day-" + todayDay.n) : null;
    if (target) setTimeout(function () { target.scrollIntoView(); }, 50);
    // highlight the chip of the day in view
    if ("IntersectionObserver" in window) {
      var current = null;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var n = en.target.id.replace("day-", "");
          if (current === n) return;
          current = n;
          chips.querySelectorAll(".chip").forEach(function (c) {
            var on = c.dataset.n === n;
            c.classList.toggle("is-current", on);
            if (on && window.innerWidth < 900) {
              var r = c.getBoundingClientRect(), cr = chips.getBoundingClientRect();
              if (r.left < cr.left || r.right > cr.right) chips.scrollTo({ left: c.offsetLeft - 18, behavior: "smooth" });
            }
          });
        });
      }, { rootMargin: "-90px 0px -70% 0px" });
      list.querySelectorAll(".day").forEach(function (s) { io.observe(s); });
    }
  }

  // ---------- stays ----------
  function renderStays() {
    var el = document.getElementById("stays");
    if (!el) return;
    var tn = tonightStay();
    el.innerHTML = STAYS.map(function (s) {
      var last = addDays(s.from, s.nights - 1);
      var when = s.nights === 1 ? longDate(s.from) + ", 1 night" : fmt(s.from, { month: "short", day: "numeric" }) + "–" + fmt(addDays(s.from, s.nights), { month: "short", day: "numeric" }) + ", " + s.nights + " nights";
      var isT = tn && tn.id === s.id;
      var apple = "https://maps.apple.com/?ll=" + s.lat + "," + s.lng + "&q=" + encodeURIComponent(s.name);
      var other = s.lang === "ko"
        ? '<a class="btn ghost" href="https://map.naver.com/p/search/' + encodeURIComponent(s.naver) + '" target="_blank" rel="noopener">Naver Map</a>'
        : '<a class="btn ghost" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.name + ", " + s.addrEn) + '" target="_blank" rel="noopener">Google Maps</a>';
      return '<article class="stay' + (isT ? " is-tonight" : "") + '" id="' + s.id + '">' +
        '<p class="when">' + (isT ? "Tonight. " : "") + when + "</p>" +
        "<h2>" + esc(s.name) + '</h2><p class="area">' + esc(s.area) + "</p>" +
        '<div class="times"><div><small>Check-in</small><strong>' + esc(s.in) + "</strong></div><div><small>Check-out</small><strong>" + esc(s.out) + "</strong></div></div>" +
        '<div class="conf" data-conf="' + s.id + '" hidden></div>' +
        "<ul>" + s.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" +
        '<p class="addr-jp" lang="' + s.lang + '">' + esc(s.addrLocal) + '</p><p class="addr-en">' + esc(s.addrEn) + "</p>" +
        '<div class="btn-row"><button class="btn" type="button" data-taxi="' + s.id + '">Show to taxi driver</button>' +
        '<a class="btn ghost" href="' + apple + '">Apple Maps</a>' + other +
        (s.phone ? '<a class="btn ghost" href="tel:' + s.phone.replace(/[^+\d]/g, "") + '">' + icon("phone").replace("<svg", '<svg style="width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2"') + "Call</a>" : "") +
        "</div></article>";
    }).join("");

    var ov = document.getElementById("taxi");
    var sayBtn = ov.querySelector(".say");
    var current = null;
    var ASK = { ja: "この住所までお願いします。", ko: "이 주소로 가 주세요." };
    if (!canSpeak) sayBtn.hidden = true;
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-taxi]"); if (!b) return;
      current = stayFor(b.dataset.taxi);
      var ask = ov.querySelector(".ask"), big = ov.querySelector(".big");
      ask.textContent = ASK[current.lang]; ask.lang = big.lang = current.lang;
      big.textContent = current.addrLocal;
      sayBtn.innerHTML = SPK + "<span>Say it in " + (current.lang === "ko" ? "Korean" : "Japanese") + "</span>";
      ov.querySelector(".nm").textContent = current.name;
      ov.querySelector(".tel").textContent = current.phone || "";
      ov.classList.add("open");
      ov.querySelector(".close").focus();
    });
    sayBtn.addEventListener("click", function () {
      if (current) speak(ASK[current.lang] + " " + spokenAddress(current.addrLocal, current.lang), sayBtn, current.lang);
    });
    function closeTaxi() { ov.classList.remove("open"); if (canSpeak) speechSynthesis.cancel(); }
    ov.querySelector(".close").addEventListener("click", closeTaxi);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeTaxi(); });
    var st = location.hash ? document.querySelector(location.hash) : tn ? document.getElementById(tn.id) : null;
    if (st) setTimeout(function () { st.scrollIntoView(); }, 50);
  }

  // ---------- confirmation numbers (encrypted in private.js; passcode kept on this device) ----------
  function initPrivate() {
    var box = document.getElementById("unlock"), P = window.PRIVATE;
    if (!box || !P) return;
    var KEY = "jk27-passcode";
    function bytes(s) { return Uint8Array.from(atob(s), function (ch) { return ch.charCodeAt(0); }); }
    function decrypt(code) {
      return crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"]).then(function (k) {
        return crypto.subtle.deriveKey({ name: "PBKDF2", salt: bytes(P.salt), iterations: P.iter, hash: "SHA-256" }, k, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      }).then(function (k) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(P.iv) }, k, bytes(P.ct)); })
        .then(function (d) { return JSON.parse(new TextDecoder().decode(d)); });
    }
    function show(d) {
      document.querySelectorAll("[data-conf]").forEach(function (el) {
        var n = d.hotels[el.dataset.conf];
        el.hidden = !n;
        el.innerHTML = "<small>Confirmation number</small><strong>" + esc(n || "") + "</strong>";
      });
      var c = document.getElementById("conf-list");
      if (c) c.innerHTML = '<h3 class="sub">Hotels</h3><ul class="linklist">' + STAYS.map(function (s) {
        return '<li><span class="meal">' + esc(s.name) + "</span><strong>" + esc(d.hotels[s.id] || "") + "</strong></li>";
      }).join("") + '</ul><h3 class="sub">Spare bookings to cancel</h3><ul class="linklist">' + d.cancel.map(function (x) {
        return '<li><span class="meal">' + esc(x[0]) + "</span><strong>" + esc(x[1]) + "</strong></li>";
      }).join("") + "</ul>";
      box.innerHTML = '<button type="button" class="btn ghost small">Hide confirmation numbers</button>';
      box.querySelector("button").addEventListener("click", function () {
        try { localStorage.removeItem(KEY); } catch (e) {}
        document.querySelectorAll("[data-conf]").forEach(function (el) { el.hidden = true; el.innerHTML = ""; });
        if (c) c.innerHTML = "";
        form("");
      });
    }
    function form(msg) {
      box.innerHTML = '<form><label for="passcode">Enter the passcode to show confirmation numbers</label><div class="unlock-row">' +
        '<input id="passcode" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"><button class="btn" type="submit">Show</button></div>' +
        '<p class="unlock-msg" role="alert">' + esc(msg) + "</p></form>";
      box.querySelector("form").addEventListener("submit", function (e) {
        e.preventDefault();
        var code = box.querySelector("input").value.toLowerCase().replace(/[^a-z0-9]/g, "");
        if (!code) return;
        decrypt(code).then(function (d) {
          try { localStorage.setItem(KEY, code); } catch (e2) {}
          show(d);
        }).catch(function () { box.querySelector(".unlock-msg").textContent = "That passcode didn't work. Check it and try again."; });
      });
    }
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved) decrypt(saved).then(show).catch(function () { form(""); });
    else form("");
  }

  if (page === "today") renderHome();
  if (page === "days") renderDays();
  if (page === "stays") renderStays();
  if (page === "prep") renderPrep();
  initPrivate();

  // ---------- offline ----------
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
