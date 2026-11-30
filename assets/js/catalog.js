/* ==========================================================================
   catalog.js — category cards, filters, search, sort and product grid
   ========================================================================== */
(function () {
  "use strict";
  var AA = (window.AA = window.AA || {});
  var i18n = AA.i18n;
  var state = { cat: "all", q: "", sort: "featured", price: "all", saved: false };
  var RANGES = { u1000: [0, 999], m3000: [1000, 3000], o3000: [3001, 1e9] };
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  function catName(id) {
    var c = AA.categories.filter(function (x) { return x.id === id; })[0];
    return c ? i18n.field(c, "name") : "";
  }

  /* ---------- Collections section ---------- */
  function renderCategories() {
    $("catGrid").innerHTML = AA.categories.map(function (c) {
      var p = null;
      return '<a class="cat-card reveal is-in" href="#shop" data-filter="' + c.id + '">' +
        AA.art.html(p, "") +
        '<div class="cat-card__body"><h3>' + esc(i18n.field(c, "name")) + "</h3><p>" + esc(i18n.field(c, "desc")) +
        '</p><span class="more">' + esc(i18n.t("col.explore")) + "</span></div></a>";
    }).join("");
  }

  function renderFilters() {
    var chips = [{ id: "all", label: i18n.t("shop.all") }].concat(AA.categories.map(function (c) { return { id: c.id, label: i18n.field(c, "name") }; }));
    $("filters").innerHTML = chips.map(function (c) {
      return '<button type="button" class="chip" data-chip="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' + esc(c.label) + "</button>";
    }).join("");
  }

  /* ---------- Product grid ---------- */
  function visible() {
    var q = state.q.trim().toLowerCase();
    var list = AA.products.filter(function (p) {
      if (state.cat !== "all" && p.cat !== state.cat) return false;
      if (state.price !== "all" && (p.price < RANGES[state.price][0] || p.price > RANGES[state.price][1])) return false;
      if (state.saved && !AA.wish.has(p.id)) return false;
      if (!q) return true;
      return (p.en + " " + p.bn + " " + p.code + " " + p.descEn).toLowerCase().indexOf(q) > -1;
    });
    var sorters = {
      featured: function (a, b) { return (b.tag ? 1 : 0) - (a.tag ? 1 : 0); },
      low: function (a, b) { return a.price - b.price; },
      high: function (a, b) { return b.price - a.price; },
      new: function (a, b) { return b.new - a.new; }
    };
    return list.slice().sort(sorters[state.sort] || sorters.featured);
  }

  function heart(p, name) {
    var on = AA.wish.has(p.id);
    return '<button type="button" class="card__heart" data-action="wish" data-id="' + p.id + '" aria-pressed="' + on + '" aria-label="' + esc(i18n.t("wish.add")) + ": " + name + '"><svg><use href="#i-heart"/></svg></button>';
  }

  function card(p) {
    var name = esc(i18n.field(p, "name"));
    return '<article class="card">' +
      '<div class="card__media" data-action="view" data-id="' + p.id + '" role="button" tabindex="0" aria-label="' + esc(i18n.t("card.view")) + ": " + name + '">' +
      (p.tag ? '<span class="card__tag">' + esc(p.tag) + "</span>" : "") +
      AA.art.html(p, "") + "</div>" + heart(p, name) +
      '<div class="card__body"><span class="card__cat">' + esc(catName(p.cat)) + "</span>" +
      '<h3 class="card__title">' + name + "</h3>" +
      '<div class="card__price">' + AA.wa.money(p.price) + "</div></div>" +
      '<div class="card__actions">' +
      '<button type="button" class="btn btn--wa btn--sm" data-action="order" data-id="' + p.id + '"><svg><use href="#i-wa"/></svg><span class="long">' + esc(i18n.t("card.order")) + "</span></button>" +
      '<button type="button" class="card__add" data-action="add" data-id="' + p.id + '" aria-label="' + esc(i18n.t("card.add")) + ": " + name + '"><svg><use href="#i-bag"/></svg></button>' +
      "</div></article>";
  }

  function renderGrid() {
    var list = visible();
    $("resultCount").textContent = list.length === 1 ? i18n.t("shop.count1") : i18n.t("shop.count", { n: list.length });
    $("productGrid").innerHTML = list.length ? list.map(card).join("") : '<p class="no-results">' + esc(i18n.t("shop.none")) + "</p>";
  }

  function setCategory(id) {
    state.cat = id;
    renderFilters();
    renderGrid();
  }

  function render() {
    renderCategories();
    renderFilters();
    renderGrid();
  }

  function bind() {
    $("filters").addEventListener("click", function (e) {
      var b = e.target.closest("[data-chip]");
      if (b) setCategory(b.getAttribute("data-chip"));
    });
    $("catGrid").addEventListener("click", function (e) {
      var a = e.target.closest("[data-filter]");
      if (a) setCategory(a.getAttribute("data-filter"));
    });
    $("searchInput").addEventListener("input", function (e) { state.q = e.target.value; renderGrid(); });
    $("sortSelect").addEventListener("change", function (e) { state.sort = e.target.value; renderGrid(); });
    $("priceSelect").addEventListener("change", function (e) { state.price = e.target.value; renderGrid(); });
    document.addEventListener("aa:wish", renderGrid);
    i18n.onChange(render);
  }

  AA.catalog = {
    render: render, bind: bind, setSaved: function (b) { state.saved = b; renderGrid(); }, esc: esc, catName: catName,
    find: function (id) { return AA.products.filter(function (p) { return p.id === id; })[0]; }
  };
})();
