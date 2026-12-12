'use strict';

const {catalog, domains, summaries, levels, regimeNames, openstaxDownloads, mitNotes} = window.PhysicsCatalog;
const $ = selector => document.querySelector(selector);
const icons = {
  spark:'<path d="M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6M19 16v5m-2.5-2.5h5"/>',
  fluids:'<path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13ZM8 15a4 4 0 0 0 4 4"/>',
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
  library:'<path d="M4 4v16M9 4v16M14 5l5 15" stroke-width="2.3"/>',
  quiz:'<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 13 2 2 4-4"/>',
  layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  orbit:'<ellipse cx="12" cy="12" rx="11" ry="4.2"/><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(-60 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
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
const views = createPhysicsViews({catalog,domains,regimeNames,esc,normalize:normalizeText,copy,openCase:openViewCase,icon,
  navigate,updateQueue,isPinned:key=>state.queue.includes(key),readStorage,saveStorage,announce});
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
  domain:'all', topic:null, index:-1, level:'all', compare:false, query:'',
  results:[], lookup:'', suggestions:[], highlight:-1,
  queue:[], custom:[], theme:readStorage('theme','light') === 'light' ? 'light' : 'dark'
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
const courses = new Map(Object.keys(summaries).map(domain=>{
  const topics = catalog.filter(topic=>topic.domain === domain);
  return [domain,{topics,count:topics.reduce((n,t)=>n+t.cases.length,0)}];
}));
const searchIndex = [
  ...[...courses.keys()].map(domain=>({domain,terms:[normalize(domains[domain])]})),
  ...catalog.flatMap(topic=>{
    const aliases = [topic.name,...topic.aliases].map(normalize);
    return topic.cases.map((section,index)=>({
      domain:topic.domain,topic,section,index,aliases,
      terms:[section.short,section.title,section.equation,section.latex,topic.name + ' ' + section.title].map(normalize),
      keywords:new Set(normalize([section.short,section.title,section.condition,section.breakdown.intuition].join(' ')).split(' '))
    }));
  })
];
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
  const best = terms => Math.max(...terms.map(term=>score(term,query)));
  const topicScores = new Map();
  const words = query.split(' ').filter(word=>word.length >= 3);
  return searchIndex.map(entry => {
    if (!entry.topic) return {...entry,score:best(entry.terms)};
    if (!topicScores.has(entry.topic)) topicScores.set(entry.topic,best(entry.aliases));
    // A topic alias may apply to several cases. Favor the one explaining the search words.
    const overlap = query === normalize(entry.topic.name) ? 0 : words.filter(word=>entry.keywords.has(word)).length;
    const alias = topicScores.get(entry.topic);
    return {...entry,score:Math.max(best(entry.terms),alias ? alias - 1 + overlap / (1 + words.length) : 0)};
  }).filter(entry => entry.score > 0).sort((a,b) => b.score - a.score);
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
  $('meta[name="theme-color"]').content = state.theme === 'dark' ? '#0c111b' : '#f5f8fd';
}
$('#theme').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveStorage('theme',state.theme);
  changeTheme();
});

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
  suggestions.innerHTML = state.suggestions.map(({topic,section,domain},index) =>
    '<li id="suggestion-' + index + '" role="option" aria-selected="false" data-match="' + index + '">' +
    icon(domain) + '<span>' + esc(section?.title || domains[domain]) + '<small>' +
    (topic ? esc(domains[domain]) + ' / ' + esc(topic.name) : 'Course folder') + '</small></span>' + icon('arrow') + '</li>').join('') +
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
  const topic = byId.get(id);
  if (index === undefined) navigate('course/' + topic.domain + '/' + id);
  else if (topic.cases[index]) navigate('case/' + caseKey(topic,topic.cases[index]));
}
function chooseMatch(match) {
  if (match.topic) openViewCase(match.topic.id,match.index);
  else navigate('course/' + match.domain);
}
function navigate(route) {
  if (location.hash !== '#' + route) history.pushState(null,'','#' + route);
  showRoute();
}
function showRoute({initial = false} = {}) {
  const [view,...parts] = location.hash.slice(1).split('/');
  const [id,slug] = parts;
  const entry = view === 'case' && caseIndex.get(id + '/' + slug);
  const course = view === 'course' && courses.get(id);
  const expanded = course && course.topics.find(topic=>topic.id === slug);
  const sameCourse = course && state.domain === id && state.index === -1 && !state.query && views.isDirectory();
  cancelLookup();
  clearSuggestions();
  search.value = '';
  $('#clear-search').hidden = true;
  Object.assign(state,{
    domain:entry ? entry.topic.domain : course ? id : 'all',
    topic:entry?.topic || expanded || null,
    index:entry ? entry.topic.cases.indexOf(entry.section) : -1,
    compare:false, query:'', lookup:''
  });
  views.show(['map','formulas','quiz'].includes(view) ? view : 'directory',parts);
  render();
  const selected = course ? workspace.querySelector('[data-topic][aria-expanded="true"]') : null;
  if (!initial && !sameCourse) window.scrollTo(0,0);
  selected?.closest('.topic').scrollIntoView({block:'nearest'});
  if (initial) return;
  const heading = views.isDirectory() ? selected || workspace.querySelector('h2') || $('#hero-title') : $('#alternate-view h2');
  heading?.focus({preventScroll:true});
  if (!sameCourse && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    (views.isDirectory() ? workspace : $('#alternate-view')).animate(
      [{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:190});
  }
}
window.addEventListener('popstate',()=>showRoute());
$('#view-switcher').addEventListener('click',event=>{
  const view = event.target.closest('[data-view]')?.dataset.view;
  if (view) navigate(view === 'directory' ? 'courses' : view);
});
$('.brand').addEventListener('click',event=>{
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  navigate('courses');
});
function clearSearch() {
  cancelLookup();
  if (state.query) showRoute();
  search.value = '';
  $('#clear-search').hidden = true;
  clearSuggestions();
  search.focus();
}
function inputChanged() {
  cancelLookup();
  renderSuggestions();
  const query = search.value.trim();
  if (!query) { clearSearch(); return; }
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
  if (candidate) chooseMatch(candidate);
  else startLookup(query);
});
suggestions.addEventListener('pointerdown', event => {
  if (event.target.closest('[role="option"]')) event.preventDefault();
});
suggestions.addEventListener('click',event => {
  const option = event.target.closest('[role="option"]');
  if (!option) return;
  if (option.hasAttribute('data-lookup')) startLookup(search.value.trim());
  else chooseMatch(state.suggestions[Number(option.dataset.match)]);
});
document.addEventListener('pointerdown',event => { if (!event.target.closest('.search-area')) clearSuggestions(); });
searchForm.addEventListener('focusout',event => {
  if (!event.relatedTarget?.closest('.search-area')) clearSuggestions();
});
$('#clear-search').addEventListener('click',clearSearch);

function courseInfo(id) {
  const {topics,count} = courses.get(id);
  return '<span class="course-art">' + PhysicsArt.tile(id) + '</span>' +
    '<span class="course-icon">' + icon(id) + '</span>' +
    '<strong class="course-title">' + esc(domains[id]) + '</strong>' +
    '<span class="summary">' + esc(summaries[id]) + '</span>' +
    '<span class="stats">' + icon('book') + topics.length + ' topics <i></i>' + icon('layers') + count + ' sub-cases</span>';
}
function library() {
  return '<div class="course-grid">' + [...courses.keys()].map(id =>
    '<button type="button" class="course-card" data-course="' + id + '" data-color="' + id + '">' +
    courseInfo(id) + '<span class="course-action">Open Course Folder ' + icon('arrow') + '</span></button>'
  ).join('') + '</div>';
}
function breadcrumb(section) {
  const {domain,topic} = state;
  const home = '<button type="button" data-course="all">All Courses</button>';
  const parent = '<button type="button" data-course="' + domain + '">' + esc(domains[domain]) + '</button>';
  const target = section ? 'data-topic="' + topic.id + '"' : 'data-course="all"';
  return '<nav class="breadcrumbs" aria-label="Breadcrumb"><button type="button" class="back" ' +
    target + '>' + icon('arrow') + (section ? 'Back to Topics' : 'Back to Courses') + '</button><div>' + home + icon('chevron') +
    (section ? parent + icon('chevron') + '<button type="button" data-topic="' + topic.id + '">' + esc(topic.name) +
    '</button>' + icon('chevron') + '<span aria-current="page">' + esc(section.title) + '</span>' :
    '<span aria-current="page">' + esc(domains[domain]) + '</span>') + '</div></nav>';
}
function courseView() {
  const {domain} = state;
  return breadcrumb() + '<div data-color="' + domain + '"><div class="overview"><h2 tabindex="-1">' +
    courseInfo(domain) + '</h2></div><h3 class="topics-heading">Course topics</h3><div class="topics">' +
    courses.get(domain).topics.map(topic => {
      const active = topic === state.topic;
      return '<div class="topic"><button type="button" class="topic-toggle" data-topic="' + topic.id +
        '" aria-expanded="' + active + '">' + icon('book') + '<span>' + esc(topic.name) + '</span><small>' +
        topic.cases.length + ' sub-cases</small>' + icon('down') + '</button>' +
        (active ? topicCases(topic) : '') + '</div>';
    }).join('') + '</div></div>';
}
function topicCases(topic) {
  return '<div class="topic-body"><p>' + esc(topic.description) + '</p>' + topic.cases.map((option,index) =>
    '<div class="case-option"><button type="button" class="case-button" data-case="' + index +
    '"><kbd>' + (index + 1) + '</kbd><span>' + esc(option.title) + '</span>' + icon('chevron') +
    '</button><button type="button" class="icon-button case-sheet-icon" data-case-sheet="' + index +
    '" title="Download Offline Study Sheet" aria-label="Download Offline Study Sheet for ' + esc(option.title) +
    '">' + icon('download') + '</button></div>').join('') +
    '<button class="button compare-button" type="button" data-compare aria-expanded="' + state.compare + '">' +
    icon('compare') + ' Quick Compare Table</button>' + (state.compare ? compareTable(topic) : '') + '</div>';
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
function workedExample(section,collapsible = false) {
  const {intuition,limit,steps} = section.breakdown;
  const list = '<ol>' + steps.map(step => '<li>' + esc(step) + '</li>').join('') + '</ol>';
  return '<div class="breakdown-body"><div><h4>Physical intuition</h4><p>' + esc(intuition) +
    '</p></div><div><h4>When to use it and when it fails</h4><p>' + esc(limit) + '</p></div>' +
    (collapsible ? '<details class="worked" data-key="' + section.id + '"><summary>Worked example</summary>' +
      list + '</details>' : '<div><h4>Mini worked example</h4>' + list + '</div>') + '</div>';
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
// Keep the chosen mode when pinning or filtering the current workspace.
const promptState = {key:'',mode:'derive',include:true};
function promptDock(topic,section) {
  const key = caseKey(topic,section);
  if (promptState.key!==key) Object.assign(promptState,{key,mode:'derive',include:true});
  const modes = PhysicsPrompts.modes.map(({id,label,icon:name})=>
    '<button type="button" data-prompt-mode="'+id+'" aria-pressed="'+(promptState.mode===id)+'">'+
    icon(name)+'<span>'+esc(label)+'</span></button>').join('');
  return '<section class="prompt-dock panel" aria-labelledby="prompt-title">'+
    '<div class="prompt-head"><h3 id="prompt-title">'+icon('spark')+'Copy AI Study Prompt</h3>'+
    '<label class="context-switch"><input type="checkbox" id="prompt-context" role="switch"'+(promptState.include?' checked':'')+
    '><span></span>Include Equation &amp; Textbook Context</label></div>'+
    '<div role="group" class="prompt-modes" aria-label="Study prompt mode">'+modes+'</div>'+
    '<div class="prompt-body"><div class="prompt-head"><label for="prompt-preview">Prompt preview</label>'+
    '<button class="button primary" type="button" data-copy-prompt aria-live="polite">'+icon('copy')+'Copy Prompt</button></div>'+
    '<textarea id="prompt-preview" readonly spellcheck="false">'+esc(PhysicsPrompts.build(topic,section,promptState.mode,promptState.include))+
    '</textarea></div><p>Paste into your preferred AI tutor. Nothing is sent automatically.</p></section>';
}
function refreshPrompt() {
  const {topic,index} = state;
  for (const option of workspace.querySelectorAll('[data-prompt-mode]')) {
    option.setAttribute('aria-pressed',String(option.dataset.promptMode===promptState.mode));
  }
  const preview = $('#prompt-preview');
  preview.value = PhysicsPrompts.build(topic,topic.cases[index],promptState.mode,promptState.include);
  preview.scrollTop = 0;
  resetCopyButton(workspace.querySelector('[data-copy-prompt]'));
}
function resetCopyButton(button) {
  clearTimeout(button.copyTimer);
  button.classList.remove('copied');
  button.innerHTML = icon('copy')+'Copy Prompt';
}
async function copyPrompt(button,value) {
  if (!await copy(value,false) || !button.isConnected) return;
  if (button.hasAttribute('data-copy-prompt') && value!==$('#prompt-preview').value) return;
  resetCopyButton(button);
  button.classList.add('copied');
  button.innerHTML = icon('check')+'Copied!';
  button.copyTimer = setTimeout(()=>resetCopyButton(button),2000);
}
workspace.addEventListener('change',event=>{
  if (event.target.id!=='prompt-context') return;
  promptState.include = event.target.checked;
  refreshPrompt();
});
workspace.addEventListener('click',event=>{
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.promptMode) {
    promptState.mode = button.dataset.promptMode;
    refreshPrompt();
  }
  if (button.hasAttribute('data-copy-prompt')) copyPrompt(button,$('#prompt-preview').value);
});

function dock(topic,section) {
  const pinned = state.queue.includes(caseKey(topic,section));
  const labels = {book:'Open Textbook / Free PDF',video:'Watch Video Explanation',paper:'Read Reference Paper',sim:'Launch Simulation'};
  const actions = Object.entries(labels).map(([kind,label])=>{
    const resource = section.resources.find(item=>item.kind === kind);
    const link = resource ? 'a href="' + esc(safeUrl(resource.url)) + '" target="_blank" rel="noopener noreferrer" title="' +
      esc(resource.title) + '"' : 'button type="button" data-model';
    return '<' + link + ' class="action kind-' + kind + '">' + icon(kind) + label +
      icon(resource ? 'arrow-up-right' : 'chevron') + (resource ? '</a>' : '</button>');
  }).join('');
  const guide = section.guide || PhysicsModels.guide(section);
  return '<aside class="action-dock panel"><h3>Action Dock</h3>' + actions +
    '<div class="guide"><h4>Interactive Simulation Guide</h4><p class="guide-label">What to tweak &amp; observe</p><p>' +
    esc(guide) + '</p></div><button type="button" class="action pin-button" data-pin aria-pressed="' + pinned + '">' +
    icon(pinned ? 'check' : 'plus') + (pinned ? 'In Study Queue' : 'Add to Study Queue') +
    '</button><button type="button" class="action" data-case-sheet="' + state.index + '">' +
    icon('download') + 'Download Offline Sheet</button></aside>' + promptDock(topic,section);
}
function renderConcept() {
  const topic = state.topic;
  const section = topic.cases[state.index];
  return breadcrumb(section) + '<h2 class="case-title" tabindex="-1">' + esc(section.title) + '</h2>' +
    '<div class="case-layout"><section class="explanation panel"><h3>Governing equation</h3>' +
    '<p class="equation">' + esc(section.equation) + '</p><p>' + esc(section.condition) + '</p>' +
    workedExample(section,true) + '<p class="exam-trap"><strong>Exam trap</strong> ' + esc(section.trap) +
    '</p></section>' + dock(topic,section) + '</div>' +
    '<div class="resources-heading"><h3>References &amp; citations</h3>' + levelSelect() + '</div>' +
    readingDownloads() + resourceCards(resourcesFor(topic,section)) + (curatorEnabled ? '<button type="button" class="button add-resource" data-add>' +
    icon('plus') + ' Add custom resource</button>' : '');
}
function renderWorkspace() {
  const home = state.domain === 'all' && !state.query;
  $('.hero').classList.toggle('compact',!home || !views.isDirectory());
  if (!views.isDirectory()) {
    workspace.replaceChildren();
    return;
  }
  const opened = workspace.querySelector('.worked[open]')?.dataset.key;
  workspace.innerHTML = state.query ? renderLookup() : home ? library() : state.index < 0 ? courseView() : renderConcept();
  const example = workspace.querySelector('.worked');
  if (example && opened === example.dataset.key) example.open = true;
}
function render() {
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
  views.show('directory');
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
async function copy(value,notify = true) {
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
    if (notify) announce('Copied to clipboard.');
    return true;
  } catch {
    announce('Clipboard access is unavailable in this browser.');
    return false;
  }
}
function updateQueue(key) {
  if (!caseIndex.has(key)) return;
  const pinned = state.queue.includes(key);
  state.queue = pinned ? state.queue.filter(item => item !== key) : [...state.queue,key];
  const saved = saveStorage('queue',state.queue);
  views.syncPracticePin();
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
  queue.innerHTML = '<div class="queue-overview"><div class="prompt-head"><h3>About ' + minutes + ' min</h3>' +
    '<button type="button" class="button" data-queue-prompt aria-live="polite" title="Copy a combined AI study session for all pinned cases">' +
    icon('copy') + 'Copy Prompt</button></div><p>' + state.queue.length +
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
  const promptButton = event.target.closest('[data-queue-prompt]');
  if (promptButton) {
    const entries = state.queue.map(key=>caseIndex.get(key));
    return copyPrompt(promptButton,PhysicsPrompts.session(entries));
  }
  const remove = event.target.closest('[data-queue-remove]');
  if (remove) {
    updateQueue(remove.dataset.queueRemove);
    (queueDialog.querySelector('[data-queue-remove]') || queueDialog.querySelector('.dialog-head button')).focus();
  }
  const open = event.target.closest('[data-queue-open]');
  if (!open) return;
  const {topic,section} = caseIndex.get(open.dataset.queueOpen);
  queueDialog.close();
  openViewCase(topic.id,topic.cases.indexOf(section));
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
    const topic = byId.get(data.topic);
    const collapse = state.index === -1 && state.topic === topic;
    navigate('course/' + topic.domain + (collapse ? '' : '/' + topic.id));
    if (collapse) workspace.querySelector('[data-topic="' + topic.id + '"]').focus({preventScroll:true});
  }
  if (data.course) navigate(data.course === 'all' ? 'courses' : 'course/' + data.course);
  if (data.case !== undefined) openViewCase(state.topic.id,Number(data.case));
  if (data.model !== undefined) PhysicsModels.launch(state.topic.cases[state.index]);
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
  if (event.key === 'Escape' && (views.isDirectory() || event.target === search)) {
    event.preventDefault();
    clearSearch();
    return;
  }
  if (event.target.closest('input, select, textarea, [contenteditable="true"]')) return;
  if (event.key === '/') { event.preventDefault(); search.focus(); search.select(); }
  if (views.isDirectory() && /^[1-4]$/.test(event.key)) {
    if (state.topic) openViewCase(state.topic.id,Number(event.key) - 1);
  }
});

$('.hero-art').innerHTML = PhysicsArt.hero();
$('.intro').textContent = 'Choose a course or search across ' + catalog.length + ' topics and ' + caseIndex.size + ' sub-cases.';
$('#catalog-count').textContent = catalog.length + ' concepts · ' + caseIndex.size + ' distinct cases';
changeTheme();
showRoute({initial:true});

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
