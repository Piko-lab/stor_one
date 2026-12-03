/* ==========================================================================
   STOR ONE — sync.js
   Pulls the catalogue that the MCC client/admin dashboards edit.
   When no API is reachable the store keeps using its local data.
   API base: ?api=… → localStorage "storone.api" → window.STOR_ONE_API →
   http://127.0.0.1:3001/api on a loopback dev server. Nothing else is guessed.
   ========================================================================== */
(function () {
  'use strict';

  var SO = window.SO;
  var API_KEY = 'storone.api';

  function readStoredBase() {
    try {
      return localStorage.getItem(API_KEY) || '';
    } catch (e) {
      return '';
    }
  }

  function writeStoredBase(value) {
    try {
      if (value) localStorage.setItem(API_KEY, value);
      else localStorage.removeItem(API_KEY);
    } catch (e) { /* private mode */ }
  }

  function fromQuery() {
    try {
      var value = new URLSearchParams(location.search).get('api');
      return value && value.trim();
    } catch (e) {
      return '';
    }
  }

  var override = fromQuery();
  if (override) writeStoredBase(override);

  var base = override || readStoredBase() || window.STOR_ONE_API || '';

  if (!base) {
    var loopback = /^(127\.0\.0\.1|localhost)$/.test(location.hostname);
    var http = location.protocol === 'http:' || location.protocol === 'https:';
    if (loopback && http) base = 'http://127.0.0.1:3001/api';
  }

  SO.sync = {
    base: base ? String(base).replace(/\/+$/, '') : '',
    source: 'local',
    save: function (next) {
      writeStoredBase(next || '');
      SO.sync.base = next ? String(next).replace(/\/+$/, '') : '';
    },
    /* The catalogue MCC published into the GitHub repository. This works on
       GitHub Pages too, because the file sits next to the site. */
    pullPublished: function (done) {
      var finish = typeof done === 'function' ? done : function () {};
      if (location.protocol !== 'http:' && location.protocol !== 'https:') return finish(false);

      var url;
      try {
        url = new URL('assets/data/catalog.json', location.href).href;
      } catch (e) {
        return finish(false);
      }

      fetch(url, { headers: { Accept: 'application/json' }, cache: 'no-store' })
        .then(function (response) {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          return response.json();
        })
        .then(function (payload) {
          if (!payload || !Array.isArray(payload.products) || !payload.products.length) return finish(false);
          if (payload.settings) {
            SO.state.settings = Object.assign({}, SO.state.settings, payload.settings);
          }
          SO.state.products = payload.products;
          SO.sync.source = 'github';
          finish(true);
        })
        .catch(function () { finish(false); });
    },
    pull: function (done) {
      var finish = typeof done === 'function' ? done : function () {};
      if (!SO.sync.base) return finish(false);

      fetch(SO.sync.base + '/store/public', {
        headers: { Accept: 'application/json' },
        cache: 'no-store'
      })
        .then(function (response) {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          return response.json();
        })
        .then(function (payload) {
          if (!payload || !Array.isArray(payload.products) || !payload.products.length) {
            SO.sync.source = 'local';
            return finish(false);
          }
          if (payload.settings) {
            SO.state.settings = Object.assign({}, SO.state.settings, payload.settings);
          }
          SO.state.products = payload.products;
          SO.sync.source = 'mcc';
          finish(true);
        })
        .catch(function () {
          SO.sync.source = 'local';
          finish(false);
        });
    }
  };
})();
