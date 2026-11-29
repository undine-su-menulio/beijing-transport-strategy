(() => {
  'use strict';
  // Work on displayed text, never HTML/JS source, URLs or Chinese/pinyin entries.
  const preposition = /(^|[\s«„“"(\[—–])([вксоу]|на|по|из|за|до|от|об|со|ко|во)[ \t\r\n]+(?=\S)/giu;
  const excluded = 'script, style, code, pre, textarea, [contenteditable="true"], [lang="zh-Hans"], [lang="zh-Latn-pinyin"], [lang="en"]';
  function formatText(node) {
    if (!node.parentElement || node.parentElement.closest(excluded)) return;
    const formatted = node.data.replace(preposition, '$1$2\u00a0');
    if (formatted !== node.data) node.data = formatted;
  }
  function formatTree(root) {
    if (root.nodeType === Node.TEXT_NODE) return formatText(root);
    if (root.nodeType !== Node.ELEMENT_NODE || root.matches(excluded)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) formatText(walker.currentNode);
  }
  formatTree(document.body);
  // Captions cloned into the enlargement dialog and later UI updates get the same typography.
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'characterData') formatText(record.target);
      else record.addedNodes.forEach(formatTree);
    }
  }).observe(document.body, { childList: true, characterData: true, subtree: true });
})();
