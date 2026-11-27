/* ============================================================
   VOW — site interactions
   Vanilla JavaScript. Demo only: no data is sent anywhere.
   ============================================================ */
(function () {
  'use strict';

  var nav = document.getElementById('siteNav');
  var navToggle = document.getElementById('navToggle');
  var dialog = document.getElementById('designDialog');
  var dialogTitle = document.getElementById('dialogTitle');
  var dialogText = document.getElementById('dialogText');
  var dialogThumbs = document.getElementById('dialogThumbs');
  var designSelect = document.getElementById('designSelect');
  var packageSelect = document.getElementById('packageSelect');
  var orderForm = document.getElementById('orderForm');
  var orderStatus = document.getElementById('orderStatus');
  var confirmation = document.getElementById('orderConfirmation');

  var categoryStyles = {
    'Wedding Invitations': {
      image: 'assets/design-wedding.svg',
      text: 'Soft arches, fine florals and ceremonial spacing. Three style studies below show how the same composition can shift in tone while keeping its elegance.'
    },
    'Engagement Invitations': {
      image: 'assets/design-engagement.svg',
      text: 'Interlocking symbols and delicate detailing for the promise before the celebration. Explore three gentle variations of this direction.'
    },
    'Henna Night Invitations': {
      image: 'assets/design-henna.svg',
      text: 'Pattern-rich details inspired by henna art, balanced with generous space for your wording. Three studies explore the motif at different scales.'
    },
    'Special Occasions': {
      image: 'assets/design-occasions.svg',
      text: 'A lighter, celebratory composition for birthdays, graduations and milestones. These studies show how playful the palette can feel without losing refinement.'
    },
    'Event Announcements': {
      image: 'assets/design-announcements.svg',
      text: 'Clear, graceful notices that carry the essential details beautifully. Three studies demonstrate different levels of ornament and emphasis.'
    }
  };

  var chosenCategory = '';

  function closeNav() {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  function goTo(hash) {
    closeNav();
    var target = document.querySelector(hash);
    if (!target) return;
    if (location.hash === hash) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else location.hash = hash;
  }

  function fillDialog(category) {
    var style = categoryStyles[category];
    if (!style) return;
    chosenCategory = category;
    dialogTitle.textContent = category;
    dialogText.textContent = style.text;
    dialogThumbs.innerHTML = '';
    for (var i = 0; i < 3; i++) {
      var img = document.createElement('img');
      img.src = style.image;
      img.alt = category + ' style study ' + (i + 1);
      img.className = 'variant-' + (i + 1);
      dialogThumbs.appendChild(img);
    }
  }

  function openDialog(category) {
    fillDialog(category);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  function closeDialog() {
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
  }

  document.addEventListener('click', function (event) {
    var designButton = event.target.closest('[data-design]');
    if (designButton) {
      openDialog(designButton.getAttribute('data-design'));
      return;
    }

    var packageButton = event.target.closest('[data-package]');
    if (packageButton) {
      packageSelect.value = packageButton.getAttribute('data-package');
      goTo('#order');
      window.setTimeout(function () {
        orderForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
      return;
    }

    var navLink = event.target.closest('.site-nav a');
    if (navLink) closeNav();
  });

  navToggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  document.getElementById('dialogClose').addEventListener('click', closeDialog);
  document.getElementById('dialogCancel').addEventListener('click', closeDialog);
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) closeDialog();
  });
  dialog.addEventListener('cancel', function () { chosenCategory = ''; });

  document.getElementById('dialogChoose').addEventListener('click', function () {
    if (chosenCategory) designSelect.value = chosenCategory;
    closeDialog();
    chosenCategory = '';
    goTo('#order');
    window.setTimeout(function () {
      orderForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
      designSelect.focus({ preventScroll: true });
    }, 160);
  });

  orderForm.addEventListener('submit', function (event) {
    event.preventDefault();
    orderStatus.textContent = '';
    orderStatus.className = 'form-status';

    if (!orderForm.checkValidity()) {
      orderStatus.className = 'form-status error';
      orderStatus.textContent = 'Please complete the required fields before submitting this demo order.';
      var invalid = orderForm.querySelector(':invalid');
      if (invalid) invalid.focus();
      return;
    }

    var data = new FormData(orderForm);
    var dateValue = String(data.get('eventDate') || '');
    var prettyDate = '';
    var parts = dateValue.split('-');
    if (parts.length === 3) prettyDate = parts[2] + '/' + parts[1] + '/' + parts[0];

    document.getElementById('confName').textContent = data.get('customerName');
    document.getElementById('confEvent').textContent = data.get('eventType');
    document.getElementById('confDesign').textContent = data.get('design');
    document.getElementById('confPackage').textContent = data.get('package') || 'Not decided yet';
    document.getElementById('confDate').textContent = prettyDate || 'Not provided';
    document.getElementById('confContact').textContent = data.get('contact');

    orderForm.hidden = true;
    confirmation.hidden = false;
    confirmation.focus({ preventScroll: true });
    confirmation.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('newOrder').addEventListener('click', function () {
    orderForm.reset();
    orderStatus.textContent = '';
    orderStatus.className = 'form-status';
    confirmation.hidden = true;
    orderForm.hidden = false;
    orderForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(function () {
      orderForm.elements['customerName'].focus({ preventScroll: true });
    }, 160);
  });

  /* Reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* Scroll-spy navigation */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    sections.forEach(function (section) { spy.observe(section); });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
