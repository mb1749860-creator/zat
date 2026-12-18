/* ZAT — ذات
   The whole store renders from data/products.json.
   To change the shop: edit that one file (products, categories, shipping, numbers). */

(function () {
  'use strict';

  var CART_KEY = 'zat-cart-v1';
  var WISH_KEY = 'zat-wish-v1';
  var MAX_QTY = 10;
  var DELIVERY = 'التوصيل من 5 لـ 7 أيام عمل';

  var SVG = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.52 0-3.01-.41-4.31-1.18l-.31-.18-3.2.84.85-3.12-.2-.32a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42-.14 0-.31-.02-.47-.02-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.02 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-9.5z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.2s-7.2-4.5-7.2-9.2a4.1 4.1 0 0 1 7.2-2.6 4.1 4.1 0 0 1 7.2 2.6c0 4.7-7.2 9.2-7.2 9.2z"/></svg>'
  };

  var state = { shop: null, colour: null, size: null, qty: 1, product: null };

  /* ---------------- small helpers ---------------- */
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function digits(value) { return String(value || '').replace(/[^\d]/g, ''); }

  function hasPrice(p) { return p && p.price !== null && p.price !== undefined && p.price !== ''; }

  function money(n) {
    var cur = (state.shop && state.shop.currency) || 'ج.م';
    return new Intl.NumberFormat('en-US').format(n) + ' ' + cur;
  }

  function priceText(p) { return hasPrice(p) ? money(p.price) : 'اسألي عن السعر'; }

  function base() { return location.origin + location.pathname.replace(/[^/]*$/, ''); }

  function productUrl(id) { return base() + 'product.html?id=' + encodeURIComponent(id); }

  function plainWa() { return 'https://wa.me/' + digits(state.shop.whatsapp); }

  function waHref(text) {
    return 'https://wa.me/' + digits(state.shop.whatsapp) + '?text=' + encodeURIComponent(text);
  }

  function norm(text) {
    return String(text || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function byId(id) {
    return (state.shop.products || []).filter(function (p) { return p.id === id; })[0] || null;
  }

  function categoryName(catId) {
    var c = (state.shop.categories || []).filter(function (x) { return x.id === catId; })[0];
    return c ? c.name : '';
  }

  function productsIn(catId) {
    return (state.shop.products || []).filter(function (p) { return p.category === catId; });
  }

  /* ---------------- wishlist ---------------- */
  function readWish() {
    var raw;
    try { raw = localStorage.getItem(WISH_KEY); } catch (e) { return []; }
    if (!raw) return [];
    var list;
    try { list = JSON.parse(raw); } catch (e) { return []; }
    if (!Array.isArray(list)) return [];
    return list.filter(function (id) { return typeof id === 'string' && byId(id); });
  }

  function saveWish(list) {
    try { localStorage.setItem(WISH_KEY, JSON.stringify(list)); } catch (e) { /* private mode */ }
    paintCounts();
  }

  function isWished(id) { return readWish().indexOf(id) !== -1; }

  function toggleWish(id) {
    var list = readWish();
    var at = list.indexOf(id);
    if (at === -1) list.push(id); else list.splice(at, 1);
    saveWish(list);
    return at === -1;
  }

  /* ---------------- cart ---------------- */
  function readCart() {
    var raw;
    try { raw = localStorage.getItem(CART_KEY); } catch (e) { return []; }
    if (!raw) return [];
    var list;
    try { list = JSON.parse(raw); } catch (e) { return []; }
    if (!Array.isArray(list)) return [];
    return list.filter(function (it) {
      return it && typeof it.id === 'string' && byId(it.id);
    }).map(function (it) {
      return {
        id: it.id,
        colour: it.colour || null,
        size: it.size || null,
        qty: Math.min(MAX_QTY, Math.max(1, parseInt(it.qty, 10) || 1))
      };
    });
  }

  function saveCart(list) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(list)); } catch (e) { /* private mode */ }
    paintCounts();
  }

  function lineKey(it) { return it.id + '|' + (it.colour || '') + '|' + (it.size || ''); }

  function addLine(id, colour, size, qty) {
    var list = readCart();
    var key = lineKey({ id: id, colour: colour, size: size });
    var found = null;
    list.forEach(function (it) { if (lineKey(it) === key) found = it; });
    if (found) {
      found.qty = Math.min(MAX_QTY, found.qty + (qty || 1));
    } else {
      list.push({ id: id, colour: colour || null, size: size || null, qty: Math.min(MAX_QTY, Math.max(1, qty || 1)) });
    }
    saveCart(list);
  }

  function setLineQty(key, qty) {
    var list = readCart();
    list.forEach(function (it) {
      if (lineKey(it) === key) it.qty = Math.min(MAX_QTY, Math.max(1, qty));
    });
    saveCart(list);
  }

  function removeLine(key) {
    saveCart(readCart().filter(function (it) { return lineKey(it) !== key; }));
  }

  function cartCount() {
    return readCart().reduce(function (n, it) { return n + it.qty; }, 0);
  }

  function detailed() {
    return readCart().map(function (it) {
      var p = byId(it.id);
      return {
        key: lineKey(it),
        product: p,
        colour: it.colour,
        size: it.size,
        qty: it.qty,
        lineTotal: hasPrice(p) ? p.price * it.qty : null
      };
    });
  }

  function subtotalOf(lines) {
    var total = 0;
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].lineTotal === null) return null;
      total += lines[i].lineTotal;
    }
    return total;
  }

  function shippingOf(sub) {
    var cfg = (state.shop && state.shop.shipping) || {};
    if (sub === null) return { text: 'بيتحدد معاك في الواتساب', amount: null };
    if (cfg.freeOver !== null && cfg.freeOver !== undefined && sub >= cfg.freeOver) {
      return { text: 'مجاني', amount: 0 };
    }
    if (cfg.fee === null || cfg.fee === undefined) {
      return { text: 'بيتحدد معاك في الواتساب', amount: null };
    }
    return { text: money(cfg.fee), amount: cfg.fee };
  }

  function totalOf(sub, ship) {
    if (sub === null || ship.amount === null) return null;
    return sub + ship.amount;
  }

  function paintCounts() {
    var n = cartCount();
    Array.prototype.forEach.call(document.querySelectorAll('[data-cart-count]'), function (el) {
      el.textContent = n > 99 ? '99+' : String(n);
      el.hidden = n === 0;
    });
    var w = readWish().length;
    Array.prototype.forEach.call(document.querySelectorAll('[data-wish-count]'), function (el) {
      el.textContent = w > 99 ? '99+' : String(w);
      el.hidden = w === 0;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-wish]'), function (el) {
      var on = isWished(el.getAttribute('data-wish'));
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
      var label = el.querySelector('[data-wish-label]');
      if (label) label.textContent = on ? 'في المفضلة' : 'ضيفي للمفضلة';
    });
  }

  /* ---------------- messages ---------------- */
  function productMessage(p, colour, size, qty) {
    var lines = ['السلام عليكم', 'عايزة أطلب من ذات:', 'العباية: ' + p.code + ' · ' + p.name];
    if (colour) lines.push('اللون: ' + colour);
    if (size) lines.push('المقاس: ' + size);
    lines.push('الكمية: ' + qty);
    if (hasPrice(p)) lines.push('السعر: ' + priceText(p));
    lines.push('الرابط: ' + productUrl(p.id));
    return lines.join('\n');
  }

  function cartMessage(lines) {
    var out = ['السلام عليكم', 'عايزة أطلب من ذات:'];
    lines.forEach(function (l, i) {
      var bits = [];
      if (l.colour) bits.push('اللون: ' + l.colour);
      if (l.size) bits.push('المقاس: ' + l.size);
      bits.push('الكمية: ' + l.qty);
      out.push((i + 1) + ') ' + l.product.code + ' · ' + l.product.name);
      out.push(bits.join(' · '));
    });
    var sub = subtotalOf(lines);
    var ship = shippingOf(sub);
    var total = totalOf(sub, ship);
    out.push('');
    if (sub === null) {
      out.push('الأسعار والشحن: تتأكد معاك في الواتساب.');
    } else {
      out.push('المجموع قبل الشحن: ' + money(sub));
      out.push('الشحن: ' + ship.text);
      out.push('الإجمالي: ' + (total === null ? 'بيتحدد معاك في الواتساب' : money(total)));
    }
    return out.join('\n');
  }

  /* ---------------- card markup ---------------- */
  function cardMarkup(p) {
    var href = 'product.html?id=' + encodeURIComponent(p.id);
    var ask = !hasPrice(p);
    return '<article class="card">' +
      '<div class="card-media">' +
        '<a class="card-link" href="' + href + '" tabindex="-1" aria-hidden="true">' +
          '<img src="' + esc(p.thumb) + '" alt="' + esc(p.name) + ' — ' + esc(state.shop.brand) + '"' +
          ' width="' + p.imageW + '" height="' + p.imageH + '" loading="lazy" decoding="async">' +
        '</a>' +
        '<a class="card-wa" href="' + esc(waHref(productMessage(p, null, null, 1))) + '" target="_blank" rel="noopener"' +
          ' aria-label="اطلبي ' + esc(p.name) + ' على واتساب">' + SVG.wa + '</a>' +
        '<button class="card-wish" type="button" data-wish="' + esc(p.id) + '" aria-pressed="false"' +
          ' aria-label="المفضلة: ' + esc(p.name) + '">' + SVG.heart + '</button>' +
      '</div>' +
      '<a class="card-body" href="' + href + '">' +
        '<span class="card-name">' + esc(p.name) + '</span>' +
        '<span class="card-code">' + esc(p.code) + '</span>' +
        '<span class="card-price' + (ask ? ' is-ask' : '') + '">' + esc(priceText(p)) + '</span>' +
      '</a>' +
    '</article>';
  }

  function gridMarkup(list) { return list.map(cardMarkup).join(''); }

  function rowMarkup(id, title, list, linkHref) {
    if (!list.length) return '';
    return '<section class="row" aria-labelledby="' + id + '-title">' +
      '<div class="wrap row-head">' +
        '<h2 id="' + id + '-title">' + esc(title) + '</h2>' +
        '<span class="row-count">' + list.length + ' قطعة</span>' +
        (linkHref ? '<a class="row-more" href="' + linkHref + '">شوفي الكل</a>' : '') +
      '</div>' +
      '<div class="row-track" role="list">' + list.map(function (p) {
        return '<div class="row-item" role="listitem">' + cardMarkup(p) + '</div>';
      }).join('') + '</div>' +
    '</section>';
  }

  /* ---------------- chrome ---------------- */
  function wireChrome(shop) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-wa-link]'), function (el) {
      el.href = plainWa();
      el.rel = 'noopener';
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-fb-link]'), function (el) {
      if (shop.facebook) { el.href = shop.facebook; } else { el.remove(); }
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-ig-link]'), function (el) {
      if (shop.instagram) { el.href = shop.instagram; } else { el.remove(); }
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-wa-pretty]'), function (el) {
      el.textContent = shop.whatsappPretty || ('+' + digits(shop.whatsapp));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-delivery]'), function (el) {
      el.textContent = DELIVERY;
    });

    var catLinks = (shop.categories || []).map(function (c) {
      var n = productsIn(c.id).length;
      return '<a href="shop.html?cat=' + encodeURIComponent(c.id) + '">' + esc(c.name) +
        '<span class="cat-n">' + n + '</span></a>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-cats]'), function (el) {
      el.innerHTML = catLinks;
    });
    var plainLinks = (shop.categories || []).map(function (c) {
      return '<a href="shop.html?cat=' + encodeURIComponent(c.id) + '">' + esc(c.name) + '</a>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-cats-plain]'), function (el) {
      el.innerHTML = plainLinks;
    });

    paintCounts();
    wireDrawer();
    wireTopbar();
    var inline = document.getElementById('shop-search');
    if (inline) {
      var q = new URLSearchParams(location.search).get('q');
      if (q) inline.value = q;
    }
  }

  function wireTopbar() {
    var bar = document.getElementById('topbar');
    if (!bar) return;
    var last = window.scrollY;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y > 140 && y > last + 6) bar.classList.add('is-hidden');
      else if (y < last - 6 || y < 80) bar.classList.remove('is-hidden');
      last = y;
    }, { passive: true });
  }

  function wireDrawer() {
    var drawer = document.getElementById('drawer');
    var scrim = document.getElementById('drawer-scrim');
    var openBtn = document.getElementById('menu-btn');
    var closeBtn = document.getElementById('drawer-close');
    if (!drawer || !scrim || !openBtn) return;

    function open() {
      drawer.classList.add('is-open');
      drawer.removeAttribute('aria-hidden');
      scrim.hidden = false;
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('drawer-open');
      var field = drawer.querySelector('input[type="search"]');
      if (field) setTimeout(function () { field.focus(); }, 120);
    }

    function close() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      scrim.hidden = true;
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('drawer-open');
    }

    openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    scrim.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) close();
    });
  }

  /* ---------------- home ---------------- */
  function renderHome(shop) {
    var all = shop.products || [];

    var rows = document.getElementById('home-rows');
    if (rows) {
      var order = ['velvet', 'patterned', 'embroidered'];
      rows.innerHTML = order.map(function (catId) {
          var list = productsIn(catId);
          if (list.length < 3) return '';
          return rowMarkup('row-' + catId, categoryName(catId), list, 'shop.html?cat=' + catId);
        }).join('');
    }

    var tiles = document.getElementById('home-cats');
    if (tiles) {
      tiles.innerHTML = (shop.categories || []).map(function (c) {
        var list = productsIn(c.id);
        if (!list.length) return '';
        var cover = list[0];
        return '<a class="cat-tile" href="shop.html?cat=' + encodeURIComponent(c.id) + '">' +
          '<span class="cat-media"><img src="' + esc(cover.thumb) + '" alt="' + esc(c.name) + ' — ' +
            esc(shop.brand) + '" width="' + cover.imageW + '" height="' + cover.imageH + '" loading="lazy" decoding="async"></span>' +
          '<span class="cat-name">' + esc(c.name) + '</span>' +
          '<span class="cat-count">' + list.length + ' قطعة</span>' +
        '</a>';
      }).join('');
    }

    var grid = document.getElementById('grid');
    if (grid) {
      grid.innerHTML = all.length ? gridMarkup(all) :
        '<p class="state">المجموعة بتتجهّز دلوقتي. كلمينا على واتساب لو حابة تشوفي المتوفر.</p>';
    }
    var count = document.getElementById('collection-count');
    if (count) count.textContent = all.length + ' قطعة';
  }

  /* ---------------- shop ---------------- */
  function renderShop(shop) {
    var grid = document.getElementById('shop-grid');
    if (!grid) return;
    var params = new URLSearchParams(location.search);
    var activeCat = params.get('cat') || '';
    var query = params.get('q') || '';
    var field = document.getElementById('shop-search');
    var chips = document.getElementById('shop-cats');
    var status = document.getElementById('shop-status');

    if (field) field.value = query;

    function paintChips() {
      if (!chips) return;
      var items = [{ id: '', name: 'الكل', n: shop.products.length }].concat(
        (shop.categories || []).map(function (c) {
          return { id: c.id, name: c.name, n: productsIn(c.id).length };
        })
      );
      chips.innerHTML = items.map(function (c) {
        var on = (c.id || '') === (activeCat || '');
        return '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + on + '">' +
          esc(c.name) + ' <span class="chip-n">' + c.n + '</span></button>';
      }).join('');
    }

    function apply() {
      var q = norm(field ? field.value : query);
      var list = shop.products.filter(function (p) {
        if (activeCat && p.category !== activeCat) return false;
        if (!q) return true;
        var hay = norm([p.name, p.code, p.description, p.categoryName, p.fabric].join(' '));
        return hay.indexOf(q) !== -1;
      });
      grid.innerHTML = list.length ? gridMarkup(list) :
        '<p class="state">مفيش حاجة بالاسم ده. جرّبي كلمة تانية، أو شوفي كل القطع.</p>';
      if (status) {
        var label = activeCat ? categoryName(activeCat) : 'كل القطع';
        status.textContent = (q ? 'نتيجة البحث في ' + label : label) + ' · ' + list.length + ' قطعة';
      }
      var url = new URL(location.href);
      if (field && field.value.trim()) url.searchParams.set('q', field.value.trim());
      else url.searchParams.delete('q');
      if (activeCat) url.searchParams.set('cat', activeCat);
      else url.searchParams.delete('cat');
      history.replaceState(null, '', url.toString());
    }

    paintChips();
    apply();

    if (chips) {
      chips.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-cat]');
        if (!btn) return;
        activeCat = btn.getAttribute('data-cat') || '';
        paintChips();
        apply();
      });
    }
    if (field) {
      var timer = null;
      field.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(apply, 120);
      });
    }
  }

  /* ---------------- product ---------------- */
  function sizeTable() {
    var rows = ['S', 'M', 'L', 'XL', 'XXL'].map(function (s) {
      return '<tr><td>' + s + '</td><td>—</td><td>—</td><td>—</td></tr>';
    }).join('');
    return '<table class="size-table"><caption class="sr-only">جدول المقاسات بالسنتيمتر</caption>' +
      '<thead><tr><th scope="col">المقاس</th><th scope="col">الصدر (سم)</th><th scope="col">الوسط (سم)</th><th scope="col">الطول (سم)</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table>' +
      '<p class="ph" data-placeholder="size-chart">قياسات كل مقاس لسه بتتكتب. ابعتي لنا طولك ومقاسك المعتاد في الواتساب وهنساعدك تختاري.</p>';
  }

  function accordion(title, body, open) {
    return '<details class="acc"' + (open ? ' open' : '') + '>' +
      '<summary><span>' + esc(title) + '</span>' + SVG.chev + '</summary>' +
      '<div class="acc-body">' + body + '</div>' +
    '</details>';
  }

  function renderProduct(shop, p) {
    var root = document.getElementById('product-root');
    if (!root) return;

    document.title = p.name + ' · ' + p.code + ' | ذات ZAT';
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', p.description);

    var shots = [{ src: p.image, w: p.imageW, h: p.imageH }].concat(p.gallery || []);
    var ask = !hasPrice(p);

    var infoRows = [];
    if (p.fabric) infoRows.push(['القماش', p.fabric]);
    if (p.colours && p.colours.length) infoRows.push(['الألوان المتوفرة', p.colours.join(' · ')]);
    if (p.sizes && p.sizes.length) infoRows.push(['المقاسات المتوفرة', p.sizes.join(' · ')]);
    else infoRows.push(['المقاسات', 'ابعتي لنا مقاسك في الواتساب وهنأكدلك المتوفر']);
    infoRows.push(['الكود', p.code]);
    infoRows.push(['القسم', p.categoryName || '']);

    root.innerHTML =
      '<nav class="crumbs" aria-label="مسار"><a href="index.html">الرئيسية</a><span>·</span>' +
        '<a href="shop.html">المتجر</a><span>·</span>' +
        '<a href="shop.html?cat=' + encodeURIComponent(p.category) + '">' + esc(p.categoryName) + '</a>' +
      '</nav>' +
      '<article class="product">' +
        '<div class="product-media-col">' +
          '<div class="product-media">' +
            '<img id="main-image" src="' + esc(shots[0].src) + '" width="' + shots[0].w + '" height="' + shots[0].h + '"' +
              ' alt="' + esc(p.name) + ' — ' + esc(shop.brand) + '" fetchpriority="high" decoding="async">' +
            (shots.length > 1 ? '<span class="shot-count" id="shot-count">1 / ' + shots.length + '</span>' : '') +
          '</div>' +
          (shots.length > 1 ?
            '<div class="gallery" role="group" aria-label="صور العباية">' + shots.map(function (g, i) {
              return '<button type="button" data-src="' + esc(g.src) + '" data-i="' + (i + 1) + '"' +
                (i === 0 ? ' aria-current="true"' : '') + ' aria-label="صورة ' + (i + 1) + '">' +
                '<img src="' + esc(g.src) + '" alt="" loading="lazy" decoding="async"></button>';
            }).join('') + '</div>' : '') +
        '</div>' +
        '<div class="product-info">' +
          '<p class="product-code">' + esc(p.code) + '</p>' +
          '<h1>' + esc(p.name) + '</h1>' +
          '<p class="product-price' + (ask ? ' is-ask' : '') + '"><bdi>' + esc(priceText(p)) + '</bdi></p>' +
          '<button type="button" class="product-wish" data-wish="' + esc(p.id) + '" aria-pressed="false">' +
            SVG.heart + '<span data-wish-label>ضيفي للمفضلة</span></button>' +
          '<p class="product-desc">' + esc(p.description) + '</p>' +
          '<div class="divider" aria-hidden="true"></div>' +
          (p.colours && p.colours.length ?
            '<div class="field" data-field="colour"><p class="field-label" id="label-colour">اللون</p>' +
            '<div class="chips" role="group" aria-labelledby="label-colour">' +
              p.colours.map(function (c) {
                return '<button type="button" class="chip" data-value="' + esc(c) + '" aria-pressed="false">' + esc(c) + '</button>';
              }).join('') + '</div></div>' : '') +
          (p.sizes && p.sizes.length ?
            '<div class="field" data-field="size"><p class="field-label" id="label-size">المقاس</p>' +
            '<div class="chips" role="group" aria-labelledby="label-size">' +
              p.sizes.map(function (s) {
                return '<button type="button" class="chip" data-value="' + esc(s) + '" aria-pressed="false">' + esc(s) + '</button>';
              }).join('') + '</div></div>' : '') +
          '<div class="field"><p class="field-label" id="label-qty">الكمية</p>' +
            '<div class="stepper" role="group" aria-labelledby="label-qty">' +
              '<button type="button" class="step" id="qty-minus" aria-label="قلّلي الكمية">' + SVG.minus + '</button>' +
              '<span class="qty" id="qty-value" aria-live="polite">1</span>' +
              '<button type="button" class="step" id="qty-plus" aria-label="زوّدي الكمية">' + SVG.plus + '</button>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="btn btn-outline" id="add-to-cart">' + SVG.bag + 'ضيفي للسلة</button>' +
          '<a class="btn" id="order" href="' + esc(waHref(productMessage(p, null, null, 1))) + '" target="_blank" rel="noopener">' +
            SVG.wa + 'اطلبي على واتساب</a>' +
          '<p class="form-hint" id="order-hint" role="status"></p>' +
          '<p class="btn-note">الطلب بيتم على واتساب، والدفع عند الاستلام. هنأكدلك السعر والمقاس المتوفر قبل الشحن.</p>' +
          '<div class="accs">' +
            accordion('معلومات إضافية',
              '<dl class="spec">' + infoRows.filter(function (r) { return r[1]; }).map(function (r) {
                return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
              }).join('') + '</dl>', true) +
            accordion('جدول المقاسات',
              sizeTable() + '<p class="acc-link"><a href="size-guide.html">دليل المقاسات كامل</a></p>') +
            accordion('الشحن والتوصيل',
              '<p>الدفع عند الاستلام، وبنوصّل لكل محافظات مصر.</p>' +
              '<p class="promise">' + DELIVERY + '</p>' +
              '<p class="ph" data-placeholder="shipping-fee">سعر الشحن: بيتحدد معاك في الواتساب.</p>' +
              '<p class="acc-link"><a href="shipping.html">كل تفاصيل الشحن</a></p>') +
          '</div>' +
        '</div>' +
      '</article>' +
      '<div id="related"></div>';

    wireProduct(shop, p);
  }

  function wireProduct(shop, p) {
    var root = document.getElementById('product-root');
    var order = document.getElementById('order');
    var hint = document.getElementById('order-hint');
    var qtyValue = document.getElementById('qty-value');
    var addBtn = document.getElementById('add-to-cart');

    function refresh() {
      order.setAttribute('href', waHref(productMessage(p, state.colour, state.size, state.qty)));
      qtyValue.textContent = state.qty;
    }

    function showHint(text) {
      hint.textContent = text;
      hint.classList.add('show');
    }

    function hideHint() {
      hint.textContent = '';
      hint.classList.remove('show');
    }

    Array.prototype.forEach.call(root.querySelectorAll('.chips'), function (group) {
      group.addEventListener('click', function (event) {
        var chip = event.target.closest('.chip');
        if (!chip) return;
        var field = group.closest('.field').getAttribute('data-field');
        var value = chip.getAttribute('data-value');
        var already = chip.getAttribute('aria-pressed') === 'true';
        Array.prototype.forEach.call(group.querySelectorAll('.chip'), function (c) {
          c.setAttribute('aria-pressed', 'false');
        });
        if (already) { state[field] = null; }
        else {
          chip.setAttribute('aria-pressed', 'true');
          state[field] = value;
        }
        var needColour = p.colours && p.colours.length;
        var needSize = p.sizes && p.sizes.length;
        if ((!needColour || state.colour) && (!needSize || state.size)) hideHint();
        refresh();
      });
    });

    document.getElementById('qty-minus').addEventListener('click', function () {
      state.qty = Math.max(1, state.qty - 1);
      refresh();
    });
    document.getElementById('qty-plus').addEventListener('click', function () {
      state.qty = Math.min(MAX_QTY, state.qty + 1);
      refresh();
    });

    function missingChoices() {
      var missing = [];
      if (p.colours && p.colours.length && !state.colour) missing.push('اللون');
      if (p.sizes && p.sizes.length && !state.size) missing.push('المقاس');
      return missing;
    }

    function focusMissing() {
      var target = root.querySelector('.field[data-field="' + (p.colours && p.colours.length && !state.colour ? 'colour' : 'size') + '"]');
      if (target) target.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }

    addBtn.addEventListener('click', function () {
      var missing = missingChoices();
      if (missing.length) {
        showHint('اختاري ' + missing.join(' و') + ' الأول.');
        focusMissing();
        return;
      }
      addLine(p.id, state.colour, state.size, state.qty);
      hideHint();
      var original = addBtn.innerHTML;
      addBtn.classList.add('is-done');
      addBtn.innerHTML = 'اتضافت للسلة ✓';
      setTimeout(function () {
        addBtn.classList.remove('is-done');
        addBtn.innerHTML = original;
      }, 1600);
    });

    order.addEventListener('click', function (event) {
      var missing = missingChoices();
      if (missing.length) {
        event.preventDefault();
        showHint('اختاري ' + missing.join(' و') + ' الأول، عشان الرسالة توصلنا كاملة.');
        focusMissing();
      }
    });

    var gallery = root.querySelector('.gallery');
    var main = document.getElementById('main-image');
    var counter = document.getElementById('shot-count');
    if (gallery && main) {
      gallery.addEventListener('click', function (event) {
        var btn = event.target.closest('button[data-src]');
        if (!btn) return;
        main.src = btn.getAttribute('data-src');
        if (counter) counter.textContent = btn.getAttribute('data-i') + ' / ' + gallery.querySelectorAll('button').length;
        Array.prototype.forEach.call(gallery.querySelectorAll('button'), function (b) {
          b.setAttribute('aria-current', 'false');
        });
        btn.setAttribute('aria-current', 'true');
      });
    }

    var related = document.getElementById('related');
    if (related) {
      var same = productsIn(p.category).filter(function (x) { return x.id !== p.id; });
      if (same.length < 2) {
        same = same.concat(shop.products.filter(function (x) {
          return x.id !== p.id && same.indexOf(x) === -1;
        })).slice(0, 4);
      }
      if (same.length) {
        related.innerHTML = '<section class="row row-inline" aria-labelledby="related-title">' +
          '<div class="row-head"><h2 id="related-title">من نفس القسم</h2></div>' +
          '<div class="row-track">' + same.slice(0, 6).map(function (x) {
            return '<div class="row-item">' + cardMarkup(x) + '</div>';
          }).join('') + '</div></section>';
      }
    }

    refresh();
  }

  /* ---------------- cart page ---------------- */
  function renderCart() {
    var root = document.getElementById('cart-root');
    if (!root) return;
    var lines = detailed();

    if (!lines.length) {
      root.innerHTML =
        '<div class="cart-empty">' +
          '<p class="cart-empty-title">السلة فاضية</p>' +
          '<p class="cart-empty-note">اختاري عبايتك من المجموعة، والسلة هتفضل محفوظة على جهازك.</p>' +
          '<a class="btn btn-inline" href="shop.html">كملي التسوق</a>' +
        '</div>';
      return;
    }

    var sub = subtotalOf(lines);
    var ship = shippingOf(sub);
    var total = totalOf(sub, ship);

    var rows = lines.map(function (l) {
      var p = l.product;
      var bits = [];
      if (l.colour) bits.push('اللون: ' + l.colour);
      if (l.size) bits.push('المقاس: ' + l.size);
      return '<li class="cart-line" data-key="' + esc(l.key) + '">' +
        '<a class="cart-thumb" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
          '<img src="' + esc(p.thumb) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async">' +
        '</a>' +
        '<div class="cart-line-body">' +
          '<a class="cart-line-name" href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + '</a>' +
          '<p class="cart-line-meta">' + esc(p.code) + (bits.length ? ' · ' + esc(bits.join(' · ')) : '') + '</p>' +
          '<div class="cart-line-controls">' +
            '<div class="stepper stepper-sm" role="group" aria-label="كمية ' + esc(p.name) + '">' +
              '<button type="button" class="step" data-act="minus" aria-label="قلّلي الكمية">' + SVG.minus + '</button>' +
              '<span class="qty">' + l.qty + '</span>' +
              '<button type="button" class="step" data-act="plus" aria-label="زوّدي الكمية">' + SVG.plus + '</button>' +
            '</div>' +
            '<button type="button" class="linkish" data-act="remove">شيلها</button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-line-price">' + esc(l.lineTotal === null ? 'اسألي عن السعر' : money(l.lineTotal)) + '</div>' +
      '</li>';
    }).join('');

    root.innerHTML =
      '<ul class="cart-lines">' + rows + '</ul>' +
      '<div class="cart-foot">' +
        '<div class="cart-summary">' +
          '<div class="sum-row"><span>المجموع قبل الشحن</span><b>' + (sub === null ? 'بيتحدد معاك في الواتساب' : money(sub)) + '</b></div>' +
          '<div class="sum-row"><span>الشحن</span><b>' + esc(ship.text) + '</b></div>' +
          '<div class="sum-row sum-total"><span>الإجمالي</span><b>' + (total === null ? 'بيتحدد معاك في الواتساب' : money(total)) + '</b></div>' +
        '</div>' +
        '<a class="btn" id="checkout" href="' + esc(waHref(cartMessage(lines))) + '" target="_blank" rel="noopener">' +
          SVG.wa + 'أكملي الطلب على واتساب</a>' +
        '<p class="btn-note">هيتفتح واتساب برسالة فيها كل اللي في السلة. ابعتيها وهنأكدلك السعر والشحن والمقاسات، والدفع عند الاستلام.</p>' +
        '<a class="cart-continue" href="shop.html">كملي التسوق</a>' +
      '</div>';

    root.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-act]');
      if (!btn) return;
      var line = btn.closest('.cart-line');
      var key = line.getAttribute('data-key');
      var act = btn.getAttribute('data-act');
      if (act === 'remove') removeLine(key);
      else {
        var current = 1;
        lines.forEach(function (l) { if (l.key === key) current = l.qty; });
        setLineQty(key, act === 'plus' ? current + 1 : current - 1);
      }
      renderCart();
    });
  }

  /* ---------------- home carousel ---------------- */
  function wireCarousel() {
    var root = document.getElementById('hero-carousel');
    if (!root) return;
    var slides = Array.prototype.slice.call(root.querySelectorAll('.hc-slide'));
    var dots = Array.prototype.slice.call(root.querySelectorAll('.hc-dot'));
    if (slides.length < 2) return;
    var i = 0;
    var timer = null;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (slide, k) {
        var on = k === i;
        slide.classList.toggle('is-active', on);
        slide.setAttribute('aria-hidden', on ? 'false' : 'true');
      });
      dots.forEach(function (dot, k) {
        dot.classList.toggle('is-active', k === i);
        if (k === i) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    function start() {
      stop();
      if (reduce || document.hidden) return;
      timer = setInterval(function () { show(i + 1); }, 6000);
    }

    var prev = root.querySelector('.hc-prev');
    var next = root.querySelector('.hc-next');
    if (prev) prev.addEventListener('click', function () { show(i - 1); start(); });
    if (next) next.addEventListener('click', function () { show(i + 1); start(); });
    dots.forEach(function (dot, k) {
      dot.addEventListener('click', function () { show(k); start(); });
    });

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', start);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    show(0);
    start();
  }

  /* ---------------- wishlist page ---------------- */
  function renderWishlist() {
    var grid = document.getElementById('wish-grid');
    if (!grid) return;
    var list = readWish().map(byId).filter(Boolean);
    var status = document.getElementById('wish-status');
    if (status) status.textContent = list.length ? list.length + ' قطعة في المفضلة' : '';
    grid.innerHTML = list.length ? gridMarkup(list) :
      '<div class="cart-empty">' +
        '<p class="cart-empty-title">المفضلة فاضية</p>' +
        '<p class="cart-empty-note">دوسي على القلب في أي عباية وهتفضل محفوظة هنا على جهازك.</p>' +
        '<a class="btn btn-inline" href="shop.html">شوفي المتجر</a>' +
      '</div>';
  }

  function wireWishlist() {
    document.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-wish]');
      if (!btn) return;
      event.preventDefault();
      toggleWish(btn.getAttribute('data-wish'));
      if (document.body.getAttribute('data-page') === 'wishlist') renderWishlist();
    });
  }

  /* ---------------- boot ---------------- */
  function loadShop() {
    return fetch('data/products.json', { cache: 'no-cache' }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  function boot() {
    var page = document.body.getAttribute('data-page');

    loadShop().then(function (shop) {
      state.shop = shop;
      wireChrome(shop);
      wireWishlist();

      if (page === 'home') {
        renderHome(shop);
        wireCarousel();
      } else if (page === 'shop') {
        renderShop(shop);
      } else if (page === 'cart') {
        renderCart();
      } else if (page === 'wishlist') {
        renderWishlist();
      } else if (page === 'product') {
        var id = new URLSearchParams(location.search).get('id');
        var p = byId(id);
        if (!p) {
          var root = document.getElementById('product-root');
          if (root) {
            root.innerHTML = '<p class="state">العباية دي مش موجودة. <a href="shop.html">شوفي كل القطع</a></p>';
          }
          return;
        }
        state.product = p;
        renderProduct(shop, p);
      }
    }).catch(function () {
      var root = document.getElementById('product-root') || document.getElementById('shop-grid') ||
        document.getElementById('grid') || document.getElementById('cart-root');
      if (root) root.innerHTML = '<p class="state">مش قادرين نحمّل المتجر دلوقتي. جرّبي تحدّثي الصفحة، أو كلمينا على واتساب.</p>';
    });

    if ('serviceWorker' in navigator) {
      var hadController = !!navigator.serviceWorker.controller;
      var reloading = false;

      navigator.serviceWorker.addEventListener('controllerchange', function () {
        // A newer version just took over: show it without making her hunt for a refresh.
        if (!hadController || reloading) return;
        reloading = true;
        location.reload();
      });

      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
          reg.update().catch(function () {});
          // Back to the app after a while: ask for the newest build again, so an open
          // tab or a home-screen icon cannot keep showing an old one.
          document.addEventListener('visibilitychange', function () {
            if (!document.hidden) reg.update().catch(function () {});
          });
        }).catch(function () { /* offline is a bonus */ });
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
