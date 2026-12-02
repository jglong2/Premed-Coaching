/**
 * Pure accordion state logic: single-open FAQ list.
 * Exposed as window.FaqAccordion in the browser and via module.exports in Node.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.FaqAccordion = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  function getNextOpenIndex(currentOpenIndex, clickedIndex) {
    return currentOpenIndex === clickedIndex ? null : clickedIndex;
  }

  return { getNextOpenIndex };
});
