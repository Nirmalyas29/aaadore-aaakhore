/* art.js — image placeholders. To use a real photo, add  image: "assets/img/x.jpg"  to a product in data.js. */
(function () {
  "use strict";
  var AA = (window.AA = window.AA || {});
  var ICON = '<svg><use href="#i-img"/></svg>';
  AA.art = {
    /* Returns an <img> when the product has an image, otherwise a placeholder block. */
    html: function (p, label) {
      if (p && p.image) return '<img src="' + p.image + '" alt="' + (label || "") + '" loading="lazy">';
      return '<div class="ph" role="img" aria-label="Image placeholder"><span>' + ICON + (label || "Image") + "</span></div>";
    },
    hydrate: function () {}
  };
})();
