'use strict';

const {catalog, domains, levels, regimeNames, openstaxDownloads, mitNotes} = window.PhysicsCatalog;
const $ = selector => document.querySelector(selector);
const icons = {
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  unlock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2m-3.5 9v3"/>',
  edit:'<path d="m15 5 4 4M5 19l4-.5L20 7l-3-3L6 15z"/>',
  network:'<path d="M6 6h6m6 3v6m-6 3H6m-2-2V8m3 8 9-8"/><circle cx="4" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="4" cy="18" r="2"/>',
  formula:'<path d="M18 4H6l6 8-6 8h12m0-16v3m0 10v3"/>',
  math:'<path d="M18 4H6l6 8-6 8h12m0-16v3m0 10v3"/>',
  solid:'<path d="m12 2 9 5v10l-9 5-9-5V7zm0 10 9-5m-9 5L3 7m9 5v10"/>',
  geo:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 0 0 0 18m0-18a13 13 0 0 1 0 18"/>',
  comp:'<path d="M3 18c4 0 4-11 9-11s5 11 9 11M3 6h18M3 21h18"/>',
  astro:'<path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19"/>',
  orbit:'<ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-38 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(38 12 12)"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  'arrow-up-right':'<path d="M7 17 17 7M7 7h10v10"/>',
  chevron:'<path d="m9 6 6 6-6 6"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  bookmark:'<path d="M6 4h12v16l-6-4-6 4z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  moon:'<path d="M20.6 15.3A9 9 0 0 1 8.7 3.4 9 9 0 1 0 20.6 15.3Z"/>',
  waves:'<path d="M2 8c3-4 5-4 8 0s5 4 8 0c1.5-2 3-2.5 4-2m-20 7c3-4 5-4 8 0s5 4 8 0c1.5-2 3-2.5 4-2m-20 7c3-4 5-4 8 0s5 4 8 0c1.5-2 3-2.5 4-2"/>',
  em:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
  mechanics:'<path d="M4 19h16M5 15l11-9m-5 0h5v5"/><circle cx="6" cy="15" r="2"/>',
  thermo:'<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Zm3-6v9"/><circle cx="12" cy="18" r="1"/>',
  all:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  compare:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M10 10v9"/>',
  video:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
  book:'<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>',
  paper:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  sim:'<path d="M8 3h8m-5 0v7L5 19a1 1 0 0 0 1 2h12a1 1 0 0 0 1-2l-6-9V3M8 15h8"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  check:'<path d="m5 12 5 5 9-10"/>',
  download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  upload:'<path d="M12 15V3m-4 4 4-4 4 4M4 16v4h16v-4"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || icons.orbit) + '</svg>';
document.querySelectorAll('[data-icon]').forEach(node => { node.innerHTML = icon(node.dataset.icon); });

const kinds = {video:'Video lecture', book:'Textbook', paper:'Paper & reference', sim:'Simulation'};
const shortLevels = {all:'All levels', foundation:'Foundational / Exam Prep', undergraduate:'Undergraduate Core', research:'Research / Grad'};
const esc = value => String(value ?? '').replace(/[&<>"']/g, match => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[match]));
const safeUrl = value => {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
};
function readStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem('physics-router.' + key)) ?? fallback; }
  catch { return fallback; }
}
function saveStorage(key, value) {
  try { localStorage.setItem('physics-router.' + key, JSON.stringify(value)); return true; }
  catch { return false; }
}

const search = $('#search');
const searchForm = $('#search-form');
const suggestions = $('#suggestions');
const workspace = $('#workspace');
const views = createPhysicsViews({catalog,domains,regimeNames,esc,normalize:normalizeText,copy,openCase:openViewCase,safeUrl,icon});
const curator = {
  name:'Gabriel C. Unomah — CEO, THEABZBRAND',
  links:[
    {label:'GitHub',handle:'TheABZ',url:'https://github.com/TheABZ'},
    {label:'X',handle:'X.com/TheABZBRAND',url:'https://x.com/TheABZBRAND'},
    {label:'Telegram',handle:'@AnonymousBoliviaZica',url:'https://t.me/AnonymousBoliviaZica'},
    {label:'WhatsApp',handle:'+2348131010817',url:'https://wa.me/2348131010817'}
  ]
};
function curatorMarkup() {
  return '<strong>' + esc(curator.name) + '</strong><div class="curator-links">' +
    curator.links.map(({label,handle,url}) => '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"><span>' +
      esc(label) + '</span> ' + esc(handle) + '</a>').join('') + '</div>';
}
$('#curator-signature').innerHTML = curatorMarkup();
const queueDialog = $('#queue-dialog');
const resourceDialog = $('#resource-dialog');
const backupDialog = $('#backup-dialog');
const curatorDialog = $('#curator-dialog');
let curatorEnabled = new URL(location.href).searchParams.get('curator') === 'theabz';
let editedResource = null;

function renderCuratorMode() {
  const lock = $('#curator-lock');
  const label = curatorEnabled ? 'Lock Curator Mode' : 'Unlock Curator Mode';
  lock.setAttribute('aria-label', label);
  lock.setAttribute('aria-pressed', String(curatorEnabled));
  lock.title = label;
  lock.innerHTML = icon(curatorEnabled ? 'unlock' : 'lock');
  $('#open-backup').hidden = !curatorEnabled;
}
function setCuratorMode(enabled) {
  curatorEnabled = enabled;
  if (!enabled) {
    const url = new URL(location.href);
    url.searchParams.delete('curator');
    history.replaceState(history.state,'',url);
    if (resourceDialog.open) resourceDialog.close();
    if (backupDialog.open) backupDialog.close();
    editedResource = null;
  }
  renderCuratorMode();
  renderWorkspace();
  announce(enabled ? 'Curator Mode enabled for this tab.' : 'Curator Mode locked.');
}
$('#curator-lock').addEventListener('click',() => {
  if (curatorEnabled) {
    setCuratorMode(false);
    return;
  }
  $('#curator-form').reset();
  $('#curator-error').hidden = true;
  curatorDialog.showModal();
  $('#curator-form').elements.passcode.focus();
});
$('#curator-form').addEventListener('submit',event => {
  event.preventDefault();
  if (event.currentTarget.elements.passcode.value !== 'THEABZ2026') {
    $('#curator-error').hidden = false;
    return;
  }
  event.currentTarget.reset();
  curatorDialog.close();
  setCuratorMode(true);
});
renderCuratorMode();
const byId = new Map(catalog.map(topic => [topic.id, topic]));
const caseKey = (topic, section) => topic.id + '/' + section.id;
const caseIndex = new Map(catalog.flatMap(topic => topic.cases.map(section => [caseKey(topic, section), {topic, section}])));
const validTargets = new Set([...byId.keys(), ...caseIndex.keys()]);
const state = {
  domain:'all', topic:byId.get('diffraction'), index:0, level:'all', compare:false, query:'',
  results:[], lookup:'', suggestions:[], highlight:-1,
  queue:[], custom:[], theme:readStorage('theme','dark') === 'light' ? 'light' : 'dark'
};
const storedQueue = readStorage('queue', []);
if (Array.isArray(storedQueue)) state.queue = [...new Set(storedQueue.filter(key => caseIndex.has(key)))];

function customResource(item) {
  if (!item || typeof item !== 'object' ||
      typeof item.title !== 'string' || !item.title.trim() || item.title.length > 120 ||
      typeof item.url !== 'string' || item.url.length > 2000 ||
      !validTargets.has(item.target) || !Object.hasOwn(kinds,item.kind) || !Object.hasOwn(levels,item.level)) return null;
  const url = safeUrl(item.url);
  if (!url) return null;
  return {title:item.title.trim(), url, target:item.target, kind:item.kind, level:item.level,
    source:'Your library', tag:'Custom Resource', custom:true, citation:item.title.trim() + '.'};
}
const storedCustom = readStorage('custom',[]);
if (Array.isArray(storedCustom)) state.custom = storedCustom.map(customResource).filter(Boolean);

function normalizeText(value) {
  return value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}
const normalize = normalizeText;
const queryTerms = value => normalize(value).replace(/\b(?:what is|explain|define|physics|jamb|utme|a level|waec|formula for|equation for)\b/g,' ').replace(/\s+/g,' ').trim();
const topicIndex = catalog.map(topic => ({
  topic,
  terms:[topic.name, ...topic.aliases, ...topic.cases.flatMap(section => [section.short, section.title, section.equation])].map(normalize)
}));
function distance(first, second) {
  let previous = Array.from({length:second.length + 1}, (_, index) => index);
  let earlier;
  for (let i = 1; i <= first.length; i++) {
    const row = [i];
    for (let j = 1; j <= second.length; j++) {
      row[j] = Math.min(row[j - 1] + 1, previous[j] + 1, previous[j - 1] + Number(first[i - 1] !== second[j - 1]));
      if (i > 1 && j > 1 && first[i - 1] === second[j - 2] && first[i - 2] === second[j - 1]) row[j] = Math.min(row[j], earlier[j - 2] + 1);
    }
    earlier = previous;
    previous = row;
  }
  return previous[second.length];
}
function score(term, query) {
  if (term === query) return 100;
  if (term.startsWith(query)) return 82;
  if (query.length > 2 && term.includes(query)) return 70;
  if (query.length < 4) return 0;
  const words = term.split(' ');
  if (query.includes(' ') && query.split(' ').every(word => words.some(match => match.startsWith(word)))) return 64;
  const targets = query.includes(' ') ? [term] : [term, ...words];
  const limit = query.length > 7 ? 2 : 1;
  let best = 0;
  for (const target of targets) {
    if (Math.abs(target.length - query.length) > limit) continue;
    const edits = distance(target, query);
    if (edits <= limit) best = Math.max(best, 61 - edits * 4);
  }
  return best;
}
function matches(input) {
  const query = queryTerms(input) || normalize(input);
  if (!query) return [];
  return topicIndex.filter(entry => state.domain === 'all' || entry.topic.domain === state.domain)
    .map(({topic,terms}) => ({topic, score:Math.max(...terms.map(term => score(term,query)))}))
    .filter(entry => entry.score > 0).sort((a,b) => b.score - a.score).slice(0,7);
}

let timer;
let controller;
let toastTimer;
function announce(message) {
  const toast = $('#toast');
  (document.querySelector('dialog[open]') || document.body).append(toast);
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
}
function changeTheme() {
  document.documentElement.dataset.theme = state.theme;
  $('#theme').innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon');
  $('#theme').setAttribute('aria-label', 'Switch to ' + (state.theme === 'dark' ? 'light' : 'dark') + ' theme');
  $('meta[name="theme-color"]').content = state.theme === 'dark' ? '#0c111b' : '#f6f7fa';
  drawWave();
}
$('#theme').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveStorage('theme',state.theme);
  changeTheme();
});

function renderDomains() {
  $('#domains').innerHTML = Object.entries(domains).map(([id, title]) =>
    '<button type="button" class="domain-pill" data-domain="' + id + '" aria-pressed="' + (id === state.domain) + '">' +
    icon(id === 'quantum' ? 'orbit' : id) + esc(title) + '</button>').join('');
}
function clearSuggestions() {
  state.highlight = -1;
  suggestions.hidden = true;
  search.setAttribute('aria-expanded','false');
  search.removeAttribute('aria-activedescendant');
}
function renderSuggestions() {
  const input = search.value.trim();
  state.suggestions = matches(input);
  state.highlight = -1;
  search.removeAttribute('aria-activedescendant');
  $('#clear-search').hidden = !input;
  suggestions.hidden = !input;
  search.setAttribute('aria-expanded', String(Boolean(input)));
  if (!input) return;
  suggestions.innerHTML = state.suggestions.map(({topic},index) =>
    '<li id="suggestion-' + index + '" role="option" aria-selected="false" data-match="' + index + '"><span>' +
    esc(topic.name) + '</span><small>' + esc(domains[topic.domain]) + '</small></li>').join('') +
    '<li id="suggestion-live" role="option" aria-selected="false" data-lookup>' + icon('search') +
    '<span>Look up “' + esc(input) + '”</span><small>External sources</small></li>';
}
function highlightSuggestion(index) {
  const options = [...suggestions.children];
  if (!options.length || suggestions.hidden) return;
  state.highlight = (index + options.length) % options.length;
  options.forEach((node,i) => node.setAttribute('aria-selected', String(i === state.highlight)));
  const current = options[state.highlight];
  search.setAttribute('aria-activedescendant',current.id);
  current.scrollIntoView({block:'nearest'});
}
function cancelLookup() {
  clearTimeout(timer);
  controller?.abort();
  controller = undefined;
}
function revealMobileResults() {
  if (!window.matchMedia('(max-width:650px)').matches) return;
  search.blur();
  workspace.scrollIntoView({block:'start'});
}
function openViewCase(id,index) {
  chooseTopic(id,{index});
  workspace.querySelector('.workspace-heading h2')?.focus({preventScroll:true});
  workspace.scrollIntoView({block:'start'});
}
function chooseTopic(id, options = {}) {
  const topic = byId.get(id);
  if (!topic) return;
  views.show('directory');
  cancelLookup();
  state.topic = topic;
  state.query = '';
  state.lookup = '';
  state.index = options.index ?? 0;
  state.compare = false;
  if (state.domain !== 'all' && state.domain !== topic.domain) state.domain = 'all';
  search.value = options.autofill === false ? '' : topic.name;
  $('#clear-search').hidden = !search.value;
  clearSuggestions();
  render();
}
function browse(domain = state.domain) {
  cancelLookup();
  state.domain = domain;
  state.topic = null;
  state.query = '';
  state.compare = false;
  state.lookup = '';
  search.value = '';
  $('#clear-search').hidden = true;
  clearSuggestions();
  render();
}
function selectCase(index) {
  if (!state.topic?.cases[index] || state.index === index) return;
  state.index = index;
  renderWorkspace();
}
function inputChanged() {
  cancelLookup();
  renderSuggestions();
  const query = search.value.trim();
  if (!query) { browse(); return; }
  if (!state.suggestions.length && query.length >= 3) {
    timer = setTimeout(() => startLookup(query,{keepSuggestions:true}), 480);
  } else if (state.query) {
    state.lookup = 'editing';
    renderWorkspace();
  }
}
search.addEventListener('input',inputChanged);
search.addEventListener('focus', () => { if (search.value.trim()) renderSuggestions(); });
search.addEventListener('keydown', event => {
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  if (suggestions.hidden && search.value.trim()) renderSuggestions();
  if (suggestions.hidden) return;
  event.preventDefault();
  const offset = event.key === 'ArrowDown' ? 1 : -1;
  highlightSuggestion(state.highlight === -1 && offset < 0 ? suggestions.children.length - 1 : state.highlight + offset);
});
searchForm.addEventListener('submit',event => {
  event.preventDefault();
  const query = search.value.trim();
  if (!query) return search.focus();
  if (state.highlight === state.suggestions.length && !suggestions.hidden) return startLookup(query);
  const candidate = state.suggestions[Math.max(0,state.highlight)] || matches(query)[0];
  if (candidate && (state.highlight >= 0 || candidate.score >= 57)) {
    chooseTopic(candidate.topic.id);
    revealMobileResults();
  } else startLookup(query);
});
suggestions.addEventListener('pointerdown', event => {
  if (event.target.closest('[role="option"]')) event.preventDefault();
});
suggestions.addEventListener('click',event => {
  const option = event.target.closest('[role="option"]');
  if (!option) return;
  if (option.hasAttribute('data-lookup')) startLookup(search.value.trim());
  else {
    chooseTopic(state.suggestions[Number(option.dataset.match)].topic.id);
    revealMobileResults();
  }
});
document.addEventListener('pointerdown',event => { if (!event.target.closest('.search-area')) clearSuggestions(); });
searchForm.addEventListener('focusout',event => {
  if (!event.relatedTarget?.closest('.search-area')) clearSuggestions();
});
$('#clear-search').addEventListener('click',() => { browse(); search.focus(); });

function renderBrowse() {
  const topics = catalog.filter(topic => state.domain === 'all' || topic.domain === state.domain);
  return '<div class="workspace-heading"><div><p class="eyebrow"><span class="accent-dot"></span> CONCEPT LIBRARY</p><h2>' +
    esc(state.domain === 'all' ? 'Browse physics concepts' : domains[state.domain]) +
    '</h2><p>Choose a concept to see its cases and resources.</p></div><span class="section-count">' +
    topics.length + ' concepts</span></div><div class="browse-grid">' + topics.map(topic =>
      '<button type="button" class="browse-card" data-topic="' + topic.id + '"><span class="resource-icon">' +
      icon(topic.domain === 'quantum' ? 'orbit' : topic.domain) + '</span><strong>' + esc(topic.name) +
      '</strong><span>' + esc(topic.description) + '</span><small>' + topic.cases.length + ' cases ' + icon('arrow') + '</small></button>'
    ).join('') + '</div>';
}
function compareTable(topic) {
  return '<div class="comparison" tabindex="0" role="region" aria-label="Case comparison"><table><caption>Compare ' + esc(topic.name) + ' cases</caption><thead><tr><th scope="col">Case</th><th scope="col">Key equation</th><th scope="col">When to use it</th><th scope="col">Common exam trap</th></tr></thead><tbody>' +
    topic.cases.map(section => '<tr><th scope="row">' + esc(section.title) + '</th><td class="equation">' +
      esc(section.equation) + '</td><td>' + esc(section.condition) + '</td><td>' + esc(section.trap) + '</td></tr>').join('') +
    '</tbody></table></div>';
}
function resourcesFor(topic,section) {
  if (!curatorEnabled) return section.resources;
  return [...section.resources, ...state.custom.filter(item => item.target === topic.id || item.target === caseKey(topic,section))];
}
function matchesLevel(resource) {
  return state.level === 'all' || [resource.level].flat().includes(state.level);
}
function levelSelect() {
  return '<label class="difficulty"><span>Difficulty</span><select data-level aria-label="Difficulty filter">' +
    Object.entries(shortLevels).map(([value,label]) => '<option value="' + value + '"' + (state.level === value ? ' selected' : '') + '>' +
      esc(value === 'foundation' ? levels.foundation : label) + '</option>').join('') + '</select></label>';
}
let displayedResources = [];
function resourceCards(resources) {
  displayedResources = resources.filter(matchesLevel);
  if (!displayedResources.length) return '<div class="empty">No resources at this difficulty. ' +
    '<button class="text-button" type="button" data-level-reset>Show all levels ' + icon('arrow') + '</button></div>';
  return '<div class="resource-grid">' + displayedResources.map((resource,index) => {
    const linkLabel = resource.search ? 'Open search' : {
      video:'Watch video', book:resource.companion ? 'Open companion reading' : 'Read section', paper:'Open reference', sim:'Launch simulation'
    }[resource.kind];
    const url = safeUrl(resource.url);
    const host = url ? new URL(url).hostname : '';
    const badge = resource.custom ? 'Local resource' : resource.kind === 'video' && host.endsWith('youtube.com') ? 'YouTube' :
      resource.openTextbook ? 'Free Textbook / PDF' : resource.kind === 'paper' && host === 'arxiv.org' && !resource.search ?
      'arXiv Paper' : resource.kind === 'sim' && !resource.search ? 'Interactive Sim' : kinds[resource.kind];
    return '<article class="resource-card kind-' + resource.kind + '"><div class="resource-top"><span class="resource-icon">' +
      icon(resource.kind) + '</span><span class="resource-type">' + esc(badge) + '</span></div>' +
      '<h4>' + esc(resource.title) + '</h4><p class="resource-source">' + esc(resource.source) + '</p>' +
      (resource.description ? '<p class="resource-description">' + esc(resource.description) + '</p>' : '') +
      '<span class="resource-tag">' + esc(resource.tag) + '</span><div class="resource-actions">' +
      (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + linkLabel + icon('arrow-up-right') + '</a>' : '') +
      (resource.fullBook ? '<a class="pdf-link" href="' + esc(resource.fullBook.url) +
        '" target="_blank" rel="noopener noreferrer" aria-label="Open full-book PDF">Full-book PDF ' + icon('download') + '</a>' : '') +
      '<button class="icon-button" type="button" data-copy="' + index + '" aria-label="Copy citation for ' + esc(resource.title) + '" title="Copy citation">' + icon('copy') + '</button>' +
      (curatorEnabled && resource.custom ? '<button class="icon-button" type="button" data-edit-resource="' + index +
        '" aria-label="Edit ' + esc(resource.title) + '" title="Edit custom resource">' + icon('edit') + '</button>' : '') +
      (curatorEnabled && resource.custom ? '<button class="icon-button" type="button" data-remove-resource="' + index + '" aria-label="Remove ' + esc(resource.title) +
        '" title="Remove custom resource">' + icon('close') + '</button>' : '') + '</div></article>';
  }).join('') + '</div>';
}
function workedExample(section) {
  const {intuition,limit,steps} = section.breakdown;
  return '<div class="breakdown-body"><div><h4>Physical intuition</h4><p>' + esc(intuition) +
    '</p></div><div><h4>When to use it and when it fails</h4><p>' + esc(limit) +
    '</p></div><div><h4>Mini worked example</h4><ol>' + steps.map(step => '<li>' + esc(step) + '</li>').join('') + '</ol></div></div>';
}
function readingDownloads() {
  const link = ({label,url}) => '<a href="' + esc(url) +
    '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' ' + icon('arrow-up-right') + '</a>';
  return '<details class="reading-downloads"><summary>' + icon('book') + ' Textbook &amp; lecture downloads</summary>' +
    '<div class="reading-download-grid"><div><h4>OpenStax full-book PDFs</h4>' +
    openstaxDownloads.map(book => '<div class="book-download">' + link(book) + ' ' +
      link({label:'Publisher page',url:book.publisher}) + '</div>').join('') +
    '</div><div><h4>MIT OpenCourseWare PDFs</h4>' + mitNotes.map(link).join('') + '</div></div></details>';
}
function renderConcept() {
  const topic = state.topic;
  const section = topic.cases[state.index];
  const pinned = state.queue.includes(caseKey(topic,section));
  return '<div class="workspace-heading"><div><p class="eyebrow"><span class="accent-dot"></span> ' +
    esc(domains[topic.domain].toUpperCase()) + '</p><h2 tabindex="-1">' + esc(topic.name) + '</h2><p>' + esc(topic.description) +
    '</p></div><button type="button" class="button compare-button" data-compare aria-expanded="' + state.compare + '">' +
    icon('compare') + ' Quick Compare Table</button></div>' + (state.compare ? compareTable(topic) : '') +
    '<div class="concept-layout"><section class="case-panel" aria-label="Sub-cases"><div class="pane-heading"><div><h3>Which case do you mean?</h3><p>Choose a specific context.</p></div><span class="section-count">' +
    topic.cases.length + ' cases</span></div><div class="case-options">' + topic.cases.map((option,index) =>
      '<div class="case-option"><button type="button" class="case-button" data-case="' + index + '" aria-pressed="' + (index === state.index) +
      '"><kbd>' + (index + 1) + '</kbd><span><strong>' + esc(option.title) + '</strong><small>' +
      esc(option.short) + '</small></span>' + icon('chevron') + '</button><button type="button" class="icon-button case-sheet-icon" data-case-sheet="' +
      index + '" title="Download Offline Study Sheet" aria-label="Download Offline Study Sheet for ' + esc(option.title) +
      '">' + icon('download') + '</button></div>').join('') + '</div></section>' +
    '<section class="case-detail" aria-label="Selected case resources"><div class="case-summary"><div class="pane-heading"><div><p class="eyebrow">SELECTED CASE</p><h3>' +
    esc(section.title) + '</h3></div><button type="button" class="button pin-button" data-pin aria-pressed="' + pinned +
    '">' + icon(pinned ? 'check' : 'bookmark') + (pinned ? ' Pinned' : ' Pin case') + '</button></div><p>' +
    esc(section.condition) + '</p><div class="equation">' + esc(section.equation) + '</div><p class="exam-trap"><strong>Exam trap</strong> ' +
    esc(section.trap) + '</p><button type="button" class="button primary study-sheet-button" data-case-sheet="' +
    state.index + '">' + icon('download') + ' Download Offline Study Sheet</button></div>' +
    '<section class="breakdown"><h3>First-Principles Breakdown &amp; Worked Example</h3>' + workedExample(section) + '</section>' +
    '<div class="resources-heading"><div><h3>Curated resources</h3></div>' + levelSelect() + '</div>' +
    readingDownloads() + resourceCards(resourcesFor(topic,section)) + (curatorEnabled ? '<button type="button" class="button add-resource" data-add>' +
    icon('plus') + ' Add custom resource</button>' : '') + '</section></div>';
}
function renderWorkspace() {
  workspace.innerHTML = state.topic ? renderConcept() : state.query ? renderLookup() : renderBrowse();
}
function render() {
  renderDomains();
  renderWorkspace();
  $('#queue-count').textContent = state.queue.length;
  if (queueDialog.open) renderQueue();
}

const lookupCache = new Map();
async function startLookup(query,{keepSuggestions = false} = {}) {
  if (!query) return;
  if (state.query === query && ['loading','done'].includes(state.lookup)) {
    if (!keepSuggestions) {
      clearSuggestions();
      revealMobileResults();
    }
    return;
  }
  cancelLookup();
  if (!keepSuggestions) clearSuggestions();
  state.topic = null;
  state.query = query;
  state.lookup = 'loading';
  state.results = [];
  const key = query.toLowerCase();
  const cached = lookupCache.get(key);
  if (cached) {
    state.results = cached;
    state.lookup = 'done';
    renderWorkspace();
    if (!keepSuggestions) revealMobileResults();
    return;
  }
  if (!navigator.onLine) {
    state.lookup = 'offline';
    renderWorkspace();
    if (!keepSuggestions) revealMobileResults();
    return;
  }
  renderWorkspace();
  if (!keepSuggestions) revealMobileResults();
  const current = new AbortController();
  controller = current;
  const timeout = setTimeout(() => current.abort(),6500);
  try {
    const {status,papers} = await PhysicsLookup.findPapers(query,{signal:current.signal});
    if (controller !== current) return;
    state.results = papers;
    state.lookup = status;
    if (status === 'done') {
      if (lookupCache.size >= 40) lookupCache.delete(lookupCache.keys().next().value);
      lookupCache.set(key,papers);
    }
  } catch {
    if (controller !== current) return;
    state.lookup = navigator.onLine ? 'unavailable' : 'offline';
  } finally {
    clearTimeout(timeout);
    if (controller === current) {
      controller = undefined;
      renderWorkspace();
    }
  }
}
function renderLookup() {
  const message = {
    loading:'Searching OpenAlex for open-access physics papers…',
    editing:'Update the search to look up a different topic.',
    offline:'The built-in concept library is available offline. These external links need internet access.',
    limited:'OpenAlex limited anonymous requests. The source searches below are available.',
    unavailable:'OpenAlex is temporarily unreachable. Try one of the source searches below.',
    done:state.results.length ? 'Open-access papers and targeted source searches.' : 'OpenAlex found no matching open-access papers. Try the source searches below.'
  }[state.lookup];
  return '<div class="workspace-heading"><div><p class="eyebrow"><span class="accent-dot"></span> EXTERNAL LOOKUP</p><h2>' +
    esc(state.query) + '</h2><p role="status">' + esc(message) + '</p></div>' + levelSelect() + '</div>' +
    resourceCards([...state.results,...PhysicsLookup.relatedSources(state.query)]);
}

function citation(resource, format = 'Markdown', number = 1) {
  const url = safeUrl(resource.url);
  if (format === 'APA') return (resource.author || resource.source) + ' (' + (resource.year || 'n.d.') + '). ' +
    resource.title + '.' + (resource.journal ? ' ' + resource.journal + '.' : '') + ' ' + url;
  if (format === 'IEEE') return '[' + number + '] ' + (resource.author || resource.source) + ', “' +
    resource.title + ',” ' + (resource.year ? resource.year + '. ' : '') + '[Online]. Available: ' + url;
  const label = (resource.citation || resource.title).replace(/[\[\]\\]/g,'\\$&').replace(/\s+/g,' ').trim();
  return '- [' + label + '](<' + url + '>)';
}
async function copy(value) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
    } else {
      const field = document.createElement('textarea');
      field.value = value;
      field.className = 'copy-helper';
      const returnFocus = document.activeElement;
      (document.querySelector('dialog[open]') || document.body).append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      returnFocus?.focus();
      if (!copied) throw new Error('Copy unavailable');
    }
    announce('Copied to clipboard.');
  } catch { announce('Clipboard access is unavailable in this browser.'); }
}
function updateQueue(key) {
  if (!caseIndex.has(key)) return;
  const pinned = state.queue.includes(key);
  state.queue = pinned ? state.queue.filter(item => item !== key) : [...state.queue,key];
  const saved = saveStorage('queue',state.queue);
  render();
  announce((pinned ? 'Removed from Study Queue.' : 'Pinned to Study Queue.') + (saved ? '' : ' This browser could not save the change.'));
}
function renderQueue() {
  const queue = $('#queue-content');
  $('#copy-bibliography').disabled = !state.queue.length;
  $('#download-queue').disabled = !state.queue.length;
  $('#queue-study-sheet').disabled = !state.queue.length;
  if (!state.queue.length) {
    queue.innerHTML = '<div class="empty-queue"><span class="resource-icon">' + icon('bookmark') +
      '</span><h3>Your queue is empty</h3><p>Pin a case to save its sources for your next study session.</p></div>';
    return;
  }
  const distribution = new Map();
  let minutes = 0;
  for (const key of state.queue) {
    const {topic,section} = caseIndex.get(key);
    minutes += studyMinutes(section);
    distribution.set(topic.domain,(distribution.get(topic.domain) || 0) + 1);
  }
  queue.innerHTML = '<div class="queue-overview"><h3>About ' + minutes + ' min</h3><p>' + state.queue.length +
    (state.queue.length === 1 ? ' case in your study pack' : ' cases in your study pack') + '</p><ul class="queue-distribution">' +
    [...distribution].map(([domain,count]) => '<li>' + esc(domains[domain]) + ' <strong>' + count + '</strong></li>').join('') +
    '</ul></div><ol class="queue-list">' + state.queue.map(key => {
    const {topic,section} = caseIndex.get(key);
    return '<li><button type="button" class="queue-item" data-queue-open="' + key + '"><small>' +
      esc(topic.name) + ' · ~' + studyMinutes(section) + ' min</small><strong>' + esc(section.title) + '</strong></button><button type="button" class="icon-button" data-queue-remove="' +
      key + '" aria-label="Remove ' + esc(section.title) + '">' + icon('close') + '</button></li>';
  }).join('') + '</ol>';
}
$('#open-queue').addEventListener('click', () => { renderQueue(); queueDialog.showModal(); });
queueDialog.addEventListener('click',event => {
  const remove = event.target.closest('[data-queue-remove]');
  if (remove) {
    updateQueue(remove.dataset.queueRemove);
    (queueDialog.querySelector('[data-queue-remove]') || queueDialog.querySelector('.dialog-head button')).focus();
  }
  const open = event.target.closest('[data-queue-open]');
  if (!open) return;
  const {topic,section} = caseIndex.get(open.dataset.queueOpen);
  queueDialog.close();
  chooseTopic(topic.id,{index:topic.cases.indexOf(section)});
  workspace.scrollIntoView({block:'start'});
});
function studyMinutes(section) {
  const reading = 12;
  const video = section.resources.find(resource => resource.kind === 'video');
  return reading + (video?.tag === 'Full University Lecture' ? 20 : 8) +
    (section.resources.some(resource => resource.kind === 'sim') ? 8 : 0);
}
function uniqueSources(resources) {
  const found = new Map();
  for (const resource of resources) {
    const url = safeUrl(resource.url);
    if (url) found.set(url + '\n' + resource.title,resource);
  }
  return [...found.values()];
}
function bibtex(resources,includeCurator) {
  const special = {'\\':'\\textbackslash{}','{':'\\{','}':'\\}','%':'\\%','&':'\\&','#':'\\#','_':'\\_','$':'\\$',
    '^':'\\textasciicircum{}','~':'\\textasciitilde{}'};
  const field = value => String(value).replace(/[\\{}%&#_$^~]/g,char => special[char]).replace(/\s+/g,' ').trim();
  const entries = resources.map((resource,index) => {
    const author = resource.author || resource.source;
    const key = 'physics' + normalize(author).split(' ')[0] + (resource.year || 'nd') + (index + 1);
    const fields = ['  title = {{' + field(resource.title) + '}}','  author = {{' + field(author) + '}}',
      ...(resource.year ? ['  year = {' + resource.year + '}'] : []),
      '  url = {' + safeUrl(resource.url).replaceAll('{','%7B').replaceAll('}','%7D') + '}'];
    return '@misc{' + key + ',\n' + fields.join(',\n') + '\n}';
  });
  if (includeCurator) {
    entries.push('@comment{' + field(curator.name) + '\n' +
      curator.links.map(link => link.label + ': ' + link.url).join('\n') + '}');
  }
  return entries.join('\n\n');
}
function studyGuide(entries,format,includeCurator) {
  const minutes = entries.reduce((sum,{section}) => sum + studyMinutes(section),0);
  const title = entries.length === 1 ? entries[0].section.title + ' — Study Sheet' : 'Physics Concept Router — Study Pack';
  if (format === 'Markdown') {
    const parts = ['# ' + title,'Estimated time: ' + minutes + ' minutes'];
    for (const {topic,section} of entries) {
      const {intuition,limit,steps} = section.breakdown;
      parts.push('## ' + topic.name + ' — ' + section.title + '\n\n' +
        '- Equation: ' + section.equation + '\n- Physical intuition: ' + intuition +
        '\n- When to use it and when it fails: ' + limit + '\n- Common trap: ' + section.trap +
        '\n\n### Worked example\n\n' + steps.map((step,index) => (index + 1) + '. ' + step).join('\n') +
        '\n\n### References\n\n' + uniqueSources(resourcesFor(topic,section)).map(resource => citation(resource)).join('\n'));
    }
    if (includeCurator) parts.push('---\n**' + curator.name + '**\n\n' +
      curator.links.map(({label,handle,url}) => '- [' + label + ' · ' + handle + '](' + url + ')').join('\n'));
    return parts.join('\n\n');
  }
  return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + esc(title) + '</title><style>' +
    'body{font:1rem/1.55 system-ui,sans-serif;color:#142235;max-width:52rem;padding:1rem;margin:auto}' +
    'h1,h2{font-family:Georgia,serif;line-height:1.2}h1{margin:.2rem 0}h2,h3,h4{break-after:avoid}h4{margin:1em 0 .25em}' +
    'p,ol,ul{margin:.3em 0 .75em}.label{font-size:.8rem;text-transform:uppercase;letter-spacing:.08em;color:#4a5666}' +
    'section,footer{border-top:1px solid #9ba5b0;margin-top:1.5rem;padding-top:.6rem}a{color:#165778;overflow-wrap:anywhere}' +
    '.equation{display:block;background:#f1f4f7;border:1px solid #bac5d2;padding:.6rem;overflow-wrap:anywhere;break-inside:avoid}' +
    '.curator-links a{display:inline-block;margin-right:.6rem}@media print{@page{margin:16mm}body{max-width:none;padding:0;font-size:10.5pt}' +
    '.print-hint{display:none}a{color:#142235}ol li,ul li{break-inside:avoid}}' +
    '</style></head><body><header><p class="label">Physics Concept Router</p><h1>' + esc(title) +
    '</h1><p>Estimated time: ' + minutes + ' minutes</p><p class="print-hint">Use your browser’s Print command to print or save as PDF. Reference links open online.</p></header><main>' +
    entries.map(({topic,section}) => '<section><p class="label">' + esc(topic.name) + '</p><h2>' + esc(section.title) +
      '</h2><p class="equation">' + esc(section.equation) + '</p><p><strong>Applies when</strong> ' +
      esc(section.condition) + '</p><p><strong>Common trap</strong> ' + esc(section.trap) + '</p>' +
      workedExample(section) + '<h3>References</h3><ul>' + uniqueSources(resourcesFor(topic,section)).map(resource =>
        '<li><a href="' + esc(safeUrl(resource.url)) + '">' + esc(resource.citation || resource.title) + '</a>' +
        (resource.fullBook ? ' · <a href="' + esc(resource.fullBook.url) + '">Full-book PDF</a>' : '') +
        '</li>').join('') + '</ul></section>').join('') + '</main>' +
    (includeCurator ? '<footer>' + curatorMarkup() + '</footer>' : '') + '</body></html>';
}
function downloadStudySheet(entries,filename,includeCurator = true) {
  if (!entries.length) return;
  download(studyGuide(entries,'HTML',includeCurator),filename,'text/html;charset=utf-8');
}
$('#queue-study-sheet').addEventListener('click',() => {
  downloadStudySheet(state.queue.map(key => caseIndex.get(key)),'physics-offline-study-pack.html',$('#include-curator').checked);
});
function queueExport() {
  const format = $('#citation-format').value;
  const includeCurator = $('#include-curator').checked;
  const entries = state.queue.map(key => caseIndex.get(key));
  if (format === 'Markdown' || format === 'HTML') return studyGuide(entries,format,includeCurator);
  const resources = uniqueSources(entries.flatMap(({topic,section}) => resourcesFor(topic,section)));
  if (format === 'BibTeX') return bibtex(resources,includeCurator);
  if (format === 'APA') resources.sort((a,b) => (a.author || a.source).localeCompare(b.author || b.source) || a.title.localeCompare(b.title));
  const references = resources.map((resource,index) => citation(resource,format,index + 1)).join('\n\n');
  return references + (includeCurator ? '\n\n' + curator.name + '\n' + curator.links.map(link => link.label + ': ' + link.url).join('\n') : '');
}
$('#citation-format').addEventListener('change',event => {
  $('#include-curator').checked = ['Markdown','HTML'].includes(event.target.value);
});
$('#copy-bibliography').addEventListener('click',() => { if (state.queue.length) copy(queueExport()); });
$('#download-queue').addEventListener('click',() => {
  if (!state.queue.length) return;
  const format = $('#citation-format').value;
  const extension = {Markdown:'md',HTML:'html',BibTeX:'bib'}[format] || 'txt';
  download(queueExport(),'physics-study-pack.' + extension,format === 'HTML' ? 'text/html;charset=utf-8' : 'text/plain;charset=utf-8');
});

function openResourceForm(resource = null) {
  if (!curatorEnabled || !state.topic || (resource && !state.custom.includes(resource))) return;
  editedResource = resource;
  const topic = state.topic;
  const form = $('#resource-form');
  form.reset();
  $('#resource-heading').textContent = resource ? 'Edit custom resource' : 'Add custom resource';
  $('#resource-error').hidden = true;
  const target = $('#resource-target');
  target.replaceChildren(new Option(topic.name + ' (all cases)',topic.id),
    ...topic.cases.map(section => new Option(section.title,caseKey(topic,section))));
  target.value = caseKey(topic,topic.cases[state.index]);
  const level = $('#resource-level');
  level.replaceChildren(...Object.entries(levels).map(([id,label]) => new Option(label,id)));
  level.value = state.level === 'all' ? 'undergraduate' : state.level;
  if (resource) {
    for (const field of ['title','url','target','kind','level']) form.elements[field].value = resource[field];
  }
  resourceDialog.showModal();
  form.elements.title.focus();
}
$('#resource-form').addEventListener('submit',event => {
  event.preventDefault();
  if (!curatorEnabled || !resourceDialog.open) return;
  const item = customResource(Object.fromEntries(new FormData(event.currentTarget)));
  const error = $('#resource-error');
  if (!item) {
    error.textContent = 'Enter a title and a valid HTTP or HTTPS URL.';
    error.hidden = false;
    return;
  }
  if (state.custom.some(resource => resource !== editedResource && resource.target === item.target && resource.url === item.url)) {
    error.textContent = 'This URL is already saved to the selected case or concept.';
    error.hidden = false;
    return;
  }
  const next = editedResource ? state.custom.map(resource => resource === editedResource ? item : resource) : [...state.custom,item];
  if (!saveStorage('custom',next)) {
    error.textContent = 'Your browser could not save this resource.';
    error.hidden = false;
    return;
  }
  state.custom = next;
  editedResource = null;
  resourceDialog.close();
  if (!matchesLevel(item)) state.level = 'all';
  renderWorkspace();
  workspace.querySelector('[data-add]')?.focus();
  announce('Custom resource saved.');
});
$('#open-backup').addEventListener('click', () => {
  if (!curatorEnabled) return;
  $('#backup-status').hidden = true;
  backupDialog.showModal();
});
function download(content,filename,type) {
  const href = URL.createObjectURL(new Blob([content],{type}));
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(href),1000);
}
$('#export-resources').addEventListener('click', () => {
  if (!curatorEnabled || !backupDialog.open) return;
  const resources = state.custom.map(({title,url,target,kind,level}) => ({title,url,target,kind,level}));
  download(JSON.stringify({version:1,resources},null,2),'physics-router-resources.json','application/json');
});
$('#import-resources').addEventListener('change',async event => {
  const input = event.currentTarget;
  const file = input.files[0];
  if (!file || !curatorEnabled || !backupDialog.open) { input.value = ''; return; }
  const status = $('#backup-status');
  status.hidden = false;
  try {
    if (file.size > 2_000_000) throw new Error('Backups must be smaller than 2 MB.');
    let data;
    try { data = JSON.parse(await file.text()); } catch { throw new Error('The selected file is not valid JSON.'); }
    if (!curatorEnabled || !backupDialog.open) return;
    if (data?.version !== 1 || !Array.isArray(data.resources)) throw new Error('Choose a Physics Concept Router version 1 backup.');
    const resources = data.resources.map(customResource);
    if (resources.includes(null)) throw new Error('The backup contains an invalid resource. No changes were saved.');
    const next = [...state.custom];
    const entries = new Set(next.map(item => item.target + '\n' + item.url));
    for (const resource of resources) {
      const key = resource.target + '\n' + resource.url;
      if (!entries.has(key)) { next.push(resource); entries.add(key); }
    }
    const count = next.length - state.custom.length;
    if (!saveStorage('custom',next)) throw new Error('Your browser could not save the imported resources.');
    state.custom = next;
    status.textContent = 'Imported ' + count + (count === 1 ? ' resource.' : ' resources.');
    renderWorkspace();
  } catch (error) {
    status.textContent = error.message;
  } finally { input.value = ''; }
});

document.addEventListener('click',event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.topic) {
    chooseTopic(data.topic);
    if (button.closest('.browse-grid')) workspace.querySelector('[data-case]')?.focus();
    else revealMobileResults();
  }
  if (data.domain) {
    browse(data.domain);
    $('#domains').querySelector('[aria-pressed="true"]')?.focus();
  }
  if (data.case !== undefined) {
    selectCase(Number(data.case));
    workspace.querySelector('[data-case][aria-pressed="true"]')?.focus();
  }
  if (data.compare !== undefined) {
    state.compare = !state.compare;
    renderWorkspace();
    workspace.querySelector('[data-compare]')?.focus();
  }
  if (data.pin !== undefined && state.topic) {
    updateQueue(caseKey(state.topic,state.topic.cases[state.index]));
    workspace.querySelector('[data-pin]')?.focus();
  }
  if (data.copy !== undefined) {
    const resource = displayedResources[Number(data.copy)];
    if (resource) copy((resource.citation || resource.title) + '\n' + resource.url);
  }
  if (data.caseSheet !== undefined && state.topic) {
    const topic = state.topic;
    const section = topic.cases[Number(data.caseSheet)];
    if (section) downloadStudySheet([{topic,section}],topic.id + '-' + section.id + '-study-sheet.html');
  }
  if (data.add !== undefined) openResourceForm();
  if (curatorEnabled && data.editResource !== undefined) {
    const resource = displayedResources[Number(data.editResource)];
    if (resource?.custom) openResourceForm(resource);
  }
  if (curatorEnabled && data.removeResource !== undefined) {
    const resource = displayedResources[Number(data.removeResource)];
    if (!resource?.custom || !state.custom.includes(resource)) return;
    const next = state.custom.filter(item => item !== resource);
    if (!saveStorage('custom',next)) return announce('Your browser could not remove this resource.');
    state.custom = next;
    renderWorkspace();
    workspace.querySelector('[data-add]')?.focus();
    announce('Custom resource removed.');
  }
  if (data.levelReset !== undefined) {
    state.level = 'all';
    renderWorkspace();
    workspace.querySelector('[data-level]')?.focus();
  }
});
workspace.addEventListener('change',event => {
  if (!event.target.matches('[data-level]')) return;
  state.level = event.target.value;
  renderWorkspace();
  workspace.querySelector('[data-level]')?.focus();
});
document.addEventListener('keydown',event => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || document.querySelector('dialog[open]')) return;
  if (event.key === 'Escape' && views.isDirectory()) {
    event.preventDefault();
    browse();
    search.focus();
    return;
  }
  if (event.target.closest('input, select, textarea, [contenteditable="true"]')) return;
  if (event.key === '/') { event.preventDefault(); views.show('directory'); search.focus(); search.select(); }
  if (views.isDirectory() && /^[1-4]$/.test(event.key)) {
    selectCase(Number(event.key) - 1);
    workspace.querySelector('[data-case][aria-pressed="true"]')?.focus({preventScroll:true});
  }
});

function drawWave() {
  const canvas = $('#wave');
  const {width,height} = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const scale = Math.min(window.devicePixelRatio || 1,2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale,scale);
  const light = state.theme === 'light';
  const gradient = ctx.createLinearGradient(0,height,width,0);
  gradient.addColorStop(0,'transparent');
  gradient.addColorStop(.35,light ? '#8a6c4b' : '#8a7259');
  gradient.addColorStop(.66,light ? '#b27432' : '#edb365');
  gradient.addColorStop(1,'transparent');
  for (let line = 0; line < 25; line++) {
    ctx.beginPath();
    ctx.strokeStyle = gradient;
    ctx.lineWidth = line === 12 ? 1.6 : .85;
    ctx.globalAlpha = line === 12 ? .9 : .23 + .38 * (1 - Math.abs(line - 12) / 12);
    for (let step = 0; step <= 185; step++) {
      const t = step / 185;
      const x = t * width;
      const envelope = Math.sin(t * Math.PI) ** .9;
      const spread = (line - 12) * (2.4 + 2.2 * envelope);
      const y = height * (.57 - .09 * t) + spread + envelope * (height * .23 *
        Math.sin(2 * Math.PI * (t * 1.55 - line * .012)) + height * .11 *
        Math.sin(2 * Math.PI * (t * 2.9 - line * .034)));
      if (step === 0) ctx.moveTo(x,y);
      else ctx.lineTo(x,y);
    }
    ctx.stroke();
  }
}
new ResizeObserver(drawWave).observe($('#wave'));
$('#catalog-count').textContent = catalog.length + ' concepts · ' + caseIndex.size + ' distinct cases';
changeTheme();
render();

if ('serviceWorker' in navigator && window.isSecureContext) {
  const offlineStatus = $('#offline-status');
  function showOfflineStatus() {
    offlineStatus.textContent = navigator.onLine ? 'Offline ready' : 'Offline library';
    offlineStatus.hidden = false;
  }
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(() => navigator.serviceWorker.ready)
    .then(() => {
      showOfflineStatus();
      window.addEventListener('online',showOfflineStatus);
      window.addEventListener('offline',showOfflineStatus);
    }).catch(() => { /* Browsing still works when service workers are unavailable. */ });
}
