const data = require('./version-selection-data.json');

function render(locale) {
  const d = data[locale] || data.en;
  const entries = d.entries.map((entry) => {
    const paragraphs = entry.paragraphs.map((p) => `<p>${p}</p>`).join('');
    return `<div class="os-version-entry os-version-entry--${entry.tone}"><span class="os-version-pole" aria-hidden="true"></span><div class="os-version-copy">${paragraphs}</div></div>`;
  }).join('');
  return `<div class="os-version-select"><p class="os-version-select-title">${d.title}</p>${entries}</div>`;
}

module.exports = function remarkVersionSelection() {
  return (tree, file) => {
    const match = String(file.path || '').replace(/\\/g, '/').match(/\/i18n\/([^/]+)\//);
    const locale = match ? match[1] : 'en';
    const html = render(locale);
    const walk = (node) => {
      if (!node || !Array.isArray(node.children)) return;
      for (let i = 0; i < node.children.length; i += 1) {
        const child = node.children[i];
        const marker = child.type === 'html' && child.value.includes('VERSION_SELECTION');
        const paragraphMarker = child.type === 'paragraph' && child.children?.some((c) => String(c.value || '').includes('VERSION_SELECTION'));
        if (marker || paragraphMarker) {
          node.children[i] = { type: 'html', value: html };
        } else {
          walk(child);
        }
      }
    };
    walk(tree);
  };
};
