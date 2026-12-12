'use strict';

function createPhysicsViews({catalog, domains, regimeNames, esc, normalize, copy, openCase, safeUrl, icon}) {
  const navigation = document.querySelector('#view-switcher');
  const directory = document.querySelector('#directory');
  const pane = document.querySelector('#alternate-view');
  const byId = new Map(catalog.map(topic => [topic.id,topic]));
  const cases = catalog.flatMap(topic => topic.cases.map((section,index) => ({
    topic,section,index,key:topic.id + '/' + section.id,
    searchable:normalize([topic.name,topic.aliases.join(' '),section.title,section.equation,section.latex,section.condition].join(' '))
  })));
  const mapGroups = [
    ['Mathematical Foundations',topic => topic.domain === 'math'],
    ['Classical & EM',topic => ['mechanics','em'].includes(topic.domain)],
    ['Waves & Optics',topic => topic.domain === 'waves'],
    ['Quantum & Statistical',topic => ['quantum','thermo'].includes(topic.domain)],
    ['Applied / Modern',topic => ['solid','geo','comp','astro'].includes(topic.domain)]
  ];
  const mapNodes = new Map();
  let height = 0;
  const mapHeadings = mapGroups.map(([label,belongs],column) => {
    const topics = catalog.filter(belongs);
    const x = 16 + column * 230;
    topics.forEach((topic,row) => mapNodes.set(topic.id,{x,y:54 + row * 44,topic}));
    height = Math.max(height,64 + topics.length * 44);
    return '<text class="map-label" x="' + x + '" y="26">' + esc(label) + '</text>';
  });
  const mapEdges = [...mapNodes.values()].flatMap(node => node.topic.prerequisites.map(id => {
    const prerequisite = mapNodes.get(id);
    const fromRight = prerequisite.x < node.x;
    const from = prerequisite.x + (fromRight ? 204 : 0);
    const to = node.x + (fromRight ? 0 : 204 * Number(prerequisite.x > node.x));
    const bend = from === to ? from - 29 : (from + to) / 2;
    return '<path data-from="' + id + '" data-to="' + node.topic.id + '" d="M' + from + ' ' + (prerequisite.y + 17) +
      ' C' + bend + ' ' + (prerequisite.y + 17) + ' ' + bend + ' ' + (node.y + 17) + ' ' + to + ' ' + (node.y + 17) + '"/>';
  }));
  let active = 'directory';
  let zoom = 1;
  let formulaQuery = '';
  let formulaDomain = 'all';
  let formulaRegime = 'all';
  let drill = [];
  let questionIndex = 0;
  let answers = [];
  let finished = false;
  const svgWidth = 1166;

  function heading(label,title,description) {
    return '<div class="workspace-heading"><div><p class="eyebrow"><span class="accent-dot"></span> ' + label +
      '</p><h2 tabindex="-1">' + title + '</h2><p>' + description + '</p></div></div>';
  }
  function show(view,{focus = false} = {}) {
    if (!navigation.querySelector('[data-view="' + view + '"]')) return;
    active = view;
    for (const button of navigation.querySelectorAll('[data-view]')) button.setAttribute('aria-pressed',String(button.dataset.view === view));
    directory.hidden = view !== 'directory';
    pane.hidden = !directory.hidden;
    if (view === 'directory') return;
    if (view === 'map') renderMap();
    if (view === 'formulas') renderFormulas();
    if (view === 'quiz') renderQuiz();
    if (focus) pane.querySelector('h2').focus();
  }

  function resizeMap(scroll) {
    const svg = pane.querySelector('svg.map-canvas');
    const mapWidth = Math.round(Math.max(850,scroll.clientWidth) * zoom);
    svg.style.width = mapWidth + 'px';
    svg.style.height = Math.round(mapWidth * height / svgWidth) + 'px';
    const meter = pane.querySelector('#map-zoom');
    meter.textContent = Math.round(zoom * 100) + '%';
    pane.querySelector('[data-map-zoom="in"]').disabled = zoom >= 1.8;
    pane.querySelector('[data-map-zoom="out"]').disabled = zoom <= .6;
  }
  function nodeLabel(name) {
    if (name.length < 30) return '<text y="21">' + esc(name) + '</text>';
    const words = name.split(' ');
    const first = [];
    while (words.length && [...first,words[0]].join(' ').length <= 30) first.push(words.shift());
    if (!first.length) return '<text y="21">' + esc(name) + '</text>';
    return '<text y="14">' + esc(first.join(' ')) + '<tspan x="0" dy="13">' + esc(words.join(' ')) + '</tspan></text>';
  }
  function renderMap() {
    pane.innerHTML = heading('CONCEPT DEPENDENCIES','Prerequisite Map','Hover or focus a concept to trace its prerequisites. Select a node to open it in the directory.') +
      '<div class="map-panel"><div class="map-controls"><span id="map-status" role="status">Scroll to explore all five pillars.</span><div>' +
      '<button class="icon-button" type="button" data-map-zoom="out" aria-label="Zoom out">−</button>' +
      '<button class="button" id="map-zoom" type="button" data-map-zoom="reset" aria-label="Reset zoom">100%</button>' +
      '<button class="icon-button" type="button" data-map-zoom="in" aria-label="Zoom in">+</button></div></div>' +
      '<div class="map-scroll" tabindex="0" role="region" aria-label="Scrollable prerequisite graph"><svg class="map-canvas" viewBox="0 0 ' +
      svgWidth + ' ' + height + '" aria-label="Network of ' + catalog.length + ' physics concepts">' +
      mapHeadings.join('') + '<g class="map-edges" aria-hidden="true">' + mapEdges.join('') + '</g>' +
      [...mapNodes.values()].map(({topic,x,y}) => '<g class="map-node" role="button" tabindex="0" aria-label="' +
        esc(topic.name) + '" data-map-node="' + topic.id + '" transform="translate(' + x + ' ' + y +
        ')"><rect width="204" height="34" rx="7"/><svg x="9" y="0" width="187" height="34" overflow="hidden">' +
        nodeLabel(topic.name) + '</svg><title>' + esc(topic.name) + '</title></g>').join('') + '</svg></div></div>';
    const scroll = pane.querySelector('.map-scroll');
    const svg = pane.querySelector('.map-canvas');
    let focused = '';
    let hovered = '';
    function updateHighlight() {
      const id = hovered || focused;
      const chain = new Set();
      function visit(key) {
        if (chain.has(key)) return;
        chain.add(key);
        byId.get(key).prerequisites.forEach(visit);
      }
      if (id) visit(id);
      svg.classList.toggle('is-tracing',Boolean(id));
      svg.querySelectorAll('[data-map-node]').forEach(node => {
        node.classList.toggle('in-chain',chain.has(node.dataset.mapNode));
        node.classList.toggle('chain-origin',node.dataset.mapNode === id);
      });
      svg.querySelectorAll('[data-from]').forEach(edge => edge.classList.toggle('in-chain',chain.has(edge.dataset.from) && chain.has(edge.dataset.to)));
      pane.querySelector('#map-status').textContent = id ? byId.get(id).name + ' · ' + (chain.size - 1) + ' prerequisites' :
        'Scroll to explore all five pillars.';
    }
    svg.addEventListener('pointerover',event => { hovered = event.target.closest('[data-map-node]')?.dataset.mapNode || ''; updateHighlight(); });
    svg.addEventListener('pointerleave',() => { hovered = ''; updateHighlight(); });
    svg.addEventListener('focusin',event => { focused = event.target.closest('[data-map-node]')?.dataset.mapNode || ''; updateHighlight(); });
    svg.addEventListener('focusout',event => { focused = event.relatedTarget?.closest('[data-map-node]')?.dataset.mapNode || ''; updateHighlight(); });
    svg.addEventListener('click',event => {
      const node = event.target.closest('[data-map-node]');
      if (node) openCase(node.dataset.mapNode,0);
    });
    svg.addEventListener('keydown',event => {
      const node = event.target.closest('[data-map-node]');
      if (node && ['Enter',' '].includes(event.key)) { event.preventDefault(); openCase(node.dataset.mapNode,0); }
    });
    pane.querySelector('.map-controls').addEventListener('click',event => {
      const control = event.target.closest('[data-map-zoom]')?.dataset.mapZoom;
      if (!control) return;
      const oldWidth = svg.clientWidth;
      const left = (scroll.scrollLeft + scroll.clientWidth / 2) / oldWidth;
      const top = scroll.scrollTop / oldWidth;
      zoom = control === 'reset' ? 1 : Math.round(Math.max(.6,Math.min(1.8,zoom + (control === 'in' ? .2 : -.2))) * 10) / 10;
      resizeMap(scroll);
      scroll.scrollLeft = left * svg.clientWidth - scroll.clientWidth / 2;
      scroll.scrollTop = top * svg.clientWidth;
    });
    resizeMap(scroll);
  }

  function renderFormulas() {
    const options = (entries,selected) => Object.entries(entries).map(([key,label]) =>
      '<option value="' + key + '"' + (key === selected ? ' selected' : '') + '>' + esc(label) + '</option>').join('');
    pane.innerHTML = heading('GOVERNING EQUATIONS','Formula &amp; Regime Index','Find an equation and check where it applies before using it.') +
      '<div class="formula-controls"><label>Search formulas<input id="formula-search" type="search" placeholder="Concept, equation, or condition…" value="' + esc(formulaQuery) +
      '"></label><label>Domain<select id="formula-domain">' + options(domains,formulaDomain) + '</select></label>' +
      '<label>Regime<select id="formula-regime">' + options({all:'All regimes',...regimeNames},formulaRegime) + '</select></label></div>' +
      '<p id="formula-count" class="results-count" role="status"></p><div id="formula-results"></div>';
    pane.querySelector('#formula-search').addEventListener('input',event => { formulaQuery = event.target.value; renderFormulaResults(); });
    pane.querySelector('#formula-domain').addEventListener('change',event => { formulaDomain = event.target.value; renderFormulaResults(); });
    pane.querySelector('#formula-regime').addEventListener('change',event => { formulaRegime = event.target.value; renderFormulaResults(); });
    pane.querySelector('#formula-results').addEventListener('click',event => {
      const button = event.target.closest('[data-formula]');
      if (!button) return;
      const {topic,section,index} = cases[Number(button.dataset.formula)];
      if (button.dataset.action === 'open') openCase(topic.id,index);
      else copy(button.dataset.action === 'latex' ? section.latex : section.equation);
    });
    renderFormulaResults();
  }
  function renderFormulaResults() {
    const words = normalize(formulaQuery).split(' ').filter(Boolean);
    const filtered = cases.map((entry,index) => ({...entry,row:index})).filter(({topic,section,searchable}) =>
      (formulaDomain === 'all' || topic.domain === formulaDomain) &&
      (formulaRegime === 'all' || section.regime === formulaRegime) && words.every(word => searchable.includes(word)));
    pane.querySelector('#formula-count').textContent = filtered.length + ' of ' + cases.length + ' equations';
    pane.querySelector('#formula-results').innerHTML = Object.entries(regimeNames).map(([key,label]) => {
      const rows = filtered.filter(entry => entry.section.regime === key);
      if (!rows.length) return '';
      return '<section class="formula-group"><h3>' + esc(label) + ' <span class="section-count">' + rows.length + '</span></h3><div class="formula-grid">' +
        rows.map(({topic,section,row}) => '<article class="formula-card"><p class="eyebrow">' + esc(topic.name) + '</p><h4>' +
          esc(section.title) + '</h4><p class="equation">' + esc(section.equation) + '</p><p>' + esc(section.condition) +
          '</p><div class="formula-actions"><button class="text-button" type="button" data-formula="' + row + '" data-action="open">Open case ' +
          icon('arrow') + '</button><div><button class="button" type="button" data-formula="' + row + '" data-action="unicode">Copy Unicode</button>' +
          '<button class="button" type="button" data-formula="' + row + '" data-action="latex">Copy LaTeX</button></div></div></article>').join('') + '</div></section>';
    }).join('') || '<div class="empty">No equations match these filters.</div>';
  }

  function shuffled(values) {
    const result = [...values];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i],result[j]] = [result[j],result[i]];
    }
    return result;
  }
  function startDrill() {
    const diverse = shuffled(Object.keys(domains).filter(key => key !== 'all')).slice(0,5);
    drill = diverse.map(domain => {
      const answer = shuffled(cases.filter(entry => entry.topic.domain === domain))[0];
      const distractors = shuffled(cases.filter(entry => entry.topic.id !== answer.topic.id &&
        (entry.topic.domain === domain || entry.section.regime === answer.section.regime)));
      const options = [answer];
      for (const entry of distractors) {
        if (options.every(option => option.topic.id !== entry.topic.id)) options.push(entry);
        if (options.length === 4) break;
      }
      return {answer,options:shuffled(options)};
    });
    questionIndex = 0;
    answers = [];
    finished = false;
  }
  function renderQuiz(focus = false) {
    let content = heading('FIVE-QUESTION DRILL','Quick Self-Check','Read the physical conditions and choose the case that fits.');
    if (!drill.length) {
      content += '<div class="quiz-card"><h3>Can you identify the regime?</h3><p>Each answer reveals the governing equation, a common trap, and a resource.</p>' +
        '<button type="button" class="button primary" data-quiz-start>Start drill ' + icon('arrow') + '</button></div>';
    } else if (finished) {
      const correct = answers.filter((choice,index) => choice === drill[index].answer.key).length;
      content += '<div class="quiz-card"><h3 tabindex="-1" data-quiz-focus>' + correct + ' / ' + drill.length + ' correct</h3>' +
        '<ol class="quiz-review">' + drill.map(({answer},index) => '<li>' + (answer.key === answers[index] ? 'Correct: ' : 'Review: ') +
          '<button type="button" class="text-button" data-quiz-case="' + index + '">' + esc(answer.section.title) + '</button></li>').join('') + '</ol>' +
        '<button type="button" class="button primary" data-quiz-start>New drill ' + icon('arrow') + '</button></div>';
    } else {
      const {answer,options} = drill[questionIndex];
      const selected = answers[questionIndex];
      const correct = selected === answer.key;
      const {section} = answer;
      const links = section.resources.filter(resource => ['video','book','paper'].includes(resource.kind)).slice(0,3);
      content += '<div class="quiz-card"><p class="eyebrow">QUESTION ' + (questionIndex + 1) + ' OF ' + drill.length +
        '</p><h3 tabindex="-1" data-quiz-focus>' + esc(section.condition) + '</h3><div class="quiz-options">' + options.map((entry,index) =>
          '<button type="button" class="button quiz-option' + (selected && entry.key === answer.key ? ' correct' :
            selected === entry.key ? ' incorrect' : '') + '" data-quiz-option="' + index + '"' + (selected ? ' disabled' : '') +
          '><kbd>' + (index + 1) + '</kbd><span>' + esc(entry.section.title) + '</span></button>').join('') + '</div>' +
        (selected ? '<div class="quiz-feedback" tabindex="-1" data-quiz-feedback><h4>' + (correct ? 'Correct' : 'The best match is ' + esc(section.title)) +
          '</h4><p>' + esc(section.condition) + '</p><p class="equation">' + esc(section.equation) + '</p><p>' + esc(section.trap) + '</p><div class="quiz-links">' +
          links.map(link => '<a href="' + esc(safeUrl(link.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(link.title) + ' ' + icon('arrow-up-right') + '</a>').join('') +
          '</div><button type="button" class="text-button" data-quiz-case="' + questionIndex + '">Open full case ' + icon('arrow') +
          '</button></div><button type="button" class="button primary" data-quiz-next>' + (questionIndex === drill.length - 1 ? 'See results' : 'Next question') + ' ' + icon('arrow') + '</button>' : '') + '</div>';
    }
    pane.innerHTML = content;
    if (focus) pane.querySelector('[data-quiz-feedback], [data-quiz-focus]')?.focus();
    pane.querySelector('.quiz-card').addEventListener('click',event => {
      const button = event.target.closest('button');
      if (!button) return;
      if ('quizCase' in button.dataset) {
        const {topic,index} = drill[Number(button.dataset.quizCase)].answer;
        openCase(topic.id,index);
        return;
      }
      if ('quizStart' in button.dataset) startDrill();
      if ('quizOption' in button.dataset) answers[questionIndex] = drill[questionIndex].options[Number(button.dataset.quizOption)].key;
      if ('quizNext' in button.dataset) {
        if (questionIndex + 1 === drill.length) finished = true;
        else questionIndex++;
      }
      renderQuiz(true);
    });
  }

  navigation.addEventListener('click',event => {
    const button = event.target.closest('[data-view]');
    if (button && button.dataset.view !== active) show(button.dataset.view,{focus:true});
  });
  window.addEventListener('resize',() => { if (active === 'map') resizeMap(pane.querySelector('.map-scroll')); });
  return {show,isDirectory:() => active === 'directory'};
}
