/* Alpha Calcs: cart, countdown, WhatsApp order, animations */
(function () {
  "use strict";
  var C = window.ALPHA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var naira = function (n) { return "₦" + Math.round(n).toLocaleString("en-NG"); };
  var waLink = function (text) { return "https://wa.me/" + C.whatsapp + (text ? "?text=" + encodeURIComponent(text) : ""); };
  var igLink = "https://instagram.com/" + C.instagram;

  var END = new Date(C.promoEnd).getTime();
  var promoActive = function () { return Date.now() < END; };
  var priceOf = function (p) { return promoActive() && p.promoPrice ? p.promoPrice : p.price; };
  var wasOf = function (p) { return promoActive() && p.promoPrice ? (p.wasPrice || p.price) : p.price; };

  /* ---------- storage (safe) ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var cart = store.get("ac_cart", {});
  // drop items that no longer exist
  Object.keys(cart).forEach(function (id) { if (!C.products.some(function (p) { return p.id === id; })) delete cart[id]; });

  /* ---------- general links ---------- */
  $$(".js-wa-general").forEach(function (a) { a.href = C.whatsappLink || waLink("Hello Alpha Calcs, I'd like to ask about your calculators."); });
  $$(".js-ig").forEach(function (a) { a.href = igLink; });

  /* ---------- reviews + gallery ---------- */
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  $$(".js-g-link").forEach(function (a) { a.href = C.googleReviewsLink; });
  $$(".js-g-score").forEach(function (e) { e.textContent = C.googleRating; });
  $$(".js-g-count").forEach(function (e) { e.textContent = C.googleReviewCount; });
  var rv = $(".js-reviews");
  if (rv) rv.innerHTML = (C.reviews || []).map(function (r) {
    return '<figure class="review reveal"><div class="review__stars" aria-label="5 out of 5 stars">★★★★★</div>' +
      '<blockquote>' + esc(r.text) + '</blockquote>' +
      '<figcaption><span class="review__avatar" aria-hidden="true">' + esc(r.name.charAt(0)) + '</span>' +
      '<span><b>' + esc(r.name) + '</b><small>Google review · ' + esc(r.when) + '</small></span></figcaption></figure>';
  }).join('');
  var gl = $(".js-gallery");
  if (gl) gl.innerHTML = (C.gallery || []).map(function (g, i) {
    return '<button class="gallery__item reveal js-lightbox g' + i + '" data-src="' + esc(g.src) + '" data-alt="' + esc(g.alt) + '" aria-label="View photo: ' + esc(g.alt) + '">' +
      '<img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy"' + (g.top ? ' style="object-position:top"' : '') + '></button>';
  }).join('');
  var amb = $(".js-amb");
  if (amb) amb.href = C.ambassadorForm || waLink("Hello Alpha Calcs, I'd like to apply for the Student Ambassador Program.");

  /* ---------- promo state ---------- */
  function applyPromoState() {
    var on = promoActive();
    document.body.classList.toggle("promo-over", !on);
    var min = Math.min.apply(null, C.products.map(priceOf));
    $$(".js-from-price").forEach(function (el) { el.textContent = naira(min); });
    if (!on) {
      var t = $(".js-promo-title"); if (t) t.textContent = "Original Casio, fair prices";
      var c = $(".js-promo-copy"); if (c) c.textContent = "Our promo has ended, but our prices are still student-friendly. Follow @" + C.instagram + " so you don't miss the next one.";
      var f = $(".js-final-title"); if (f) f.textContent = "Get your original Casio today.";
    }
  }

  /* ---------- products ---------- */
  function renderProducts() {
    var grid = $(".js-products");
    grid.innerHTML = C.products.map(function (p) {
      var on = promoActive() && p.promoPrice;
      var save = on ? wasOf(p) - p.promoPrice : 0;
      var quick = "Hello Alpha Calcs, I'd like to order 1 × " + p.name + " at " + naira(priceOf(p)) + ".";
      return '' +
        '<article class="card reveal' + (p.inStock ? '' : ' card--out') + '" data-id="' + p.id + '">' +
          '<div class="card__badges">' + (p.tag ? '<span class="card__tag">' + p.tag + '</span>' : '<span></span>') +
          (save ? '<span class="card__save">Save ' + naira(save) + '</span>' : '') + '</div>' +
          '<div class="card__img"><img src="' + p.image + '" alt="' + p.name + ' calculator" loading="lazy" width="200" height="420"></div>' +
          '<h3>' + p.name + '</h3>' +
          '<ul>' + p.features.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' +
          '<div class="price"><span class="price__now">' + naira(priceOf(p)) + '</span>' +
            (on ? '<span class="price__old">' + naira(wasOf(p)) + '</span>' : '') + '</div>' +
          (p.inStock ?
            '<div class="card__actions">' +
              '<div class="qty" role="group" aria-label="Quantity for ' + p.name + '">' +
                '<button type="button" data-act="dec" aria-label="Remove one">−</button>' +
                '<output aria-live="polite">0</output>' +
                '<button type="button" data-act="inc" aria-label="Add one">+</button>' +
              '</div>' +
              '<a class="quick" href="' + waLink(quick) + '" target="_blank" rel="noopener">Quick order ↗</a>' +
            '</div>'
          : '<p><b>Out of stock.</b> Ask us on WhatsApp.</p>') +
        '</article>';
    }).join('');

    if (!grid.dataset.bound) grid.dataset.bound = "1", grid.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-act]"); if (!b) return;
      var id = b.closest(".card").dataset.id;
      var q = (cart[id] || 0) + (b.dataset.act === "inc" ? 1 : -1);
      q = Math.max(0, Math.min(50, q));
      if (q) cart[id] = q; else delete cart[id];
      store.set("ac_cart", cart);
      update();
    });

    var list = $(".js-promo-list");
    if (list) list.innerHTML = C.products.map(function (p) {
      var on = promoActive() && p.promoPrice;
      return '<li><span>' + p.short + '</span><span>' + (on ? '<s>' + naira(wasOf(p)) + '</s>' : '') + '<b>' + naira(priceOf(p)) + '</b></span></li>';
    }).join('');
  }

  /* ---------- totals ---------- */
  function totals() {
    var items = C.products.filter(function (p) { return cart[p.id]; }).map(function (p) {
      return { p: p, q: cart[p.id], line: priceOf(p) * cart[p.id], saved: (wasOf(p) - priceOf(p)) * cart[p.id] };
    });
    return {
      items: items,
      count: items.reduce(function (a, i) { return a + i.q; }, 0),
      total: items.reduce(function (a, i) { return a + i.line; }, 0),
      saved: items.reduce(function (a, i) { return a + i.saved; }, 0)
    };
  }

  var shownTotal = 0, summaryInView = false;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { summaryInView = en[0].isIntersecting; update(); }, { threshold: 0.05 })
      .observe(document.getElementById("order"));
  }
  function animateNumber(el, from, to) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = naira(to); return; }
    var start = null, dur = 450;
    function step(t) {
      if (!start) start = t;
      var k = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = naira(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function update() {
    var t = totals();
    $$(".card").forEach(function (card) {
      var q = cart[card.dataset.id] || 0, out = $("output", card);
      if (out) out.textContent = q;
      var dec = $('[data-act="dec"]', card); if (dec) dec.disabled = !q;
      card.classList.toggle("in-cart", q > 0);
    });
    $(".js-summary-items").innerHTML = t.items.length
      ? t.items.map(function (i) { return '<div class="line"><span>' + i.p.short + ' × ' + i.q + '</span><span>' + naira(i.line) + '</span></div>'; }).join('')
      : '<p class="summary__empty">No calculators yet. Tap <b>+</b> on a calculator to add it.</p>';
    animateNumber($(".js-total"), shownTotal, t.total); shownTotal = t.total;
    $(".js-savings").textContent = naira(t.saved);
    $(".js-savings-row").hidden = !t.saved;

    var bar = $(".js-order-bar");
    var showBar = t.count > 0 && !summaryInView;
    bar.hidden = !showBar;
    document.body.classList.toggle("has-bar", showBar);
    $(".js-bar-count").textContent = t.count + (t.count === 1 ? " item" : " items");
    $(".js-bar-total").textContent = naira(t.total);
  }

  /* ---------- form ---------- */
  var form = $("#orderForm");
  var saved = store.get("ac_form", {});
  ["name", "phone", "address", "note"].forEach(function (k) { if (saved[k]) form.elements[k].value = saved[k]; });
  if (saved.delivery) $$('input[name="delivery"]', form).forEach(function (r) { r.checked = r.value === saved.delivery; });

  function toggleAddress() {
    var d = form.elements.delivery.value;
    $(".js-address").hidden = d.indexOf("Pickup") === 0;
  }
  toggleAddress();

  form.addEventListener("input", function (e) {
    toggleAddress();
    store.set("ac_form", {
      name: form.elements.name.value, phone: form.elements.phone.value,
      address: form.elements.address.value, note: form.elements.note.value,
      delivery: form.elements.delivery.value
    });
    if (e.target.classList.contains("invalid")) validateField(e.target.name);
  });
  form.addEventListener("change", toggleAddress);

  function setErr(name, msg) {
    var el = $('.err[data-for="' + name + '"]', form), inp = form.elements[name];
    if (el) el.textContent = msg || "";
    if (inp && inp.classList) inp.classList.toggle("invalid", !!msg);
    return !msg;
  }
  function validateField(name) {
    var v = (form.elements[name].value || "").trim();
    if (name === "name") return setErr("name", v.length < 2 ? "Please enter your name." : "");
    if (name === "phone") {
      var digits = v.replace(/\D/g, "");
      var ok = /^(0[789][01]\d{8}|234[789][01]\d{8})$/.test(digits);
      return setErr("phone", ok ? "" : "Enter a valid Nigerian number, e.g. 0803 123 4567.");
    }
    if (name === "address") {
      if ($(".js-address").hidden) return setErr("address", "");
      return setErr("address", v.length < 3 ? "Tell us where to deliver (hostel, faculty or address)." : "");
    }
    return true;
  }

  function buildMessage() {
    var t = totals(), f = form.elements, lines = [];
    lines.push("Hello Alpha Calcs, I'd like to place an order.");
    lines.push("");
    lines.push("*Order*");
    t.items.forEach(function (i) { lines.push("• " + i.p.name + " × " + i.q + " = " + naira(i.line)); });
    lines.push("");
    lines.push("*Total: " + naira(t.total) + "*" + (t.saved ? " (promo savings: " + naira(t.saved) + ")" : ""));
    lines.push("");
    lines.push("*Details*");
    lines.push("Name: " + f.name.value.trim());
    lines.push("Phone: " + f.phone.value.trim());
    lines.push("Delivery: " + f.delivery.value);
    if (!$(".js-address").hidden) lines.push("Location: " + f.address.value.trim());
    if (f.note.value.trim()) lines.push("Note: " + f.note.value.trim());
    return lines.join("\n");
  }
  window.__alphaBuildMessage = buildMessage; // handy for testing

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var formErr = $(".js-form-err");
    formErr.textContent = "";
    if (!totals().count) {
      formErr.textContent = "Add at least one calculator to your order first.";
      document.getElementById("products").scrollIntoView({ behavior: "smooth" });
      return;
    }
    var ok = ["name", "phone", "address"].map(validateField).every(Boolean);
    if (!ok) { var bad = $(".invalid", form); if (bad) bad.focus(); return; }
    var url = waLink(buildMessage()), w = null;
    try { w = window.open(url, "_blank"); } catch (err) {}
    if (!w) window.location.href = url;
  });

  /* ---------- countdown ---------- */
  function tick() {
    var ms = END - Date.now();
    if (ms <= 0) { applyPromoState(); renderProducts(); update(); observeReveals(); return false; }
    var s = Math.floor(ms / 1000);
    var parts = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
    $$(".js-countdown [data-unit]").forEach(function (b) {
      var v = String(parts[b.dataset.unit]).padStart(2, "0");
      if (b.textContent !== v) b.textContent = v;
    });
    return true;
  }

  /* ---------- reveal on scroll ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  function observeReveals() {
    $$(".reveal:not(.visible)").forEach(function (el, i) {
      if (io) { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); } else el.classList.add("visible");
    });
  }

  /* ---------- header / nav ---------- */
  var header = $(".header");
  var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 20); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var toggle = $("#navToggle"), nav = $("#nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); }); });

  /* ---------- hero tilt (desktop) ---------- */
  var visual = $(".hero__visual");
  if (visual && window.matchMedia("(hover:hover) and (min-width:900px)").matches) {
    visual.addEventListener("mousemove", function (e) {
      var r = visual.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      visual.style.transform = "perspective(900px) rotateY(" + x * 10 + "deg) rotateX(" + (-y * 8) + "deg)";
    });
    visual.addEventListener("mouseleave", function () { visual.style.transform = ""; });
    visual.style.transition = "transform .3s ease-out";
  }

  /* ---------- lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("img", lb);
  $$(".js-lightbox").forEach(function (b) {
    b.addEventListener("click", function () {
      lbImg.src = b.dataset.src; lbImg.alt = b.dataset.alt || "";
      lb.hidden = false; $(".lightbox__close", lb).focus();
    });
  });
  function closeLb() { lb.hidden = true; lbImg.src = ""; }
  lb.addEventListener("click", function (e) { if (e.target !== lbImg) closeLb(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });

  /* ---------- init ---------- */
  applyPromoState();
  renderProducts();
  update();
  observeReveals();
  if (promoActive()) { tick(); var timer = setInterval(function () { if (!tick()) clearInterval(timer); }, 1000); }
})();
