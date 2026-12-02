/**
 * Pure scroll-position logic: which section id should be highlighted in the nav.
 * Exposed as window.NavHighlight in the browser and via module.exports in Node.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NavHighlight = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  /**
   * @param {Array<{id: string, offsetTop: number}>} sections - ordered top-to-bottom
   * @param {number} scrollPosition
   * @returns {string|null} id of the active section
   */
  function getActiveSectionId(sections, scrollPosition) {
    if (!sections || !sections.length) return null;

    let activeId = sections[0].id;
    for (const section of sections) {
      if (scrollPosition >= section.offsetTop) {
        activeId = section.id;
      }
    }
    return activeId;
  }

  return { getActiveSectionId };
});
