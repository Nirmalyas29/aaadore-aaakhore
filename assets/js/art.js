/* ==========================================================================
   art.js — generates illustrative SVG artwork for products (placeholders).
   Replace by adding `image: "assets/img/your-photo.jpg"` to a product in data.js.
   ========================================================================== */
(function () {
  "use strict";
  var AA = (window.AA = window.AA || {});
  var cache = {};

  var BG = '<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7eedc"/><stop offset="1" stop-color="#ead9ba"/></linearGradient></defs><rect width="400" height="500" fill="url(#bg)"/>';

  function wrap(inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">' + inner + "</svg>";
  }

  function rosette(cx, cy, r, petals, fill, stroke) {
    var out = "";
    for (var i = 0; i < petals; i++) {
      out += '<ellipse cx="' + cx + '" cy="' + (cy - r * 0.55) + '" rx="' + r * 0.22 + '" ry="' + r * 0.5 +
        '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5" transform="rotate(' + (360 / petals) * i + " " + cx + " " + cy + ')"/>';
    }
    return out + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r * 0.2 + '" fill="' + stroke + '"/>';
  }

  var motifs = {
    saree: function (c) {
      var base = c[0], acc = c[1], det = c[2], i, s = "";
      s += '<defs><pattern id="wv" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 3h6M3 0v6" stroke="' + det + '" stroke-opacity=".07"/></pattern>' +
        '<linearGradient id="fold" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset=".7" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient></defs>';
      s += '<rect width="400" height="500" fill="' + base + '"/><rect width="400" height="500" fill="url(#wv)"/>';
      // borders
      s += '<rect x="0" width="58" height="500" fill="' + acc + '"/><rect x="342" width="58" height="500" fill="' + acc + '"/>';
      s += '<rect x="58" width="8" height="500" fill="' + det + '" opacity=".85"/><rect x="334" width="8" height="500" fill="' + det + '" opacity=".85"/>';
      for (i = 0; i < 25; i++) {
        s += '<path d="M' + 29 + " " + (i * 20 + 4) + "l9 8-9 8-9-8z" + '" fill="' + det + '" opacity=".55"/>';
        s += '<path d="M' + 371 + " " + (i * 20 + 4) + "l9 8-9 8-9-8z" + '" fill="' + det + '" opacity=".55"/>';
      }
      // scattered motifs in body
      for (i = 0; i < 28; i++) {
        var x = 100 + (i % 4) * 66 + (Math.floor(i / 4) % 2) * 33, y = 40 + Math.floor(i / 4) * 40;
        s += '<path d="M' + x + " " + y + "l7 7-7 7-7-7z" + '" fill="' + acc + '" opacity=".55"/>';
      }
      // pallu
      s += '<rect x="66" y="360" width="268" height="140" fill="' + acc + '" opacity=".92"/>';
      s += '<rect x="66" y="360" width="268" height="6" fill="' + det + '"/><rect x="66" y="372" width="268" height="2" fill="' + det + '" opacity=".7"/>';
      for (i = 0; i < 6; i++) s += rosette(100 + i * 40, 420, 22, 8, base, det);
      for (i = 0; i < 14; i++) s += '<path d="M' + (72 + i * 19) + " 470l9 14 9-14z" + '" fill="' + det + '" opacity=".6"/>';
      s += '<rect width="400" height="500" fill="url(#fold)"/>';
      return s;
    },
    journal: function (c) {
      var cov = c[0], pap = c[1], det = c[2], i, s = BG;
      s += '<rect x="76" y="62" width="260" height="380" rx="10" fill="#000" opacity=".15" transform="translate(10 12)"/>';
      s += '<rect x="70" y="56" width="260" height="380" rx="10" fill="' + pap + '"/>';
      s += '<rect x="76" y="56" width="254" height="380" rx="8" fill="' + cov + '"/>';
      s += '<rect x="70" y="56" width="30" height="380" rx="8" fill="#000" opacity=".18"/>';
      for (i = 0; i < 9; i++) s += '<rect x="82" y="' + (82 + i * 40) + '" width="10" height="3" rx="1.5" fill="' + pap + '"/>';
      s += '<rect x="130" y="110" width="170" height="250" rx="4" fill="none" stroke="' + pap + '" stroke-width="2" stroke-dasharray="6 5"/>';
      s += rosette(215, 215, 62, 10, pap, det);
      s += '<circle cx="215" cy="215" r="74" fill="none" stroke="' + pap + '" stroke-width="2"/>';
      s += '<rect x="165" y="305" width="100" height="6" rx="3" fill="' + pap + '"/><rect x="185" y="320" width="60" height="4" rx="2" fill="' + pap + '" opacity=".7"/>';
      return s;
    },
    print: function (c) {
      var paper = c[0], acc = c[1], det = c[2], i, s = BG;
      s += '<rect x="60" y="60" width="290" height="390" fill="#000" opacity=".12" transform="translate(8 10)"/>';
      s += '<rect x="56" y="54" width="290" height="390" fill="' + paper + '" stroke="' + det + '" stroke-width="10"/>';
      s += '<rect x="80" y="78" width="242" height="342" fill="none" stroke="' + acc + '" stroke-width="2"/>';
      s += '<circle cx="201" cy="170" r="52" fill="' + acc + '"/><circle cx="201" cy="170" r="30" fill="' + paper + '"/><circle cx="201" cy="170" r="14" fill="' + det + '"/>';
      for (i = 0; i < 12; i++) s += '<path d="M201 90v-24" stroke="' + det + '" stroke-width="5" stroke-linecap="round" transform="rotate(' + i * 30 + ' 201 170)"/>';
      s += '<path d="M96 300q35-40 70 0t70 0t70 0" fill="none" stroke="' + det + '" stroke-width="6"/>';
      s += '<path d="M96 330q35-40 70 0t70 0t70 0" fill="none" stroke="' + acc + '" stroke-width="6"/>';
      s += '<path d="M96 360q35-40 70 0t70 0t70 0" fill="none" stroke="' + det + '" stroke-width="6"/>';
      return s;
    },
    cards: function (c) {
      var base = c[0], acc = c[1], det = c[2], i, s = BG, rot = [-14, 0, 14], x = [120, 200, 280];
      for (i = 0; i < 3; i++) {
        s += '<g transform="rotate(' + rot[i] + " " + x[i] + ' 400)">';
        s += '<rect x="' + (x[i] - 78) + '" y="110" width="156" height="240" rx="6" fill="#000" opacity=".12" transform="translate(5 6)"/>';
        s += '<rect x="' + (x[i] - 78) + '" y="110" width="156" height="240" rx="6" fill="' + base + '" stroke="' + acc + '" stroke-width="2"/>';
        s += rosette(x[i], 215, 46, 8 + i * 2, i === 1 ? acc : base, i === 1 ? det : acc);
        s += '<circle cx="' + x[i] + '" cy="215" r="58" fill="none" stroke="' + acc + '" stroke-width="2" stroke-dasharray="3 5"/>';
        s += '<rect x="' + (x[i] - 40) + '" y="300" width="80" height="5" rx="2.500" fill="' + acc + '"/>';
        s += "</g>";
      }
      return s;
    },
    tote: function (c) {
      var base = c[0], acc = c[1], det = c[2], i, s = BG;
      s += '<path d="M140 190c0-120 120-120 120 0" fill="none" stroke="' + acc + '" stroke-width="12" stroke-linecap="round"/>';
      s += '<path d="M92 190h216l22 250H70z" fill="#000" opacity=".12" transform="translate(7 8)"/>';
      s += '<path d="M92 190h216l22 250H70z" fill="' + base + '"/>';
      s += '<path d="M92 190h216l3 34H89z" fill="' + acc + '" opacity=".9"/>';
      for (i = 0; i < 9; i++) s += '<rect x="' + (112 + i * 22) + '" y="203" width="12" height="4" rx="2" fill="' + base + '"/>';
      for (i = 0; i < 3; i++) {
        s += '<path d="M' + (96 + i * 2) + " " + (260 + i * 52) + "h" + (208 - i * 4) + '" stroke="' + acc + '" stroke-width="3" stroke-dasharray="10 7" stroke-linecap="round" opacity=".8"/>';
      }
      s += rosette(200, 340, 46, 8, base, det);
      s += '<circle cx="200" cy="340" r="56" fill="none" stroke="' + acc + '" stroke-width="3" stroke-dasharray="8 6"/>';
      return s;
    },
    potli: function (c) {
      var base = c[0], acc = c[1], det = c[2], i, s = BG;
      s += '<ellipse cx="206" cy="440" rx="120" ry="16" fill="#000" opacity=".12"/>';
      s += '<path d="M200 130c-30 0-48 18-58 40-30 50-70 100-70 170 0 60 50 96 128 96s128-36 128-96c0-70-40-120-70-170-10-22-28-40-58-40z" fill="' + base + '"/>';
      s += '<path d="M200 130c-30 0-48 18-58 40h116c-10-22-28-40-58-40z" fill="#000" opacity=".15"/>';
      s += '<path d="M150 180q50 22 100 0" fill="none" stroke="' + acc + '" stroke-width="6" stroke-linecap="round"/>';
      s += '<path d="M200 130q-50-60-22-100M200 130q50-60 22-100" fill="none" stroke="' + acc + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<circle cx="178" cy="30" r="9" fill="' + acc + '"/><circle cx="222" cy="30" r="9" fill="' + acc + '"/>';
      s += rosette(200, 320, 50, 8, base, acc);
      for (i = 0; i < 12; i++) s += '<circle cx="' + (122 + i * 14) + '" cy="' + (388 - Math.sin(i / 11 * Math.PI) * -14) + '" r="3.500" fill="' + acc + '"/>';
      s += '<path d="M200 460v28" stroke="' + det + '" stroke-width="3"/>';
      return s;
    },
    earring: function (c) {
      var base = c[0], dark = c[1], pale = c[2], i, s = BG;
      [135, 265].forEach(function (x) {
        s += '<path d="M' + x + ' 70q0 40 0 60" stroke="' + dark + '" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="' + x + '" cy="72" r="9" fill="none" stroke="' + dark + '" stroke-width="4"/>';
        s += '<circle cx="' + x + '" cy="230" r="82" fill="#000" opacity=".12" transform="translate(5 6)"/>';
        s += '<circle cx="' + x + '" cy="230" r="82" fill="' + base + '"/>';
        for (var k = 0; k < 3; k++) s += '<circle cx="' + x + '" cy="230" r="' + (70 - k * 18) + '" fill="none" stroke="' + dark + '" stroke-width="' + (4 - k) + '" stroke-dasharray="' + (k % 2 ? "2 6" : "1 0") + '"/>';
        s += rosette(x, 230, 28, 8, pale, dark);
        for (var j = 0; j < 14; j++) {
          var a = j / 14 * Math.PI * 2;
          s += '<circle cx="' + (x + Math.cos(a) * 76).toFixed(1) + '" cy="' + (230 + Math.sin(a) * 76).toFixed(1) + '" r="3.500" fill="' + pale + '"/>';
        }
        s += '<path d="M' + (x - 30) + " 312q30 40 60 0" + '" fill="none" stroke="' + dark + '" stroke-width="4"/>';
        s += '<circle cx="' + x + '" cy="344" r="10" fill="' + base + '" stroke="' + dark + '" stroke-width="3"/>';
      });
      return s;
    },
    necklace: function (c) {
      var base = c[0], tone = c[1], dark = c[2], i, s = BG;
      s += '<path d="M60 70q140 360 280 0" fill="none" stroke="' + dark + '" stroke-width="3"/>';
      for (i = 0; i <= 16; i++) {
        var t = i / 16, x = 60 + 280 * t, y = 70 + 4 * 90 * t * (1 - t) * 1.0 * 1.0 * 1.0 * 2.000;
        s += '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 0).toFixed(1) + '" r="' + (i === 8 ? 0 : 13) + '" fill="' + (i % 2 ? base : tone) + '" stroke="' + dark + '" stroke-width="2"/>';
      }
      s += '<path d="M200 250l34 34-34 60-34-60z" fill="' + base + '" stroke="' + dark + '" stroke-width="3"/>';
      s += rosette(200, 294, 20, 6, tone, dark);
      return s;
    }
  };

  function build(product) {
    var fn = motifs[product.art] || motifs.journal;
    var inner = fn(product.colors || ["#e8d3a9", "#b4432d", "#2a211f"]);
    if (inner.indexOf('<rect width="400" height="500" fill="url(#bg)"/>') === -1 && product.art !== "saree") inner = BG + inner;
    return wrap(inner);
  }

  function src(product) {
    if (product.image) return product.image;
    if (!cache[product.id]) cache[product.id] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(build(product));
    return cache[product.id];
  }

  /* Fill every <img data-art="productId"> */
  function hydrate(root) {
    (root || document).querySelectorAll("img[data-art]").forEach(function (img) {
      var p = AA.products.filter(function (x) { return x.id === img.getAttribute("data-art"); })[0];
      if (p) img.src = src(p);
    });
  }

  AA.art = { src: src, hydrate: hydrate };
})();
