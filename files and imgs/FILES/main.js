(function () {
  // Mobile menu toggle (shared across all pages)
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Contact & Newsletter form handling (contact.html)
  const form = document.getElementById('subscribe-form');
  const feedback = document.getElementById('form-feedback');
  const nameInput = document.getElementById('visitor-name');
  const emailInput = document.getElementById('visitor-email');

  if (form && feedback && nameInput && emailInput) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      feedback.classList.remove('hidden', 'text-red-600', 'text-emerald-700');

      if (!nameVal || !emailValid) {
        feedback.textContent = 'Please enter your name and a valid email address.';
        feedback.classList.add('text-red-600');
        return;
      }

      feedback.textContent = 'Thanks, ' + nameVal + '! Your message has been received.';
      feedback.classList.add('text-emerald-700');
      form.reset();
    });
  }

  // Feedback form handling (contact.html)
  const feedbackForm = document.getElementById('feedback-form');
  const feedbackStatus = document.getElementById('feedback-status');
  const feedbackName = document.getElementById('feedback-name');
  const feedbackEmail = document.getElementById('feedback-email');
  const feedbackMessage = document.getElementById('feedback-message');

  if (feedbackForm && feedbackStatus && feedbackName && feedbackEmail && feedbackMessage) {
    feedbackForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const nameVal = feedbackName.value.trim();
      const emailVal = feedbackEmail.value.trim();
      const messageVal = feedbackMessage.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      feedbackStatus.classList.remove('hidden', 'text-red-600', 'text-emerald-700');
      if (!nameVal || !emailValid || !messageVal) {
        feedbackStatus.textContent = 'Please enter your name, a valid email address, and your feedback.';
        feedbackStatus.classList.add('text-red-600');
        return;
      }

      feedbackStatus.textContent = 'Thanks, ' + nameVal + '! Your feedback has been received.';
      feedbackStatus.classList.add('text-emerald-700');
      feedbackForm.reset();
    });
  }
})();
