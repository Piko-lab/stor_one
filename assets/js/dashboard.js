/* ==========================================================================
   STOR ONE — dashboard.js
   Login / registration, admin (overview, products, orders, settings), client area.
   Data lives in localStorage (static site): no server, works on GitHub Pages.
   ========================================================================== */
(function () {
  'use strict';

  var SO = window.SO;
  var D = (SO.dash = {});

  var PALETTE = ['#111111', '#f5f2ea', '#8a8f7a', '#b08a5f', '#3a4a63', '#7a2f2f'];

  var ICO = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M20 12.5L12.5 20 4 11.5V4h7.5L20 12.5z"/><circle cx="8" cy="8" r="1.4"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 8l9-4.5L21 8l-9 4.5L3 8z"/><path d="M3 8v8l9 4.5V12.5"/><path d="M21 8v8l-9 4.5"/></svg>',
    cog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.6 20c1.3-3.5 4.1-5.4 7.4-5.4s6.1 1.9 7.4 5.4"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.42 1.27 4.86L2 22l5.32-1.32a9.9 9.9 0 004.72 1.2c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2zm0 18.1a8.1 8.1 0 01-4.13-1.13l-.3-.18-3.06.76.78-2.98-.19-.31a8.1 8.1 0 1113.9-4.3 8.1 8.1 0 01-7 8.14z"/></svg>'
  };

  /* ------------------------------------------------------------- utilities */
  function ymd(ts) { return SO.dateTime(ts); }

  function langSwitch() {
    return '<div class="lang-switch" role="group" aria-label="Langue">' +
      '<button type="button" class="lang-btn" data-lang="ar" aria-pressed="' + (SO.lang === 'ar') + '">AR</button>' +
      '<button type="button" class="lang-btn" data-lang="fr" aria-pressed="' + (SO.lang === 'fr') + '">FR</button>' +
    '</div>';
  }

  function statusPill(status) {
    return '<span class="pill pill--' + status + '">' + SO.t(status) + '</span>';
  }

  function emptyState(title, sub, cta) {
    return '<div class="empty"><b>' + title + '</b>' + sub + (cta || '') + '</div>';
  }

  /* ---------------------------------------------------------------- login */
  function authView(mode) {
    var isRegister = mode === 'register';
    return '<div class="auth"><div class="auth-card">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px">' +
        '<div class="brand"><span class="brand-mark">S</span><span>' + SO.esc(SO.state.settings.storeName) + '</span></div>' +
        langSwitch() +
      '</div>' +
      '<h1>' + (isRegister ? SO.t('reg_title') : SO.t('login_title')) + '</h1>' +
      '<p>' + (isRegister ? SO.t('reg_sub') : SO.t('login_sub')) + '</p>' +
      '<form id="auth-form" novalidate>' +
        (isRegister ? '<div class="field" style="margin-bottom:12px"><label for="au-name">' + SO.t('f_name') + '</label><input id="au-name" name="name" required /></div>' : '') +
        '<div class="field" style="margin-bottom:12px"><label for="au-email">' + SO.t('email') + '</label>' +
          '<input id="au-email" name="email" type="email" autocomplete="username" required style="direction:ltr" /></div>' +
        (isRegister ? '<div class="field" style="margin-bottom:12px"><label for="au-phone">' + SO.t('f_phone') + '</label><input id="au-phone" name="phone" inputmode="tel" dir="ltr" /></div>' : '') +
        '<div class="field" style="margin-bottom:18px"><label for="au-pass">' + SO.t('password') + '</label>' +
          '<input id="au-pass" name="password" type="password" dir="ltr" autocomplete="' + (isRegister ? 'new-password' : 'current-password') + '" required /></div>' +
        '<button class="btn btn--block" type="submit">' + (isRegister ? SO.t('register') : SO.t('sign_in')) + '</button>' +
      '</form>' +
      '<div class="auth-foot">' +
        '<a href="#/' + (isRegister ? 'login' : 'register') + '">' + (isRegister ? SO.t('have_acc') : SO.t('create_acc')) + '</a>' +
        '<a href="#/">← ' + SO.t('back_store') + '</a>' +
      '</div>' +
      '<div class="demo-box">' +
        '<b>' + SO.t('demo_title') + '</b>' +
        '<div class="demo-row"><span>' + SO.t('role_owner') + ' · <code>owner@stor.one</code> / <code>owner123</code></span>' +
          '<button class="link-btn" data-action="fill-demo" data-role="owner">' + SO.t('fill') + '</button></div>' +
        '<div class="demo-row"><span>' + SO.t('role_admin') + ' · <code>admin@stor.one</code> / <code>admin123</code></span>' +
          '<button class="link-btn" data-action="fill-demo" data-role="admin">' + SO.t('fill') + '</button></div>' +
        '<div class="demo-row"><span>' + SO.t('role_client') + ' · <code>client@stor.one</code> / <code>client123</code></span>' +
          '<button class="link-btn" data-action="fill-demo" data-role="client">' + SO.t('fill') + '</button></div>' +
      '</div>' +
    '</div></div>';
  }

  function bindAuth(mode) {
    var form = document.getElementById('auth-form');
    if (!form) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var email = form.email.value.trim();
      var password = form.password.value;
      if (mode === 'register') {
        var result = SO.auth.register(form.name.value.trim(), email, form.phone.value.trim(), password);
        if (result.error === 'exists') return SO.toast(SO.t('err_exists'), 'bad');
        if (result.error === 'pass') return SO.toast(SO.t('err_pass'), 'bad');
        location.hash = '#/client';
        return;
      }
      var session = SO.auth.login(email, password);
      if (!session) return SO.toast(SO.t('bad_creds'), 'bad');
      location.hash = session.role === 'admin' ? '#/admin' : '#/client';
    });
  }

  /* ---------------------------------------------------------------- shell */
  function shell(route, title, subtitle, actions, body) {
    var session = SO.auth.current();
    var isStaff = session && (session.role === 'owner' || session.role === 'admin');
    var isOwner = session && session.role === 'owner';
    var tab = route.tab || (isStaff ? 'overview' : 'orders');

    var nav = isOwner
      ? [
          { key: 'overview', href: '#/admin', label: SO.t('d_overview'), ico: ICO.grid },
          { key: 'products', href: '#/admin/products', label: SO.t('d_products'), ico: ICO.tag },
          { key: 'orders', href: '#/admin/orders', label: SO.t('d_orders'), ico: ICO.box },
          { key: 'users', href: '#/admin/users', label: SO.t('d_users'), ico: ICO.user },
          { key: 'settings', href: '#/admin/settings', label: SO.t('d_settings'), ico: ICO.cog }
        ]
      : (isStaff
        ? [
            { key: 'overview', href: '#/admin', label: SO.t('d_overview'), ico: ICO.grid },
            { key: 'products', href: '#/admin/products', label: SO.t('d_products'), ico: ICO.tag },
            { key: 'orders', href: '#/admin/orders', label: SO.t('d_orders'), ico: ICO.box }
          ]
        : [
            { key: 'orders', href: '#/client', label: SO.t('d_myorders'), ico: ICO.box },
            { key: 'profile', href: '#/client/profile', label: SO.t('d_profile'), ico: ICO.user }
          ]);

    var navHtml = nav.map(function (item) {
      return '<a href="' + item.href + '" class="' + (tab === item.key ? 'is-active' : '') + '">' + item.ico + '<span>' + item.label + '</span></a>';
    }).join('');

    return '<div class="dash">' +
      '<aside class="dash-side">' +
        '<a class="dash-brand" href="#/"><span class="mark">S</span><span class="txt">' + SO.esc(SO.state.settings.storeName) + '</span></a>' +
        '<div class="dash-role">' + (session ? SO.t('role_' + session.role) : '') + '</div>' +
        '<nav class="dash-nav">' + navHtml + '</nav>' +
        '<div class="dash-side-foot">' +
          '<div class="who">' + SO.esc(session ? session.name : '') + '<small>' + SO.esc(session ? session.email : '') + '</small></div>' +
          '<a class="btn" href="#/">' + SO.t('view_store') + '</a>' +
          '<button class="btn" data-action="logout">' + SO.t('logout') + '</button>' +
        '</div>' +
      '</aside>' +
      '<div class="dash-main">' +
        '<div class="dash-top">' +
          '<div><h1>' + title + '</h1>' + (subtitle ? '<div class="sub">' + subtitle + '</div>' : '') + '</div>' +
          '<div class="actions">' + langSwitch() + (actions || '') + '</div>' +
        '</div>' +
        '<div class="dash-body">' + body + '</div>' +
      '</div>' +
    '</div>';
  }

  /* ------------------------------------------------------------- overview */
  function overviewView() {
    var stats = SO.orders.stats();
    var orders = SO.orders.all().slice(0, 6);
    var lowStock = SO.state.products.filter(function (p) { return (p.stock || 0) <= 5; })
      .sort(function (a, b) { return (a.stock || 0) - (b.stock || 0); }).slice(0, 6);

    var rows = orders.length
      ? orders.map(function (o) {
          return '<tr>' +
            '<td><b class="num">' + SO.esc(o.ref) + '</b><span class="muted">' + ymd(o.createdAt) + '</span></td>' +
            '<td>' + SO.esc(o.customer.name) + '<span class="muted">' + SO.esc(o.customer.phone) + '</span></td>' +
            '<td class="num">' + o.items.length + '</td>' +
            '<td class="num"><b>' + SO.money(o.total) + '</b></td>' +
            '<td>' + statusPill(o.status) + '</td>' +
            '<td class="acts"><button class="btn btn--ghost btn--sm" data-action="view-order" data-id="' + o.id + '">' + SO.t('order_details') + '</button></td>' +
          '</tr>';
        }).join('')
      : '<tr><td colspan="6">' + emptyState(SO.t('no_orders'), SO.t('no_orders_sub')) + '</td></tr>';

    var lowRows = lowStock.length
      ? lowStock.map(function (p) {
          return '<tr>' +
            '<td><img class="thumb" src="' + SO.esc(p.image) + '" alt="" /><span class="name">' + SO.esc(SO.pick(p.name)) + '</span></td>' +
            '<td class="num">' + (p.stock || 0) + '</td>' +
            '<td class="acts"><button class="btn btn--ghost btn--sm" data-action="edit-product" data-id="' + p.id + '">' + SO.t('edit') + '</button></td>' +
          '</tr>';
        }).join('')
      : '<tr><td colspan="3">' + emptyState(SO.t('all_good'), '') + '</td></tr>';

    return '<div class="stats">' +
        '<div class="stat"><small>' + SO.t('stat_sales') + '</small><b>' + SO.money(stats.revenue) + '</b><span>' + SO.t('stat_orders') + '</span></div>' +
        '<div class="stat"><small>' + SO.t('stat_orders') + '</small><b>' + stats.count + '</b><span>' + SO.t('stat_pending') + ': ' + stats.pending + '</span></div>' +
        '<div class="stat"><small>' + SO.t('stat_products') + '</small><b>' + stats.products + '</b><span>' + SO.t('d_products') + '</span></div>' +
        '<div class="stat"><small>' + SO.t('stat_pending') + '</small><b>' + stats.pending + '</b><span>' + SO.t('new_order') + '</span></div>' +
      '</div>' +
      '<div class="panel">' +
        '<div class="panel-head"><h2>' + SO.t('recent_orders') + '</h2>' +
          '<a class="btn btn--ghost btn--sm" href="#/admin/orders">' + SO.t('view_all') + '</a></div>' +
        '<div class="panel-body panel-body--flush"><div class="tbl-wrap"><table class="tbl">' +
          '<thead><tr><th>' + SO.t('tbl_ref') + '</th><th>' + SO.t('tbl_client') + '</th><th>' + SO.t('tbl_items') + '</th><th>' + SO.t('tbl_total') + '</th><th>' + SO.t('tbl_status') + '</th><th></th></tr></thead>' +
          '<tbody>' + rows + '</tbody>' +
        '</table></div></div>' +
      '</div>' +
      '<div class="panel">' +
        '<div class="panel-head"><h2>' + SO.t('low_stock') + '</h2>' +
          '<a class="btn btn--ghost btn--sm" href="#/admin/products">' + SO.t('d_products') + '</a></div>' +
        '<div class="panel-body panel-body--flush"><div class="tbl-wrap"><table class="tbl">' +
          '<thead><tr><th>' + SO.t('tbl_product') + '</th><th>' + SO.t('tbl_stock') + '</th><th></th></tr></thead>' +
          '<tbody>' + lowRows + '</tbody>' +
        '</table></div></div>' +
      '</div>';
  }

  /* ------------------------------------------------------------- products */
  function productsView() {
    var products = SO.state.products;
    var rows = products.length
      ? products.map(function (p) {
          var soldOut = (p.stock || 0) <= 0;
          return '<tr data-row="' + SO.esc((SO.pick(p.name) + ' ' + p.category).toLowerCase()) + '">' +
            '<td><div style="display:flex;gap:10px;align-items:center">' +
              '<img class="thumb" src="' + SO.esc(p.image) + '" alt="" />' +
              '<div><span class="name">' + SO.esc(SO.pick(p.name)) + '</span>' +
              '<span class="muted">' + SO.esc(SO.pick(p.name.ar ? p.name.fr || '' : '')) + '</span></div>' +
            '</div></td>' +
            '<td>' + SO.esc(SO.catLabel(p.category)) + '</td>' +
            '<td class="num"><b>' + SO.money(p.price) + '</b>' +
              (Number(p.oldPrice) > Number(p.price) ? '<span class="muted" style="text-decoration:line-through">' + SO.money(p.oldPrice) + '</span>' : '') +
            '</td>' +
            '<td class="num">' + (soldOut ? '<span class="pill pill--cancelled">0</span>' : p.stock) + '</td>' +
            '<td>' + (p.active === false ? '<span class="pill pill--off">' + SO.t('off') + '</span>' : '<span class="pill pill--on">' + SO.t('on') + '</span>') + '</td>' +
            '<td class="acts">' +
              '<button class="btn btn--ghost btn--sm" data-action="edit-product" data-id="' + p.id + '">' + SO.t('edit') + '</button>' +
              '<button class="btn btn--ghost btn--sm" data-action="duplicate-product" data-id="' + p.id + '" title="' + SO.t('duplicate') + '">⧉</button>' +
              '<button class="btn btn--danger btn--sm" data-action="delete-product" data-id="' + p.id + '">' + SO.t('delete') + '</button>' +
            '</td>' +
          '</tr>';
        }).join('')
      : '<tr><td colspan="6">' + emptyState(SO.t('no_products'), SO.t('no_products_sub')) + '</td></tr>';

    return '<div class="dash-toolbar">' +
        '<div class="grow"><input type="search" id="pa-search" placeholder="' + SO.t('search_products') + '" /></div>' +
        '<a class="btn btn--ghost" href="#/" target="_blank" rel="noopener">' + SO.t('view_store') + '</a>' +
        '<button class="btn" data-action="new-product">' + ICO.plus + ' ' + SO.t('new_product') + '</button>' +
      '</div>' +
      '<div class="panel"><div class="panel-body panel-body--flush"><div class="tbl-wrap"><table class="tbl">' +
        '<thead><tr>' +
          '<th>' + SO.t('tbl_product') + '</th><th>' + SO.t('tbl_category') + '</th><th>' + SO.t('tbl_price') + '</th>' +
          '<th>' + SO.t('tbl_stock') + '</th><th>' + SO.t('tbl_status') + '</th><th></th>' +
        '</tr></thead>' +
        '<tbody id="pa-rows">' + rows + '</tbody>' +
      '</table></div></div></div>';
  }

  function bindProducts() {
    var search = document.getElementById('pa-search');
    if (!search) return;
    search.addEventListener('input', function () {
      var needle = search.value.trim().toLowerCase();
      var rows = document.querySelectorAll('#pa-rows tr[data-row]');
      Array.prototype.forEach.call(rows, function (row) {
        row.hidden = needle && row.getAttribute('data-row').indexOf(needle) === -1;
      });
    });
  }

  /* --------------------------------------------------------------- orders */
  function ordersView() {
    var orders = SO.orders.all();
    var rows = orders.length
      ? orders.map(function (o) {
          var options = SO.statuses.map(function (s) {
            return '<option value="' + s + '"' + (o.status === s ? ' selected' : '') + '>' + SO.t(s) + '</option>';
          }).join('');
          return '<tr>' +
            '<td><b class="num">' + SO.esc(o.ref) + '</b><span class="muted">' + ymd(o.createdAt) + '</span></td>' +
            '<td>' + SO.esc(o.customer.name) + '<span class="muted">' + SO.esc(o.customer.phone) + '</span></td>' +
            '<td>' + SO.esc(o.customer.city || '—') + '</td>' +
            '<td class="num">' + o.items.length + '</td>' +
            '<td class="num"><b>' + SO.money(o.total) + '</b></td>' +
            '<td><select class="select" data-order-status="' + o.id + '" style="padding:6px 10px;font-size:13px">' + options + '</select></td>' +
            '<td class="acts">' +
              '<button class="btn btn--ghost btn--sm" data-action="view-order" data-id="' + o.id + '">' + SO.t('order_details') + '</button>' +
              '<button class="btn btn--danger btn--sm" data-action="delete-order" data-id="' + o.id + '">' + SO.t('delete') + '</button>' +
            '</td>' +
          '</tr>';
        }).join('')
      : '<tr><td colspan="7">' + emptyState(SO.t('no_orders'), SO.t('no_orders_sub')) + '</td></tr>';

    return '<div class="panel"><div class="panel-body panel-body--flush"><div class="tbl-wrap"><table class="tbl">' +
      '<thead><tr>' +
        '<th>' + SO.t('tbl_ref') + '</th><th>' + SO.t('tbl_client') + '</th><th>' + SO.t('f_city') + '</th>' +
        '<th>' + SO.t('tbl_items') + '</th><th>' + SO.t('tbl_total') + '</th><th>' + SO.t('tbl_status') + '</th><th></th>' +
      '</tr></thead>' +
      '<tbody>' + rows + '</tbody>' +
    '</table></div></div></div>';
  }

  function bindOrders() {
    var selects = document.querySelectorAll('[data-order-status]');
    Array.prototype.forEach.call(selects, function (select) {
      select.addEventListener('change', function () {
        SO.orders.setStatus(select.getAttribute('data-order-status'), select.value);
        SO.toast(SO.t('saved'), 'ok');
      });
    });
  }

  /* ------------------------------------------------------------- settings */
  function biField(label, name, value, textarea) {
    var v = value || { ar: '', fr: '' };
    var ar = typeof v === 'string' ? v : v.ar || '';
    var fr = typeof v === 'string' ? v : v.fr || '';
    return '<div class="field full"><label>' + label + '</label>' +
      '<div class="form-grid">' +
        '<div class="field"><input name="' + name + '_ar" value="' + SO.esc(ar) + '" placeholder="العربية" dir="rtl" /></div>' +
        '<div class="field"><input name="' + name + '_fr" value="' + SO.esc(fr) + '" placeholder="Français" dir="ltr" /></div>' +
      '</div>' +
      (textarea ? '<small>' + (SO.lang === 'ar' ? 'استعمل سطر جديد باش تقسم العنوان' : 'Utilisez un retour à la ligne pour le titre') + '</small>' : '') +
    '</div>';
  }

  function settingsView() {
    var s = SO.state.settings;
    return '<form id="settings-form">' +
      '<div class="panel"><div class="panel-body">' +
        '<div class="settings-section">' +
          '<h3>' + SO.t('s_identity') + '</h3>' +
          '<div class="form-grid">' +
            '<div class="field"><label for="st-name">' + SO.t('f_store_name') + '</label>' +
              '<input id="st-name" name="storeName" value="' + SO.esc(s.storeName) + '" /></div>' +
            '<div class="field"><label for="st-currency">' + SO.t('f_currency') + '</label>' +
              '<div class="form-grid"><div class="field"><input id="st-currency" name="sym_ar" value="' + SO.esc(s.sym && s.sym.ar || '') + '" placeholder="د.م." /></div>' +
              '<div class="field"><input name="sym_fr" value="' + SO.esc(s.sym && s.sym.fr || '') + '" placeholder="DH" dir="ltr" /></div></div></div>' +
            biField(SO.t('f_tagline'), 'tagline', s.tagline) +
            biField(SO.t('f_address'), 'address', s.address) +
            '<div class="field"><label for="st-accent">' + SO.t('f_accent') + '</label>' +
              '<input id="st-accent" name="accent" type="color" value="' + SO.esc(s.accent || '#ff4d1f') + '" style="padding:4px;height:44px" /></div>' +
            '<div class="field"><label for="st-announce">' + SO.t('f_announce') + '</label>' +
              '<input id="st-announce" name="announce_ar" value="' + SO.esc(s.announcement && s.announcement.ar || '') + '" placeholder="العربية" dir="rtl" /></div>' +
            '<div class="field"><label>&nbsp;</label>' +
              '<input name="announce_fr" value="' + SO.esc(s.announcement && s.announcement.fr || '') + '" placeholder="Français" dir="ltr" /></div>' +
          '</div>' +
        '</div>' +

        '<div class="settings-section">' +
          '<h3>' + SO.t('s_contact') + '</h3>' +
          '<div class="form-grid">' +
            '<div class="field"><label for="st-wa">' + SO.t('f_whatsapp') + '</label>' +
              '<input id="st-wa" name="whatsapp" value="' + SO.esc(s.whatsapp) + '" dir="ltr" placeholder="212600000000" /></div>' +
            '<div class="field"><label for="st-phone">' + SO.t('f_phone') + '</label>' +
              '<input id="st-phone" name="phone" value="' + SO.esc(s.phone) + '" dir="ltr" /></div>' +
            '<div class="field"><label for="st-ig">' + SO.t('f_instagram') + '</label>' +
              '<input id="st-ig" name="instagram" value="' + SO.esc(s.instagram) + '" dir="ltr" placeholder="stor.one" /></div>' +
            '<div class="field"><label for="st-email">' + SO.t('email') + '</label>' +
              '<input id="st-email" name="email" value="' + SO.esc(s.email) + '" dir="ltr" /></div>' +
          '</div>' +
        '</div>' +

        '<div class="settings-section">' +
          '<h3>' + SO.t('s_shipping') + '</h3>' +
          '<div class="form-grid">' +
            '<div class="field"><label for="st-ship">' + SO.t('f_shipping') + '</label>' +
              '<input id="st-ship" name="shipping" type="number" min="0" step="1" value="' + (s.shipping || 0) + '" /></div>' +
            '<div class="field"><label for="st-free">' + SO.t('f_free_from') + '</label>' +
              '<input id="st-free" name="freeFrom" type="number" min="0" step="1" value="' + (s.freeFrom || 0) + '" /></div>' +
          '</div>' +
        '</div>' +

        '<div class="settings-section">' +
          '<h3>' + SO.t('s_home') + '</h3>' +
          '<div class="form-grid">' +
            '<div class="field full"><label for="st-hero-img">' + SO.t('f_image') + '</label>' +
              '<input id="st-hero-img" name="heroImage" value="' + SO.esc(s.heroImage) + '" dir="ltr" /></div>' +
            biField(SO.t('f_hero_badge'), 'badge', s.heroBadge) +
            biField(SO.t('f_hero_title'), 'heroTitle', s.heroTitle, true) +
            biField(SO.t('f_hero_text'), 'heroText', s.heroText) +
          '</div>' +
        '</div>' +
      '</div></div>' +

      '<div class="panel"><div class="panel-body">' +
        '<div class="settings-section">' +
          '<h3>' + SO.t('s_data') + '</h3>' +
          '<p class="note" style="margin-bottom:14px">' + SO.t('data_note') + '</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
            '<button type="button" class="btn btn--ghost" data-action="export-data">' + SO.t('export_json') + '</button>' +
            '<button type="button" class="btn btn--ghost" data-action="import-data">' + SO.t('import_json') + '</button>' +
            '<button type="button" class="btn btn--danger" data-action="reset-data">' + SO.t('reset_demo') + '</button>' +
            '<input type="file" id="import-file" accept="application/json,.json" hidden />' +
          '</div>' +
        '</div>' +
      '</div></div>' +

      '<div style="display:flex;gap:10px;justify-content:flex-end;padding-bottom:20px">' +
        '<a class="btn btn--ghost" href="#/">' + SO.t('cancel') + '</a>' +
        '<button class="btn" type="submit">' + SO.t('save') + '</button>' +
      '</div>' +
    '</form>';
  }

  function bindSettings() {
    var form = document.getElementById('settings-form');
    if (!form) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var s = SO.state.settings;
      s.storeName = form.storeName.value.trim() || 'STOR ONE';
      s.sym = { ar: form.sym_ar.value.trim() || 'د.م.', fr: form.sym_fr.value.trim() || 'DH' };
      s.tagline = { ar: form.tagline_ar.value.trim(), fr: form.tagline_fr.value.trim() };
      s.address = { ar: form.address_ar.value.trim(), fr: form.address_fr.value.trim() };
      s.accent = form.accent.value;
      s.announcement = { ar: form.announce_ar.value.trim(), fr: form.announce_fr.value.trim() };
      s.whatsapp = form.whatsapp.value.replace(/[^\d]/g, '');
      s.phone = form.phone.value.trim();
      s.instagram = form.instagram.value.trim().replace(/^@/, '');
      s.email = form.email.value.trim();
      s.shipping = Number(form.shipping.value) || 0;
      s.freeFrom = Number(form.freeFrom.value) || 0;
      s.heroImage = form.heroImage.value.trim() || 'assets/img/hero.jpg';
      s.heroBadge = { ar: form.badge_ar.value.trim(), fr: form.badge_fr.value.trim() };
      s.heroTitle = { ar: form.heroTitle_ar.value, fr: form.heroTitle_fr.value };
      s.heroText = { ar: form.heroText_ar.value, fr: form.heroText_fr.value };
      SO.save('settings');
      SO.applyLang(SO.lang);
      SO.toast(SO.t('saved'), 'ok');
      SO.render();
    });
  }

  /* ------------------------------------------------------- product editor */
  var formState = { id: null, image: '', sizes: [], colors: [] };

  function swatchListHtml() {
    if (!formState.colors.length) {
      return '<span class="note">' + (SO.lang === 'ar' ? 'ما كاين حتى لون' : 'Aucune couleur') + '</span>';
    }
    return formState.colors.map(function (hex) {
      return '<span style="display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:999px;padding:3px 8px 3px 4px;background:var(--paper)">' +
        '<i style="width:20px;height:20px;border-radius:999px;background:' + SO.esc(hex) + ';border:1px solid var(--line);display:inline-block"></i>' +
        '<button type="button" class="link-btn" data-action="pf-color-remove" data-color="' + SO.esc(hex) + '" style="text-decoration:none">×</button>' +
      '</span>';
    }).join('');
  }

  function productFormHtml(p) {
    var isEdit = !!p;
    var name = p ? p.name : { ar: '', fr: '' };
    return '<form id="product-form" novalidate>' +
      '<div class="form-grid">' +
        '<div class="field full"><label>' + SO.t('f_image') + '</label>' +
          '<div class="img-drop">' +
            '<img id="pf-preview" src="' + SO.esc(formState.image || 'assets/img/hoodie.jpg') + '" alt="" />' +
            '<div class="col">' +
              '<input type="file" id="pf-file" accept="image/*" />' +
              '<input name="imageUrl" id="pf-url" value="' + SO.esc(formState.image && formState.image.indexOf('data:') === 0 ? '' : formState.image) + '" placeholder="' + SO.t('f_or_url') + '" dir="ltr" />' +
              '<small>' + (SO.lang === 'ar' ? 'الصورة كتتصغّر أوتوماتيكياً باش ما تعمّرش الذاكرة' : 'L’image est compressée automatiquement') + '</small>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="field"><label for="pf-name-ar">' + SO.t('f_name_ar') + '</label>' +
          '<input id="pf-name-ar" name="name_ar" value="' + SO.esc(name.ar || '') + '" dir="rtl" /></div>' +
        '<div class="field"><label for="pf-name-fr">' + SO.t('f_name_fr') + '</label>' +
          '<input id="pf-name-fr" name="name_fr" value="' + SO.esc(name.fr || '') + '" dir="ltr" /></div>' +
        '<div class="field"><label for="pf-cat">' + SO.t('tbl_category') + '</label>' +
          '<select id="pf-cat" name="category">' +
            ['men', 'women', 'accessories'].map(function (c) {
              return '<option value="' + c + '"' + (p && p.category === c ? ' selected' : '') + '>' + SO.t('cat_' + c) + '</option>';
            }).join('') +
          '</select></div>' +
        '<div class="field"><label for="pf-stock">' + SO.t('f_stock') + '</label>' +
          '<input id="pf-stock" name="stock" type="number" min="0" step="1" value="' + (p ? p.stock : 10) + '" /></div>' +
        '<div class="field"><label for="pf-price">' + SO.t('f_price') + ' (' + SO.sym() + ')</label>' +
          '<input id="pf-price" name="price" type="number" min="0" step="1" value="' + (p ? p.price : '') + '" /></div>' +
        '<div class="field"><label for="pf-old">' + SO.t('f_old_price') + '</label>' +
          '<input id="pf-old" name="oldPrice" type="number" min="0" step="1" value="' + (p && p.oldPrice ? p.oldPrice : '') + '" /></div>' +
        '<div class="field full"><label for="pf-sizes">' + SO.t('f_sizes') + '</label>' +
          '<input id="pf-sizes" name="sizes" value="' + SO.esc((p && p.sizes || []).join(', ')) + '" placeholder="S, M, L, XL" dir="ltr" />' +
          '<small>' + (SO.lang === 'ar' ? 'فرّق بين المقاسات بفاصلة' : 'Séparez les tailles par une virgule') + '</small></div>' +
        '<div class="field full"><label>' + SO.t('f_colors') + '</label>' +
          '<div id="pf-colors" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px">' + swatchListHtml() + '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
            PALETTE.map(function (hex) {
              return '<button type="button" class="swatch-btn" data-action="pf-color-add" data-color="' + hex + '" style="background:' + hex + '" title="' + hex + '"></button>';
            }).join('') +
            '<input type="color" id="pf-color-custom" value="#c9c2b4" style="width:40px;height:34px;border:1px solid var(--line);border-radius:8px;background:#fff;padding:2px" />' +
            '<button type="button" class="btn btn--ghost btn--sm" data-action="pf-color-add" data-color="custom">+ ' + SO.t('color') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="field"><label for="pf-desc-ar">' + SO.t('f_desc_ar') + '</label>' +
          '<textarea id="pf-desc-ar" name="desc_ar" dir="rtl">' + SO.esc(p ? (p.desc && p.desc.ar) || '' : '') + '</textarea></div>' +
        '<div class="field"><label for="pf-desc-fr">' + SO.t('f_desc_fr') + '</label>' +
          '<textarea id="pf-desc-fr" name="desc_fr" dir="ltr">' + SO.esc(p ? (p.desc && p.desc.fr) || '' : '') + '</textarea></div>' +
        '<div class="field"><label class="check"><input type="checkbox" name="featured"' + (p && p.featured ? ' checked' : '') + ' />' + SO.t('f_featured') + '</label>' +
          '<label class="check"><input type="checkbox" name="active"' + (!p || p.active !== false ? ' checked' : '') + ' />' + SO.t('f_active') + '</label></div>' +
      '</div>' +
      '<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:22px">' +
        '<button type="button" class="btn btn--ghost" data-action="close-overlay">' + SO.t('cancel') + '</button>' +
        '<button type="submit" class="btn">' + (isEdit ? SO.t('save') : SO.t('add_product')) + '</button>' +
      '</div>' +
    '</form>';
  }

  D.openProductForm = function (id) {
    var product = id ? SO.products.byId(id) : null;
    formState = {
      id: product ? product.id : null,
      image: product ? product.image : 'assets/img/hoodie.jpg',
      sizes: product ? (product.sizes || []).slice() : ['S', 'M', 'L', 'XL'],
      colors: product ? (product.colors || []).slice() : ['#111111']
    };

    var root = document.getElementById('overlay-root');
    root.innerHTML = '<div class="scrim" data-action="close-overlay"></div>' +
      '<div class="modal-wrap"><div class="modal modal--lg" role="dialog" aria-modal="true">' +
        '<div class="modal-head">' +
          '<div><h3>' + (product ? SO.t('edit_product') : SO.t('new_product')) + '</h3>' +
          '<p class="note">' + (SO.lang === 'ar' ? 'عمّر المعلومات وزيد الصورة، وكلشي كيبان فالمتجر دغيا' : 'Renseignez les informations et l’image, tout apparaît aussitôt en boutique') + '</p></div>' +
          '<button type="button" class="modal-close" data-action="close-overlay" aria-label="' + SO.t('close') + '">×</button>' +
        '</div>' +
        productFormHtml(product) +
      '</div></div>';
    document.body.classList.add('no-scroll');

    var form = document.getElementById('product-form');

    var fileInput = document.getElementById('pf-file');
    fileInput.addEventListener('change', function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) return;
      SO.compressImage(file, 900, 0.82).then(function (dataUrl) {
        formState.image = dataUrl;
        document.getElementById('pf-preview').src = dataUrl;
        document.getElementById('pf-url').value = '';
      }).catch(function () {
        SO.toast(SO.lang === 'ar' ? 'ما قدرناش نقراو الصورة' : 'Image illisible', 'bad');
      });
    });

    var urlInput = document.getElementById('pf-url');
    urlInput.addEventListener('change', function () {
      var value = urlInput.value.trim();
      if (!value) return;
      formState.image = value;
      document.getElementById('pf-preview').src = value;
    });

    form.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-action]');
      if (!btn) return;
      var action = btn.getAttribute('data-action');
      if (action === 'pf-color-add') {
        var hex = btn.getAttribute('data-color');
        if (hex === 'custom') hex = document.getElementById('pf-color-custom').value;
        if (formState.colors.indexOf(hex) === -1) formState.colors.push(hex);
        document.getElementById('pf-colors').innerHTML = swatchListHtml();
      } else if (action === 'pf-color-remove') {
        var remove = btn.getAttribute('data-color');
        formState.colors = formState.colors.filter(function (c) { return c !== remove; });
        document.getElementById('pf-colors').innerHTML = swatchListHtml();
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var nameAr = form.name_ar.value.trim();
      var nameFr = form.name_fr.value.trim();
      if (!nameAr && !nameFr) return SO.toast(SO.t('err_name'), 'bad');
      var price = Number(form.price.value);
      if (!price || price <= 0) return SO.toast(SO.t('err_price'), 'bad');

      var sizes = form.sizes.value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      var existing = product || null;
      var payload = {
        id: existing ? existing.id : SO.uid('p'),
        name: { ar: nameAr || nameFr, fr: nameFr || nameAr },
        desc: { ar: form.desc_ar.value.trim(), fr: form.desc_fr.value.trim() },
        category: form.category.value,
        price: price,
        oldPrice: Number(form.oldPrice.value) || 0,
        image: formState.image || 'assets/img/tee.jpg',
        sizes: sizes,
        colors: formState.colors.slice(),
        stock: Math.max(0, parseInt(form.stock.value, 10) || 0),
        featured: form.featured.checked,
        active: form.active.checked,
        createdAt: existing ? existing.createdAt : Date.now()
      };

      SO.products.upsert(payload);
      SO.storefront.closeOverlay();
      SO.toast(SO.t('saved'), 'ok');
      SO.render();
    });
  };

  /* --------------------------------------------------------- order detail */
  D.openOrder = function (id) {
    var order = SO.orders.byId(id);
    if (!order) return;
    var root = document.getElementById('overlay-root');

    var items = order.items.map(function (item) {
      var name = SO.pick(item.name);
      var opts = [item.size, item.color].filter(Boolean).join(' · ');
      return '<div class="cart-item">' +
        '<img src="' + SO.esc(item.image) + '" alt="" />' +
        '<div><h4>' + SO.esc(name) + '</h4>' +
          (opts ? '<div class="meta">' + SO.esc(opts) + '</div>' : '') +
          '<div class="meta">×' + item.qty + '</div></div>' +
        '<div><b class="num">' + SO.money(item.price * item.qty) + '</b></div>' +
      '</div>';
    }).join('');

    var options = SO.statuses.map(function (s) {
      return '<option value="' + s + '"' + (order.status === s ? ' selected' : '') + '>' + SO.t(s) + '</option>';
    }).join('');

    root.innerHTML = '<div class="scrim" data-action="close-overlay"></div>' +
      '<div class="modal-wrap"><div class="modal" role="dialog" aria-modal="true">' +
        '<div class="modal-head"><div><h3>' + SO.esc(order.ref) + '</h3>' +
          '<p class="note">' + SO.dateTime(order.createdAt) + '</p></div>' +
          '<button class="modal-close" data-action="close-overlay">×</button></div>' +
        '<div class="note-box" style="margin-bottom:16px">' +
          '<b>' + SO.t('customer') + '</b>' +
          SO.esc(order.customer.name) + ' · <span dir="ltr">' + SO.esc(order.customer.phone) + '</span><br />' +
          SO.esc(order.customer.city) + (order.customer.address ? ' — ' + SO.esc(order.customer.address) : '') +
          (order.customer.email ? '<br /><span dir="ltr">' + SO.esc(order.customer.email) + '</span>' : '') +
          (order.customer.note ? '<br /><i>' + SO.esc(order.customer.note) + '</i>' : '') +
        '</div>' +
        '<div style="border-block:1px solid var(--line);margin-bottom:14px">' + items + '</div>' +
        '<div class="totals">' +
          '<div><span>' + SO.t('subtotal') + '</span><b>' + SO.money(order.subtotal) + '</b></div>' +
          '<div><span>' + SO.t('shipping') + '</span><b>' + SO.money(order.shipping) + '</b></div>' +
          '<div class="grand"><span>' + SO.t('total') + '</span><b>' + SO.money(order.total) + '</b></div>' +
        '</div>' +
        '<div class="field" style="margin:16px 0"><label>' + SO.t('change_status') + '</label>' +
          '<select id="order-status" data-order-id="' + order.id + '">' + options + '</select></div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
          '<a class="btn btn--accent" href="' + SO.waLink(SO.orderText(order)) + '" target="_blank" rel="noopener">' + ICO.wa + ' WhatsApp</a>' +
          '<button class="btn btn--ghost" data-action="close-overlay">' + SO.t('close') + '</button>' +
        '</div>' +
      '</div></div>';
    document.body.classList.add('no-scroll');

    var select = document.getElementById('order-status');
    select.addEventListener('change', function () {
      SO.orders.setStatus(order.id, select.value);
      SO.toast(SO.t('saved'), 'ok');
    });
  };

  /* --------------------------------------------------------- client views */
  function clientOrdersView() {
    var session = SO.auth.current();
    var user = SO.auth.find(session.email) || session;
    var orders = SO.orders.forUser(user);

    var rows = orders.length
      ? orders.map(function (o) {
          return '<tr>' +
            '<td><b class="num">' + SO.esc(o.ref) + '</b><span class="muted">' + SO.date(o.createdAt) + '</span></td>' +
            '<td>' + o.items.map(function (i) { return SO.esc(SO.pick(i.name)); }).join(' · ') + '</td>' +
            '<td class="num">' + o.items.length + '</td>' +
            '<td class="num"><b>' + SO.money(o.total) + '</b></td>' +
            '<td>' + statusPill(o.status) + '</td>' +
            '<td class="acts"><button class="btn btn--ghost btn--sm" data-action="view-order" data-id="' + o.id + '">' + SO.t('order_details') + '</button></td>' +
          '</tr>';
        }).join('')
      : '<tr><td colspan="6">' + emptyState(SO.t('c_empty'), SO.t('c_empty_sub'),
          '<div style="margin-top:16px"><a class="btn" href="#/shop">' + SO.t('nav_shop') + '</a></div>') + '</td></tr>';

    return '<div class="panel"><div class="panel-head"><h2>' + SO.t('d_myorders') + '</h2>' +
        '<a class="btn btn--ghost btn--sm" href="#/shop">' + SO.t('nav_shop') + '</a></div>' +
      '<div class="panel-body panel-body--flush"><div class="tbl-wrap"><table class="tbl">' +
        '<thead><tr><th>' + SO.t('tbl_ref') + '</th><th>' + SO.t('items') + '</th><th>' + SO.t('tbl_items') + '</th>' +
        '<th>' + SO.t('tbl_total') + '</th><th>' + SO.t('tbl_status') + '</th><th></th></tr></thead>' +
        '<tbody>' + rows + '</tbody>' +
      '</table></div></div></div>';
  }

  function clientProfileView() {
    var session = SO.auth.current();
    var user = SO.auth.find(session.email) || {};
    return '<form id="profile-form"><div class="panel"><div class="panel-body">' +
      '<div class="form-grid">' +
        '<div class="field"><label for="pr-name">' + SO.t('f_name') + '</label>' +
          '<input id="pr-name" name="name" value="' + SO.esc(user.name || '') + '" /></div>' +
        '<div class="field"><label for="pr-email">' + SO.t('email') + '</label>' +
          '<input id="pr-email" name="email" value="' + SO.esc(user.email || '') + '" disabled style="direction:ltr" /></div>' +
        '<div class="field"><label for="pr-phone">' + SO.t('f_phone') + '</label>' +
          '<input id="pr-phone" name="phone" value="' + SO.esc(user.phone || '') + '" inputmode="tel" /></div>' +
        '<div class="field"><label for="pr-city">' + SO.t('f_city') + '</label>' +
          '<input id="pr-city" name="city" value="' + SO.esc(user.city || '') + '" /></div>' +
        '<div class="field full"><label for="pr-address">' + SO.t('f_address') + '</label>' +
          '<input id="pr-address" name="address" value="' + SO.esc(user.address || '') + '" /></div>' +
      '</div>' +
      '<div style="display:flex;justify-content:flex-end;margin-top:18px">' +
        '<button class="btn" type="submit">' + SO.t('save') + '</button>' +
      '</div>' +
    '</div></div></form>' +
    '<div class="note-box"><b>' + SO.t('ftr_help') + '</b>' +
      '<a href="' + SO.waLink('') + '" target="_blank" rel="noopener">' + SO.t('c_need_help') + '</a></div>';
  }

  function bindProfile() {
    var form = document.getElementById('profile-form');
    if (!form) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var session = SO.auth.current();
      SO.state.users.forEach(function (u) {
        if (u.email.toLowerCase() === session.email.toLowerCase()) {
          u.name = form.name.value.trim() || u.name;
          u.phone = form.phone.value.trim();
          u.city = form.city.value.trim();
          u.address = form.address.value.trim();
        }
      });
      SO.state.session = {
        name: form.name.value.trim() || session.name,
        email: session.email,
        role: session.role,
        phone: form.phone.value.trim()
      };
      SO.save('users');
      SO.save('session');
      SO.toast(SO.t('c_saved'), 'ok');
      SO.render();
    });
  }

  /* ---------------------------------------------------------------- users */
  function usersView() {
    var session = SO.auth.current();
    var users = SO.state.users.slice().sort(function (a, b) { return (a.createdAt || 0) - (b.createdAt || 0); });

    var rows = users.map(function (u) {
      var pill = u.role === 'owner' ? 'pill--confirmed' : (u.role === 'admin' ? 'pill--shipped' : '');
      var isSelf = session && session.email.toLowerCase() === u.email.toLowerCase();
      var orders = u.role === 'client' ? SO.orders.forUser(u).length : '—';
      return '<tr data-row="' + SO.esc((u.name + ' ' + u.email + ' ' + u.role).toLowerCase()) + '">' +
        '<td><span class="name">' + SO.esc(u.name) + (isSelf ? ' <span class="muted">(' + SO.t('you') + ')</span>' : '') + '</span>' +
          '<span class="muted" dir="ltr">' + SO.esc(u.email) + '</span></td>' +
        '<td><span class="pill ' + pill + '">' + SO.t('role_' + u.role) + '</span></td>' +
        '<td dir="ltr">' + SO.esc(u.phone || '—') + '</td>' +
        '<td class="num">' + orders + '</td>' +
        '<td class="acts">' +
          '<button class="btn btn--ghost btn--sm" data-action="edit-user" data-email="' + SO.esc(u.email) + '">' + SO.t('edit') + '</button>' +
          '<button class="btn btn--danger btn--sm" data-action="delete-user" data-email="' + SO.esc(u.email) + '">' + SO.t('delete') + '</button>' +
        '</td>' +
      '</tr>';
    }).join('');

    return '<div class="dash-toolbar">' +
        '<div class="grow"><input type="search" id="us-search" placeholder="' + SO.t('search_users') + '" /></div>' +
        '<button class="btn" data-action="new-user">' + ICO.plus + ' ' + SO.t('new_user') + '</button>' +
      '</div>' +
      '<div class="panel"><div class="panel-body panel-body--flush"><div class="tbl-wrap"><table class="tbl">' +
        '<thead><tr><th>' + SO.t('tbl_user') + '</th><th>' + SO.t('f_role') + '</th><th>' + SO.t('f_phone') + '</th>' +
          '<th>' + SO.t('d_orders') + '</th><th></th></tr></thead>' +
        '<tbody id="us-rows">' + (rows || '<tr><td colspan="5">' + emptyState(SO.t('no_users'), SO.t('no_users_sub')) + '</td></tr>') + '</tbody>' +
      '</table></div></div></div>' +
      '<div class="note-box"><b>' + SO.t('role_owner') + ' · ' + SO.t('role_admin') + ' · ' + SO.t('role_client') + '</b>' +
        (SO.lang === 'ar'
          ? 'صاحب المتجر كيتحكم فكلشي (المنتجات، الطلبات، الحسابات، الإعدادات). الأدمين كيتحكم فالمنتجات والطلبات فقط. الكليان كيشوف غير طلباتو.'
          : 'Le propriétaire gère tout (produits, commandes, comptes, paramètres). L’admin gère les produits et commandes. Le client voit ses commandes.') +
      '</div>';
  }

  function bindUsers() {
    var search = document.getElementById('us-search');
    if (!search) return;
    search.addEventListener('input', function () {
      var needle = search.value.trim().toLowerCase();
      var rows = document.querySelectorAll('#us-rows tr[data-row]');
      Array.prototype.forEach.call(rows, function (row) {
        row.hidden = needle && row.getAttribute('data-row').indexOf(needle) === -1;
      });
    });
  }

  D.openUserForm = function (email) {
    var existing = email ? SO.auth.find(email) : null;
    var isEdit = !!existing;
    var session = SO.auth.current();
    var roles = ['owner', 'admin', 'client'].map(function (r) {
      return '<option value="' + r + '"' + (existing && existing.role === r ? ' selected' : (r === 'client' && !existing ? ' selected' : '')) + '>' + SO.t('role_' + r) + '</option>';
    }).join('');

    var root = document.getElementById('overlay-root');
    root.innerHTML = '<div class="scrim" data-action="close-overlay"></div>' +
      '<div class="modal-wrap"><div class="modal" role="dialog" aria-modal="true">' +
        '<div class="modal-head"><div><h3>' + (isEdit ? SO.t('edit_user') : SO.t('new_user')) + '</h3>' +
          '<p class="note">' + (SO.lang === 'ar' ? 'الصلاحيات كتبدّل حسب الدور' : 'Les permissions dépendent du rôle') + '</p></div>' +
          '<button class="modal-close" data-action="close-overlay">×</button></div>' +
        '<form id="user-form" novalidate>' +
          '<div class="form-grid">' +
            '<div class="field"><label for="uf-name">' + SO.t('f_name') + '</label>' +
              '<input id="uf-name" name="name" value="' + SO.esc(existing ? existing.name : '') + '" /></div>' +
            '<div class="field"><label for="uf-email">' + SO.t('email') + '</label>' +
              '<input id="uf-email" name="email" type="email" dir="ltr" value="' + SO.esc(existing ? existing.email : '') + '"' + (isEdit ? ' disabled' : '') + ' /></div>' +
            '<div class="field"><label for="uf-phone">' + SO.t('f_phone') + '</label>' +
              '<input id="uf-phone" name="phone" dir="ltr" value="' + SO.esc(existing ? existing.phone || '' : '') + '" /></div>' +
            '<div class="field"><label for="uf-role">' + SO.t('f_role') + '</label>' +
              '<select id="uf-role" name="role">' + roles + '</select></div>' +
            '<div class="field full"><label for="uf-pass">' + SO.t('password') + '</label>' +
              '<input id="uf-pass" name="password" type="password" dir="ltr" autocomplete="new-password" placeholder="' + SO.t('pass_keep') + '" /></div>' +
          '</div>' +
          '<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px">' +
            '<button type="button" class="btn btn--ghost" data-action="close-overlay">' + SO.t('cancel') + '</button>' +
            '<button type="submit" class="btn">' + (isEdit ? SO.t('save') : SO.t('register')) + '</button>' +
          '</div>' +
        '</form>' +
      '</div></div>';
    document.body.classList.add('no-scroll');

    var form = document.getElementById('user-form');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = form.name.value.trim();
      var mail = form.email.value.trim();
      var phone = form.phone.value.trim();
      var role = form.role.value;
      var password = form.password.value;

      if (isEdit) {
        if (existing.role === 'owner' && role !== 'owner' && SO.auth.ownerCount() <= 1) {
          return SO.toast(SO.t('err_last_owner'), 'bad');
        }
        if (session && existing.email.toLowerCase() === session.email.toLowerCase() && role !== existing.role) {
          return SO.toast(SO.t('err_self'), 'bad');
        }
        if (password && password.length < 6) return SO.toast(SO.t('err_pass'), 'bad');
        SO.auth.updateUser(existing.email, { name: name, phone: phone, role: role, password: password || undefined });
        SO.storefront.closeOverlay();
        SO.toast(SO.t('acc_updated'), 'ok');
        SO.render();
        return;
      }

      if (!name) return SO.toast(SO.t('err_required'), 'bad');
      var result = SO.auth.createUser({ name: name, email: mail, phone: phone, role: role, password: password });
      if (result.error === 'email') return SO.toast(SO.t('err_email'), 'bad');
      if (result.error === 'exists') return SO.toast(SO.t('err_exists'), 'bad');
      if (result.error === 'pass') return SO.toast(SO.t('err_pass'), 'bad');
      SO.storefront.closeOverlay();
      SO.toast(SO.t('acc_created'), 'ok');
      SO.render();
    });
  };

  /* -------------------------------------------------------------- render */
  D.render = function (route) {
    var session = SO.auth.current();

    if (route.name === 'login' || route.name === 'register') {
      return authView(route.name === 'register' ? 'register' : 'login');
    }

    if (!session) {
      location.hash = '#/login';
      return '<div class="auth"><div class="auth-card"><p>…</p></div></div>';
    }

    if (route.name === 'admin' && session.role === 'client') {
      location.hash = '#/client';
      return '';
    }

    if (route.name === 'client' && session.role !== 'client') {
      location.hash = '#/admin';
      return '';
    }

    var tab = route.tab || (session.role === 'client' ? 'orders' : 'overview');
    var ownerOnly = tab === 'users' || tab === 'settings';

    if (session.role === 'admin' && ownerOnly) {
      SO.toast(SO.t('owner_only'), 'bad');
      location.hash = '#/admin';
      return '';
    }

    if (session.role === 'owner' || session.role === 'admin') {
      if (tab === 'products') {
        return shell(route, SO.t('d_products'), SO.t('stat_products') + ' · ' + SO.state.products.length,
          '<button class="btn" data-action="new-product">' + ICO.plus + ' ' + SO.t('new_product') + '</button>',
          productsView());
      }
      if (tab === 'orders') {
        var stats = SO.orders.stats();
        return shell(route, SO.t('d_orders'), SO.t('stat_orders') + ' · ' + stats.count + ' — ' + SO.t('stat_pending') + ' ' + stats.pending, '', ordersView());
      }
      if (tab === 'users') {
        return shell(route, SO.t('d_users'), SO.t('role_owner') + ' · ' + SO.t('role_admin') + ' · ' + SO.t('role_client'),
          '<button class="btn" data-action="new-user">' + ICO.plus + ' ' + SO.t('new_user') + '</button>',
          usersView());
      }
      if (tab === 'settings') {
        return shell(route, SO.t('settings_title'), SO.t('s_identity') + ' · ' + SO.t('s_contact') + ' · ' + SO.t('s_data'), '', settingsView());
      }
      return shell(route, SO.t('d_overview'), SO.t('stat_sales') + ' · ' + SO.money(SO.orders.stats().revenue),
        '<a class="btn btn--ghost" href="#/" target="_blank" rel="noopener">' + SO.t('view_store') + '</a>' +
        '<button class="btn" data-action="new-product">' + ICO.plus + ' ' + SO.t('new_product') + '</button>',
        overviewView());
    }

    /* client */
    if (tab === 'profile') {
      return shell(route, SO.t('d_profile'), SO.t('c_profile_sub'), '', clientProfileView());
    }
    var mine = SO.orders.forUser(SO.auth.find(session.email) || session);
    return shell(route, SO.t('c_hello') + ', ' + SO.esc(session.name), SO.t('c_orders_sub') + ' · ' + mine.length + ' ' + SO.t('pieces'), '', clientOrdersView());
  };

  D.mount = function (route) {
    if (route.name === 'login' || route.name === 'register') {
      return bindAuth(route.name === 'register' ? 'register' : 'login');
    }
    var tab = route.tab || (SO.auth.isAdmin() ? 'overview' : 'orders');
    if (tab === 'products') bindProducts();
    if (tab === 'orders') bindOrders();
    if (tab === 'users') bindUsers();
    if (tab === 'settings') bindSettings();
    if (tab === 'profile') bindProfile();
  };

  /* ------------------------------------------------------- data utilities */
  D.exportData = function () {
    var payload = {
      store: 'stor_one',
      version: 2,
      exportedAt: new Date().toISOString(),
      settings: SO.state.settings,
      products: SO.state.products,
      orders: SO.state.orders,
      users: SO.state.users
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'stor-one-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  };

  D.importData = function (file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        if (!data || !Array.isArray(data.products)) throw new Error('bad file');
        if (data.settings) SO.state.settings = data.settings;
        SO.state.products = data.products;
        if (Array.isArray(data.orders)) SO.state.orders = data.orders;
        if (Array.isArray(data.users)) SO.state.users = data.users;
        SO.saveAll();
        SO.toast(SO.t('imported'), 'ok');
        SO.render();
      } catch (e) {
        SO.toast(SO.t('import_err'), 'bad');
      }
    };
    reader.readAsText(file);
  };

  D.resetData = function () {
    ['settings', 'products', 'orders', 'users', 'cart', 'session'].forEach(function (key) {
      localStorage.removeItem('storone.v2.' + key);
    });
    location.hash = '#/';
    location.reload();
  };
})();
