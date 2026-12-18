/* ZAT — ذات
   Everything renders from data/products.json. To change the shop, edit that file. */

(function () {
  'use strict';

  var WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.52 0-3.01-.41-4.31-1.18l-.31-.18-3.2.84.85-3.12-.2-.32a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42-.14 0-.31-.02-.47-.02-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.02 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29z"/></svg>';

  var state = { shop: null, product: null, colour: null, size: null };

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function digits(value) { return String(value || '').replace(/[^\d]/g, ''); }

  function hasPrice(product) {
    return product.price !== null && product.price !== undefined && product.price !== '';
  }

  function priceText(product, shop) {
    if (!hasPrice(product)) return 'اسألي عن السعر';
    return new Intl.NumberFormat('en-US').format(product.price) + ' ' + (shop.currency || 'ج.م');
  }

  function siteBase() {
    return location.origin + location.pathname.replace(/[^/]*$/, '');
  }

  function productUrl(id) {
    return siteBase() + 'product.html?id=' + encodeURIComponent(id);
  }

  function orderMessage(shop, product, colour, size) {
    var lines = ['السلام عليكم', 'عايزة أطلب من ذات:', 'العباية: ' + product.name];
    if (colour) lines.push('اللون: ' + colour);
    if (size) lines.push('المقاس: ' + size);
    if (hasPrice(product)) lines.push('السعر: ' + priceText(product, shop));
    lines.push('الرابط: ' + productUrl(product.id));
    return lines.join('\n');
  }

  function waLink(shop, product, colour, size) {
    return 'https://wa.me/' + digits(shop.whatsapp) + '?text=' + encodeURIComponent(orderMessage(shop, product, colour, size));
  }

  function plainWaLink(shop) {
    return 'https://wa.me/' + digits(shop.whatsapp);
  }

  function loadShop() {
    return fetch('data/products.json', { cache: 'no-cache' }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  function wireFooter(shop) {
    var wa = document.getElementById('foot-wa');
    var fb = document.getElementById('foot-fb');
    var ig = document.getElementById('foot-ig');
    var igDot = document.getElementById('dot-ig');
    if (wa) {
      wa.href = plainWaLink(shop);
      wa.rel = 'noopener';
      if (shop.whatsappPretty) wa.textContent = 'واتساب ' + shop.whatsappPretty;
    }
    if (fb) {
      if (shop.facebook) { fb.href = shop.facebook; } else { fb.remove(); }
    }
    if (ig) {
      if (shop.instagram) {
        ig.href = shop.instagram;
        ig.hidden = false;
        if (igDot) igDot.hidden = false;
      } else {
        ig.remove();
        if (igDot) igDot.remove();
      }
    }
  }

  /* ---------------- home ---------------- */
  function renderHome(shop) {
    var grid = document.getElementById('grid');
    var count = document.getElementById('collection-count');
    if (!grid) return;

    if (!shop.products || !shop.products.length) {
      grid.innerHTML = '<p class="state">المجموعة بتتجهّز دلوقتي. كلمينا على واتساب لو حابة تشوفي المتوفر.</p>';
      return;
    }

    grid.innerHTML = shop.products.map(function (p) {
      var ask = !hasPrice(p);
      return '<a class="card" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
        '<span class="card-media">' +
          '<img src="' + esc(p.thumb) + '" width="' + p.imageW + '" height="' + p.imageH + '"' +
          ' alt="' + esc(p.name) + ' — ' + esc(shop.brand) + '" loading="lazy" decoding="async">' +
        '</span>' +
        '<span class="card-body">' +
          '<span class="card-name">' + esc(p.name) + '</span>' +
          '<span class="card-price' + (ask ? ' is-ask' : '') + '">' + esc(priceText(p, shop)) + '</span>' +
        '</span>' +
      '</a>';
    }).join('');

    if (count) count.textContent = shop.products.length + ' قطعة';
  }

  /* ---------------- product ---------------- */
  function galleryMarkup(product) {
    if (!product.gallery || !product.gallery.length) return '';
    var all = [{ src: product.image, w: product.imageW, h: product.imageH }].concat(product.gallery);
    return '<div class="gallery" role="group" aria-label="صور تانية للعباية">' +
      all.map(function (g, i) {
        return '<button type="button" data-src="' + esc(g.src) + '"' + (i === 0 ? ' aria-current="true"' : '') +
          ' aria-label="صورة ' + (i + 1) + '"><img src="' + esc(g.src) + '" alt="" loading="lazy" decoding="async"></button>';
      }).join('') +
    '</div>';
  }

  function chipsMarkup(field, values, name) {
    if (!values || !values.length) return '';
    return '<div class="field" data-field="' + field + '">' +
      '<p class="field-label" id="label-' + field + '">' + name + '</p>' +
      '<div class="chips" role="group" aria-labelledby="label-' + field + '">' +
        values.map(function (v) {
          return '<button type="button" class="chip" data-value="' + esc(v) + '" aria-pressed="false">' + esc(v) + '</button>';
        }).join('') +
      '</div>' +
    '</div>';
  }

  function renderProduct(shop, product) {
    var root = document.getElementById('product-root');
    if (!root) return;

    document.title = product.name + ' | ذات ZAT';
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', product.description);

    var ask = !hasPrice(product);

    root.innerHTML =
      '<article class="product">' +
        '<div class="product-media-col">' +
          '<div class="product-media">' +
            '<img id="main-image" src="' + esc(product.image) + '" width="' + product.imageW + '" height="' + product.imageH + '"' +
            ' alt="' + esc(product.name) + ' — ' + esc(shop.brand) + '" fetchpriority="high" decoding="async">' +
          '</div>' +
          galleryMarkup(product) +
        '</div>' +
        '<div class="product-info">' +
          '<p class="product-kicker"><span class="k-ar">ذات</span><span class="k-en">ZAT</span></p>' +
          '<h1>' + esc(product.name) + '</h1>' +
          '<p class="product-price' + (ask ? ' is-ask' : '') + '"><bdi>' + esc(priceText(product, shop)) + '</bdi></p>' +
          '<p class="product-desc">' + esc(product.description) + '</p>' +
          '<div class="divider" aria-hidden="true"></div>' +
          chipsMarkup('colour', product.colours, 'اللون') +
          chipsMarkup('size', product.sizes, 'المقاس') +
          '<a class="btn" id="order" href="' + esc(waLink(shop, product, null, null)) + '" rel="noopener">' + WA_ICON + 'اطلبي على واتساب</a>' +
          '<p class="form-hint" id="order-hint" role="status"></p>' +
          '<p class="btn-note">هيتفتح واتساب برسالة جاهزة فيها اسم العباية واللون اللي اختارتيه. ابعتيها وهنرد عليك بالسعر والمقاسات المتوفرة.</p>' +
          '<div class="info">' +
            '<div class="info-item"><b>الدفع عند الاستلام</b>تدفعي لما العباية توصلك.</div>' +
            '<div class="info-item"><b>توصيل لكل محافظات مصر</b>هنحدد معاك طريقة التوصيل في الواتساب.</div>' +
            '<div class="info-item"><b>السعر والمقاسات</b>بنأكدهم معاك في الواتساب قبل ما نبعت.</div>' +
          '</div>' +
        '</div>' +
      '</article>';

    wireProduct(shop, product);
  }

  function wireProduct(shop, product) {
    var order = document.getElementById('order');
    var hint = document.getElementById('order-hint');

    function refresh() {
      order.setAttribute('href', waLink(shop, product, state.colour, state.size));
    }

    root().querySelectorAll('.chips').forEach(function (group) {
      group.addEventListener('click', function (event) {
        var chip = event.target.closest('.chip');
        if (!chip) return;
        var field = group.closest('.field').getAttribute('data-field');
        var value = chip.getAttribute('data-value');
        var already = chip.getAttribute('aria-pressed') === 'true';
        group.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
        if (already) {
          state[field] = null;
        } else {
          chip.setAttribute('aria-pressed', 'true');
          state[field] = value;
        }
        var needColour = product.colours && product.colours.length;
        var needSize = product.sizes && product.sizes.length;
        if ((!needColour || state.colour) && (!needSize || state.size)) hideHint();
        refresh();
      });
    });

    order.addEventListener('click', function (event) {
      var missing = [];
      if (product.colours && product.colours.length && !state.colour) missing.push('اللون');
      if (product.sizes && product.sizes.length && !state.size) missing.push('المقاس');
      if (missing.length) {
        event.preventDefault();
        showHint('اختاري ' + missing.join(' و') + ' الأول، عشان الرسالة توصلنا كاملة.');
        var first = root().querySelector('.field[data-field="' + (state.colour || !product.colours.length ? 'size' : 'colour') + '"]');
        if (first) first.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    });

    function root() { return document.getElementById('product-root'); }

    function showHint(text) {
      hint.textContent = text;
      hint.classList.add('show');
    }

    function hideHint() {
      hint.textContent = '';
      hint.classList.remove('show');
    }

    var gallery = root().querySelector('.gallery');
    var main = document.getElementById('main-image');
    if (gallery && main) {
      gallery.addEventListener('click', function (event) {
        var btn = event.target.closest('button[data-src]');
        if (!btn) return;
        main.src = btn.getAttribute('data-src');
        gallery.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-current', 'false'); });
        btn.setAttribute('aria-current', 'true');
      });
    }

    refresh();
  }

  function showProductError(message) {
    var root = document.getElementById('product-root');
    if (!root) return;
    root.innerHTML = '<p class="state">' + esc(message) + ' <a href="index.html">شوفي كل القطع</a></p>';
  }

  /* ---------------- boot ---------------- */
  function boot() {
    var page = document.body.getAttribute('data-page');

    loadShop().then(function (shop) {
      state.shop = shop;
      wireFooter(shop);

      if (page === 'home') {
        renderHome(shop);
      } else {
        var id = new URLSearchParams(location.search).get('id');
        var product = (shop.products || []).filter(function (p) { return p.id === id; })[0];
        if (!product) {
          showProductError('العباية دي مش موجودة.');
          return;
        }
        state.product = product;
        renderProduct(shop, product);
      }
    }).catch(function () {
      if (page === 'home') {
        var grid = document.getElementById('grid');
        if (grid) grid.innerHTML = '<p class="state">مش قادرين نحمّل المجموعة دلوقتي. جرّبي تحدّثي الصفحة، أو كلمينا على واتساب.</p>';
      } else {
        showProductError('مش قادرين نحمّل تفاصيل العباية دلوقتي.');
      }
    });

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () { /* offline mode is a bonus, not a requirement */ });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
