/* ==========================================================================
   STOR ONE — app.js
   Hash router, global action handlers, boot.
   ========================================================================== */
(function () {
  'use strict';

  var SO = window.SO;
  var SF = SO.storefront;
  var D = SO.dash;

  /* ---------------------------------------------------------------- router */
  function parseRoute() {
    var raw = (location.hash || '').replace(/^#/, '');
    if (!raw) raw = '/';

    var qi = raw.indexOf('?');
    var path = qi > -1 ? raw.slice(0, qi) : raw;
    var query = {};
    if (qi > -1) {
      raw.slice(qi + 1).split('&').forEach(function (pair) {
        if (!pair) return;
        var bits = pair.split('=');
        query[decodeURIComponent(bits[0])] = decodeURIComponent((bits[1] || '').replace(/\+/g, ' '));
      });
    }

    var parts = path.split('/').filter(Boolean);
    if (!parts.length) return { name: 'home' };
    if (parts[0] === 'shop') {
      return { name: 'shop', cat: query.cat || 'all', q: query.q || '', sort: query.sort || 'new' };
    }
    if (parts[0] === 'p') return { name: 'product', id: parts[1] || '' };
    if (parts[0] === 'login') return { name: 'login' };
    if (parts[0] === 'register') return { name: 'register' };
    if (parts[0] === 'admin') return { name: 'admin', tab: parts[1] || 'overview' };
    if (parts[0] === 'client') return { name: 'client', tab: parts[1] || 'orders' };
    return { name: 'home' };
  }

  function pageTitle(route) {
    var store = SO.state.settings.storeName || 'STOR ONE';
    if (route.name === 'product') {
      var product = SO.products.byId(route.id);
      if (product) return SO.pick(product.name) + ' — ' + store;
      return store;
    }
    if (route.name === 'shop') return SO.t('nav_shop') + ' — ' + store;
    if (route.name === 'admin') return SO.t('nav_dash') + ' — ' + store;
    if (route.name === 'client') return SO.t('d_myorders') + ' — ' + store;
    if (route.name === 'login' || route.name === 'register') return SO.t('login_title') + ' — ' + store;
    return store + ' — ' + SO.pick(SO.state.settings.tagline);
  }

  var lastKey = null;

  SO.render = function () {
    var route = parseRoute();
    var isDash = route.name === 'login' || route.name === 'register' ||
                 route.name === 'admin' || route.name === 'client';
    var site = document.getElementById('site');
    var dash = document.getElementById('dash');
    var view = document.getElementById('view');

    document.title = pageTitle(route);

    if (isDash) {
      site.hidden = true;
      dash.hidden = false;
      dash.innerHTML = D.render(route);
      D.mount(route);
    } else {
      site.hidden = false;
      dash.hidden = true;
      SF.renderAnnounce();
      SF.renderHeader(route);
      SF.renderFooter();

      if (route.name === 'shop') {
        view.innerHTML = SF.viewShop(route);
        SF.bindShop(route);
      } else if (route.name === 'product') {
        view.innerHTML = SF.viewProduct(route.id);
      } else {
        view.innerHTML = SF.viewHome();
      }
      SF.updateCartCount();
    }

    var key = location.hash || '#/';
    if (key !== lastKey) {
      lastKey = key;
      window.scrollTo(0, 0);
    }
  };

  /* ------------------------------------------------------------- actions */
  function duplicateProduct(id) {
    var product = SO.products.byId(id);
    if (!product) return;
    var copy = JSON.parse(JSON.stringify(product));
    copy.id = SO.uid('p');
    copy.createdAt = Date.now();
    copy.name = {
      ar: (product.name.ar || '') + ' (نسخة)',
      fr: (product.name.fr || '') + ' (copie)'
    };
    copy.featured = false;
    SO.products.upsert(copy);
    SO.toast(SO.t('saved'), 'ok');
    SO.render();
  }

  document.addEventListener('click', function (event) {
    var target = event.target;

    var langBtn = target.closest && target.closest('[data-lang]');
    if (langBtn) {
      SO.applyLang(langBtn.getAttribute('data-lang'));
      SO.render();
      return;
    }

    var el = target.closest && target.closest('[data-action]');
    if (!el) return;

    var action = el.getAttribute('data-action');
    var id = el.getAttribute('data-id');
    var key = el.getAttribute('data-key');

    switch (action) {
      case 'open-cart':
        SF.openCart();
        break;

      case 'close-overlay':
        SF.closeOverlay();
        break;

      case 'cart-qty': {
        var line = null;
        SO.state.cart.forEach(function (item) { if (item.key === key) line = item; });
        if (line) {
          var next = line.qty + Number(el.getAttribute('data-delta'));
          SO.cart.setQty(key, next);
          SF.refreshCart();
        }
        break;
      }

      case 'cart-remove':
        SO.cart.remove(key);
        SF.refreshCart();
        break;

      case 'checkout':
        SF.openCheckout();
        break;

      case 'quick-add':
        SF.quickAdd(id);
        break;

      case 'pdp-size':
        SF.selectSize(el.getAttribute('data-size'));
        break;

      case 'pdp-color':
        SF.selectColor(el.getAttribute('data-color'));
        break;

      case 'pdp-qty':
        SF.changeQty(Number(el.getAttribute('data-delta')) || 0);
        break;

      case 'pdp-add':
        SF.addCurrent();
        break;

      case 'fill-demo': {
        var form = document.getElementById('auth-form');
        var accounts = {
          owner: ['owner@stor.one', 'owner123'],
          admin: ['admin@stor.one', 'admin123'],
          client: ['client@stor.one', 'client123']
        };
        var creds = accounts[el.getAttribute('data-role')] || accounts.owner;
        if (form) {
          form.email.value = creds[0];
          form.password.value = creds[1];
        }
        break;
      }

      case 'logout':
        SO.auth.logout();
        location.hash = '#/';
        SO.render();
        break;

      case 'new-product':
        D.openProductForm();
        break;

      case 'edit-product':
        D.openProductForm(id);
        break;

      case 'duplicate-product':
        duplicateProduct(id);
        break;

      case 'delete-product':
        if (window.confirm(SO.t('confirm_del'))) {
          SO.products.remove(id);
          SO.toast(SO.t('deleted'), 'ok');
          SO.render();
        }
        break;

      case 'view-order':
        D.openOrder(id);
        break;

      case 'delete-order':
        if (window.confirm(SO.t('confirm_del'))) {
          SO.orders.remove(id);
          SO.toast(SO.t('deleted'), 'ok');
          SO.render();
        }
        break;

      case 'export-data':
        D.exportData();
        break;

      case 'import-data': {
        var input = document.getElementById('import-file');
        if (input) {
          input.onchange = function () {
            if (input.files && input.files[0]) D.importData(input.files[0]);
            input.value = '';
          };
          input.click();
        }
        break;
      }

      case 'reset-data':
        if (window.confirm(SO.t('reset_confirm'))) D.resetData();
        break;

      case 'new-user':
        D.openUserForm();
        break;

      case 'edit-user':
        D.openUserForm(el.getAttribute('data-email'));
        break;

      case 'delete-user': {
        var target = SO.auth.find(el.getAttribute('data-email'));
        if (!target) break;
        var self = SO.auth.current();
        if (self && target.email.toLowerCase() === self.email.toLowerCase()) {
          SO.toast(SO.t('err_self'), 'bad');
          break;
        }
        if (target.role === 'owner' && SO.auth.ownerCount() <= 1) {
          SO.toast(SO.t('err_last_owner'), 'bad');
          break;
        }
        if (window.confirm(SO.t('confirm_del_user'))) {
          SO.auth.removeUser(target.email);
          SO.toast(SO.t('acc_deleted'), 'ok');
          SO.render();
        }
        break;
      }

      default:
        break;
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') SF.closeOverlay();
  });

  /* ----------------------------------------------------------------- boot */
  function boot() {
    SO.applyLang(SO.lang || 'ar');
    SO.cart.clean();
    SO.render();
    window.addEventListener('hashchange', SO.render);

    /* The catalogue MCC published to GitHub loads first (that is what the live
       site serves), then a reachable MCC API wins while developing locally. */
    if (SO.sync && SO.sync.pullPublished) {
      SO.sync.pullPublished(function (published) {
        if (published) SO.render();
        if (SO.sync.pull) {
          SO.sync.pull(function (updated) {
            if (updated) SO.render();
          });
        }
      });
    } else if (SO.sync && SO.sync.pull) {
      SO.sync.pull(function (updated) {
        if (updated) SO.render();
      });
    }

    if (!SO.storageOk) {
      var warn = document.createElement('div');
      warn.className = 'storage-warn';
      warn.textContent = SO.lang === 'ar'
        ? 'المتصفح حابس التخزين فهاد الصفحة: الحفظ واللوحة ما غاديش يخدمو. حلّ الموقع عبر سيرفر (http) ماشي بملف مباشر.'
        : 'Stockage bloqué par le navigateur : rien ne sera enregistré. Ouvrez le site via un serveur (http), pas un fichier local.';
      document.body.insertBefore(warn, document.body.firstChild);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
