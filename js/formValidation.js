/**
 * Pure contact-form validation logic.
 * Exposed as window.FormValidation in the browser and via module.exports in Node.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.FormValidation = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /**
   * @param {{name?: string, email?: string, message?: string}} fields
   * @returns {{valid: boolean, errors: Object<string,string>}}
   */
  function validateContactForm(fields) {
    const { name, email, message } = fields || {};
    const errors = {};

    if (!name || !name.trim()) {
      errors.name = 'Please enter your name.';
    }

    if (!email || !EMAIL_REGEX.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!message || !message.trim()) {
      errors.message = 'Please share a bit about your goals.';
    }

    return { valid: Object.keys(errors).length === 0, errors };
  }

  return { validateContactForm };
});
