/* features.js — hero slider, live search suggestions, wishlist, free-shipping bar, back-to-top */
(function () {
  "use strict";
  var AA = (window.AA = window.AA || {}), i18n = AA.i18n;
  var $ = function (id) { return document.getElementById(id); };
  var KEY = "aa.wish.v1", ids = [];
  try { ids = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) {}

  /* ---- Wishlist ---- */
  var savedOnly = false;
  function updateWishUI() {
    var n = ids.length, b = $("wishCount");
    b.textContent = n; b.classList.toggle("has-items", n > 0);
    $("wishBtn").setAttribute("aria-pressed", String(savedOnly));
  }
  AA.wish = {
    has: function (id) { return ids.indexOf(id) > -1; },
    toggle: function (id) {
      var i = ids.indexOf(id);
      if (i > -1) ids.splice(i, 1); else ids.push(id);
      try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch (e) {}
      updateWishUI();
      document.dispatchEvent(new CustomEvent("aa:wish"));
      AA.ui.toast(i18n.t(i > -1 ? "wish.removed" : "wish.added"));
    }
  };
  $("wishBtn").addEventListener("click", function () {
    savedOnly = !savedOnly; AA.catalog.setSaved(savedOnly); updateWishUI();
    if (savedOnly) $("shop").scrollIntoView({ behavior: "smooth" });
  });

  /* ---- Hero slider ---- */
  var slides = [].slice.call(document.querySelectorAll(".slide")), cur = 0, timer, dots = $("heroDots");
  slides.forEach(function (s, i) {
    var d = document.createElement("button");
    d.type = "button"; d.setAttribute("aria-label", "Slide " + (i + 1));
    d.addEventListener("click", function () { go(i, true); });
    dots.appendChild(d);
  });
  function go(i, user) {
    cur = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle("is-active", k === cur); s.setAttribute("aria-hidden", String(k !== cur)); });
    [].forEach.call(dots.children, function (d, k) { d.classList.toggle("is-on", k === cur); });
    if (user) restart();
  }
  function restart() {
    clearInterval(timer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(function () { go(cur + 1); }, 6500);
  }
  $("heroPrev").addEventListener("click", function () { go(cur - 1, true); });
  $("heroNext").addEventListener("click", function () { go(cur + 1, true); });
  $("top").addEventListener("mouseenter", function () { clearInterval(timer); });
  $("top").addEventListener("mouseleave", restart);
  go(0); restart();
  document.addEventListener("click", function (e) {
    var g = e.target.closest("[data-goto]");
    if (!g) return;
    var chip = document.querySelector('[data-chip="' + g.getAttribute("data-goto") + '"]');
    if (chip) chip.click();
  });

  /* ---- Live search suggestions ---- */
  var input = $("searchInput"), box = $("suggest");
  function hide() { box.hidden = true; box.innerHTML = ""; }
  function toShop() { hide(); $("shop").scrollIntoView({ behavior: "smooth" }); }
  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase();
    if (!q) return hide();
    var m = AA.products.filter(function (p) { return (p.en + " " + p.bn + " " + p.code).toLowerCase().indexOf(q) > -1; }).slice(0, 5);
    box.innerHTML = m.map(function (p) {
      return '<button type="button" role="option" data-name="' + AA.catalog.esc(i18n.field(p, "name")) + '"><span>' + AA.catalog.esc(i18n.field(p, "name")) + "</span><b>" + AA.wa.money(p.price) + "</b></button>";
    }).join("");
    box.hidden = !m.length;
  });
  box.addEventListener("click", function (e) {
    var b = e.target.closest("[data-name]");
    if (!b) return;
    input.value = b.getAttribute("data-name");
    input.dispatchEvent(new Event("input")); hide(); toShop();
  });
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") toShop(); if (e.key === "Escape") hide(); });
  $("searchGo").addEventListener("click", toShop);
  document.addEventListener("click", function (e) { if (!e.target.closest(".searchbox")) hide(); });

  /* ---- Free-shipping progress (basket) ---- */
  function renderShip() {
    var bar = $("shipBar"), total = AA.cart.total(), goal = AA.config.freeShipAbove || 3000;
    bar.hidden = AA.cart.count() === 0;
    bar.querySelector("p").textContent = total >= goal ? i18n.t("ship.done") : i18n.t("ship.more", { n: AA.wa.money(goal - total) });
    bar.querySelector("i").style.width = Math.min(100, (total / goal) * 100) + "%";
  }
  document.addEventListener("aa:cart", renderShip);
  i18n.onChange(function () { renderShip(); updateWishUI(); });

  /* ---- Back to top ---- */
  var top = $("toTop");
  window.addEventListener("scroll", function () { top.hidden = window.scrollY < 700; }, { passive: true });
  top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  updateWishUI();
})();
