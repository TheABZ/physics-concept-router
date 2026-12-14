'use strict';

function createPhysicsViews({vault, catalog, domains, regimeNames, esc, normalize, copy, openCase, icon, navigate, updateQueue, isPinned, readStorage, saveStorage, announce}) {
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
    ['Mechanics, Fluids & EM',topic => ['mechanics','em','fluids'].includes(topic.domain)],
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
  const svgWidth = 1166;

  function heading(label,title,description) {
    return '<div class="workspace-heading"><div><p class="eyebrow"><span class="accent-dot"></span> ' + label +
      '</p><h2 tabindex="-1">' + title + '</h2><p>' + description + '</p></div></div>';
  }
  function show(view,parts=[]) {
    cbt.leave();
    if (view!=='challenge' && view!=='about' && view!=='curator' && !navigation.querySelector('[data-view="' + view + '"]')) return;
    active = view;
    for (const button of navigation.querySelectorAll('[data-view]')) button.setAttribute('aria-pressed',String(button.dataset.view === view));
    directory.hidden = view !== 'directory';
    pane.hidden = !directory.hidden;
    if (view === 'directory') { pane.replaceChildren(); return; }
    if (view==='about') renderAbout(pane,esc,icon);
    if (view==='dashboard') showDashboard(pane);
    if (view==='revision') showRevision(pane,parts);
    if (view==='cbt') cbt.show(parts);
    if (view==='challenge') cbt.challenge(parts);
    if (view==='lab') LabPlotter.show(pane);
    if (view==='calculator') PhysicsCalculator.show(pane);
    if (view==='curator') admin.show(pane);
    if (view === 'map') renderMap();
    if (view === 'formulas') renderFormulas();
    if (view === 'quiz') renderPractice(parts);
    if (view === 'vault') vault.show(pane,parts);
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
    pane.innerHTML = heading('CONCEPT DEPENDENCIES','Prerequisite Map','Hover or focus a concept to trace its prerequisites. Select a node to open its course folder.') +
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
      if (node) openCase(node.dataset.mapNode);
    });
    svg.addEventListener('keydown',event => {
      const node = event.target.closest('[data-map-node]');
      if (node && ['Enter',' '].includes(event.key)) { event.preventDefault(); openCase(node.dataset.mapNode); }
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
    pane.innerHTML = heading('GOVERNING EQUATIONS','Formula Index','Find an equation and check where it applies before using it.') +
      '<a href="#/calculator" class="button primary">Physics Calculator →</a>'+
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
          esc(section.title) + '</h4><p class="equation">' + PhysicsMath.display(section.equation) + '</p><p>' + esc(section.condition) +
          '</p><div class="formula-actions"><button class="text-button" type="button" data-formula="' + row + '" data-action="open">Open case ' +
          icon('arrow') + '</button><div><button class="button" type="button" data-formula="' + row + '" data-action="unicode">Copy Unicode</button>' +
          '<button class="button" type="button" data-formula="' + row + '" data-action="latex">Copy LaTeX</button></div></div></article>').join('') + '</div></section>';
    }).join('') || '<div class="empty">No equations match these filters.</div>';
  }

  // The route captures the selection, question number and optional shuffle seed.
  // Shared links and browser Back therefore recover the same order offline.
  const bank = window.PhysicsQuestionBank;
  const courseIds = Object.keys(bank.courses);
  const progress = {};
  const storageKey = id=>'practice.v1.'+id;
  for (const id of courseIds) {
    const saved = readStorage(storageKey(id),null);
    // Keep completed work on other questions when the owner replaces one.
    const revisions = new Map(bank.courses[id].map(q=>[q.id,
      window.PublishedEdits?.questions?.[q.id] ? JSON.stringify([q.prompt,q.options,q.answerIndex]) : undefined]));
    const history = Array.isArray(saved?.history) ? saved.history.filter(attempt=>
      revisions.has(attempt?.id) && revisions.get(attempt.id)===attempt.revision && [0,1,2,3].includes(attempt.choice) && Number.isFinite(attempt.time)) : [];
    progress[id] = {
      history,revisions,
      answers:Object.fromEntries(history.map(a=>[a.id,a.choice])),
      flags:new Set(Array.isArray(saved?.flags) ? saved.flags.filter(key=>revisions.has(key)) : [])
    };
  }
  let practice;
  const resetDialog = document.querySelector('#reset-practice');
  const letters = ['A','B','C','D'];
  const routeButton = (path,text,style='')=>'<button type="button" class="'+style+'" data-practice-route="'+esc(path)+'">'+text+'</button>';
  function persist(id) {
    const {history,flags} = progress[id];
    if (!saveStorage(storageKey(id),{history,flags:[...flags]})) announce('This browser could not save practice progress.');
  }
  function status(q) {
    const {answers} = progress[q.courseId];
    if (!Object.hasOwn(answers,q.id)) return 'unanswered';
    return answers[q.id]===q.answerIndex ? 'correct' : 'incorrect';
  }
  function counts(list) {
    const correct = list.filter(q=>status(q)==='correct').length;
    const done = list.filter(q=>status(q)!=='unanswered').length;
    return {correct,done};
  }
  function meter(list) {
    const {done,correct} = counts(list);
    return '<span class="practice-progress"><span><b>'+done+' / '+list.length+'</b> completed</span><span>'+correct+' correct</span></span>'+
      '<progress aria-label="Questions completed" max="'+list.length+'" value="'+done+'"></progress>';
  }
  function practiceHome() {
    return heading('QUICK SELF-CHECK','Practice Bank',study.questions.length.toLocaleString('en-US')+' questions across '+courseIds.length+' courses. Choose a course to start or continue.')+
      '<div class="actions"><a class="button primary" href="#/cbt">Start a CBT exam →</a>'+
      '<a class="button" href="#/quiz/coach">Quiz Me on UNILAG Course →</a></div>'+
      '<div class="bank-grid">'+courseIds.map(id=>
        '<article class="course-card folder bank-course" data-color="'+id+'"><a href="#/quiz/'+id+'">'+
        '<span class="course-icon">'+icon(id)+'</span><span class="course-art">'+PhysicsArt.tile(id)+'</span>'+
        '<strong class="course-title">'+esc(domains[id])+'</strong>'+meter(bank.courses[id])+
        '<span class="course-action">Choose a set '+icon('arrow')+'</span></a>'+
        '<button class="text-button" data-challenge="'+id+'">Challenge a Friend (5-Q Quiz)</button></article>'
      ).join('')+'</div>';
  }
  function selection(id,scope,seed) {
    let list = bank.courses[id];
    if (scope!=='all') list = list.filter(q=>'set-'+q.moduleNumber===scope || q.conceptId===scope || 'case-'+q.subCaseId===scope);
    if (!seed) return list;
    const result = [...list];
    for (let i=result.length-1;i>0;i--) {
      seed = (Math.imul(seed,1664525)+1013904223)>>>0;
      const j = Math.floor((seed/4294967296)*(i+1));
      [result[i],result[j]] = [result[j],result[i]];
    }
    return result;
  }
  function courseTrail(id,q) {
    return '<nav class="practice-trail" aria-label="Practice navigation">'+
      routeButton('quiz','Practice Bank')+icon('chevron')+
      (q ? routeButton('quiz/'+id,esc(domains[id]))+icon('chevron')+'<span>Module '+q.moduleNumber+'</span>'+
      icon('chevron')+'<span>Question '+q.number+' of '+bank.courses[id].length+'</span>' : '<span>'+esc(domains[id])+'</span>')+'</nav>';
  }
  function topicOptions(id) {
    const option = (value,label)=>'<option value="'+value+'">'+esc(label)+' ('+selection(id,value).length+')</option>';
    return '<option value="all">All questions ('+bank.courses[id].length+')</option>'+catalog.filter(t=>t.domain===id).map(t=>
      '<optgroup label="'+esc(t.name)+'">'+option(t.id,'All of '+t.name)+
      t.cases.map(s=>option('case-'+s.id,s.title)).join('')+'</optgroup>').join('');
  }
  function scoreHistory(id) {
    const {history} = progress[id];
    if (!history.length) return '<p>No attempts yet.</p>';
    const questions = new Map(bank.courses[id].map(q=>[q.id,q]));
    let score = 0;
    const entries = history.map(({id,choice,time},i)=>{
      const q = questions.get(id);
      const correct = q.answerIndex===choice;
      if (correct) score++;
      return '<li><span>Q'+q.number+' · '+letters[choice]+' · '+(correct?'Correct':'Incorrect')+'</span><time>'+
        esc(new Date(time).toLocaleString())+'</time><span>'+score+' / '+(i+1)+'</span></li>';
    });
    return '<p>Running score across all attempts, including retries. Completion uses your latest answer per question.</p>'+
      '<ol class="history-list">'+entries.reverse().join('')+'</ol>';
  }
  function courseSets(id) {
    const all = bank.courses[id];
    const next = all.find(q=>status(q)==='unanswered');
    return courseTrail(id)+'<section class="practice-course panel" data-color="'+id+'"><span class="course-icon">'+icon(id)+
      '</span><div><h2 tabindex="-1">'+esc(domains[id])+'</h2>'+meter(all)+'</div></section>'+
      '<div class="practice-tools"><label>Topic or sub-case<select id="practice-topic">'+topicOptions(id)+'</select></label>'+
      '<label class="shuffle"><input type="checkbox" id="practice-shuffle"> Shuffle within selected course</label>'+
      '<button type="button" class="button primary" data-start="selection">Start practice '+icon('arrow')+'</button></div>'+
      '<div class="set-heading"><h3>10-question sets</h3>'+
      (next && next.number>1 ? '<button type="button" class="text-button" data-start="resume">Continue at Q'+next.number+' '+icon('arrow')+'</button>' : '')+
      '</div><div class="set-grid">'+Array.from({length:Math.ceil(all.length/10)},(_,i)=>{
        const name=bank.modules[i] || 'Additional questions';
        const scope = 'set-'+(i+1);
        return '<button type="button" class="practice-set" data-start="'+scope+'"><span class="set-range">Set '+(i+1)+
          ' · Q'+(i*10+1)+'–'+Math.min(all.length,i*10+10)+'</span><strong>'+esc(name)+'</strong>'+icon('chevron')+meter(selection(id,scope))+'</button>';
      }).join('')+'</div><div class="practice-record"><details><summary>Score history ('+progress[id].history.length+
      ')</summary>'+scoreHistory(id)+'</details><button class="text-button" type="button" data-reset>Reset Course Progress</button></div>';
  }
  function questionRoute(number) {
    const {id,scope,seed} = practice;
    return 'quiz/'+id+'/'+scope+'/'+number+(seed?'/'+seed:'');
  }
  function startPractice(action) {
    const {id} = practice;
    const scope = action==='selection' ? pane.querySelector('#practice-topic').value : action==='resume' ? 'all' : action;
    const shuffle = action!=='resume' && pane.querySelector('#practice-shuffle').checked;
    practice.seed = shuffle ? Math.floor(Math.random()*4294967295)+1 : 0;
    practice.scope = scope;
    const list = selection(id,scope,practice.seed);
    const first = action==='resume' ? list.find(q=>status(q)==='unanswered') : list[0];
    navigate(questionRoute(first.number));
  }
  function questionStrip() {
    const {id,list,index} = practice;
    const offset = Math.floor(index/10)*10;
    return '<nav class="question-strip" aria-label="Question navigator">'+list.slice(offset,offset+10).map((q,i)=>{
      const marked = progress[id].flags.has(q.id);
      const label = 'Question '+q.number+', '+status(q)+(marked?', flagged for review':'');
      return '<button type="button" class="'+status(q)+(marked?' flagged':'')+'" aria-label="'+label+'" title="'+label+
        '" aria-current="'+(offset+i===index?'step':'false')+'" data-practice-route="'+questionRoute(q.number)+'">'+q.number+'</button>';
    }).join('')+'</nav>';
  }
  const queueKey = q=>q.conceptId+'/'+q.subCaseId;
  function syncPracticePin() {
    const button = pane.querySelector('[data-practice-pin]');
    if (!button) return;
    const pinned = isPinned(button.dataset.practicePin);
    button.setAttribute('aria-pressed',String(pinned));
    button.innerHTML = icon(pinned?'check':'plus')+(pinned?'Pinned to Study Queue':'Pin Sub-Case to Study Queue');
  }
  function feedback(q) {
    const right = status(q)==='correct';
    return '<section class="solution" tabindex="-1"><h3 class="'+status(q)+'" role="status">'+
      (right?'Correct':'Incorrect · Correct answer is '+letters[q.answerIndex])+'</h3><h4>Step-by-step worked solution</h4>'+
      '<ol>'+q.solution.split('\n').map(step=>'<li>'+PhysicsMath.inline(step)+'</li>').join('')+'</ol>'+
      '<div class="concept-bridge"><h4>Concept Abstract &amp; Next Step</h4><p>'+esc(q.abstractRoute)+'</p>'+
      '<div>'+routeButton(q.route,'Open Sub-Case Resources (Textbook · Video · Sim) '+icon('arrow'),'button primary')+
      '<button type="button" class="button" data-practice-pin="'+queueKey(q)+'"></button></div></div></section>';
  }
  function renderQuestion(retry=false) {
    const {id,list,index,seed} = practice;
    const q = list[index];
    const {flags,answers} = progress[id];
    const answered = !retry && status(q)!=='unanswered';
    const marked = flags.has(q.id);
    const previous = list[index-1];
    const next = list[index+1];
    const {done,correct} = counts(list);
    return courseTrail(id,q)+'<div class="question-area"><div class="drill-heading"><h2 tabindex="-1">'+
      esc(bank.modules[q.moduleNumber-1] || 'Additional questions')+'</h2><span>'+(seed?'Shuffled · ':'')+done+' / '+list.length+' completed · '+correct+' correct</span></div>'+
      questionStrip()+'<article class="question-card panel"><div class="question-meta"><span class="difficulty-badge '+q.difficulty+'">'+
      q.difficulty+'</span><button type="button" data-flag aria-pressed="'+marked+'">'+icon('bookmark')+
      (marked?'Marked for review':'Mark for review')+'</button></div><h3 class="question-prompt">'+PhysicsMath.inline(q.prompt)+'</h3>'+
      '<div class="answer-list">'+q.options.map((option,i)=>{
        const selected = answered && answers[q.id]===i;
        const state = answered ? i===q.answerIndex?'correct':selected?'incorrect':'' : '';
        return '<button type="button" data-quiz-option="'+i+'" class="quiz-option '+state+'"'+(answered?' disabled':'')+'>'+
          '<b>'+letters[i]+'</b><span>'+PhysicsMath.inline(option)+'</span>'+(state?icon(state==='correct'?'check':'close'):'')+'</button>';
      }).join('')+'</div>'+(answered?feedback(q):'')+
      '<div class="question-controls">'+(previous?routeButton(questionRoute(previous.number),'Previous','button'):'')+
      (answered?'<button type="button" class="text-button" data-retry>Retry</button>':'')+
      routeButton(questionRoute(next?.number || 'results'),(next?'Next':'Results')+icon('arrow'),'button primary')+'</div></article>'+
      '<p class="strip-key">Green indicates correct answers, red indicates mistakes and a dot marks questions for review.</p></div>';
  }
  function results() {
    const {id,list} = practice;
    const {done,correct} = counts(list);
    const review = list.filter(q=>status(q)!=='correct'||progress[id].flags.has(q.id));
    return courseTrail(id)+'<section class="question-area panel">'+heading('PRACTICE RESULTS',correct+' / '+list.length+' correct',
      done+' answered · '+(list.length-done)+' remaining')+
      (review.length?'<h3>Review &amp; finish</h3><div class="review-list">'+review.map(q=>
        routeButton(questionRoute(q.number),'Q'+q.number+' · '+status(q)+(progress[id].flags.has(q.id)?' · flagged':''),'button')).join('')+'</div>':
        '<p>All questions in this selection answered correctly.</p>')+
      routeButton('quiz/'+id,'Choose another set '+icon('arrow'),'button primary')+'</section>';
  }
  function renderPractice([id,scope,number,rawSeed]) {
    if (id==='coach') {
      practice=null;
      pane.innerHTML='<a class="text-button" href="#/quiz">← Practice Bank</a><section class="coach sheet"></section>';
      mountCourseCoach(pane.querySelector('.coach'),scope);
      return;
    }
    if (!courseIds.includes(id)) {
      practice = null;
      pane.innerHTML = practiceHome();
      return;
    }
    const seed = Number(rawSeed)>>>0;
    const list = selection(id,scope,seed);
    const index = list.findIndex(q=>q.number===Number(number));
    practice = {id,scope,seed,list,index};
    pane.innerHTML = index>=0 ? renderQuestion() : number==='results' && list.length ? results() : courseSets(id);
    syncPracticePin();
  }
  pane.addEventListener('click',event=>{
    if (active!=='quiz' || event.target.closest('.coach')) return;
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const data = button.dataset;
    if (data.challenge) return;
    if (data.practiceRoute) return navigate(data.practiceRoute);
    if (data.start) return startPractice(data.start);
    const {id,list,index} = practice;
    if ('reset' in data) {
      resetDialog.dataset.course = id;
      resetDialog.querySelector('p').textContent = 'Clear all answers, review flags and score history for '+domains[id]+'?';
      resetDialog.showModal();
      return;
    }
    const q = list[index];
    if (!q) return;
    if (data.practicePin) return updateQueue(queueKey(q));
    const record = progress[id];
    if ('quizOption' in data) {
      const choice = Number(data.quizOption);
      study.record(q,choice===q.answerIndex);
      record.answers[q.id] = choice;
      record.history.push({id:q.id,choice,time:Date.now(),revision:record.revisions.get(q.id)});
      persist(id);
      pane.innerHTML = renderQuestion();
      syncPracticePin();
      const solution = pane.querySelector('.solution');
      solution.focus({preventScroll:true});
      solution.scrollIntoView({block:'nearest'});
    } else if ('flag' in data) {
      const marked = record.flags.has(q.id);
      if (marked) record.flags.delete(q.id);
      else record.flags.add(q.id);
      persist(id);
      button.setAttribute('aria-pressed',String(!marked));
      button.innerHTML = icon('bookmark')+(marked?'Mark for review':'Marked for review');
      pane.querySelector('.question-strip').outerHTML = questionStrip();
    } else if ('retry' in data) {
      pane.innerHTML = renderQuestion(true);
      pane.querySelector('.quiz-option').focus();
      pane.querySelector('.question-prompt').scrollIntoView({block:'nearest'});
    }
  });
  resetDialog.addEventListener('close',()=>{
    if (resetDialog.returnValue!=='reset') return;
    resetDialog.returnValue = '';
    const id = resetDialog.dataset.course;
    Object.assign(progress[id],{history:[],answers:{},flags:new Set()});
    persist(id);
    if (active==='quiz' && practice?.id===id) navigate('quiz/'+id);
    announce('Course progress reset.');
  });

  window.addEventListener('resize',() => { if (active === 'map') resizeMap(pane.querySelector('.map-scroll')); });
  return {show,syncPracticePin,isDirectory:() => active === 'directory'};
}
