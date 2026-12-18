#!/usr/bin/env python3
# Writes every page of the ZAT store from one shared shell, so the header, drawer,
# footer and bottom bar stay identical everywhere. Run: python3 gen_pages.py
import os

OUT = os.path.dirname(os.path.abspath(__file__))

DELIVERY = "التوصيل من 5 لـ 7 أيام عمل"
BUILD = "zat-v11"   # keep in step with CACHE in build.py

ICONS = {
    "menu": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    "close": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    "search": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    "bag": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8"/></svg>',
    "wa": '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.52 0-3.01-.41-4.31-1.18l-.31-.18-3.2.84.85-3.12-.2-.32a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.24-8.24 8.24z"/></svg>',
    "home": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-9.5z"/></svg>',
    "grid": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg>',
    "cash": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v5M17.5 9.5v5"/></svg>',
    "truck": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h10v9H3z"/><path d="M13 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
    "pin": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>',
    "heart": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.2s-7.2-4.5-7.2-9.2a4.1 4.1 0 0 1 7.2-2.6 4.1 4.1 0 0 1 7.2 2.6c0 4.7-7.2 9.2-7.2 9.2z"/></svg>',
    "user": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8.4" r="3.6"/><path d="M5 20c0-3.7 3.1-5.6 7-5.6s7 1.9 7 5.6"/></svg>',
    "ig": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4.6"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none"/></svg>',
    "fb": '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.6 21v-7.2h2.5l.4-2.9h-2.9V9.1c0-.85.24-1.43 1.46-1.43h1.55V5.08c-.27-.04-1.2-.11-2.28-.11-2.26 0-3.8 1.38-3.8 3.9v2.02H8v2.9h2.42V21h3.18z"/></svg>',
    "chev": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
}


def head(title, description, page):
    return f"""<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{description}">
<meta name="theme-color" content="#191715">
<meta name="color-scheme" content="light">
<meta name="zat-build" content="{BUILD}">
<link rel="icon" href="icons/favicon-64.png" sizes="64x64" type="image/png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="ذات">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="manifest.webmanifest">
<link rel="stylesheet" href="styles.css">
</head>
<body data-page="{page}">
"""


TOPSTRIP = f"""
<div class="topstrip">
  <div class="wrap topstrip-inner">
    <a class="topstrip-link" data-ig-link href="#" target="_blank" rel="noopener" aria-label="إنستجرام ذات">{ICONS['ig']}</a>
    <a class="topstrip-link" data-fb-link href="#" target="_blank" rel="noopener" aria-label="فيسبوك ذات">{ICONS['fb']}</a>
  </div>
</div>
"""

HEADER = f"""
<header class="topbar" id="topbar">
  <div class="wrap topbar-inner">
    <button class="menu-btn" id="menu-btn" type="button" aria-label="القائمة" aria-expanded="false" aria-controls="drawer">
      {ICONS['menu']}<span class="menu-btn-label">القائمة</span>
    </button>
    <a class="brand" href="index.html" aria-label="ذات — الصفحة الرئيسية">
      <span class="brand-ar">ذات</span>
      <span class="brand-en">ZAT</span>
    </a>
    <form class="search-form" role="search" action="shop.html" method="get">
      <input type="search" name="q" placeholder="دوّري على عباية…" aria-label="بحث في المتجر" autocomplete="off">
      <button type="submit" aria-label="ابحثي">{ICONS['search']}</button>
    </form>
    <div class="topbar-actions">
      <a class="icon-btn wish-btn" href="wishlist.html" aria-label="المفضلة">
        {ICONS['heart']}<span class="wish-count" data-wish-count hidden>0</span>
      </a>
      <a class="icon-btn cart-btn" href="cart.html" aria-label="السلة">
        {ICONS['bag']}<span class="cart-count" data-cart-count hidden>0</span>
      </a>
    </div>
  </div>
  <nav class="topnav wrap" aria-label="الأقسام">
    <a href="shop.html">كل القطع</a>
    <span class="topnav-cats" data-cats-plain></span>
    <a href="size-guide.html">دليل المقاسات</a>
  </nav>
</header>
"""

DRAWER = f"""
<div class="drawer-scrim" id="drawer-scrim" hidden></div>
<aside class="drawer" id="drawer" aria-label="القائمة" aria-hidden="true">
  <div class="drawer-top">
    <form class="search-form" role="search" action="shop.html" method="get">
      <input type="search" name="q" placeholder="دوّري على عباية…" aria-label="بحث في المتجر" autocomplete="off">
      <button type="submit" aria-label="ابحثي">{ICONS['search']}</button>
    </form>
    <button class="icon-btn" id="drawer-close" type="button" aria-label="اقفلي القائمة">{ICONS['close']}</button>
  </div>
  <nav class="drawer-nav" aria-label="قائمة التنقل">
    <a class="drawer-link" href="index.html">الرئيسية</a>
    <a class="drawer-link" href="shop.html">كل القطع</a>
    <p class="drawer-label">الأقسام</p>
    <div class="drawer-cats" data-cats></div>
    <p class="drawer-label">المتجر</p>
    <a class="drawer-link" href="wishlist.html">المفضلة</a>
    <a class="drawer-link" href="account.html">حسابي</a>
    <a class="drawer-link" href="size-guide.html">دليل المقاسات</a>
    <a class="drawer-link" href="shipping.html">الشحن والتوصيل</a>
    <a class="drawer-link" href="returns.html">الاستبدال والاسترجاع</a>
    <a class="drawer-link" href="about.html">من نحن</a>
    <a class="drawer-link" href="contact.html">تواصلي معنا</a>
    <a class="drawer-wa" data-wa-link href="#" target="_blank" rel="noopener">{ICONS['wa']}<span>واتساب <span data-wa-pretty></span></span></a>
  </nav>
</aside>
"""


def bottom(page):
    def cls(name):
        return ' class="is-active"' if page == name else ""

    return f"""
<nav class="bottombar" aria-label="تنقل سريع">
  <a href="shop.html"{cls('shop')}>{ICONS['grid']}<span>المتجر</span></a>
  <a href="wishlist.html"{cls('wishlist')}>{ICONS['heart']}<span>المفضلة</span><span class="wish-count" data-wish-count hidden>0</span></a>
  <a href="cart.html"{cls('cart')}>{ICONS['bag']}<span>السلة</span><span class="cart-count" data-cart-count hidden>0</span></a>
  <a href="account.html"{cls('account')}>{ICONS['user']}<span>حسابي</span></a>
</nav>
"""


FOOTER = f"""
<footer class="foot">
  <div class="wrap foot-grid">
    <div class="foot-brand-col">
      <div class="foot-brand">ذات</div>
      <div class="foot-latin">ZAT</div>
      <p class="foot-blurb">عبايات خليجية بتفاصيل راقية. بنختار القطع ونعرضها هنا بصورها ووصفها، والطلب على واتساب.</p>
      <p class="foot-phone"><a data-wa-link href="#" target="_blank" rel="noopener">واتساب <span data-wa-pretty></span></a></p>
      <p class="foot-social"><a data-fb-link href="#" target="_blank" rel="noopener">فيسبوك</a><span class="dot">·</span><a data-ig-link href="#" target="_blank" rel="noopener">إنستجرام</a></p>
    </div>
    <div class="foot-col">
      <p class="foot-h">المتجر</p>
      <a href="shop.html">كل القطع</a>
      <a href="size-guide.html">دليل المقاسات</a>
      <a href="shipping.html">الشحن والتوصيل</a>
      <a href="returns.html">الاستبدال والاسترجاع</a>
    </div>
    <div class="foot-col">
      <p class="foot-h">الأقسام</p>
      <span data-cats></span>
    </div>
    <div class="foot-col">
      <p class="foot-h">ذات</p>
      <a href="about.html">من نحن</a>
      <a href="contact.html">تواصلي معنا</a>
      <a href="wishlist.html">المفضلة</a>
      <a href="account.html">حسابي</a>
    </div>
  </div>
  <div class="wrap foot-bottom">
    <p class="foot-note">الدفع عند الاستلام · توصيل لكل محافظات مصر</p>
    <p class="foot-copy">© 2026 ذات — كل الحقوق محفوظة</p>
  </div>
</footer>
<script src="app.js"></script>
</body>
</html>
"""


def page(name, title, description, body, page_id):
    html = head(title, description, page_id) + TOPSTRIP + HEADER + DRAWER + body + bottom(page_id) + FOOTER
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(html)
    print("wrote", name)


# ------------------------------------------------------------------ home
HOME = f"""
<main>
  <h1 class="sr-only">ذات — عبايات خليجية</h1>

  <section class="hero-carousel" id="hero-carousel" aria-label="مختارات ذات" aria-roledescription="عرض صور">
    <div class="hc-track">
      <figure class="hc-slide is-brand is-active">
        <div class="hc-brand-inner">
          <img class="hc-brand-logo" src="img/brand-hero.jpg" width="900" height="900"
               alt="ذات — فخامة في كل تفصيلة" fetchpriority="high" decoding="async">
          <figcaption class="hc-brand-copy">
            <p class="hc-kicker">ذات</p>
            <p class="hc-title">أناقتك يعني ذات</p>
            <p class="hc-sub">عبايات خليجية بتفاصيل راقية</p>
            <a class="hc-cta" href="shop.html">شوفي المجموعة</a>
          </figcaption>
        </div>
      </figure>
      <figure class="hc-slide">
        <img src="img/royal-blue.jpg" width="600" height="800" alt="عباية أزرق ملكي بحواف مكسّرة" loading="lazy" decoding="async">
        <figcaption class="hc-copy">
          <p class="hc-kicker">وصل الجديد</p>
          <p class="hc-title">أزرق ملكي</p>
          <a class="hc-cta" href="product.html?id=royal-blue">شوفي القطعة</a>
        </figcaption>
      </figure>
      <figure class="hc-slide">
        <img src="img/brown-rust.jpg" width="900" height="1200" alt="عباية مفتوحة بنقشة بني وصدأ" loading="lazy" decoding="async">
        <figcaption class="hc-copy">
          <p class="hc-kicker">مختارات ذات</p>
          <p class="hc-title">بني وصدأ</p>
          <a class="hc-cta" href="product.html?id=brown-rust">شوفي القطعة</a>
        </figcaption>
      </figure>
    </div>
    <button class="hc-arrow hc-prev" type="button" aria-label="الصورة السابقة">{ICONS['chev']}</button>
    <button class="hc-arrow hc-next" type="button" aria-label="الصورة التالية">{ICONS['chev']}</button>
    <div class="hc-dots" aria-label="اختيار الصورة">
      <button class="hc-dot is-active" type="button" aria-label="الصورة ١"></button>
      <button class="hc-dot" type="button" aria-label="الصورة ٢"></button>
      <button class="hc-dot" type="button" aria-label="الصورة ٣"></button>
    </div>
  </section>

  <section class="mosaic" aria-label="لمحة من المجموعة">
    <div class="mosaic-grid">
      <a class="mosaic-tile mt-a" href="product.html?id=khaleeji"><img src="img/khaleeji-t.jpg" alt="عباية بطابع خليجي" loading="lazy" decoding="async"></a>
      <a class="mosaic-tile mt-b" href="product.html?id=brown-rust"><img src="img/brown-rust-t.jpg" alt="عباية مفتوحة بنقشة بني وصدأ" loading="lazy" decoding="async"></a>
      <a class="mosaic-tile mt-c" href="product.html?id=royal-blue"><img src="img/royal-blue-t.jpg" alt="عباية أزرق ملكي بحواف مكسّرة" loading="lazy" decoding="async"></a>
      <a class="mosaic-tile mt-d" href="product.html?id=indian-silk"><img src="img/indian-silk-t.jpg" alt="عباية حرير هندي بنقوش دافئة" loading="lazy" decoding="async"></a>
      <a class="mosaic-tile mt-e" href="product.html?id=warm-jacquard"><img src="img/warm-jacquard-t.jpg" alt="عباية بنقشة جاكار دافئة" loading="lazy" decoding="async"></a>
      <a class="mosaic-tile mt-f" href="product.html?id=black-velvet"><img src="img/black-velvet-t.jpg" alt="عباية مخمل أسود بطرحة" loading="lazy" decoding="async"></a>
      <span class="mosaic-word" aria-hidden="true">مخمل ومطرزة ومنقوشة</span>
    </div>
  </section>

  <section class="wrap collection" aria-labelledby="collection-title">
    <div class="section-head">
      <h2 id="collection-title">أحدث المنتجات</h2>
      <span class="count" id="collection-count"></span>
      <span class="rule" aria-hidden="true"></span>
    </div>
    <div class="grid" id="grid">
      <p class="state">لحظة… بنجهّز العبايات.</p>
    </div>
  </section>

  <div id="home-rows"></div>

  <section class="wrap cats-block" aria-labelledby="cats-title">
    <div class="section-head">
      <h2 id="cats-title">الأقسام</h2>
      <span class="rule" aria-hidden="true"></span>
    </div>
    <div class="cat-grid" id="home-cats"></div>
  </section>

  <section class="wrap how" aria-labelledby="how-title">
    <h2 id="how-title">إزاي تطلبي؟</h2>
    <ol class="steps">
      <li>
        <span class="step-num" aria-hidden="true">١</span>
        <span><b>اختاري عبايتك</b>افتحي صفحة العباية وشوفي صورها ووصفها وألوانها.</span>
      </li>
      <li>
        <span class="step-num" aria-hidden="true">٢</span>
        <span><b>ضيفيها للسلة</b>اختاري اللون والمقاس والكمية، وكمّلي التسوق براحتك.</span>
      </li>
      <li>
        <span class="step-num" aria-hidden="true">٣</span>
        <span><b>ابعتي الطلب على واتساب</b>هنأكدلك السعر والشحن والمقاس المتوفر، والدفع عند الاستلام.</span>
      </li>
    </ol>
  </section>

  <section class="trust" aria-label="معلومات الشراء">
    <div class="wrap trust-row">
      <div class="trust-item">{ICONS['cash']}<span>الدفع عند الاستلام</span></div>
      <div class="trust-item">{ICONS['truck']}<span>{DELIVERY}</span></div>
      <div class="trust-item">{ICONS['pin']}<span>توصيل لكل محافظات مصر</span></div>
    </div>
  </section>
</main>
"""

# ------------------------------------------------------------------ shop
SHOP = f"""
<main class="wrap page">
  <h1 class="page-title">المتجر</h1>
  <form class="search-form shop-search" role="search" action="shop.html" method="get">
    <input id="shop-search" type="search" name="q" placeholder="دوّري بالاسم أو الوصف أو الكود…" aria-label="بحث في المتجر" autocomplete="off">
    <button type="submit" aria-label="ابحثي">{ICONS['search']}</button>
  </form>
  <div class="chips shop-cats" id="shop-cats" role="group" aria-label="الأقسام"></div>
  <p class="shop-status" id="shop-status" aria-live="polite"></p>
  <div class="grid" id="shop-grid">
    <p class="state">لحظة… بنجهّز العبايات.</p>
  </div>
</main>
"""

# ------------------------------------------------------------------ product
PRODUCT = """
<main class="wrap product-page" id="product-root">
  <p class="state">لحظة… بنجهّز التفاصيل.</p>
</main>
"""

# ------------------------------------------------------------------ cart
CART = """
<main class="wrap page page-cart">
  <h1 class="page-title">السلة</h1>
  <div id="cart-root">
    <p class="state">لحظة…</p>
  </div>
</main>
"""

# ------------------------------------------------------------------ wishlist
WISHLIST = """
<main class="wrap page">
  <h1 class="page-title">المفضلة</h1>
  <p class="shop-status" id="wish-status"></p>
  <div class="grid" id="wish-grid">
    <p class="state">لحظة…</p>
  </div>
</main>
"""

# ------------------------------------------------------------------ account
ACCOUNT = """
<main class="wrap page prose">
  <h1 class="page-title">حسابي</h1>
  <p>مفيش تسجيل ولا كلمة سر. طلباتك بتتم على واتساب، والسلة والمفضلة محفوظين على جهازك.</p>
  <ul class="account-list">
    <li><a href="wishlist.html">المفضلة<span class="account-n" data-wish-count>0</span></a></li>
    <li><a href="cart.html">السلة<span class="account-n" data-cart-count>0</span></a></li>
    <li><a href="shop.html">كل القطع</a></li>
  </ul>
  <h2>لو محتاجة حاجة</h2>
  <ul class="contact-list">
    <li><span class="contact-label">واتساب</span><a data-wa-link href="#" target="_blank" rel="noopener"><span data-wa-pretty></span></a></li>
    <li><span class="contact-label">إنستجرام</span><a data-ig-link href="#" target="_blank" rel="noopener">zat_abaya1</a></li>
    <li><span class="contact-label">فيسبوك</span><a data-fb-link href="#" target="_blank" rel="noopener">صفحة ذات</a></li>
  </ul>
  <h2>معلومات مهمة</h2>
  <ul class="account-list">
    <li><a href="shipping.html">الشحن والتوصيل</a></li>
    <li><a href="returns.html">الاستبدال والاسترجاع</a></li>
    <li><a href="size-guide.html">دليل المقاسات</a></li>
    <li><a href="about.html">من نحن</a></li>
    <li><a href="contact.html">تواصلي معنا</a></li>
  </ul>
</main>
"""

# ------------------------------------------------------------------ content pages
SIZE_GUIDE = """
<main class="wrap page prose">
  <h1 class="page-title">دليل المقاسات</h1>
  <p>المقاسات بالسنتيمتر. قيسي على جسمك مش على هدومك، وخدي القياس مرة على الصدر ومرة على الوسط.</p>
  <table class="size-table">
    <caption class="sr-only">جدول المقاسات بالسنتيمتر</caption>
    <thead>
      <tr><th scope="col">المقاس</th><th scope="col">الصدر (سم)</th><th scope="col">الوسط (سم)</th><th scope="col">الطول (سم)</th></tr>
    </thead>
    <tbody>
      <tr><td>S</td><td>—</td><td>—</td><td>—</td></tr>
      <tr><td>M</td><td>—</td><td>—</td><td>—</td></tr>
      <tr><td>L</td><td>—</td><td>—</td><td>—</td></tr>
      <tr><td>XL</td><td>—</td><td>—</td><td>—</td></tr>
      <tr><td>XXL</td><td>—</td><td>—</td><td>—</td></tr>
    </tbody>
  </table>
  <p class="ph" data-placeholder="size-chart">قياسات كل مقاس لسه بتتكتب. ابعتي لنا طولك ومقاسك المعتاد في الواتساب وهنساعدك تختاري.</p>

  <h2>إزاي تختاري مقاسك؟</h2>
  <ol>
    <li>قيسي الصدر من أوسع نقطة، والوسط عند أضيق نقطة.</li>
    <li>قيسي الطول من الكتف لحد الأرض.</li>
    <li>لو القياس بين مقاسين، خدي الأكبر، والعبايات عندنا واسعة مش ضيقة.</li>
  </ol>
  <p>ولو لسه محتارة، ابعتي لنا مقاسك على واتساب وهنساعدك تختاري المقاس المناسب.</p>
</main>
"""

SHIPPING = f"""
<main class="wrap page prose">
  <h1 class="page-title">الشحن والتوصيل</h1>
  <p>بنوصّل لكل محافظات مصر، والدفع عند الاستلام.</p>
  <p class="promise">{DELIVERY}</p>

  <h2>سعر الشحن</h2>
  <p class="ph" data-placeholder="shipping-fee">سعر الشحن: بيتحدد معاك في الواتساب.</p>

  <h2>إزاي بيتم الطلب؟</h2>
  <ol>
    <li>اختاري العبايات اللي عجبتك وضيفيها للسلة.</li>
    <li>اضغطي «أكملي الطلب على واتساب»، وهتتفتح رسالة فيها كل اللي في السلة.</li>
    <li>ابعتي الرسالة، وهنأكدلك السعر والشحن والميعاد، وتدفعي لما يوصلك.</li>
  </ol>
  <p>لو عندك سؤال عن التوصيل لمحافظتك، كلمينا على واتساب قبل ما تطلبي.</p>
</main>
"""

RETURNS = """
<main class="wrap page prose">
  <h1 class="page-title">الاستبدال والاسترجاع</h1>
  <p>لو في أي حاجة مش مظبوطة في القطعة اللي وصلتك، كلمينا على واتساب وهنشوفها معاك.</p>
  <p class="ph" data-placeholder="return-window">مدة الاستبدال: هنكتبها هنا قريب.</p>
  <p>من غير ما نبعت أي حاجة من غير ما نتكلم الأول: ابعتي لنا صورة القطعة ورقم الطلب في رسالة واحدة، وهنرد عليك بالخطوات.</p>
</main>
"""

ABOUT = """
<main class="wrap page prose">
  <h1 class="page-title">من نحن</h1>
  <p>ذات علامة عبايات خليجية. بنختار القطع واحدة واحدة، وبنعرضها هنا بصورها ووصفها.</p>
  <p>بنشتغل على واتساب: تختاري العباية، تبعتي لنا رسالتك، وهنأكدلك السعر والشحن والمقاس المتوفر، والدفع عند الاستلام.</p>
  <p>بنوصّل لكل محافظات مصر.</p>
  <p><a href="shop.html">شوفي المجموعة</a> أو <a data-wa-link href="#" target="_blank" rel="noopener">كلمينا على واتساب</a>.</p>
</main>
"""

CONTACT = """
<main class="wrap page prose">
  <h1 class="page-title">تواصلي معنا</h1>
  <p>أسرع طريقة للطلب أو السؤال هي واتساب.</p>
  <ul class="contact-list">
    <li><span class="contact-label">واتساب</span><a data-wa-link href="#" target="_blank" rel="noopener"><span data-wa-pretty></span></a></li>
    <li><span class="contact-label">إنستجرام</span><a data-ig-link href="#" target="_blank" rel="noopener">zat_abaya1</a></li>
    <li><span class="contact-label">فيسبوك</span><a data-fb-link href="#" target="_blank" rel="noopener">صفحة ذات</a></li>
  </ul>
  <p>لو حابة تسألي عن مقاس أو لون أو شحن، ابعتي لنا في نفس الرسالة اسم العباية أو الكود بتاعها.</p>
</main>
"""

page("index.html", "ذات | ZAT — عبايات خليجية",
     "ذات — عبايات خليجية بتفاصيل راقية. اختاري عبايتك من المتجر واطلبيها على واتساب، الدفع عند الاستلام والتوصيل لكل محافظات مصر.",
     HOME, "home")
page("shop.html", "المتجر | ذات ZAT",
     "كل عبايات ذات في مكان واحد. ابحثي بالاسم أو الكود أو القسم، وضيفي اللي يعجبك للسلة.",
     SHOP, "shop")
page("product.html", "العباية | ذات ZAT",
     "تفاصيل العباية، صورها، وألوانها. ضيفيها للسلة أو اطلبيها على واتساب.",
     PRODUCT, "product")
page("wishlist.html", "المفضلة | ذات ZAT",
     "القطع اللي حبيتها في ذات محفوظة هنا على جهازك، وتقدري ترجعي ليها في أي وقت.",
     WISHLIST, "wishlist")
page("account.html", "حسابي | ذات ZAT",
     "حسابك في ذات: السلة والمفضلة على جهازك، والطلب على واتساب.",
     ACCOUNT, "account")
page("cart.html", "السلة | ذات ZAT",
     "سلة ذات: راجعي القطع والكميات، وكمّلي الطلب على واتساب.",
     CART, "cart")
page("size-guide.html", "دليل المقاسات | ذات ZAT",
     "دليل مقاسات ذات بالسنتيمتر، وإزاي تختاري مقاسك صح.",
     SIZE_GUIDE, "doc")
page("shipping.html", "الشحن والتوصيل | ذات ZAT",
     "الشحن والتوصيل في ذات: الدفع عند الاستلام، والتوصيل لكل محافظات مصر.",
     SHIPPING, "doc")
page("returns.html", "الاستبدال والاسترجاع | ذات ZAT",
     "الاستبدال والاسترجاع في ذات، وإزاي تكلمينا لو في مشكلة في القطعة.",
     RETURNS, "doc")
page("about.html", "من نحن | ذات ZAT",
     "ذات: عبايات خليجية بنختارها واحدة واحدة، والطلب على واتساب والدفع عند الاستلام.",
     ABOUT, "doc")
page("contact.html", "تواصلي معنا | ذات ZAT",
     "كلمي ذات على واتساب أو إنستجرام أو فيسبوك.",
     CONTACT, "doc")
