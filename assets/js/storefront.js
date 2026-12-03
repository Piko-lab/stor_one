/* ==========================================================================
   STOR ONE — storefront.js
   Header, home, shop, product page, cart drawer, checkout.
   ========================================================================== */
(function () {
  'use strict';

  var SO = window.SO;
  var SF = (SO.storefront = {});

  var ICO = {
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.3l2.3 11.2h11.3L20.5 6H6.2"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.6 20c1.3-3.5 4.1-5.4 7.4-5.4s6.1 1.9 7.4 5.4"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6.5h11v9.5H2z"/><path d="M13 9.5h4l4 3.4v3.1h-8"/><circle cx="6.2" cy="18.4" r="1.6"/><circle cx="17.4" cy="18.4" r="1.6"/></svg>',
    cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5h13.5l-3-3"/><path d="M20 15.5H6.5l3 3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5 11-11"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.42 1.27 4.86L2 22l5.32-1.32a9.9 9.9 0 004.72 1.2c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2zm0 18.1a8.1 8.1 0 01-4.13-1.13l-.3-.18-3.06.76.78-2.98-.19-.31a8.1 8.1 0 1113.9-4.3 8.1 8.1 0 01-7 8.14z"/><path d="M16.6 14.1c-.22-.11-1.3-.64-1.5-.71-.2-.08-.35-.11-.5.11s-.57.71-.7.86c-.13.15-.26.16-.48.05a6.6 6.6 0 01-1.95-1.2 7.3 7.3 0 01-1.35-1.68c-.14-.24 0-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.5-1.2-.68-1.64-.18-.44-.36-.38-.5-.38h-.42c-.14 0-.37.05-.56.26-.2.21-.74.72-.74 1.76s.76 2.04.86 2.18c.11.14 1.49 2.28 3.6 3.2.5.22.9.35 1.2.44.5.16.96.14 1.32.09.4-.06 1.24-.5 1.42-.99.18-.49.18-.9.13-.99-.05-.09-.2-.14-.42-.25z"/></svg>'
  };

  SF.icons = ICO;

  /* ------------------------------------------------------------- header */
  SF.renderAnnounce = function () {
    var host = document.getElementById('announce');
    if (!host) return;
    var text = SO.pick(SO.state.settings.announcement);
    var chunk = '<span>' + SO.esc(text) + '</span>';
    host.className = 'announce';
    host.innerHTML = '<div class="announce-track">' + chunk + chunk + chunk + chunk + '</div>';
  };

  SF.renderHeader = function (route) {
    var host = document.getElementById('site-header');
    if (!host) return;
    var s = SO.state.settings;
    var session = SO.auth.current();
    var count = SO.cart.count();
    var active = function (name) {
      return (route.name === name ? ' is-active' : '');
    };
    host.className = 'hdr';
    host.innerHTML =
      '<div class="wrap hdr-inner">' +
        '<a class="brand" href="#/">' +
          '<span class="brand-mark">S</span>' +
          '<span>' + SO.esc(s.storeName) + '</span>' +
        '</a>' +
        '<nav class="nav">' +
          '<a href="#/" class="' + active('home') + '">' + SO.t('nav_home') + '</a>' +
          '<a href="#/shop" class="' + active('shop') + '">' + SO.t('nav_shop') + '</a>' +
          '<a href="#/shop?cat=men">' + SO.t('cat_men') + '</a>' +
          '<a href="#/shop?cat=women">' + SO.t('cat_women') + '</a>' +
        '</nav>' +
        '<div class="hdr-actions">' +
          '<div class="lang-switch" role="group" aria-label="Langue">' +
            '<button class="lang-btn" data-lang="ar" aria-pressed="' + (SO.lang === 'ar') + '">AR</button>' +
            '<button class="lang-btn" data-lang="fr" aria-pressed="' + (SO.lang === 'fr') + '">FR</button>' +
          '</div>' +
          '<a class="icon-btn" href="#/' + (session ? (SO.auth.isAdmin() ? 'admin' : 'client') : 'login') + '">' +
            ICO.user + '<span class="hdr-login-label">' + (session ? SO.t('nav_dash') : SO.t('nav_login')) + '</span>' +
          '</a>' +
          '<button class="icon-btn cart-btn" data-action="open-cart" aria-label="' + SO.t('cart') + '">' +
            ICO.cart + '<span>' + SO.t('cart') + '</span>' +
            '<span class="cart-count" data-cart-count' + (count ? '' : ' hidden') + '>' + count + '</span>' +
          '</button>' +
        '</div>' +
      '</div>';
  };

  SF.updateCartCount = function () {
    var count = SO.cart.count();
    var nodes = document.querySelectorAll('[data-cart-count]');
    Array.prototype.forEach.call(nodes, function (node) {
      node.textContent = count;
      node.hidden = !count;
    });
  };

  /* ------------------------------------------------------------- footer */
  SF.renderFooter = function () {
    var host = document.getElementById('site-footer');
    if (!host) return;
    var s = SO.state.settings;
    var wa = SO.waLink(SO.lang === 'ar' ? 'سلام، بغيت نسول على منتج من STOR ONE' : 'Bonjour, je souhaite des informations sur un produit STOR ONE');
    host.className = 'ftr';
    host.innerHTML =
      '<div class="wrap">' +
        '<div class="ftr-grid">' +
          '<div class="ftr-brand">' +
            '<a class="brand" href="#/"><span class="brand-mark">S</span><span>' + SO.esc(s.storeName) + '</span></a>' +
            '<p>' + SO.esc(SO.pick(s.tagline)) + '</p>' +
            '<p style="font-size:13px">' + SO.esc(SO.pick(s.address)) + '</p>' +
          '</div>' +
          '<div>' +
            '<h4>' + SO.t('ftr_shop') + '</h4>' +
            '<ul>' +
              '<li><a href="#/shop">' + SO.t('cat_all') + '</a></li>' +
              '<li><a href="#/shop?cat=men">' + SO.t('cat_men') + '</a></li>' +
              '<li><a href="#/shop?cat=women">' + SO.t('cat_women') + '</a></li>' +
              '<li><a href="#/shop?cat=accessories">' + SO.t('cat_accessories') + '</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h4>' + SO.t('ftr_help') + '</h4>' +
            '<ul>' +
              '<li><a href="' + wa + '" target="_blank" rel="noopener">' + SO.t('pdp_ship') + ': ' + SO.t('pdp_ship_v') + '</a></li>' +
              '<li><a href="' + wa + '" target="_blank" rel="noopener">' + SO.t('ftr_swap') + ': ' + SO.t('pdp_swap_v') + '</a></li>' +
              '<li><a href="' + wa + '" target="_blank" rel="noopener">' + SO.t('pdp_pay') + ': ' + SO.t('pdp_pay_v') + '</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h4>' + SO.t('ftr_contact') + '</h4>' +
            '<ul>' +
              '<li><a href="' + wa + '" target="_blank" rel="noopener">WhatsApp: ' + SO.esc(s.phone) + '</a></li>' +
              '<li><a href="https://instagram.com/' + SO.esc(s.instagram) + '" target="_blank" rel="noopener">Instagram: @' + SO.esc(s.instagram) + '</a></li>' +
              '<li><a href="mailto:' + SO.esc(s.email) + '">' + SO.esc(s.email) + '</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="ftr-bottom">' +
          '<span>© ' + new Date().getFullYear() + ' ' + SO.esc(s.storeName) + ' — ' + SO.t('ftr_rights') + '</span>' +
          '<span>' + SO.t('ftr_made') + '</span>' +
        '</div>' +
      '</div>';
  };

  /* -------------------------------------------------------- product card */
  function productCard(p) {
    var name = SO.pick(p.name);
    var cat = SO.catLabel(p.category);
    var out = typeof p.stock === 'number' && p.stock <= 0;
    var onSale = Number(p.oldPrice) > Number(p.price);
    var off = onSale ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    var tag = out
      ? '<span class="pcard-tag pcard-tag--out">' + SO.t('out_of_stock') + '</span>'
      : (onSale ? '<span class="pcard-tag pcard-tag--sale">-' + off + '%</span>' : '');

    var sizes = (p.sizes || []).slice(0, 5).map(function (sz) {
      return '<i>' + SO.esc(sz) + '</i>';
    }).join('');

    return '<article class="pcard">' +
      '<div class="pcard-media">' +
        '<img src="' + SO.esc(p.image) + '" alt="' + SO.esc(name) + '" loading="lazy" />' +
        '<a class="pcard-cover" href="#/p/' + SO.esc(p.id) + '" aria-label="' + SO.esc(name) + '"></a>' +
        tag +
        (out ? '' : '<button class="pcard-add" data-action="quick-add" data-id="' + SO.esc(p.id) + '">' + ICO.plus + ' ' + SO.t('add_to_cart') + '</button>') +
      '</div>' +
      '<div class="pcard-body">' +
        '<span class="pcard-cat">' + SO.esc(cat) + '</span>' +
        '<a class="pcard-name" href="#/p/' + SO.esc(p.id) + '">' + SO.esc(name) + '</a>' +
        '<div class="pcard-foot">' +
          '<span class="price">' + SO.money(p.price) + '</span>' +
          (onSale ? '<span class="price-old">' + SO.money(p.oldPrice) + '</span>' : '') +
          (out ? '<span class="stock-out">' + SO.t('out_of_stock') + '</span>' : '') +
        '</div>' +
        (sizes ? '<div class="pcard-sizes">' + sizes + '</div>' : '') +
      '</div>' +
    '</article>';
  }

  SF.productCard = productCard;

  /* ---------------------------------------------------------------- home */
  SF.viewHome = function () {
    var s = SO.state.settings;
    var active = SO.products.active();
    var featured = active.filter(function (p) { return p.featured; });
    if (featured.length < 4) {
      active.forEach(function (p) {
        if (featured.length < 4 && featured.indexOf(p) === -1) featured.push(p);
      });
    }
    featured = featured.slice(0, 4);

    var fresh = active.slice().sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); }).slice(0, 4);

    var tiles = ['men', 'women', 'accessories'].map(function (cat) {
      var first = active.filter(function (p) { return p.category === cat; })[0];
      var img = first ? first.image : s.heroImage;
      return '<a class="cat-tile" href="#/shop?cat=' + cat + '">' +
        '<img src="' + SO.esc(img) + '" alt="' + SO.t('cat_' + cat) + '" loading="lazy" />' +
        '<span>' + SO.t('cat_' + cat) + '</span>' +
      '</a>';
    }).join('');

    return '<section class="hero">' +
        '<div class="wrap hero-grid">' +
          '<div>' +
            '<span class="eyebrow">' + SO.esc(SO.pick(s.heroBadge)) + '</span>' +
            '<h1 class="hero-title">' + SO.esc(SO.pick(s.heroTitle)) + '</h1>' +
            '<p class="hero-text">' + SO.esc(SO.pick(s.heroText)) + '</p>' +
            '<div class="hero-cta">' +
              '<a class="btn" href="#/shop">' + SO.t('hero_cta') + '</a>' +
              '<a class="btn btn--ghost" href="' + SO.waLink(SO.lang === 'ar' ? 'سلام، بغيت نعرف على المجموعة الجديدة' : 'Bonjour, je veux découvrir la nouvelle collection') + '" target="_blank" rel="noopener">' + ICO.wa + ' ' + SO.t('hero_wa') + '</a>' +
            '</div>' +
            '<div class="hero-meta">' +
              '<div><b>' + active.length + '</b><span>' + SO.t('hero_stat_1') + '</span></div>' +
              '<div><b>30</b><span>' + SO.t('hero_stat_2') + '</span></div>' +
              '<div><b>24-48</b><span>' + SO.t('hero_stat_3') + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="hero-media">' +
            '<img src="' + SO.esc(s.heroImage) + '" alt="' + SO.esc(s.storeName) + '" />' +
            '<span class="hero-tag">' + SO.esc(SO.pick(s.heroBadge)) + '</span>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="wrap">' +
        '<div class="perks">' +
          '<div class="perk"><div class="perk-ico">' + ICO.truck + '</div><div><b>' + SO.t('perks_1') + '</b><span>' + SO.t('perks_1s') + '</span></div></div>' +
          '<div class="perk"><div class="perk-ico">' + ICO.cash + '</div><div><b>' + SO.t('perks_2') + '</b><span>' + SO.t('perks_2s') + '</span></div></div>' +
          '<div class="perk"><div class="perk-ico">' + ICO.swap + '</div><div><b>' + SO.t('perks_3') + '</b><span>' + SO.t('perks_3s') + '</span></div></div>' +
        '</div>' +
      '</div>' +

      '<section class="section">' +
        '<div class="wrap">' +
          '<div class="sec-head">' +
            '<div><h2>' + SO.t('sec_featured') + '</h2><p>' + SO.t('sec_featured_sub') + '</p></div>' +
            '<a class="sec-link" href="#/shop">' + SO.t('view_all') + '</a>' +
          '</div>' +
          '<div class="pgrid">' + featured.map(productCard).join('') + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section--tight">' +
        '<div class="wrap">' +
          '<div class="sec-head"><div><h2>' + SO.t('sec_cats') + '</h2></div></div>' +
          '<div class="cats">' + tiles + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section">' +
        '<div class="wrap">' +
          '<div class="sec-head">' +
            '<div><h2>' + SO.t('sec_new') + '</h2><p>' + SO.t('sec_new_sub') + '</p></div>' +
            '<a class="sec-link" href="#/shop?sort=new">' + SO.t('view_all') + '</a>' +
          '</div>' +
          '<div class="pgrid">' + fresh.map(productCard).join('') + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section">' +
        '<div class="wrap">' +
          '<div class="cta-band">' +
            '<div>' +
              '<h2>' + (SO.lang === 'ar' ? 'بغيت تشري ولا تسول؟' : 'Une question avant de commander ?') + '</h2>' +
              '<p>' + (SO.lang === 'ar' ? 'كلمنا على واتساب وغادي نجاوبوك دغيا.' : 'Écrivez-nous sur WhatsApp, on répond vite.') + '</p>' +
            '</div>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
              '<a class="btn" href="' + SO.waLink('') + '" target="_blank" rel="noopener">' + ICO.wa + ' WhatsApp</a>' +
              '<a class="btn btn--ghost" href="#/shop">' + SO.t('nav_shop') + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  };

  /* ---------------------------------------------------------------- shop */
  function sortList(list, sort) {
    var copy = list.slice();
    if (sort === 'price-asc') copy.sort(function (a, b) { return a.price - b.price; });
    else if (sort === 'price-desc') copy.sort(function (a, b) { return b.price - a.price; });
    else copy.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    return copy;
  }

  function filterList(cat, q, sort) {
    var needle = String(q || '').trim().toLowerCase();
    var list = SO.products.active().filter(function (p) {
      if (cat && cat !== 'all' && p.category !== cat) return false;
      if (!needle) return true;
      var hay = [p.name && p.name.ar, p.name && p.name.fr, p.desc && p.desc.ar, p.desc && p.desc.fr, p.category]
        .filter(Boolean).join(' ').toLowerCase();
      return hay.indexOf(needle) > -1;
    });
    return sortList(list, sort);
  }

  SF.filterList = filterList;

  SF.viewShop = function (params) {
    var cat = params.cat || 'all';
    var q = params.q || '';
    var sort = params.sort || 'new';
    var list = filterList(cat, q, sort);
    var counts = SO.products.categories();

    var chips = [{ key: 'all', label: SO.t('cat_all'), n: SO.products.active().length }]
      .concat(['men', 'women', 'accessories'].map(function (key) {
        return { key: key, label: SO.t('cat_' + key), n: counts[key] || 0 };
      }))
      .map(function (c) {
        return '<button class="chip" data-shop-cat="' + c.key + '" aria-pressed="' + (cat === c.key) + '">' +
          c.label + ' <span style="opacity:.55">' + c.n + '</span></button>';
      }).join('');

    return '<div class="page-head"><div class="wrap">' +
        '<div class="crumbs"><a href="#/">' + SO.t('nav_home') + '</a><span>/</span><span>' + SO.t('nav_shop') + '</span></div>' +
        '<h1>' + SO.t('shop_title') + '</h1>' +
        '<p class="note" style="margin-top:10px">' + SO.t('shop_sub') + '</p>' +
      '</div></div>' +
      '<div class="wrap">' +
        '<div class="shop-bar">' +
          '<div class="chips">' + chips + '</div>' +
          '<div class="search-wrap">' +
            '<input type="search" id="shop-search" placeholder="' + SO.t('search_ph') + '" value="' + SO.esc(q) + '" aria-label="' + SO.t('search_ph') + '" />' +
          '</div>' +
          '<select class="select" id="shop-sort" aria-label="Tri">' +
            '<option value="new"' + (sort === 'new' ? ' selected' : '') + '>' + SO.t('sort_new') + '</option>' +
            '<option value="price-asc"' + (sort === 'price-asc' ? ' selected' : '') + '>' + SO.t('sort_price_asc') + '</option>' +
            '<option value="price-desc"' + (sort === 'price-desc' ? ' selected' : '') + '>' + SO.t('sort_price_desc') + '</option>' +
          '</select>' +
        '</div>' +
        '<div class="note" style="margin-bottom:14px" data-shop-count>' + SO.t('results_n').replace('{n}', list.length) + '</div>' +
        '<div id="shop-grid">' + gridHtml(list) + '</div>' +
        '<div style="height:40px"></div>' +
      '</div>';
  };

  function gridHtml(list) {
    if (!list.length) {
      return '<div class="empty"><b>' + SO.t('no_results') + '</b>' + SO.t('no_results_sub') + '</div>';
    }
    return '<div class="pgrid">' + list.map(productCard).join('') + '</div>';
  }

  /* live search + sort without losing the input focus */
  SF.bindShop = function (state) {
    var search = document.getElementById('shop-search');
    var sort = document.getElementById('shop-sort');
    var grid = document.getElementById('shop-grid');
    var count = document.querySelector('[data-shop-count]');
    if (!search || !grid) return;

    function refresh() {
      var list = filterList(state.cat, search.value, sort ? sort.value : 'new');
      grid.innerHTML = gridHtml(list);
      if (count) count.textContent = SO.t('results_n').replace('{n}', list.length);
    }

    var timer = null;
    search.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(refresh, 140);
    });
    if (sort) sort.addEventListener('change', refresh);

    var chips = document.querySelectorAll('[data-shop-cat]');
    Array.prototype.forEach.call(chips, function (chip) {
      chip.addEventListener('click', function () {
        var next = chip.getAttribute('data-shop-cat');
        var query = [];
        if (next && next !== 'all') query.push('cat=' + encodeURIComponent(next));
        if (search.value.trim()) query.push('q=' + encodeURIComponent(search.value.trim()));
        if (sort && sort.value !== 'new') query.push('sort=' + encodeURIComponent(sort.value));
        location.hash = '#/shop' + (query.length ? '?' + query.join('&') : '');
      });
    });
  };

  /* ------------------------------------------------------------- product */
  var pdp = { id: null, size: '', color: '', qty: 1 };

  SF.viewProduct = function (id) {
    var p = SO.products.byId(id);
    if (!p || p.active === false) {
      return '<div class="wrap"><div class="empty"><b>' + SO.t('no_results') + '</b>' +
        '<a class="btn btn--ghost" style="margin-top:16px" href="#/shop">' + SO.t('back_shop') + '</a></div></div>';
    }

    pdp = { id: p.id, size: (p.sizes || []).length === 1 ? p.sizes[0] : '', color: (p.colors || [])[0] || '', qty: 1 };

    var name = SO.pick(p.name);
    var out = typeof p.stock === 'number' && p.stock <= 0;
    var onSale = Number(p.oldPrice) > Number(p.price);
    var off = onSale ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

    var sizes = (p.sizes || []).map(function (sz) {
      return '<button class="size-btn" data-action="pdp-size" data-size="' + SO.esc(sz) + '" aria-pressed="false">' + SO.esc(sz) + '</button>';
    }).join('');

    var colors = (p.colors || []).map(function (hex, i) {
      return '<button class="swatch-btn" data-action="pdp-color" data-color="' + SO.esc(hex) + '" style="background:' + SO.esc(hex) + '" aria-pressed="' + (i === 0) + '" title="' + SO.esc(hex) + '"></button>';
    }).join('');

    var stockLine = '';
    if (out) stockLine = '<span class="pill pill--cancelled">' + SO.t('out_of_stock') + '</span>';
    else if (typeof p.stock === 'number' && p.stock <= 5) stockLine = '<span class="pill pill--new">' + SO.t('last_pieces').replace('{n}', p.stock) + '</span>';
    else stockLine = '<span class="pill pill--on">' + SO.t('in_stock') + '</span>';

    return '<div class="wrap">' +
      '<div class="crumbs" style="padding-top:22px">' +
        '<a href="#/">' + SO.t('nav_home') + '</a><span>/</span>' +
        '<a href="#/shop">' + SO.t('nav_shop') + '</a><span>/</span>' +
        '<span>' + SO.esc(name) + '</span>' +
      '</div>' +
      '<div class="pdp">' +
        '<div class="pdp-media"><img src="' + SO.esc(p.image) + '" alt="' + SO.esc(name) + '" /></div>' +
        '<div class="pdp-info">' +
          '<span class="pcard-cat">' + SO.esc(SO.catLabel(p.category)) + '</span>' +
          '<h1>' + SO.esc(name) + '</h1>' +
          '<div class="pdp-price">' +
            '<span class="price">' + SO.money(p.price) + '</span>' +
            (onSale ? '<span class="price-old">' + SO.money(p.oldPrice) + '</span><span class="price-off">-' + off + '%</span>' : '') +
            stockLine +
          '</div>' +
          '<p class="pdp-desc">' + SO.esc(SO.pick(p.desc)) + '</p>' +
          (sizes ? '<div class="pdp-block"><div class="pdp-label"><span>' + SO.t('size') + '</span></div><div class="sizes">' + sizes + '</div></div>' : '') +
          (colors ? '<div class="pdp-block"><div class="pdp-label"><span>' + SO.t('color') + '</span></div><div class="swatches">' + colors + '</div></div>' : '') +
          '<div class="pdp-block"><div class="pdp-label"><span>' + SO.t('qty') + '</span></div>' +
            '<div class="qty">' +
              '<button data-action="pdp-qty" data-delta="-1" aria-label="-">−</button>' +
              '<input type="number" id="pdp-qty" value="1" min="1" max="99" aria-label="' + SO.t('qty') + '" />' +
              '<button data-action="pdp-qty" data-delta="1" aria-label="+">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="pdp-actions">' +
            '<button class="btn" data-action="pdp-add"' + (out ? ' disabled' : '') + '>' + ICO.cart + ' ' + SO.t('add_to_cart') + '</button>' +
            '<a class="btn btn--accent" href="' + SO.waLink((SO.lang === 'ar' ? 'سلام، بغيت نطلب: ' : 'Bonjour, je veux commander : ') + name + ' — ' + SO.money(p.price)) + '" target="_blank" rel="noopener">' + ICO.wa + ' ' + SO.t('buy_wa') + '</a>' +
          '</div>' +
          '<div class="pdp-note">' +
            '<div><b>' + SO.t('pdp_ship') + ':</b> <span>' + SO.t('pdp_ship_v') + '</span></div>' +
            '<div><b>' + SO.t('pdp_pay') + ':</b> <span>' + SO.t('pdp_pay_v') + '</span></div>' +
            '<div><b>' + SO.t('pdp_swap') + ':</b> <span>' + SO.t('pdp_swap_v') + '</span></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div style="height:30px"></div>' +
    '</div>';
  };

  SF.selectSize = function (size) {
    pdp.size = size;
    var btns = document.querySelectorAll('[data-action="pdp-size"]');
    Array.prototype.forEach.call(btns, function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-size') === size ? 'true' : 'false');
    });
  };

  SF.selectColor = function (color) {
    pdp.color = color;
    var btns = document.querySelectorAll('[data-action="pdp-color"]');
    Array.prototype.forEach.call(btns, function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-color') === color ? 'true' : 'false');
    });
  };

  SF.changeQty = function (delta) {
    var input = document.getElementById('pdp-qty');
    var value = Math.max(1, Math.min(99, (parseInt(input && input.value, 10) || 1) + delta));
    pdp.qty = value;
    if (input) input.value = value;
  };

  SF.addCurrent = function () {
    var p = SO.products.byId(pdp.id);
    if (!p) return;
    if ((p.sizes || []).length > 1 && !pdp.size) {
      SO.toast(SO.t('need_size'), 'bad');
      return;
    }
    var input = document.getElementById('pdp-qty');
    var qty = input ? Math.max(1, parseInt(input.value, 10) || 1) : (pdp.qty || 1);
    SO.cart.add(p.id, pdp.size || (p.sizes || [])[0] || '', pdp.color || (p.colors || [])[0] || '', qty);
    SF.updateCartCount();
    SO.toast(SO.t('added'), 'ok');
    SF.openCart();
  };

  SF.quickAdd = function (id) {
    var p = SO.products.byId(id);
    if (!p) return;
    SO.cart.add(p.id, (p.sizes || [])[0] || '', (p.colors || [])[0] || '', 1);
    SF.updateCartCount();
    SO.toast(SO.t('added'), 'ok');
    SF.openCart();
  };

  /* ----------------------------------------------------------- cart drawer */
  function cartBodyHtml() {
    var totals = SO.cart.totals();
    if (!totals.lines.length) {
      return '<div class="empty"><b>' + SO.t('cart_empty') + '</b>' + SO.t('cart_empty_sub') +
        '<div style="margin-top:18px"><button class="btn btn--ghost" data-action="close-overlay">' + SO.t('continue') + '</button></div></div>';
    }
    return totals.lines.map(function (l) {
      var name = SO.pick(l.product.name);
      var opts = [l.size, l.color].filter(Boolean).join(' · ');
      return '<div class="cart-item">' +
        '<img src="' + SO.esc(l.product.image) + '" alt="' + SO.esc(name) + '" />' +
        '<div>' +
          '<h4>' + SO.esc(name) + '</h4>' +
          (opts ? '<div class="meta">' + SO.esc(opts) + '</div>' : '') +
          '<div class="row">' +
            '<div class="qty">' +
              '<button data-action="cart-qty" data-key="' + SO.esc(l.key) + '" data-delta="-1" aria-label="-">−</button>' +
              '<input type="number" value="' + l.qty + '" min="1" max="99" readonly aria-label="' + SO.t('qty_short') + '" />' +
              '<button data-action="cart-qty" data-key="' + SO.esc(l.key) + '" data-delta="1" aria-label="+">+</button>' +
            '</div>' +
            '<button class="link-btn" data-action="cart-remove" data-key="' + SO.esc(l.key) + '">' + SO.t('remove') + '</button>' +
          '</div>' +
        '</div>' +
        '<div style="text-align:end"><b class="num" style="font-size:14px">' + SO.money(l.line) + '</b></div>' +
      '</div>';
    }).join('');
  }

  function cartFootHtml() {
    var totals = SO.cart.totals();
    if (!totals.lines.length) return '';
    return '<div class="totals">' +
        '<div><span>' + SO.t('subtotal') + '</span><b class="num">' + SO.money(totals.subtotal) + '</b></div>' +
        '<div><span>' + SO.t('shipping') + '</span><b class="num">' + (totals.shipping === 0 ? SO.t('free') : SO.money(totals.shipping)) + '</b></div>' +
        (totals.missing ? '<div class="hint"><span>' + SO.t('free_hint').replace('{x}', SO.money(totals.missing)) + '</span></div>' : '') +
        '<div class="grand"><span>' + SO.t('total') + '</span><b class="num">' + SO.money(totals.total) + '</b></div>' +
      '</div>' +
      '<button class="btn btn--block" data-action="checkout">' + SO.t('checkout') + '</button>';
  }

  function drawerHtml() {
    return '<aside class="drawer" role="dialog" aria-modal="true" aria-label="' + SO.t('cart_title') + '">' +
      '<div class="drawer-head">' +
        '<h3>' + SO.t('cart_title') + ' <span style="color:var(--muted);font-family:var(--font-body);font-size:14px">(' + SO.cart.count() + ')</span></h3>' +
        '<button class="icon-btn" data-action="close-overlay" aria-label="' + SO.t('close') + '">' + ICO.close + '</button>' +
      '</div>' +
      '<div class="drawer-body" data-cart-body>' + cartBodyHtml() + '</div>' +
      '<div class="drawer-foot" data-cart-foot>' + cartFootHtml() + '</div>' +
    '</aside>';
  }

  SF.openCart = function () {
    var root = document.getElementById('overlay-root');
    if (!root) return;
    root.innerHTML = '<div class="scrim" data-action="close-overlay"></div>' + drawerHtml();
    document.body.classList.add('no-scroll');
    var drawer = root.querySelector('.drawer');
    if (drawer) {
      /* force the closed layout first so the slide transition always plays,
         even in a background tab where requestAnimationFrame is throttled */
      void drawer.offsetWidth;
      drawer.classList.add('is-open');
    }
  };

  SF.refreshCart = function () {
    var body = document.querySelector('[data-cart-body]');
    var foot = document.querySelector('[data-cart-foot]');
    if (body) body.innerHTML = cartBodyHtml();
    if (foot) foot.innerHTML = cartFootHtml();
    var head = document.querySelector('.drawer-head h3');
    if (head) head.innerHTML = SO.t('cart_title') + ' <span style="color:var(--muted);font-family:var(--font-body);font-size:14px">(' + SO.cart.count() + ')</span>';
    SF.updateCartCount();
  };

  SF.closeOverlay = function () {
    var root = document.getElementById('overlay-root');
    var drawer = root && root.querySelector('.drawer');
    if (drawer) drawer.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(function () {
      if (root) root.innerHTML = '';
    }, 280);
  };

  /* ------------------------------------------------------------ checkout */
  SF.openCheckout = function () {
    var totals = SO.cart.totals();
    if (!totals.lines.length) return;
    var session = SO.auth.current() || {};
    var user = session.email ? SO.auth.find(session.email) : null;
    var root = document.getElementById('overlay-root');
    if (!root) return;

    root.innerHTML = '<div class="scrim" data-action="close-overlay"></div>' +
      '<div class="modal-wrap"><div class="modal" role="dialog" aria-modal="true" aria-label="' + SO.t('checkout_title') + '">' +
        '<div class="modal-head">' +
          '<div><h3>' + SO.t('checkout_title') + '</h3><p class="note">' + SO.t('order_ok_sub') + '</p></div>' +
          '<button class="modal-close" data-action="close-overlay" aria-label="' + SO.t('close') + '">×</button>' +
        '</div>' +
        '<form id="checkout-form" novalidate>' +
          '<div class="form-grid">' +
            '<div class="field full"><label for="co-name">' + SO.t('f_name') + '</label>' +
              '<input id="co-name" name="name" required value="' + SO.esc(user ? user.name : '') + '" autocomplete="name" /></div>' +
            '<div class="field"><label for="co-phone">' + SO.t('f_phone') + '</label>' +
              '<input id="co-phone" name="phone" required inputmode="tel" value="' + SO.esc(user ? user.phone || '' : '') + '" placeholder="06 12 34 56 78" autocomplete="tel" /></div>' +
            '<div class="field"><label for="co-city">' + SO.t('f_city') + '</label>' +
              '<input id="co-city" name="city" required value="' + SO.esc(user ? user.city || '' : '') + '" autocomplete="address-level2" /></div>' +
            '<div class="field full"><label for="co-address">' + SO.t('f_address') + '</label>' +
              '<input id="co-address" name="address" required value="' + SO.esc(user ? user.address || '' : '') + '" autocomplete="street-address" /></div>' +
            '<div class="field full"><label for="co-email">' + SO.t('f_email') + '</label>' +
              '<input id="co-email" name="email" type="email" value="' + SO.esc(user ? user.email : '') + '" autocomplete="email" /></div>' +
            '<div class="field full"><label for="co-note">' + SO.t('f_note') + '</label>' +
              '<textarea id="co-note" name="note" placeholder="' + SO.t('f_note_ph') + '"></textarea></div>' +
          '</div>' +
          '<div class="totals" style="margin-top:18px">' +
            '<div><span>' + SO.t('subtotal') + '</span><b class="num">' + SO.money(totals.subtotal) + '</b></div>' +
            '<div><span>' + SO.t('shipping') + '</span><b class="num">' + (totals.shipping === 0 ? SO.t('free') : SO.money(totals.shipping)) + '</b></div>' +
            '<div class="grand"><span>' + SO.t('total') + '</span><b class="num">' + SO.money(totals.total) + '</b></div>' +
          '</div>' +
          '<div class="form-grid" style="margin-top:16px">' +
            '<button type="button" class="btn btn--ghost" data-action="open-cart">' + SO.t('back_shop') + '</button>' +
            '<button type="submit" class="btn">' + SO.t('place_order') + '</button>' +
          '</div>' +
        '</form>' +
      '</div></div>';

    document.body.classList.add('no-scroll');

    var form = document.getElementById('checkout-form');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var data = {
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        city: form.city.value.trim(),
        address: form.address.value.trim(),
        email: form.email.value.trim(),
        note: form.note.value.trim()
      };

      var ok = true;
      [['name', data.name], ['phone', data.phone], ['city', data.city], ['address', data.address]].forEach(function (pair) {
        var input = form[pair[0]];
        var valid = !!pair[1];
        input.style.borderColor = valid ? '' : 'var(--bad)';
        if (!valid) ok = false;
      });
      if (data.phone && data.phone.replace(/[^\d]/g, '').length < 8) {
        form.phone.style.borderColor = 'var(--bad)';
        SO.toast(SO.t('err_phone'), 'bad');
        ok = false;
      }
      if (!ok) {
        SO.toast(SO.t('err_required'), 'bad');
        return;
      }

      var order = SO.orders.create(data);
      SF.showOrderSuccess(order);
    });
  };

  SF.showOrderSuccess = function (order) {
    var root = document.getElementById('overlay-root');
    if (!root) return;
    root.innerHTML = '<div class="scrim" data-action="close-overlay"></div>' +
      '<div class="modal-wrap"><div class="modal" role="dialog" aria-modal="true">' +
        '<div class="success">' +
          '<div class="success-ico">' + ICO.check + '</div>' +
          '<h3>' + SO.t('order_ok') + '</h3>' +
          '<p>' + SO.t('order_ok_sub') + '</p>' +
          '<div class="order-ref">' + SO.esc(order.ref) + '</div>' +
          '<p class="note">' + SO.money(order.total) + ' · ' + SO.t('items_n').replace('{n}', order.items.length) + '</p>' +
          '<div class="success-actions">' +
            '<a class="btn btn--accent" href="' + SO.waLink(SO.orderText(order)) + '" target="_blank" rel="noopener">' + ICO.wa + ' ' + SO.t('send_wa') + '</a>' +
            '<button class="btn btn--ghost" data-action="close-overlay">' + SO.t('close') + '</button>' +
          '</div>' +
        '</div>' +
      '</div></div>';
    SF.updateCartCount();
  };
})();
