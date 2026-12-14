'use strict';

function showRevision(pane,[mode]) {
  const {deck}=study.data;
  const weak=new Set(study.weak().map(t=>t.id));
  const due=key=>!deck[key] || deck[key].due<=studyDay();
  const formulas=[...caseIndex.keys()].filter(due);
  const mistakes=Object.keys(deck).filter(k=>study.bank.has(k) && due(k));
  const options=[['mistakes','Missed questions',mistakes],['formulas','Formula cards',formulas],
    ['weak','Weak topics',study.ranked.filter(q=>weak.has(q.conceptId)).map(q=>q.id)]];
  const [active,,cards]=options.find(([id])=>mode===id) || options[0];
  let flipped=false;
  function renderCard() {
    const key=cards[0];
    const q=study.bank.get(key);
    const entry=caseIndex.get(q?q.conceptId+'/'+q.subCaseId:key);
    const old=deck[key]?.interval || 0;
    const intervals=[0,Math.max(1,Math.ceil(old*1.2)),Math.max(3,old*2),Math.max(7,old*3)];
    let html='';
    if (entry) {
      const {topic,section}=entry;
      const front=q?PhysicsMath.inline(q.prompt)+'<ol type="A">'+q.options.map(a=>'<li>'+PhysicsMath.inline(a)+'</li>').join('')+'</ol>':
        PhysicsMath.inline(section.condition)+'<p>Which equation applies?</p>';
      const back=q?`<h3>${'ABCD'[q.answerIndex]} · ${PhysicsMath.inline(q.options[q.answerIndex])}</h3><p class="explain">${PhysicsMath.inline(q.solution)}</p>`:
        `<h3 class="equation">${PhysicsMath.display(section.equation)}</h3><p>${esc(PhysicsTutor.answer(topic,section,'SI units').steps[1])}</p>
        <p><b>Limits</b> · ${esc(section.breakdown.limit)}</p><p><b>Exam trap</b> · ${esc(section.trap)}</p>`;
      html=`<p class="eyebrow">${esc(topic.name)} · ${cards.length} LEFT</p><h3>${esc(section.title)}</h3>
        <div class="flash-face">${flipped?back:front}</div>
        <div class="actions"><button class="button ${flipped?'':'primary'}" data-flip>${flipped?'View front':'Flip card'}</button>
        <a class="text-button" href="#/${casePath(topic,section)}">Open lesson →</a></div>
        ${flipped?'<div class="ratings">'+['Again','Hard','Good','Easy'].map((label,i)=>
          `<button class="button" data-grade="${i}">${label}<small>${i?intervals[i]+'d':'This session'}</small></button>`).join('')+'</div>':''}`;
    } else {
      const next=Object.keys(deck).filter(k=>active==='formulas'?caseIndex.has(k):study.bank.has(k)).map(k=>deck[k].due).sort()[0];
      html=`<h3>No cards due</h3><p>${next?'Next review · '+esc(next):'Missed questions appear here automatically.'}</p><a href="#/quiz" class="button">Start practice →</a>`;
    }
    pane.innerHTML=toolHeading('RECALL & RETENTION','Smart Revision','Recall the answer, flip the card and choose when to review it again.')+
      `<nav class="actions">${options.map(([id,label,list])=>`<a class="button ${id===active?'primary':''}" href="#/revision/${id}">${label} · ${list.length}</a>`).join('')}</nav>
       <article class="sheet flash" aria-live="polite">${html}</article>`;
    if (!entry) return;
    pane.querySelector('[data-flip]').onclick=()=>{flipped=!flipped;renderCard();};
    pane.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{
      const interval=intervals[Number(b.dataset.grade)];
      deck[key]={interval,due:studyDay(interval)};
      study.day();
      study.save();
      cards.shift();
      if (!interval) cards.push(key);
      flipped=false;
      renderCard();
    });
  }
  renderCard();
}
