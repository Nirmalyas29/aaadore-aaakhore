/* ==========================================================================
   i18n.js — English / বাংলা dictionary and language switching
   Static strings use data-i18n="key", data-i18n-ph (placeholder), data-i18n-aria.
   ========================================================================== */
(function () {
  "use strict";
  var AA = (window.AA = window.AA || {});
  var cfg = AA.config;

  var dict = {
    en: {
      "skip": "Skip to content",
      "announce": "✦ Every order is handled personally on WhatsApp — message us anytime ✦",
      "nav.collections": "Collections", "nav.shop": "Shop", "nav.how": "How to order", "nav.about": "Our story", "nav.contact": "Contact",
      "hero.eyebrow": "Handmade in Bengal",
      "hero.title1": "Bengal's heritage,", "hero.title2": "crafted by hand.",
      "hero.lead": "Traditional handloom sarees, handmade stationery & art, and bags & accessories — chosen with love and delivered to your door. Browse here, order on WhatsApp.",
      "hero.stamp": "Authentic<br>Bengali<br>craft",
      "cta.order": "Order on WhatsApp", "cta.browse": "Browse the collection", "cta.chat": "Start a chat",
      "trust.handmade": "Handmade with care", "trust.ship": "Shipping across India", "trust.support": "Personal WhatsApp support",
      "col.eyebrow": "Collections", "col.title": "Three ways to bring Bengal home",
      "col.lead": "From the loom to the desk to your shoulder — everything is made by artisans and curated by us.",
      "col.explore": "Explore",
      "shop.eyebrow": "Shop", "shop.title": "Pick your favourites",
      "shop.lead": "Order a piece directly on WhatsApp, or add several to your basket and send them all in one message.",
      "shop.search": "Search products", "shop.sort": "Sort", "shop.all": "All",
      "shop.count": "{n} items", "shop.count1": "1 item", "shop.none": "No products match your search. Try another word, or message us for custom requests.",
      "sort.featured": "Featured", "sort.low": "Price: low to high", "sort.high": "Price: high to low", "sort.new": "Newest",
      "card.order": "Order on WhatsApp", "card.orderShort": "Order", "card.add": "Add to basket", "card.view": "Quick view",
      "how.eyebrow": "How it works", "how.title": "Ordering is as easy as a chat", "how.lead": "No checkout forms. No accounts. Just a friendly conversation.",
      "how.s1t": "Choose", "how.s1p": "Browse the collection and tap “Order on WhatsApp” — or add pieces to your basket.",
      "how.s2t": "Send", "how.s2p": "WhatsApp opens with your order already written. Just press send.",
      "how.s3t": "Confirm", "how.s3p": "We confirm availability, colours and delivery, and share payment details.",
      "how.s4t": "Receive", "how.s4p": "Your order is packed with care and shipped, with tracking shared on WhatsApp.",
      "about.eyebrow": "Our story", "about.title": "Made with adore, written in letters of love",
      "about.p1": "“Aaadore Aaakhore” — আদরে আখরে — means with affection, in letters. It is how we think about every piece: a weaver’s patience, an artist’s hand, a story you can wear, write in or carry.",
      "about.p2": "We work with weavers and craftspeople across Bengal, and bring their work to you through the simplest channel there is — a conversation.",
      "val.1t": "Handmade", "val.1p": "Each piece is shaped by human hands.",
      "val.2t": "Natural & mindful", "val.2p": "Cotton, jute, paper and clay, wherever possible.",
      "val.3t": "Honest details", "val.3p": "Real photos and clear descriptions on request.",
      "val.4t": "Human service", "val.4p": "You talk to a person, not a bot.",
      "rev.eyebrow": "Kind words", "rev.title": "Loved by our customers",
      "rev.1": "“The tant saree felt exactly like my grandmother’s — soft, light and so beautifully woven.”", "rev.1c": "— Sample customer, Kolkata",
      "rev.2": "“Ordering on WhatsApp was effortless. They even helped me match a blouse colour.”", "rev.2c": "— Sample customer, Bengaluru",
      "rev.3": "“The handmade journal is a gift I now give to everyone. Gorgeous paper and packaging.”", "rev.3c": "— Sample customer, Delhi",
      "faq.eyebrow": "Good to know", "faq.title": "Frequently asked questions",
      "faq.q1": "How do I place an order?", "faq.a1": "Tap “Order on WhatsApp” on any product, or fill your basket and send it in one go. A chat opens with your order ready — just press send and we’ll take it from there.",
      "faq.q2": "What payment methods do you accept?", "faq.a2": "Payment details (such as UPI or bank transfer) are shared on WhatsApp once we confirm your order. You never pay on this website.",
      "faq.q3": "Do you ship across India?", "faq.a3": "Yes. Share your city and PIN code in the chat and we’ll confirm delivery time and shipping charges.",
      "faq.q4": "Can I see more photos or a video before buying?", "faq.a4": "Of course — ask on WhatsApp and we’ll send real photos or a short video of the exact piece.",
      "faq.q5": "Do you take custom orders or bulk gifting requests?", "faq.a5": "Yes, for stationery, bags and sarees. Message us with your idea, quantity and date.",
      "contact.title": "Let’s talk", "contact.lead": "Questions about a saree, a custom order or a gift? Message us — we usually reply within a few hours.",
      "contact.hours": "Daily, 10 AM – 8 PM IST", "contact.loc": "Kolkata, West Bengal",
      "foot.about": "Handloom sarees, handmade stationery & art, bags and accessories — from Bengal, with love.",
      "foot.shop": "Shop", "foot.help": "Help", "foot.faq": "FAQ", "foot.custom": "Custom orders", "foot.follow": "Follow",
      "foot.rights": "All rights reserved.", "foot.note": "Product images shown are illustrative.",
      "cart.title": "Your basket", "cart.open": "Open basket", "cart.empty": "Your basket is empty", "cart.emptyP": "Add something you love and send it to us on WhatsApp.",
      "cart.name": "Your name", "cart.city": "City / PIN", "cart.note": "Note (optional)", "cart.total": "Estimated total",
      "cart.send": "Send order on WhatsApp", "cart.remove": "Remove", "cart.continue": "Continue shopping",
      "cart.fine": "Shipping and final confirmation are shared on WhatsApp. Nothing is charged here.",
      "toast.added": "Added to basket", "toast.removed": "Removed from basket",
      "wa.hello": "Hello Aaadore Aaakhore! 🙏",
      "wa.general": "Hello Aaadore Aaakhore! 🙏 I’d like to know more about your collection.",
      "wa.single": "I’d like to order:", "wa.multi": "I’d like to order the following:",
      "wa.code": "Code", "wa.qty": "Qty", "wa.total": "Estimated total", "wa.name": "Name", "wa.city": "City/PIN", "wa.note": "Note",
      "wa.close": "Please confirm availability and delivery details. Thank you!"
    },
    bn: {
      "skip": "মূল অংশে যান",
      "announce": "✦ প্রতিটি অর্ডার আমরা নিজে হোয়াটসঅ্যাপে সামলাই — যেকোনো সময় মেসেজ করুন ✦",
      "nav.collections": "সংগ্রহ", "nav.shop": "কেনাকাটা", "nav.how": "কীভাবে অর্ডার করবেন", "nav.about": "আমাদের কথা", "nav.contact": "যোগাযোগ",
      "hero.eyebrow": "বাংলার হাতের কাজ",
      "hero.title1": "বাংলার ঐতিহ্য,", "hero.title2": "হাতের ছোঁয়ায়।",
      "hero.lead": "ঐতিহ্যবাহী তাঁতের শাড়ি, হাতে তৈরি স্টেশনারি ও শিল্পকর্ম, ব্যাগ ও অ্যাক্সেসরিজ — ভালোবেসে বাছাই করা, পৌঁছে যাবে আপনার দোরগোড়ায়। এখানে দেখুন, হোয়াটসঅ্যাপে অর্ডার করুন।",
      "hero.stamp": "খাঁটি<br>বাংলার<br>হস্তশিল্প",
      "cta.order": "হোয়াটসঅ্যাপে অর্ডার করুন", "cta.browse": "সংগ্রহ দেখুন", "cta.chat": "চ্যাট শুরু করুন",
      "trust.handmade": "যত্নে হাতে তৈরি", "trust.ship": "সারা ভারতে ডেলিভারি", "trust.support": "ব্যক্তিগত হোয়াটসঅ্যাপ সহায়তা",
      "col.eyebrow": "সংগ্রহ", "col.title": "বাংলাকে ঘরে আনার তিনটি উপায়",
      "col.lead": "তাঁত থেকে লেখার টেবিল, কাঁধের ব্যাগ — সবকিছুই কারিগরদের হাতে তৈরি, আমাদের বাছাই করা।",
      "col.explore": "দেখুন",
      "shop.eyebrow": "কেনাকাটা", "shop.title": "পছন্দের জিনিস বেছে নিন",
      "shop.lead": "সরাসরি হোয়াটসঅ্যাপে অর্ডার করুন, অথবা একাধিক জিনিস ঝুড়িতে রেখে একসঙ্গে পাঠান।",
      "shop.search": "পণ্য খুঁজুন", "shop.sort": "সাজান", "shop.all": "সব",
      "shop.count": "{n}টি পণ্য", "shop.count1": "১টি পণ্য", "shop.none": "কোনো পণ্য পাওয়া যায়নি। অন্য শব্দে খুঁজুন, বা কাস্টম অনুরোধের জন্য মেসেজ করুন।",
      "sort.featured": "বিশেষ", "sort.low": "দাম: কম থেকে বেশি", "sort.high": "দাম: বেশি থেকে কম", "sort.new": "নতুন",
      "card.order": "হোয়াটসঅ্যাপে অর্ডার", "card.orderShort": "অর্ডার", "card.add": "ঝুড়িতে রাখুন", "card.view": "দ্রুত দেখুন",
      "how.eyebrow": "কীভাবে কাজ করে", "how.title": "অর্ডার করা একটা চ্যাটের মতোই সহজ", "how.lead": "কোনো ফর্ম নেই, অ্যাকাউন্ট নেই। শুধু আন্তরিক কথোপকথন।",
      "how.s1t": "বাছুন", "how.s1p": "সংগ্রহ দেখে “হোয়াটসঅ্যাপে অর্ডার” চাপুন — অথবা ঝুড়িতে জিনিস রাখুন।",
      "how.s2t": "পাঠান", "how.s2p": "আপনার অর্ডার লেখা অবস্থায় হোয়াটসঅ্যাপ খুলবে। শুধু সেন্ড চাপুন।",
      "how.s3t": "নিশ্চিত করুন", "how.s3p": "আমরা স্টক, রং ও ডেলিভারি নিশ্চিত করে পেমেন্টের তথ্য জানাব।",
      "how.s4t": "হাতে পান", "how.s4p": "যত্ন করে প্যাক করে পাঠানো হবে, ট্র্যাকিং হোয়াটসঅ্যাপেই জানানো হবে।",
      "about.eyebrow": "আমাদের কথা", "about.title": "আদরে গড়া, আখরে লেখা ভালোবাসা",
      "about.p1": "“আদরে আখরে” — মানে স্নেহ আর অক্ষরের ছোঁয়ায়। প্রতিটি জিনিসকে আমরা এভাবেই দেখি: তাঁতির ধৈর্য, শিল্পীর হাত, এমন গল্প যা আপনি পরতে, লিখতে বা বহন করতে পারেন।",
      "about.p2": "আমরা বাংলার তাঁতি ও কারিগরদের সঙ্গে কাজ করি, আর তাঁদের কাজ আপনার কাছে পৌঁছে দিই সবচেয়ে সহজ উপায়ে — একটা কথোপকথনে।",
      "val.1t": "হাতে তৈরি", "val.1p": "প্রতিটি জিনিস মানুষের হাতে গড়া।",
      "val.2t": "প্রকৃতিবান্ধব", "val.2p": "যতটা সম্ভব সুতি, পাট, কাগজ ও মাটির ব্যবহার।",
      "val.3t": "সৎ বিবরণ", "val.3p": "অনুরোধে আসল ছবি ও স্পষ্ট বিবরণ।",
      "val.4t": "মানুষের সেবা", "val.4p": "আপনি কথা বলবেন মানুষের সঙ্গে, বটের সঙ্গে নয়।",
      "rev.eyebrow": "মিষ্টি কথা", "rev.title": "গ্রাহকদের ভালোবাসায়",
      "rev.1": "“তাঁত শাড়িটা ঠিক আমার ঠাকুমার শাড়ির মতো — নরম, হালকা আর কী সুন্দর বুনন।”", "rev.1c": "— নমুনা গ্রাহক, কলকাতা",
      "rev.2": "“হোয়াটসঅ্যাপে অর্ডার করা খুব সহজ ছিল। ব্লাউজের রং মেলাতেও সাহায্য করেছে।”", "rev.2c": "— নমুনা গ্রাহক, বেঙ্গালুরু",
      "rev.3": "“হাতে তৈরি জার্নালটা এখন আমি সবাইকে উপহার দিই। কাগজ আর প্যাকেজিং দুটোই অসাধারণ।”", "rev.3c": "— নমুনা গ্রাহক, দিল্লি",
      "faq.eyebrow": "জেনে রাখুন", "faq.title": "সচরাচর জিজ্ঞাসা",
      "faq.q1": "কীভাবে অর্ডার করব?", "faq.a1": "যেকোনো পণ্যে “হোয়াটসঅ্যাপে অর্ডার” চাপুন, বা ঝুড়ি ভরে একবারে পাঠান। অর্ডার লেখা অবস্থায় চ্যাট খুলবে — সেন্ড চাপলেই বাকিটা আমরা দেখব।",
      "faq.q2": "কীভাবে পেমেন্ট করব?", "faq.a2": "অর্ডার নিশ্চিত হলে হোয়াটসঅ্যাপে পেমেন্টের তথ্য (যেমন UPI বা ব্যাংক ট্রান্সফার) জানানো হবে। এই ওয়েবসাইটে কোনো পেমেন্ট নেই।",
      "faq.q3": "সারা ভারতে ডেলিভারি দেন?", "faq.a3": "হ্যাঁ। চ্যাটে শহর ও পিন কোড জানান, আমরা ডেলিভারির সময় ও খরচ জানিয়ে দেব।",
      "faq.q4": "কেনার আগে আরও ছবি বা ভিডিও দেখা যাবে?", "faq.a4": "অবশ্যই — হোয়াটসঅ্যাপে বলুন, আমরা ঠিক ওই জিনিসটির আসল ছবি বা ছোট ভিডিও পাঠাব।",
      "faq.q5": "কাস্টম বা উপহারের বাল্ক অর্ডার নেন?", "faq.a5": "হ্যাঁ, স্টেশনারি, ব্যাগ ও শাড়ির জন্য। আপনার ভাবনা, সংখ্যা ও তারিখ জানিয়ে মেসেজ করুন।",
      "contact.title": "কথা বলি", "contact.lead": "শাড়ি, কাস্টম অর্ডার বা উপহার নিয়ে প্রশ্ন? মেসেজ করুন — সাধারণত কয়েক ঘণ্টার মধ্যে উত্তর দিই।",
      "contact.hours": "প্রতিদিন, সকাল ১০টা – রাত ৮টা (IST)", "contact.loc": "কলকাতা, পশ্চিমবঙ্গ",
      "foot.about": "তাঁতের শাড়ি, হাতে তৈরি স্টেশনারি ও শিল্পকর্ম, ব্যাগ ও অ্যাক্সেসরিজ — বাংলা থেকে, ভালোবেসে।",
      "foot.shop": "কেনাকাটা", "foot.help": "সহায়তা", "foot.faq": "জিজ্ঞাসা", "foot.custom": "কাস্টম অর্ডার", "foot.follow": "অনুসরণ করুন",
      "foot.rights": "সর্বস্বত্ব সংরক্ষিত।", "foot.note": "পণ্যের ছবিগুলি নমুনা মাত্র।",
      "cart.title": "আপনার ঝুড়ি", "cart.open": "ঝুড়ি খুলুন", "cart.empty": "আপনার ঝুড়ি খালি", "cart.emptyP": "পছন্দের কিছু রাখুন, তারপর হোয়াটসঅ্যাপে আমাদের পাঠান।",
      "cart.name": "আপনার নাম", "cart.city": "শহর / পিন", "cart.note": "বার্তা (ঐচ্ছিক)", "cart.total": "আনুমানিক মোট",
      "cart.send": "হোয়াটসঅ্যাপে অর্ডার পাঠান", "cart.remove": "সরান", "cart.continue": "কেনাকাটা চালিয়ে যান",
      "cart.fine": "ডেলিভারি খরচ ও চূড়ান্ত নিশ্চিতকরণ হোয়াটসঅ্যাপে জানানো হবে। এখানে কোনো টাকা কাটা হয় না।",
      "toast.added": "ঝুড়িতে রাখা হয়েছে", "toast.removed": "ঝুড়ি থেকে সরানো হয়েছে",
      "wa.hello": "নমস্কার আদরে আখরে! 🙏",
      "wa.general": "নমস্কার আদরে আখরে! 🙏 আপনাদের সংগ্রহ সম্পর্কে আরও জানতে চাই।",
      "wa.single": "আমি অর্ডার করতে চাই:", "wa.multi": "আমি নিচের জিনিসগুলি অর্ডার করতে চাই:",
      "wa.code": "কোড", "wa.qty": "সংখ্যা", "wa.total": "আনুমানিক মোট", "wa.name": "নাম", "wa.city": "শহর/পিন", "wa.note": "বার্তা",
      "wa.close": "অনুগ্রহ করে স্টক ও ডেলিভারির তথ্য জানাবেন। ধন্যবাদ!"
    }
  };

  var lang = cfg.defaultLang;
  var listeners = [];

  function t(key, vars) {
    var s = (dict[lang] && dict[lang][key]) || dict.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  }

  function setNode(el, value) {
    if (value.indexOf("<br>") > -1) el.innerHTML = value; else el.textContent = value;
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll("[data-i18n]").forEach(function (el) { setNode(el, t(el.getAttribute("data-i18n"))); });
    root.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    root.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
  }

  function setLang(next) {
    if (!dict[next]) return;
    lang = next;
    document.documentElement.lang = next;
    try { localStorage.setItem(cfg.storageKeys.lang, next); } catch (e) {}
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === next)); });
    apply();
    listeners.forEach(function (fn) { fn(next); });
  }

  function init() {
    var saved = null;
    try { saved = localStorage.getItem(cfg.storageKeys.lang); } catch (e) {}
    setLang(saved && dict[saved] ? saved : cfg.defaultLang);
  }

  /* Read a localised field from a data item: field(p, "name") → p.en / p.bn,
     field(p, "desc") → p.descEn / p.descBn, field(p, "specs") → p.specsEn / p.specsBn */
  function field(obj, kind) {
    var bn = lang === "bn";
    if (kind === "name") return bn ? obj.bn : obj.en;
    return obj[kind + (bn ? "Bn" : "En")];
  }

  AA.i18n = {
    t: t, extend: function (l, o) { dict[l] = Object.assign(dict[l] || {}, o); }, apply: apply, init: init, setLang: setLang, field: field,
    get lang() { return lang; },
    onChange: function (fn) { listeners.push(fn); }
  };
})();
