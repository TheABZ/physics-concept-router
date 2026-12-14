'use strict';

// Dates are local calendar days, including across daylight-saving changes.
function studyDay(offset=0) {
  const now=new Date();
  return new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()+offset)).toISOString().slice(0,10);
}

function createStudyLog() {
  const questions=Object.values(PhysicsQuestionBank.courses).flat();
  const bank=new Map(questions.map(q=>[q.id,q]));
  const data=readStorage('activity.v2',null) || {
    days:[],topics:[],scores:{},deck:{},daily:{},last:null
  };
  function save() {
    if (!saveStorage('activity.v2',data)) announce('Browser storage is full or unavailable. Progress is temporary.');
  }
  function day(key=studyDay()) {
    if (!data.days.includes(key)) data.days.push(key);
  }
  function streak() {
    const start=data.days.includes(studyDay()) ? 0 : 1;
    let n=0;
    while (data.days.includes(studyDay(-start-n))) n++;
    return n;
  }
  function visit(path,label,topics=[]) {
    day();
    data.last={path,label};
    for (const id of topics) if (!data.topics.includes(id)) data.topics.push(id);
    save();
  }
  function queue(q) {
    data.deck[q.id]={due:studyDay(),interval:0};
  }
  function record(q,correct,date=studyDay(),defer=false) {
    day(date);
    const score=data.scores[q.conceptId] ||= {total:0,right:0};
    score.total++;
    if (correct) score.right++;
    else queue(q);
    if (!defer) save();
  }
  if (!data.migrated) {
    for (const id of Object.keys(PhysicsQuestionBank.courses)) {
      const previous=readStorage('practice.v1.'+id,null);
      if (!Array.isArray(previous?.history)) continue;
      for (const row of previous.history) {
        const q=bank.get(row?.id);
        const date=new Date(row?.time);
        if (!q || !Number.isFinite(+date) || ![0,1,2,3].includes(row.choice)) continue;
        const local=new Date(+date-date.getTimezoneOffset()*60000).toISOString().slice(0,10);
        record(q,row.choice===q.answerIndex,local,true);
      }
    }
    data.migrated=true;
    save();
  }
  const level=student.profile?.level;
  const focus=student.vaultLevel
    ? UnilagVault.courses.filter(c=>c.level===student.vaultLevel).flatMap(c=>c.matches)
    : level==='UTME' ? ['newton','work-energy','momentum','hydrostatics','standing-waves','refraction','electrostatics','kirchhoff','heat-transfer','photoelectric']
    : level==='Educator' ? ['vector-calculus','hamiltonian','maxwell','schrodinger','ode-solvers','chaos'] : [];
  const topics=[...new Set(focus.map(k=>k.split('/')[0]))].map(id=>byId.get(id)).filter(Boolean);
  const aligned=q=>focus.includes(q.conceptId) || focus.includes(q.conceptId+'/'+q.subCaseId);
  const preferred=questions.filter(q=>aligned(q) && (level!=='UTME' || q.difficulty==='Foundational'));
  const priority=new Set(preferred.map(q=>q.id));
  const ranked=preferred.length ? [...preferred,...questions.filter(q=>!priority.has(q.id))] : questions;
  const weak=()=>catalog.filter(t=>data.scores[t.id]?.right/data.scores[t.id]?.total<.65)
    .sort((a,b)=>Number(topics.includes(b))-Number(topics.includes(a)));
  return {data,bank,questions,topics,preferred,ranked,save,visit,queue,record,streak,weak,day};
}

function toolHeading(kicker,title,subtitle) {
  return `<header class="tool-head"><p class="eyebrow"><span class="accent-dot"></span>${kicker}</p>
    <h2 tabindex="-1">${title}</h2><p>${subtitle}</p></header>`;
}
function showDashboard(pane) {
  const {data,questions}=study;
  const weak=study.weak();
  const totals={total:0,right:0};
  const groups={};
  const row=(name,s)=>`<div class="master-row"><span>${esc(name)}</span>
    <progress max="${s.total}" value="${s.right}"></progress><b>${Math.round(s.right/s.total*100)}%</b></div>`;
  for (const topic of catalog) {
    const score=data.scores[topic.id];
    if (!score) continue;
    const group=groups[topic.domain] ||= {total:0,right:0,topics:[]};
    group.topics.push(row(topic.name,score));
    for (const key of ['total','right']) { group[key]+=score[key]; totals[key]+=score[key]; }
  }
  const current=studyDay();
  const done=data.daily[current];
  const daily=study.preferred.length && (!done || done.id) ? study.preferred : questions;
  const q=study.bank.get(done?.id) || daily[Math.floor(Date.parse(current)/86400000)%daily.length];
  const profile=student.profile;
  const recommended=[...study.topics].sort((a,b)=>Number(data.topics.includes(a.id))-Number(data.topics.includes(b.id))).slice(0,3);
  const welcome=profile ? `<span class="greeting">Welcome, ${esc(profile.name)} · ${profile.level}</span>` : 'Saved on this device · All study sessions';
  const last=data.last;
  const due=Object.values(data.deck).filter(item=>item.due<=current).length;
  pane.innerHTML=toolHeading('YOUR PROGRESS','My Dashboard',welcome)+
    `<div class="metric-grid">${[[study.streak(),'Day streak'],[data.topics.length,'Concepts explored'],
      [totals.total,'Questions attempted'],[totals.total?Math.round(totals.right/totals.total*100)+'%':'—','Overall accuracy']]
      .map(([n,label])=>`<div class="sheet"><strong>${n}</strong>${label}</div>`).join('')}</div>
    <div class="two-up"><div class="stacked"><section class="sheet spotlight"><p class="eyebrow">CONTINUE STUDYING</p>
      <h3>${esc(last?.label || 'Choose a course to get started')}</h3><div class="actions">
      ${cbt.pending()?'<a class="button primary" href="#/cbt/resume">Resume unfinished exam</a>':''}
      <a class="button" href="#/${esc(last?.path || 'courses')}">${last?'Continue lesson':'Course Library'} →</a>
      <a class="button" href="#/quiz/coach">UNILAG quiz coach</a>
      <a class="button" href="#/revision">Revision · ${due} due</a></div></section>
      ${profile?`<section class="sheet recommended"><h3>Recommended for ${profile.level}</h3>
        ${recommended.map(t=>`<a href="#/course/${t.domain}/${t.id}">${esc(t.name)} ${icon('arrow')}</a>`).join('')}
      </section>`:''}
      <section class="sheet"><p class="eyebrow">DAILY PHYSICS CHALLENGE · ${current}</p>
      <h3>Question of the Day</h3><p>${PhysicsMath.inline(q.prompt)}</p>
      <div class="answer-list">${q.options.map((option,i)=>`<button class="quiz-option ${done && q.answerIndex===i?'correct':done?.choice===i?'incorrect':''}" data-daily="${i}" ${done?'disabled':''}>
      <b>${'ABCD'[i]}</b>${PhysicsMath.inline(option)}</button>`).join('')}</div>
      ${done?`<p class="explain">${done.choice===q.answerIndex?'Correct!':'Answer '+ 'ABCD'[q.answerIndex]} · ${PhysicsMath.inline(q.solution)}</p>`:''}</section></div>
      <div class="stacked"><section class="sheet"><h3>Weak areas <small>Below 65%</small></h3>
        ${weak.map(t=>`<div class="weak">${row(t.name,data.scores[t.id])}
        <a class="text-button" href="#/quiz/${t.domain}/${t.id}/${study.ranked.find(q=>q.conceptId===t.id).number}">Practice ${esc(t.name)} →</a>
        ${t.prerequisites.length?'<p>Review first · '+t.prerequisites.map(k=>`<a href="#/course/${byId.get(k).domain}/${k}">${esc(byId.get(k).name)}</a>`).join(', ')+'</p>':''}</div>`).join('')}
        ${weak.length?'<a class="button primary" href="#/revision/weak">Drill Weak Topics Now →</a>':
        '<p>No weak topics recorded. Try a <a class="text-button" href="#/quiz">practice set</a> to measure your progress.</p>'}</section>
      <section class="sheet"><h3>Topic mastery</h3>${Object.entries(groups).map(([id,g])=>`<details><summary>${row(domains[id],g)}</summary>${g.topics.join('')}</details>`).join('') ||
      '<p>Course and topic accuracy will appear here after your first answer.</p>'}</section></div></div>`;
  pane.querySelectorAll('[data-daily]').forEach(button=>button.onclick=()=>{
    if (data.daily[current]) return;
    const choice=Number(button.dataset.daily);
    data.daily[current]={choice,id:q.id};
    study.record(q,choice===q.answerIndex);
    showDashboard(pane);
  });
}
