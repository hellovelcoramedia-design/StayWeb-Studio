(function () {
  'use strict';

  const config = window.STAYWEB_CONFIG || {};
  const whatsappNumber = String(config.whatsappNumber || '').replace(/\\D/g, '');
  const contactEmail = String(config.contactEmail || '').trim();
  const salesDeckUrl = String(config.salesDeckUrl || '').trim();

  // Mobile navigation: keep the button state and menu visibility in sync.
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav-links');

  if (menuButton && navigation) {
    if (!navigation.id) navigation.id = 'primary-navigation';
    menuButton.setAttribute('aria-controls', navigation.id);

    const closeMenu = () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    };

    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) {
        closeMenu();
      }
    });
  }

  // Reveal animations always have a visible fallback.
  const revealElements = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('visible'));
  }

  // Keep the presentation link configurable without breaking its default URL.
  if (salesDeckUrl) {
    document.querySelectorAll('[data-sales-deck]').forEach((link) => {
      link.href = salesDeckUrl;
    });
  }

  // Pre-fill package/property fields from portfolio and pricing CTAs.
  const params = new URLSearchParams(window.location.search);

  function chooseOption(select, requested, aliases) {
    if (!select || !requested) return;

    const normalise = (value) => String(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();

    const wanted = normalise(requested);
    const alias = aliases[wanted];
    const options = Array.from(select.options);
    const match = options.find((option) => {
      const label = normalise(option.textContent);
      return label === wanted || label.includes(wanted) || (alias && label.includes(alias));
    });

    if (match) {
      select.value = match.value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  chooseOption(
    document.querySelector('select[name="package"]'),
    params.get('package'),
    {
      starter: 'starter website',
      standard: 'standard website',
      premium: 'premium website'
    }
  );

  chooseOption(
    document.querySelector('select[name="property_type"]'),
    params.get('property'),
    {
      villa: 'private villa',
      'villa holiday home': 'private villa',
      'villa holiday home concept': 'private villa',
      'budget hotel': 'hotel',
      'holiday home': 'holiday home'
    }
  );

  // Project enquiry: this static site opens a prepared WhatsApp/email draft.
  document.querySelectorAll('form[data-enquiry-form]').forEach((form) => {
    const status = form.querySelector('.form-status');
    const preview = form.querySelector('[data-message-preview]');
    const copyButton = form.querySelector('[data-copy-message]');

    if (copyButton) copyButton.hidden = true;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const checkIn = form.querySelector('[name="check_in"]');
      const checkOut = form.querySelector('[name="check_out"]');

      if (checkIn && checkOut && checkIn.value && checkOut.value &&
          checkOut.value <= checkIn.value) {
        checkOut.setCustomValidity('Check-out must be after check-in.');
        checkOut.reportValidity();
        checkOut.setCustomValidity('');
        return;
      }

      const formData = new FormData(form);
      const labels = {
        name: 'Name',
        phone: 'Phone / WhatsApp',
        property_name: 'Property name',
        property_type: 'Property type',
        package: 'Interested in',
        budget: 'Approximate budget',
        requirements: 'Requirements'
      };
      const lines = [];

      for (const [key, value] of formData.entries()) {
        const cleanValue = String(value).trim();
        if (cleanValue) {
          lines.push((labels[key] || key.replace(/[_-]/g, ' ')) + ': ' + cleanValue);
        }
      }

      const message = 'Hello StayWeb Studio, I would like to enquire.\\n\\n' + lines.join('\\n');
      if (preview) {
        preview.textContent = message;
        preview.hidden = false;
      }
      if (copyButton) copyButton.hidden = false;

      if (whatsappNumber) {
        const url = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message);
        window.open(url, '_blank', 'noopener,noreferrer');
        if (status) status.textContent = 'Your WhatsApp enquiry draft is ready. Review the details in WhatsApp and tap Send.';
      } else if (contactEmail) {
        const subject = encodeURIComponent('StayWeb Studio website enquiry');
        window.location.href = 'mailto:' + contactEmail + '?subject=' + subject +
          '&body=' + encodeURIComponent(message);
        if (status) status.textContent = 'Your email draft is ready. Review the details in your email app and tap Send.';
      } else if (status) {
        status.textContent = 'Your enquiry has been prepared below. Copy it and send it manually. To enable WhatsApp/email, add your real contact details in assets/js/config.js.';
      }

      if (status) status.style.display = 'block';
    });
  });

  document.querySelectorAll('[data-copy-message]').forEach((button) => {
    button.addEventListener('click', async () => {
      const selector = button.getAttribute('data-copy-message');
      const messageElement = selector ? document.querySelector(selector) : null;
      if (!messageElement || !messageElement.textContent.trim()) return;

      const originalText = button.textContent;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(messageElement.textContent);
        } else {
          const range = document.createRange();
          range.selectNodeContents(messageElement);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
          const copied = document.execCommand('copy');
          selection.removeAllRanges();
          if (!copied) throw new Error('Copy command unavailable');
        }
        button.textContent = 'Copied';
      } catch (error) {
        button.textContent = 'Select the message above to copy';
      }

      window.setTimeout(() => { button.textContent = originalText; }, 2200);
    });
  });
})();