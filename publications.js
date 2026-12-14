const filter = document.querySelector('#filter');
const groups = document.querySelectorAll('.publication-group');
const result = document.querySelector('#result');
const chinese = document.documentElement.lang === 'zh-Hant';
const normalize = text => text.toLowerCase().replace(/[‐‑–—-]/g, ' ').replace(/\s+/g, ' ').trim();
const papers = [...document.querySelectorAll('.papers li')].map(row => ({
  row,
  text: normalize(row.textContent)
}));

function filterPapers() {
  const query = normalize(filter.value);
  const terms = query.split(' ');
  let count = 0;
  for (const {row, text} of papers) {
    row.hidden = !terms.every(term => text.includes(term));
    if (!row.hidden) count++;
  }
  for (const group of groups) {
    group.hidden = !group.querySelector('li:not([hidden])');
  }
  result.textContent = !query ? '' : chinese ? '符合條件的紀錄共 ' + count + ' 筆' :
    count === 1 ? '1 matching record' : count + ' matching records';
}

function clearFilter() {
  filter.value = '';
  filterPapers();
}

document.querySelector('#filter-label').hidden = false;
filter.addEventListener('input', filterPapers);
document.querySelectorAll('.pub-tools a').forEach(link => link.addEventListener('click', clearFilter));
window.addEventListener('pageshow', filterPapers);
