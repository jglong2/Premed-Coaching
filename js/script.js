/**
 * DOM wiring for the Malena Long Pre-Med Coaching site.
 * Relies on FaqAccordion, NavHighlight, and FormValidation globals
 * (loaded via faqAccordion.js, navHighlight.js, formValidation.js).
 */
(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const footerYear = document.getElementById('footer-year');
  const contactForm = document.getElementById('contact-form');

  const HEADER_OFFSET = 72;

  // ---------- Footer year ----------
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  // ---------- Mobile nav toggle ----------
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        primaryNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Smooth scroll with sticky-header offset ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      const targetId = anchor.getAttribute('href').slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const top = targetEl.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET + 1;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  // ---------- Sticky header shadow + active nav link on scroll ----------
  function getSections() {
    return navLinks
      .map(function (link) {
        const section = document.getElementById(link.dataset.section);
        if (!section) return null;
        return { id: link.dataset.section, offsetTop: section.offsetTop - HEADER_OFFSET - 8 };
      })
      .filter(Boolean);
  }

  let sections = getSections();
  window.addEventListener('resize', function () {
    sections = getSections();
  });

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(function () {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 10);
      }

      const activeId = window.NavHighlight.getActiveSectionId(sections, window.scrollY);
      navLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.dataset.section === activeId);
      });

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll);
  onScroll();

  // ---------- FAQ accordion ----------
  let openFaqIndex = null;

  faqItems.forEach(function (item, index) {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', function () {
      openFaqIndex = window.FaqAccordion.getNextOpenIndex(openFaqIndex, index);

      faqItems.forEach(function (otherItem, otherIndex) {
        const isOpen = otherIndex === openFaqIndex;
        otherItem.classList.toggle('is-open', isOpen);
        const otherQuestion = otherItem.querySelector('.faq-question');
        if (otherQuestion) {
          otherQuestion.setAttribute('aria-expanded', String(isOpen));
        }
      });
    });
  });

  // ---------- Scroll reveal ----------
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // ---------- Contact form (Web3Forms) ----------
  if (contactForm) {
    const submitBtn = document.getElementById('form-submit');
    const statusEl = document.getElementById('form-status');

    function setFieldError(fieldName, message) {
      const errorEl = contactForm.querySelector('[data-error-for="' + fieldName + '"]');
      if (errorEl) errorEl.textContent = message || '';
    }

    function clearErrors() {
      ['name', 'email', 'message'].forEach(function (field) {
        setFieldError(field, '');
      });
    }

    function setStatus(message, type) {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.className = 'form-status' + (type ? ' ' + type : '');
    }

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors();
      setStatus('', '');

      const formData = new FormData(contactForm);

      // Honeypot: if filled, silently drop the submission.
      if (formData.get('botcheck')) {
        return;
      }

      const fields = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
      };

      const result = window.FormValidation.validateContactForm(fields);
      if (!result.valid) {
        Object.keys(result.errors).forEach(function (field) {
          setFieldError(field, result.errors[field]);
        });
        setStatus('Please fix the highlighted fields.', 'error');
        return;
      }

      submitBtn.disabled = true;
      const originalLabel = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      setStatus('Sending your request...', '');

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData)),
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { ok: response.ok, data: data };
          });
        })
        .then(function (result) {
          if (result.ok && result.data && result.data.success) {
            setStatus("Thanks! We'll be in touch within 1-2 business days.", 'success');
            contactForm.reset();
          } else {
            setStatus('Something went wrong. Please try again or email us directly.', 'error');
          }
        })
        .catch(function () {
          setStatus('Network error — please check your connection and try again.', 'error');
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        });
    });
  }
})();
