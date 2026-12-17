/* main.js - missing-image fallback, back-to-top, contact form */
(function () {
  'use strict';

  /* ---------------- CONFIGURATION: edit this block ---------------- */
  var CONFIG = {
    // Your email address. The contact form opens the visitor's email app
    // addressed to this address (mailto). No server is involved.
    email: 'deepan238@gmail.com', // e.g. 'you@example.com'
    // OPTIONAL: to use a form service instead (Formspree, Netlify Forms, etc.)
    // paste its endpoint URL here. Leave '' to keep the mailto behaviour.
    formEndpoint: 'https://formspree.io/f/mzegvwrj'
  };
  /* ---------------------------------------------------------------- */

  // 1. If an image file is missing, replace it with a labelled block so layout holds
  function fallback(img) {
    if (img.dataset.failed) return;
    img.dataset.failed = '1';
    var d = document.createElement('div');
    d.className = 'ph-fallback';
    d.setAttribute('role', 'img');
    d.setAttribute('aria-label', img.alt || 'Image placeholder');
    d.textContent = '[IMAGE PLACEHOLDER] ' + (img.getAttribute('src') || '').split('/').pop();
    if (img.width && img.height) d.style.aspectRatio = img.width + ' / ' + img.height;
    img.replaceWith(d);
  }
  document.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') fallback(e.target);
  }, true);
  document.querySelectorAll('img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) fallback(img);
  });

  // 2. Back to top
  var top = document.querySelector('.to-top');
  if (top) {
    window.addEventListener('scroll', function () {
      top.classList.toggle('is-visible', window.scrollY > 600);
    }, {
      passive: true
    });
    top.addEventListener('click', function () {
      window.scrollTo({
        top: 0
      });
    });
  }

  // 3. Contact form
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var rules = {
    name: function (v) {
      return v.trim().length >= 2 || 'Enter your name.';
    },
    email: function (v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email address.';
    },
    subject: function (v) {
      return v.trim().length >= 3 || 'Enter a subject.';
    },
    message: function (v) {
      return v.trim().length >= 10 || 'Write a message of at least 10 characters.';
    }
  };

  function check(field) {
    var res = rules[field.name](field.value);
    var row = field.closest('.form-row');
    row.classList.toggle('has-error', res !== true);
    row.querySelector('.field-error').textContent = res === true ? '' : res;
    field.setAttribute('aria-invalid', res === true ? 'false' : 'true');
    return res === true;
  }
  form.querySelectorAll('input,textarea').forEach(function (f) {
    f.addEventListener('blur', function () {
      check(f);
    });
    f.addEventListener('input', function () {
      if (f.closest('.has-error')) check(f);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fields = Array.prototype.slice.call(form.querySelectorAll('input,textarea'));
    var ok = fields.map(check).every(Boolean);
    if (!ok) {
      status.textContent = 'Fix the highlighted fields and try again.';
      fields.filter(function (f) {
        return f.getAttribute('aria-invalid') === 'true';
      })[0].focus();
      return;
    }
    var data = {};
    fields.forEach(function (f) {
      data[f.name] = f.value.trim();
    });

    if (CONFIG.formEndpoint) {

      var submitButton = form.querySelector('button[type="submit"]');

      submitButton.disabled = true;
      status.textContent = 'Sending your message...';

      fetch(CONFIG.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(data)
        })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('Submission failed');
          }
          return response.json();
        })
        .then(function (result) {
          if (result.ok === false || result.error) {
            throw new Error('Formspree rejected the submission');
          }

          status.textContent = 'Thank you! Your message has been sent successfully.';
          form.reset();

          form.querySelectorAll('.form-row').forEach(function (row) {
            row.classList.remove('has-error');
            row.querySelector('.field-error').textContent = '';
          });

          form.querySelectorAll('[aria-invalid]').forEach(function (field) {
            field.removeAttribute('aria-invalid');
          });
        })
        .catch(function () {
          status.textContent =
            'Sorry, your message could not be sent. Please try again or contact me directly.';
        })
        .finally(function () {
          submitButton.disabled = false;
        });

      return;
    }
    if (!CONFIG.email) {
      status.textContent = 'Setup needed: add your email address to CONFIG in scripts/main.js. Nothing was sent.';
      return;
    }
    var body = data.message + '\n\nFrom: ' + data.name + ' (' + data.email + ')';
    window.location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent(data.subject) + '&body=' + encodeURIComponent(body);
    status.textContent = 'Your email app should open with the message ready. Send it from there; nothing has been sent yet.';
  });
})();
