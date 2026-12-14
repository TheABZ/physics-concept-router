'use strict';

function createCBT() {
  const key='cbt.v2';
  let exam=readStorage(key,null);
  const history=readStorage('results.v1',[]);
  function rememberResult() {
    if (!exam?.finished || history.some(r=>r.finished===exam.finished)) return;
    const score=exam.rows.reduce((sum,row)=>sum+(row.choice===null?0:outcome(row)==='Correct'?1:-exam.penalty),0);
    history.unshift({title:exam.title,finished:exam.finished,total:exam.rows.length,score});
    if (!saveStorage('results.v1',history)) announce('Result history could not be saved. Download your result sheet.');
  }
  let visible=false;
  const pane=$('#alternate-view');
  const pending=()=>Boolean(exam && !exam.finished);
  const pad=n=>String(n).padStart(2,'0');
  const clock=ms=>Math.floor(ms/60000)+':'+pad(Math.floor(ms/1000)%60);
  const remaining=()=>exam.end ? Math.max(0,exam.end-Date.now()) : Infinity;
  const shuffled=list=>{
    const result=list.slice();
    for (let i=result.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  };
  function save() {
    if (!saveStorage(key,exam)) announce('Exam storage unavailable. Keep this page open.');
  }
  const pool=scope=>{
    const {courses,matches}=UnilagVault;
    if (scope==='mixed') return study.questions;
    if (scope==='UTME') return study.preferred;
    const group=courses.filter(c=>c.id===scope || c.level+'L'===scope);
    return study.questions.filter(q=>{
      if (!group.length) return q.courseId===scope;
      const {topic,section}=caseIndex.get(q.conceptId+'/'+q.subCaseId);
      return group.some(c=>matches(c,topic,section));
    });
  };
  function lobby(scope) {
    const utme=student.profile?.level==='UTME';
    scope ||= student.vaultLevel ? student.vaultLevel+'L' : utme?'UTME':'mixed';
    const choices=entries=>entries.map(([id,label])=>`<option value="${id}">${esc(label)}</option>`).join('');
    pane.innerHTML=toolHeading('EXAM SIMULATOR','CBT Exam','Choose a timed mock or work at your own pace. Answers stay hidden until you submit.')+
      `<div class="two-up"><form class="sheet tool-form" id="exam-setup">
        <label class="wide">Course or level<select id="exam-scope" name="scope"><option value="mixed">Mixed Mock</option>
        ${utme?'<option value="UTME">JAMB / UTME · Foundational</option>':''}
        <optgroup label="Course folders">${choices(Object.keys(PhysicsQuestionBank.courses).map(k=>[k,domains[k]]))}</optgroup>
        <optgroup label="UNILAG levels">${choices(UnilagVault.levels.map(n=>[n+'L',n+' Level']))}</optgroup>
        <optgroup label="UNILAG courses">${choices(UnilagVault.courses.map(c=>[c.id,c.code+' · '+c.title]))}</optgroup></select></label>
        <label>Questions<select name="count"></select></label>
        <label>Duration<select name="duration">${choices([15,30,45,60,0].map(m=>[m,m?m+' minutes':'Untimed']))}</select></label>
        <label class="wide">Negative marking<select name="penalty"><option value="0">Off</option><option value="0.25">−0.25 per wrong answer</option><option value="1">−1 per wrong answer</option></select></label>
        <label class="wide check"><input type="checkbox" name="shuffle" checked> Shuffle questions and options</label>
        <p class="wide" id="available"></p><button class="button primary wide">Start exam →</button>
      </form><aside class="stacked">${exam?`<section class="sheet spotlight"><p class="eyebrow">${pending()?'IN PROGRESS':'LAST RESULT'}</p>
        <h3>${esc(exam.title)}</h3><p>${pending()?'Starting a new exam replaces your unfinished attempt.':'Download your result before beginning another exam.'}</p>
        <a class="button" href="#/cbt/${pending()?'resume':'results'}">${pending()?'Resume exam':'View results'}</a></section>`:''}
        ${history.length?`<section class="sheet"><details id="result-history"><summary>CBT score history (${history.length})</summary>
          ${history.map(r=>`<p>${esc(r.title)} · ${new Date(r.finished).toLocaleDateString()}<br><b>${r.score} / ${r.total}</b></p>`).join('')}</details></section>`:''}
        <section class="sheet"><h3>Before you start</h3><p>Correct +1 · Unanswered 0. The timer keeps running if you leave. Progress saves on this device.</p>
        <p><kbd>A–D</kbd> Choose an answer<br><kbd>N / P</kbd> Next or previous<br><kbd>F</kbd> Flag for review</p></section></aside></div>`;
    const form=$('#exam-setup');
    const select=$('#exam-scope');
    if ([...select.options].some(o=>o.value===scope)) select.value=scope;
    function counts() {
      const size=pool(select.value).length;
      const old=form.elements.count.value;
      const sizes=[10,20,30,50,60].filter(n=>n<=size);
      if (!sizes.length && size) sizes.push(size);
      form.elements.count.innerHTML=choices(sizes.map(n=>[n,n]));
      if (sizes.includes(Number(old))) form.elements.count.value=old;
      $('#available').textContent=size+' matching questions · No repeats';
      form.querySelector('button').disabled=!size;
    }
    select.onchange=counts;
    counts();
    form.onsubmit=e=>{
      e.preventDefault();
      if (pending() && !confirm('Replace your unfinished exam?')) return;
      const fields=new FormData(form);
      const pick=list=>fields.has('shuffle')?shuffled(list):list;
      const rows=pick(pool(select.value)).slice(0,Number(fields.get('count'))).map(q=>({
        q,order:pick([0,1,2,3]),choice:null,flag:false,visited:false,time:0
      }));
      const duration=Number(fields.get('duration'))*60000;
      const now=Date.now();
      exam={scope:select.value,title:select.selectedOptions[0].textContent,rows,index:0,penalty:Number(fields.get('penalty')),
        start:now,end:duration?now+duration:null,stamp:now};
      save();
      navigate('cbt/resume');
    };
  }
  const outcome=row=>row.choice===null?'Blank':row.order[row.choice]===row.q.answerIndex?'Correct':'Wrong';
  rememberResult(); // Include the most recent result from before profiles were added.
  function account() {
    if (!pending()) return;
    const now=Math.min(Date.now(),exam.end || Infinity);
    if (exam.stamp) exam.rows[exam.index].time+=Math.max(0,now-exam.stamp);
    exam.stamp=visible && !document.hidden?now:null;
  }
  function finish() {
    if (!pending()) return;
    account();
    exam.finished=Math.min(Date.now(),exam.end || Infinity);
    for (const row of exam.rows) study.record(row.q,outcome(row)==='Correct',studyDay(),true);
    study.save();
    save();
    rememberResult();
    if (visible) navigate('cbt/results');
    else announce('Time is up. Your CBT result is ready.');
  }
  function tick() {
    if (!pending()) return;
    const left=remaining();
    if (!left) return finish();
    if (!visible) return;
    const timer=$('#exam-time');
    if (!timer) return;
    timer.textContent=Number.isFinite(left)?clock(Math.ceil(left/1000)*1000):'Untimed';
    timer.classList.toggle('urgent',left<=120000);
  }
  setInterval(tick,1000);
  window.addEventListener('pagehide',()=>{if(visible){account();exam.stamp=null;save();}});
  window.addEventListener('pageshow',()=>{ if (visible && pending()) {account(); tick();} });
  document.addEventListener('visibilitychange',()=>{
    if (visible && pending()) { account(); if (document.hidden) exam.stamp=null; save(); tick(); }
  });
  function act(action) {
    if (!pending() || !visible) return;
    if (!remaining()) return finish();
    const row=exam.rows[exam.index];
    account();
    if (action==='submit') {
      const missing=exam.rows.filter(r=>r.choice===null).length;
      if (confirm('Submit exam with '+missing+' unanswered?')) finish();
      return;
    }
    if (action==='flag') row.flag=!row.flag;
    else if (action==='clear') row.choice=null;
    else if ('abcd'.includes(action) && action.length===1) row.choice='abcd'.indexOf(action);
    else {
      const index=action==='n'?exam.index+1:action==='p'?exam.index-1:Number(action);
      if (exam.rows[index]) exam.index=index;
    }
    question();
  }
  document.addEventListener('keydown',e=>{
    if (!visible || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey ||
        e.target.closest('input,textarea,select,dialog') || document.querySelector('dialog[open]')) return;
    if (/^[abcdnpf]$/i.test(e.key)) { e.preventDefault(); act(e.key.toLowerCase()==='f'?'flag':e.key.toLowerCase()); }
  });
  function question() {
    const {rows,index,title}=exam;
    const r=rows[index];
    r.visited=true;
    save();
    pane.innerHTML=`<div class="exam-head"><div><p class="eyebrow">CBT EXAM · ${index+1} / ${rows.length}</p><h2>${esc(title)}</h2></div>
      <strong id="exam-time" role="timer"></strong></div>
      <div class="two-up exam-grid"><article class="sheet"><h3 class="question-prompt">${PhysicsMath.inline(r.q.prompt)}</h3>
      <div class="answer-list">${r.order.map((v,i)=>`<button class="quiz-option" data-exam="${'abcd'[i]}" aria-pressed="${r.choice===i}"><b>${'ABCD'[i]}</b><span>${PhysicsMath.inline(r.q.options[v])}</span></button>`).join('')}</div>
      <div class="actions"><button class="button" data-exam="p" ${index?'':'disabled'}>Previous</button>
      <button class="button" data-exam="flag" aria-pressed="${r.flag}">${r.flag?'Unflag':'Flag for review'}</button>
      <button class="text-button" data-exam="clear">Clear</button>
      <button class="button primary" data-exam="n" ${index===rows.length-1?'disabled':''}>Next →</button></div></article>
      <aside class="sheet"><h3>${rows.filter(a=>a.choice!==null).length} / ${rows.length} answered</h3>
      <div class="palette">${rows.map((a,i)=>`<button class="${a.choice!==null?'answered':a.visited?'seen':''} ${a.flag?'flagged':''}" aria-label="Question ${i+1}, ${a.choice!==null?'answered':a.visited?'visited':'unvisited'}${a.flag?', flagged':''}" aria-current="${index===i}" data-exam="${i}">${i+1}</button>`).join('')}</div>
      <p class="legend">Green · Answered &nbsp; ◆ Flagged &nbsp; Grey · Unvisited</p>
      <button class="button primary" data-exam="submit">Submit exam</button></aside></div>`;
    pane.querySelectorAll('[data-exam]').forEach(b=>b.onclick=()=>act(b.dataset.exam));
    tick();
  }
  function results() {
    const {rows,title,finished,start,penalty}=exam;
    const correct=rows.filter(r=>outcome(r)==='Correct').length;
    const wrong=rows.filter(r=>outcome(r)==='Wrong').length;
    const missed=rows.filter(r=>outcome(r)!=='Correct');
    const score=correct-wrong*penalty;
    const groups=new Map();
    for (const r of rows) {
      const key=r.q.conceptId;
      if (!groups.has(key)) groups.set(key,{total:0,right:0});
      const group=groups.get(key);
      group.total++;
      if (outcome(r)==='Correct') group.right++;
    }
    const review=portable=>rows.map((r,i)=>{
      const right=outcome(r)==='Correct';
      const {q}=r;
      return `<details ${right?'':'open'}><summary>Q${i+1} · ${outcome(r)} · ${clock(r.time)}</summary><p>${PhysicsMath.inline(q.prompt,portable)}</p>
        <p>Your answer · ${PhysicsMath.inline(q.options[r.order[r.choice]] ?? 'Blank',portable)}</p>
        <b>Correct · ${PhysicsMath.inline(q.options[q.answerIndex],portable)}</b><p class="explain">${PhysicsMath.inline(q.solution,portable)}</p>
        <a class="text-button" href="#/${q.route}">Review lesson →</a></details>`;
    }).join('');
    const candidate=student.profile;
    const slip=`<article class="sheet result"><p class="eyebrow">THEABZBRAND · CBT RESULT SHEET</p>
      ${candidate?`<p><strong>${esc(candidate.name)}</strong> · ${candidate.level}</p>`:''}<h2>${esc(title)}</h2>
      <p>${new Date(finished).toLocaleString()} · ${clock(finished-start)} elapsed · ${penalty?'−'+penalty:'No penalty'} per wrong answer</p>
      <h3>${score} / ${rows.length} · ${(100*score/rows.length).toFixed(1)}%</h3>
      <p>${correct} correct · ${wrong} wrong · ${missed.length-wrong} unanswered</p>
      <h3>Topic breakdown</h3>${[...groups].map(([key,g])=>`<p>${esc(byId.get(key).name)} · ${g.right} / ${g.total} (${Math.round(100*g.right/g.total)}%)</p>`).join('')}
      <p>Physics Concept Router 2.0 · ${esc(curator.name)}</p></article>`;
    pane.innerHTML=toolHeading('EXAM REVIEW','Your result','Unanswered questions earn zero. Review the worked solutions below.')+
      slip+`<div class="actions"><button class="button primary" id="slip">Download result sheet</button>
      <button class="button" id="deck-send" ${missed.length?'':'disabled'}>Send missed questions to revision deck</button>
      <button class="button" data-challenge="${esc(exam.scope || UnilagVault.courses.find(c=>exam.title.startsWith(c.code))?.id || 'mixed')}">Challenge a Friend (5-Q Quiz)</button>
      <a class="button" href="#/cbt">New exam</a></div><section class="sheet review">${review(false)}</section>`;
    $('#slip').onclick=()=>download('<!doctype html><html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>THEABZBRAND · CBT Result</title><style>body{font:16px/1.6 system-ui;max-width:750px;margin:2rem auto;padding:1rem;overflow-wrap:anywhere}h2,.eyebrow{color:#174ead}details{break-inside:avoid;border-top:1px solid #bbb;padding:1rem 0}.explain{white-space:pre-line}@media print{button{display:none}}</style><button onclick="print()">Print / Save PDF</button>'+
      slip+review(true).replaceAll('<details >','<details open>').replaceAll('href="#/', 'href="https://theabz.github.io/physics-concept-router/#/')+'</html>','THEABZBRAND-CBT.html','text/html;charset=utf-8');
    $('#deck-send').onclick=()=>{missed.forEach(r=>study.queue(r.q));study.save();navigate('revision/mistakes');};
  }
  function leave() {
    if (visible) {visible=false;account();save();}
  }
  function show([scope]) {
    if (pending() && !remaining()) finish();
    if (scope==='resume' && pending()) {
      visible=true;
      exam.stamp=Date.now();
      question();
    } else if (exam?.finished && ['results','resume'].includes(scope)) results();
    else lobby(scope);
  }
  // A challenge never modifies the saved mock or depends on profile ordering.
  function challenge([scope,seed]) {
    scope=scope?.replace(/^(phs|aph|phy)(?:-|%20)?(\d{3})$/i,(_,prefix,number)=>prefix.toLowerCase()+'-'+number);
    const course=UnilagVault.byId.get(scope);
    const title=course?.code || (Object.hasOwn(domains,scope) && domains[scope]) ||
      (['mixed','UTME',...UnilagVault.levels.map(l=>l+'L')].includes(scope) && scope);
    const items=scope==='UTME'?study.questions.filter(q=>q.difficulty==='Foundational'):pool(scope).slice();
    if (!title || !seed || !/^[a-z0-9]{1,10}$/.test(seed) || items.length<5) {
      pane.innerHTML='<p class="sheet">This challenge is unavailable. <a href="#/vault">Choose a course →</a></p>';
      return;
    }
    let random=parseInt(seed,36)>>>0;
    items.sort((a,b)=>a.id===b.id?0:a.id<b.id?-1:1);
    for (let i=0;i<5;i++) {
      random=(Math.imul(1664525,random)+1013904223)>>>0;
      const j=i+Math.floor(random/4294967296*(items.length-i));
      [items[i],items[j]]=[items[j],items[i]];
    }
    const questions=items.slice(0,5), route='challenge/'+scope+'/'+seed;
    let index=0,score=0;
    pane.innerHTML=toolHeading('FRIEND CHALLENGE',title+' · 5 questions','Challenge '+seed+' · Compare scores by sharing your result.')+
      '<article class="sheet challenge"></article>';
    const card=pane.querySelector('.challenge');
    function draw() {
      const q=questions[index];
      if (!q) {
        card.innerHTML=`<h3 tabindex="-1">Score · ${score} / 5</h3>
          <div class="actions"><button class="button primary" data-score>Copy score &amp; challenge link</button>
          <button class="button" data-challenge="${scope}">Challenge a Friend (5-Q Quiz)</button></div>`;
        card.querySelector('[data-score]').onclick=()=>shareLink(route,`${title} · I scored ${score}/5. Can you beat it?\n`);
      } else {
        card.innerHTML=`<p class="eyebrow">QUESTION ${index+1} / 5 · ${esc(q.id)}</p>
          <h3 tabindex="-1">${PhysicsMath.inline(q.prompt)}</h3><div class="answer-list">
          ${q.options.map((v,i)=>`<button class="quiz-option" data-pick="${i}"><b>${'ABCD'[i]}</b><span>${PhysicsMath.inline(v)}</span></button>`).join('')}
          </div><div role="status"></div>`;
        const buttons=card.querySelectorAll('[data-pick]');
        buttons.forEach((button,i)=>button.onclick=()=>{
          const right=i===q.answerIndex;
          if (right) score++;
          buttons.forEach(b=>b.disabled=true);
          buttons[q.answerIndex].classList.add('correct');
          if (!right) button.classList.add('incorrect');
          card.querySelector('[role=status]').innerHTML=`<h4>${right?'Correct':'Correct answer · '+'ABCD'[q.answerIndex]}</h4>
            <p class="explain">${PhysicsMath.inline(q.solution)}</p>
            <button class="button primary" data-advance>${index===4?'Show score':'Next question →'}</button>`;
          card.querySelector('[data-advance]').onclick=()=>{index++;draw();};
        });
      }
      if (index) card.querySelector('h3').focus();
    }
    draw();
  }
  return {pending,show,leave,pool,challenge};
}
