/* Progressive enhancement only: every feature below degrades to plain HTML. */
(function () {
  'use strict';

  // Mobile menu
  var toggle = document.getElementById('mobile-toggle');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      menu.classList.toggle('hidden', open);
    });
  }

  // Work filter — hides rows only; every row is visible without JS.
  var filterBtns = document.querySelectorAll('.filter-btn');
  var rows = document.querySelectorAll('.work-row');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.setAttribute('aria-pressed', String(active));
        b.classList.toggle('bg-apple-ink', active);
        b.classList.toggle('text-apple-white', active);
        b.classList.toggle('bg-apple-gray', !active);
        b.classList.toggle('text-apple-ink', !active);
        b.classList.toggle('hover:bg-apple-border/60', !active);
      });
      rows.forEach(function (row) {
        var show = filter === 'all' || row.getAttribute('data-category') === filter;
        row.classList.toggle('hidden', !show);
      });
    });
  });

  // Enquiry form. Static site: no endpoint, so we build a mailto draft instead
  // of pretending a submission was delivered.
  var form = document.getElementById('enquiry-form');
  var feedback = document.getElementById('form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameEl = document.getElementById('full-name');
      var emailEl = document.getElementById('work-email');
      var briefEl = document.getElementById('project-brief');
      var consentEl = document.getElementById('consent');
      var name = nameEl.value.trim();
      var email = emailEl.value.trim();
      var brief = briefEl.value.trim();
      var consent = consentEl.checked;
      var company = document.getElementById('company').value.trim();
      var interest = document.getElementById('interest').value;

      var invalid = [
        [!name, nameEl],
        [!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), emailEl],
        [!brief, briefEl],
        [!consent, consentEl]
      ];
      var firstBad = null;
      invalid.forEach(function (pair) {
        var isBad = pair[0];
        var el = pair[1];
        el.setAttribute('aria-invalid', String(isBad));
        el.classList.toggle('border-nenifix-magenta', isBad);
        if (isBad && !firstBad) firstBad = el;
      });

      feedback.classList.remove('hidden', 'border', 'border-apple-border', 'border-nenifix-magenta', 'bg-apple-white', 'text-apple-ink', 'text-apple-blue');

      if (firstBad) {
        feedback.textContent = 'Please complete your name, a valid email, the project description, and the consent box.';
        feedback.classList.add('border', 'border-nenifix-magenta', 'bg-apple-white', 'text-apple-ink');
        firstBad.focus();
        return;
      }

      var body =
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        (company ? 'Company: ' + company + '\n' : '') +
        'Interest: ' + interest + '\n\n' +
        brief;

      var link = document.createElement('a');
      link.href = 'mailto:info@nenifix.com?subject=' + encodeURIComponent('Project enquiry — ' + name) + '&body=' + encodeURIComponent(body);
      link.textContent = 'Open your email app to send it';
      link.className = 'font-medium underline';

      feedback.textContent = 'Your details are ready. This site does not send mail directly, so ';
      feedback.appendChild(link);
      feedback.appendChild(document.createTextNode(', or use WhatsApp or the phone number below.'));
      feedback.classList.add('border', 'border-apple-border', 'bg-apple-white', 'text-apple-blue');
    });
  }
})();
