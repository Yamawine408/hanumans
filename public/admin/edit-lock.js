/* HAnumans Decap CMS edit lock manager
 *
 * Existing entries are locked by logical entry ID:
 *   cases:{UUID}
 *   devices:{UUID}
 * Japanese and English translations therefore share one lock.
 */
(function () {
  'use strict';

  var API = 'https://hanumans-lock-api.yamawine408.workers.dev';
  var STORAGE_KEY = 'decap-cms-user';
  var RENEW_INTERVAL_MS = 60 * 1000;
  var CHECK_INTERVAL_MS = 500;
  var state = {
    routeKey: null,
    resourceId: null,
    token: null,
    timer: null,
    checking: false,
    locked: false,
    published: false,
    generation: 0,
  };

  function authToken() {
    try {
      var auth = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      return auth && typeof auth.token === 'string' ? auth.token : null;
    } catch (_) {
      return null;
    }
  }

  function currentEntry() {
    var match = (window.location.hash || '').match(
      /^#\/collections\/(cases|devices)\/entries\/([a-zA-Z0-9_-]+)$/
    );
    if (!match) return null;
    return {
      collection: match[1],
      uuid: match[2],
      resourceId: match[1] + ':' + match[2],
      routeKey: match[1] + ':' + match[2],
    };
  }

  function ensureOverlay() {
    var el = document.getElementById('hanumans-lock-overlay');
    if (el) return el;

    el = document.createElement('div');
    el.id = 'hanumans-lock-overlay';
    el.setAttribute('role', 'alertdialog');
    el.setAttribute('aria-live', 'assertive');
    el.style.cssText = [
      'position:fixed',
      'inset:0',
      'z-index:2147483647',
      'display:none',
      'align-items:center',
      'justify-content:center',
      'padding:24px',
      'background:rgba(15,23,42,.72)',
      'color:#111827',
      'font:16px/1.5 system-ui,sans-serif',
    ].join(';');

    var panel = document.createElement('div');
    panel.style.cssText = [
      'width:min(520px,100%)',
      'box-sizing:border-box',
      'padding:24px',
      'border-radius:12px',
      'background:white',
      'box-shadow:0 20px 60px rgba(0,0,0,.3)',
      'text-align:center',
    ].join(';');

    var heading = document.createElement('h2');
    heading.id = 'hanumans-lock-heading';
    heading.style.cssText = 'margin:0 0 12px;font-size:20px';

    var message = document.createElement('p');
    message.id = 'hanumans-lock-message';
    message.style.cssText = 'margin:0 0 18px;white-space:pre-line';

    var button = document.createElement('button');
    button.id = 'hanumans-lock-back';
    button.type = 'button';
    button.textContent = 'Back to list';
    button.style.cssText = 'display:none;padding:10px 18px;border:0;border-radius:6px;background:#1d4ed8;color:white;font:inherit;cursor:pointer';
    button.addEventListener('click', function () {
      var entry = currentEntry();
      if (entry) window.location.hash = '#/collections/' + entry.collection;
    });

    panel.appendChild(heading);
    panel.appendChild(message);
    panel.appendChild(button);
    el.appendChild(panel);
    document.body.appendChild(el);
    return el;
  }

  function showOverlay(title, message, showBack) {
    var el = ensureOverlay();
    document.getElementById('hanumans-lock-heading').textContent = title;
    document.getElementById('hanumans-lock-message').textContent = message;
    document.getElementById('hanumans-lock-back').style.display = showBack ? 'inline-block' : 'none';
    el.style.display = 'flex';
  }

  function hideOverlay() {
    var el = document.getElementById('hanumans-lock-overlay');
    if (el) el.style.display = 'none';
  }

  async function api(path, body, generation) {
    var token = authToken();
    if (!token) throw new Error('GitHub authentication is missing. Please sign in again.');

    var response = await fetch(API + path, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    var data = await response.json().catch(function () { return {}; });
    if (generation !== state.generation) return null;

    if (!response.ok) {
      var error = new Error(data.error || ('Lock API returned ' + response.status));
      error.status = response.status;
      error.data = data;
      throw error;
    }
    return data;
  }

  async function releaseCurrent() {
    var resourceId = state.resourceId;
    var token = state.token;
    var generation = state.generation;

    if (state.timer) {
      window.clearInterval(state.timer);
      state.timer = null;
    }

    state.resourceId = null;
    state.routeKey = null;
    state.token = null;
    state.locked = false;
    state.published = false;

    if (!resourceId || !token) return;

    try {
      await api('/lock/release', { resourceId: resourceId, token: token }, generation);
    } catch (error) {
      console.warn('HAnumans: lock release failed; it will expire automatically.', error.message);
    }
  }

  async function acquire(entry, generation) {
    state.routeKey = entry.routeKey;
    state.resourceId = entry.resourceId;
    state.token = null;
    state.locked = false;
    state.published = false;

    // Acquire silently: a transient status dialog is unnecessary on normal entry.
    // Saving remains fail-closed because preSave requires state.locked and verifies
    // the lease with the Worker before the GitHub backend can persist anything.
    hideOverlay();

    try {
      var result = await api('/lock/acquire', { resourceId: entry.resourceId }, generation);
      if (!result || generation !== state.generation) return;

      state.token = result.token;
      state.locked = true;

      state.timer = window.setInterval(async function () {
        if (!state.locked || !state.token || generation !== state.generation) return;
        try {
          var renewed = await api('/lock/renew', {
            resourceId: entry.resourceId,
            token: state.token,
          }, generation);
          if (renewed && generation === state.generation) {
            state.locked = true;
          }
        } catch (error) {
          if (generation !== state.generation) return;
          state.locked = false;
          if (state.timer) window.clearInterval(state.timer);
          state.timer = null;
          showOverlay(
            'Edit lock lost',
            'This entry can no longer be safely edited or saved. Copy any unsaved text elsewhere, then return to the list.\n\n' + error.message,
            true
          );
        }
      }, RENEW_INTERVAL_MS);
    } catch (error) {
      if (generation !== state.generation) return;
      var detail = error.data && error.data.owner
        ? 'Currently locked by: ' + error.data.owner
        : error.message;
      showOverlay(
        'This entry is locked',
        detail + '\n\nYou cannot edit this entry while another editor holds the lock.',
        true
      );
    }
  }

  async function syncRoute() {
    var entry = currentEntry();

    if (!entry) {
      if (state.routeKey || state.resourceId) {
        state.generation += 1;
        await releaseCurrent();
      }
      hideOverlay();
      return;
    }

    if (entry.routeKey === state.routeKey) return;

    state.generation += 1;
    var generation = state.generation;
    await releaseCurrent();

    // releaseCurrent clears the prior route; preserve the new generation.
    state.generation = generation;
    await acquire(entry, generation);
  }

  function installEvents() {
    if (window.CMS && typeof window.CMS.registerEventListener === 'function') {
      // Decap awaits preSave handlers before calling the backend's persistEntry.
      // Throwing here aborts the save before any GitHub write is attempted.
      window.CMS.registerEventListener({
        name: 'preSave',
        handler: async function (event) {
          var entry = event && event.entry;
          if (!entry || typeof entry.get !== 'function') {
            throw new Error('HAnumans lock: could not identify the entry; save blocked.');
          }

          if (entry.get('newRecord') === true) return;

          var collection = entry.get('collection');
          var slug = entry.get('slug');
          if (typeof collection !== 'string' || !/^(cases|devices)$/.test(collection) ||
              typeof slug !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(slug)) {
            throw new Error('HAnumans lock: could not identify this existing entry; save blocked.');
          }

          var resourceId = collection + ':' + slug;
          if (!state.locked || !state.token || state.resourceId !== resourceId) {
            showOverlay(
              'Edit lock unavailable',
              'The edit lock is missing or no longer valid. This save has been blocked. Return to the list and reopen the entry to acquire a new lock.',
              true
            );
            throw new Error('HAnumans lock: no valid edit lock; save blocked.');
          }

          try {
            var result = await api('/lock/verify', {
              resourceId: resourceId,
              token: state.token,
            }, state.generation);

            if (!result || !result.ok || !state.locked || state.resourceId !== resourceId) {
              throw new Error('Lock verification did not succeed.');
            }
          } catch (error) {
            state.locked = false;
            if (state.timer) window.clearInterval(state.timer);
            state.timer = null;
            showOverlay(
              'Edit lock lost',
              'The lock could not be verified. This save has been blocked. Copy any unsaved text elsewhere, then return to the list.\\n\\n' + error.message,
              true
            );
            throw new Error('HAnumans lock: save blocked because the edit lock is invalid. ' + error.message);
          }
        },
      });

      window.CMS.registerEventListener({
        name: 'postPublish',
        handler: function () {
          if (!state.resourceId || !state.token) return;
          var entry = currentEntry();
          var collection = entry ? entry.collection : 'cases';
          var publishedRouteKey = entry ? entry.routeKey : state.routeKey;
          releaseCurrent().then(function () {
            // Keep the current route marked as handled so the route watcher
            // does not immediately reacquire the lock after postPublish.
            state.routeKey = publishedRouteKey;
            state.published = true;
            showOverlay(
              'Published successfully',
              'The edit lock has been released. Return to the collection list before opening this entry again.',
              true
            );
            var button = document.getElementById('hanumans-lock-back');
            if (button) button.textContent = collection === 'devices' ? 'Back to devices' : 'Back to cases';
          });
        },
      });
    } else {
      console.error('HAnumans: Decap CMS event listener API is unavailable.');
    }

    window.addEventListener('pagehide', function () {
      if (!state.resourceId || !state.token) return;
      var token = authToken();
      if (!token) return;
      fetch(API + '/lock/release', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + token,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resourceId: state.resourceId, token: state.token }),
        keepalive: true,
      }).catch(function () {});
    });
  }

  function start() {
    installEvents();
    syncRoute();
    window.setInterval(syncRoute, CHECK_INTERVAL_MS);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
