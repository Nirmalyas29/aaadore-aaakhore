/* ==========================================================================
   cart.js — enquiry basket state (persisted in localStorage)
   Emits "aa:cart" on document whenever contents change.
   ========================================================================== */
(function () {
  "use strict";
  var AA = (window.AA = window.AA || {});
  var KEY = AA.config.storageKeys.cart;
  var lines = []; // [{ id, qty }]

  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || "[]");
      lines = raw.filter(function (l) { return l && AA.products.some(function (p) { return p.id === l.id; }) && l.qty > 0; });
    } catch (e) { lines = []; }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch (e) {}
    document.dispatchEvent(new CustomEvent("aa:cart"));
  }

  function find(id) { return lines.filter(function (l) { return l.id === id; })[0]; }

  function items() {
    return lines.map(function (l) {
      return { product: AA.products.filter(function (p) { return p.id === l.id; })[0], qty: l.qty };
    });
  }

  AA.cart = {
    load: load,
    items: items,
    count: function () { return lines.reduce(function (n, l) { return n + l.qty; }, 0); },
    total: function () { return items().reduce(function (n, it) { return n + it.product.price * it.qty; }, 0); },
    add: function (id) {
      var l = find(id);
      if (l) l.qty = Math.min(l.qty + 1, 20); else lines.push({ id: id, qty: 1 });
      save();
    },
    setQty: function (id, qty) {
      var l = find(id);
      if (!l) return;
      if (qty <= 0) lines = lines.filter(function (x) { return x.id !== id; }); else l.qty = Math.min(qty, 20);
      save();
    },
    remove: function (id) { lines = lines.filter(function (l) { return l.id !== id; }); save(); },
    clear: function () { lines = []; save(); }
  };
})();
