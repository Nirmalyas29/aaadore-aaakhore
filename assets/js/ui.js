/* ==========================================================================
   ui.js — header, drawer, quick-view modal, toast, FAQ, reveal, language
   ========================================================================== */
(function () {
  "use strict";
  var AA = (window.AA = window.AA || {});
  var i18n = AA.i18n, cat = AA.catalog;
  var $ = function (id) { return document.getElementById(id); };
  var esc = cat.esc;
  var openLayer = null; // currently open drawer/modal element
  var lastFocus = null;
  var currentProduct = null;

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg) {
    var el = $("toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-show"); }, 1800);
  }

  /* ---------- Layers (drawer / modal) ---------- */
  function openLayerEl(el) {
    closeLayer();
    lastFocus = document.activeElement;
    openLayer = el;
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    $("overlay").classList.add("is-open");
    document.body.classList.add("is-locked");
    var focusable = el.querySelector("button, [href], input");
    if (focusable) setTimeout(function () { focusable.focus(); }, 60);
  }
  function closeLayer() {
    if (!openLayer) return;
    openLayer.classList.remove("is-open");
    openLayer.setAttribute("aria-hidden", "true");
    $("overlay").classList.remove("is-open");
    document.body.classList.remove("is-locked");
    openLayer = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- Cart drawer ---------- */
  function renderCart() {
    var items = AA.cart.items();
    var count = AA.cart.count();
    var badge = $("cartCount");
    badge.textContent = count;
    badge.classList.toggle("has-items", count > 0);

    $("cartFoot").hidden = items.length === 0;
    $("cartTotal").textContent = AA.wa.money(AA.cart.total());

    if (!items.length) {
      $("cartBody").innerHTML = '<div class="empty"><svg><use href="#i-bag"/></svg><strong>' + esc(i18n.t("cart.empty")) +
        "</strong><p>" + esc(i18n.t("cart.emptyP")) + '</p><button class="btn btn--ghost btn--sm" type="button" data-close>' + esc(i18n.t("cart.continue")) + "</button></div>";
      return;
    }
    $("cartBody").innerHTML = items.map(function (it) {
      var p = it.product, name = esc(i18n.field(p, "name"));
      return '<div class="line-item"><img src="' + AA.art.src(p) + '" alt="" width="68" height="84">' +
        '<div><div class="line-item__name">' + name + '</div><div class="line-item__price">' + AA.wa.money(p.price) + "</div>" +
        '<div class="qty"><button type="button" data-qty="-1" data-id="' + p.id + '" aria-label="−">−</button><span>' + it.qty +
        '</span><button type="button" data-qty="1" data-id="' + p.id + '" aria-label="+">+</button></div></div>' +
        '<button type="button" class="line-item__remove" data-remove="' + p.id + '">' + esc(i18n.t("cart.remove")) + "</button></div>";
    }).join("");
  }

  function customer() {
    return { name: $("custName").value.trim(), city: $("custCity").value.trim(), note: $("custNote").value.trim() };
  }

  function bindCart() {
    $("cartBtn").addEventListener("click", function () { openLayerEl($("cartDrawer")); });
    $("cartBody").addEventListener("click", function (e) {
      var q = e.target.closest("[data-qty]"), r = e.target.closest("[data-remove]");
      if (q) {
        var id = q.getAttribute("data-id");
        var line = AA.cart.items().filter(function (i) { return i.product.id === id; })[0];
        AA.cart.setQty(id, line.qty + Number(q.getAttribute("data-qty")));
      } else if (r) {
        AA.cart.remove(r.getAttribute("data-remove"));
        toast(i18n.t("toast.removed"));
      }
    });
    $("cartSend").addEventListener("click", function () {
      var c = customer();
      try { localStorage.setItem(AA.config.storageKeys.customer, JSON.stringify({ name: c.name, city: c.city })); } catch (e) {}
      AA.wa.orderCart(AA.cart.items(), c);
    });
    try {
      var saved = JSON.parse(localStorage.getItem(AA.config.storageKeys.customer) || "null");
      if (saved) { $("custName").value = saved.name || ""; $("custCity").value = saved.city || ""; }
    } catch (e) {}
    document.addEventListener("aa:cart", renderCart);
    i18n.onChange(renderCart);
  }

  /* ---------- Product quick view ---------- */
  function openProduct(id) {
    var p = cat.find(id);
    if (!p) return;
    currentProduct = p;
    var name = i18n.field(p, "name");
    $("pmImg").src = AA.art.src(p);
    $("pmImg").alt = name;
    $("pmCat").textContent = cat.catName(p.cat) + " · " + p.code;
    $("pmTitle").textContent = name;
    $("pmPrice").textContent = AA.wa.money(p.price);
    $("pmDesc").textContent = i18n.field(p, "desc");
    $("pmSpec").innerHTML = i18n.field(p, "specs").map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    openLayerEl($("productModal"));
  }

  function bindModal() {
    $("pmOrder").addEventListener("click", function () { if (currentProduct) AA.wa.orderProduct(currentProduct); });
    $("pmAdd").addEventListener("click", function () {
      if (!currentProduct) return;
      AA.cart.add(currentProduct.id);
      toast(i18n.t("toast.added"));
      closeLayer();
    });
    $("productModal").addEventListener("click", function (e) { if (e.target === this) closeLayer(); });
    i18n.onChange(function () { if (openLayer === $("productModal") && currentProduct) openProduct(currentProduct.id); });
  }

  /* ---------- Delegated product-card actions ---------- */
  function bindProductActions() {
    $("productGrid").addEventListener("click", function (e) {
      var el = e.target.closest("[data-action]");
      if (!el) return;
      var id = el.getAttribute("data-id"), act = el.getAttribute("data-action");
      if (act === "view") openProduct(id);
      if (act === "order") AA.wa.orderProduct(cat.find(id));
      if (act === "add") { AA.cart.add(id); toast(i18n.t("toast.added")); }
    });
    $("productGrid").addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-action='view']")) {
        e.preventDefault();
        openProduct(e.target.getAttribute("data-id"));
      }
    });
  }

  /* ---------- Header, nav, language ---------- */
  function bindHeader() {
    var header = $("siteHeader"), nav = $("nav"), btn = $("menuBtn");
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
    });

    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { i18n.setLang(b.getAttribute("data-lang")); });
    });

    // active section highlighting
    var links = {};
    nav.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && links[en.target.id]) {
            Object.keys(links).forEach(function (k) { links[k].classList.toggle("is-active", k === en.target.id); });
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(links).forEach(function (id) { var s = $(id); if (s) io.observe(s); });
    }
  }

  /* ---------- WhatsApp “general” links ---------- */
  function bindGeneralLinks() {
    var update = function () {
      document.querySelectorAll("[data-wa-general]").forEach(function (a) {
        a.href = AA.wa.general();
        a.target = "_blank";
        a.rel = "noopener";
      });
    };
    update();
    i18n.onChange(update);
  }

  /* ---------- FAQ ---------- */
  function renderFaq() {
    $("faq").innerHTML = [1, 2, 3, 4, 5].map(function (n) {
      return '<div class="acc"><button class="acc__q" type="button" aria-expanded="false" aria-controls="fa' + n + '" id="fq' + n + '">' +
        esc(i18n.t("faq.q" + n)) + '</button><div class="acc__a" id="fa' + n + '" role="region" aria-labelledby="fq' + n + '"><div><p>' +
        esc(i18n.t("faq.a" + n)) + "</p></div></div></div>";
    }).join("");
  }
  function bindFaq() {
    $("faq").addEventListener("click", function (e) {
      var q = e.target.closest(".acc__q");
      if (!q) return;
      var open = q.getAttribute("aria-expanded") === "true";
      $("faq").querySelectorAll(".acc__q").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
      q.setAttribute("aria-expanded", String(!open));
    });
    i18n.onChange(renderFaq);
  }

  /* ---------- Static decoration ---------- */
  function renderMarquee() {
    var words = AA.marquee[i18n.lang] || AA.marquee.en;
    var html = words.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("");
    $("marquee").innerHTML = html + html;
  }
  function renderFooterCats() {
    $("footCats").innerHTML = AA.categories.map(function (c) {
      return '<li><a href="#shop" data-filter="' + c.id + '">' + esc(i18n.field(c, "name")) + "</a></li>";
    }).join("");
  }
  function bindFooterCats() {
    $("footCats").addEventListener("click", function (e) {
      var a = e.target.closest("[data-filter]");
      if (!a) return;
      var chip = document.querySelector('[data-chip="' + a.getAttribute("data-filter") + '"]');
      if (chip) chip.click();
    });
  }

  function reveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }

  function bindGlobal() {
    $("overlay").addEventListener("click", closeLayer);
    document.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeLayer(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLayer(); });
  }

  AA.ui = {
    init: function () {
      $("year").textContent = new Date().getFullYear();
      $("contactPhone").textContent = AA.config.displayPhone;
      $("contactEmail").textContent = AA.config.email;
      $("igLink").href = AA.config.instagramUrl;

      renderFaq(); renderMarquee(); renderFooterCats();
      i18n.onChange(function () { renderMarquee(); renderFooterCats(); });

      bindGlobal(); bindHeader(); bindCart(); bindModal(); bindProductActions();
      bindGeneralLinks(); bindFaq(); bindFooterCats();
      renderCart();
      reveal();
    },
    toast: toast
  };
})();
