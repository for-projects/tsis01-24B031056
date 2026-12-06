/*
 * i18n engine: renders the page from the dictionaries in js/lang/*.js.
 * - data-i18n="a.b"              -> element.textContent
 * - data-i18n-attr="attr:a.b;..." -> element attributes (alt, aria-label, content)
 * - data-render="a.b"            -> list of items built by a renderer below
 * The chosen language is kept in localStorage and in the ?lang= URL parameter.
 */
(function () {
  'use strict';

  var SUPPORTED = ['kk', 'ru', 'en'];
  var DEFAULT_LANG = 'kk';
  var STORAGE_KEY = 'site-lang';
  var dicts = window.I18N || {};
  var currentDict = {};

  function get(obj, path) {
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function safeLink(href, label) {
    // Only https: and mailto: links are rendered, so no insecure (http://) or javascript: URLs reach the page.
    if (!/^(https:\/\/|mailto:)/.test(href || '')) return el('span', null, label);
    var a = el('a', null, label);
    a.href = href;
    if (href.indexOf('https://') === 0) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      // Tell screen-reader users that the link opens a new tab.
      a.appendChild(el('span', 'visually-hidden', ' ' + (get(currentDict, 'ui.newTab') || '')));
    }
    return a;
  }

  var renderers = {
    'education.items': function (item) {
      var li = el('li', 'timeline-item');
      li.appendChild(el('p', 'meta', item.period));
      li.appendChild(el('h3', null, item.place));
      li.appendChild(el('p', 'subtitle', item.degree));
      if (item.text) li.appendChild(el('p', null, item.text));
      return li;
    },
    'subjects.items': function (item) {
      var li = el('li', 'card');
      li.appendChild(el('h3', null, item.name));
      if (item.term) li.appendChild(el('p', 'meta', item.term));
      li.appendChild(el('p', null, item.text));
      return li;
    },
    'projects.items': function (item) {
      var li = el('li', 'card');
      li.appendChild(el('h3', null, item.name));
      if (item.stack) li.appendChild(el('p', 'meta', item.stack));
      li.appendChild(el('p', null, item.text));
      if (item.url) {
        var p = el('p', 'card-link');
        p.appendChild(safeLink(item.url, item.urlLabel || item.url));
        li.appendChild(p);
      }
      return li;
    },
    'activities.hobbies': function (item) { return el('li', 'tag', item); },
    'activities.achievements': function (item) { return el('li', null, item); },
    'activities.extra': function (item) { return el('li', null, item); },
    'plans.items': function (item) { return el('li', null, item); },
    'contact.links': function (item) {
      var li = el('li');
      li.appendChild(safeLink(item.url, item.label));
      return li;
    }
  };

  function detectLang() {
    var fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED.indexOf(stored) !== -1) return stored;
    } catch (e) { /* storage blocked: fall through */ }
    var nav = (navigator.language || '').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : DEFAULT_LANG;
  }

  function apply(lang) {
    var dict = dicts[lang] || dicts[DEFAULT_LANG];
    if (!dict) return;
    currentDict = dict;

    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var value = get(dict, node.getAttribute('data-i18n'));
      if (typeof value === 'string') node.textContent = value;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (node) {
      node.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        var value = get(dict, (parts[1] || '').trim());
        if (typeof value === 'string') node.setAttribute(parts[0].trim(), value);
      });
    });

    document.querySelectorAll('[data-render]').forEach(function (list) {
      var key = list.getAttribute('data-render');
      var items = get(dict, key) || [];
      var render = renderers[key];
      list.textContent = '';
      if (!render) return;
      items.forEach(function (item) { list.appendChild(render(item)); });
    });

    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });

    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    var url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState(null, '', url);

    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: lang, dict: dict } }));
  }

  window.SiteI18n = {
    current: function () { return document.documentElement.lang; },
    t: function (path) { return get(dicts[document.documentElement.lang] || {}, path); },
    set: apply
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () { apply(btn.getAttribute('data-lang')); });
    });
    apply(detectLang());
  });
})();
