/* ==========================================================================
   main.js — bootstrap
   ========================================================================== */
(function () {
  "use strict";
  var AA = window.AA;

  function start() {
    AA.cart.load();
    AA.art.hydrate();              // hero / story images
    AA.catalog.bind();             // listeners first so language changes re-render
    AA.ui.init();
    AA.i18n.init();                // applies saved language, triggers render()
    AA.catalog.render();           // ensure first paint even if language did not change
    AA.i18n.apply();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
