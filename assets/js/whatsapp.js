/* ==========================================================================
   whatsapp.js — builds wa.me links and order messages
   ========================================================================== */
(function () {
  "use strict";
  var AA = (window.AA = window.AA || {});
  var cfg = AA.config;
  var t = function (k) { return AA.i18n.t(k); };

  function money(n) {
    return cfg.currency + Number(n).toLocaleString(cfg.locale);
  }

  function link(text) {
    return "https://wa.me/" + cfg.whatsappNumber + "?text=" + encodeURIComponent(text);
  }

  function open(text) {
    window.open(link(text), "_blank", "noopener");
  }

  function line(i, p, qty) {
    return i + ". " + AA.i18n.field(p, "name") + "\n   " + t("wa.code") + ": " + p.code + " · " + t("wa.qty") + ": " + qty + " · " + money(p.price * qty);
  }

  /* One product */
  function singleMessage(p) {
    return [t("wa.hello"), "", t("wa.single"), line(1, p, 1), "", t("wa.close")].join("\n");
  }

  /* Basket → message. `customer` = { name, city, note } */
  function cartMessage(items, customer) {
    var total = 0;
    var lines = items.map(function (it, i) {
      total += it.product.price * it.qty;
      return line(i + 1, it.product, it.qty);
    });
    var out = [t("wa.hello"), "", t("wa.multi"), lines.join("\n"), "", t("wa.total") + ": " + money(total)];
    var extra = [];
    if (customer.name) extra.push(t("wa.name") + ": " + customer.name);
    if (customer.city) extra.push(t("wa.city") + ": " + customer.city);
    if (customer.note) extra.push(t("wa.note") + ": " + customer.note);
    if (extra.length) out.push("", extra.join("\n"));
    out.push("", t("wa.close"));
    return out.join("\n");
  }

  AA.wa = {
    money: money,
    link: link,
    open: open,
    orderProduct: function (p) { open(singleMessage(p)); },
    orderCart: function (items, customer) { open(cartMessage(items, customer || {})); },
    general: function () { return link(t("wa.general")); }
  };
})();
