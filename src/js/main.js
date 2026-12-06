/* Page behaviour: mobile menu, footer year, contact form validation. */
(function () {
  'use strict';

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var MAILTO_LIMIT = 1900;

  function t(key) { return (window.SiteI18n && window.SiteI18n.t(key)) || key; }

  function setupMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', function (e) {
      // Return focus to the toggle so it is not lost on a link that just became hidden.
      if (e.key === 'Escape' && nav.classList.contains('open')) { close(); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) close();
    });
  }

  function setupForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    var status = document.getElementById('cf-status');

    var checks = {
      name: function (v) { return v.length >= 2 ? '' : 'form.errors.name'; },
      email: function (v) { return EMAIL_RE.test(v) ? '' : 'form.errors.email'; },
      message: function (v) { return v.length >= 10 ? '' : 'form.errors.message'; }
    };
    var errorKeys = {};

    function showError(field, key) {
      var input = form.elements[field];
      var box = document.getElementById('cf-' + field + '-error');
      errorKeys[field] = key;
      box.textContent = key ? t(key) : '';
      input.setAttribute('aria-invalid', key ? 'true' : 'false');
    }

    function validate(field) {
      var key = checks[field](form.elements[field].value.trim());
      showError(field, key);
      return !key;
    }

    Object.keys(checks).forEach(function (field) {
      form.elements[field].addEventListener('blur', function () { validate(field); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = Object.keys(checks);
      var ok = fields.map(validate).every(Boolean);
      if (!ok) {
        status.textContent = t('form.errors.summary');
        var first = fields.filter(function (f) { return errorKeys[f]; })[0];
        if (first) form.elements[first].focus();
        return;
      }
      var to = t('contact.email');
      if (!/^[^\s@]+@[^\s@]+$/.test(to)) { status.textContent = t('form.errors.unavailable'); return; }
      // No server-side mail on the free host: the form prepares a message in the visitor's own mail app.
      var subject = encodeURIComponent(t('form.subject') + ' — ' + form.elements.name.value.trim());
      var body = encodeURIComponent(
        form.elements.message.value.trim() + '\n\n' + form.elements.name.value.trim() +
        ' <' + form.elements.email.value.trim() + '>');
      var url = 'mailto:' + to + '?subject=' + subject + '&body=' + body;
      // Some mail handlers cut or reject very long mailto: URLs (Cyrillic text is ~6x longer when encoded).
      if (url.length > MAILTO_LIMIT) {
        showError('message', 'form.errors.tooLong');
        form.elements.message.focus();
        status.textContent = '';
        return;
      }
      window.location.href = url;
      status.textContent = t('form.sent') + ' ' + to;
    });

    // Re-translate visible error messages when the language changes.
    document.addEventListener('languagechange', function () {
      Object.keys(errorKeys).forEach(function (f) { if (errorKeys[f]) showError(f, errorKeys[f]); });
      status.textContent = '';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
    setupMenu();
    setupForm();
  });
})();
