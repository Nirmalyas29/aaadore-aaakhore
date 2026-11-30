/* ==========================================================================
   config.js — the only file you need to edit for business details
   ========================================================================== */
window.AA = window.AA || {};

AA.config = {
  brand: "Aaadore Aaakhore",
  brandBn: "আদরে আখরে",

  // WhatsApp number in international format, digits only (no +, spaces or dashes).
  // India example: 919876543210  →  CHANGE THIS to your real business number.
  whatsappNumber: "919000000000",
  displayPhone: "+91 90000 00000",
  email: "hello@example.com",
  instagramUrl: "https://instagram.com/",

  freeShipAbove: 3000,   // basket value (₹) that unlocks the "free shipping" progress bar
  currency: "₹",
  locale: "en-IN",
  defaultLang: "en",
  storageKeys: { cart: "aa.cart.v1", lang: "aa.lang.v1", customer: "aa.customer.v1" }
};
