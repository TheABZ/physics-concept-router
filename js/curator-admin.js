'use strict';

function linkIssue(value,drive=false) {
  if (!value || /placeholder|your[_-]?(url|id)|example\.com/i.test(value)) return 'Missing or placeholder link';
  try {
    const u=new URL(value);
    if (!['https:','http:'].includes(u.protocol) || u.username || u.password) return 'Invalid external URL';
    if ((drive || ['drive.google.com','docs.google.com'].includes(u.hostname)) && !UnilagVault.driveUrl(value))
      return 'Use a shared Google Drive or Docs link';
    if (/(^|\.)youtube\.com$/.test(u.hostname) &&
        !(u.pathname==='/watch' && /^[\w-]{11}$/.test(u.searchParams.get('v')||'') ||
          u.pathname==='/results' && u.searchParams.get('search_query')?.trim()))
      return 'Choose a YouTube lesson or topic search instead of a channel';
  } catch { return 'Invalid external URL'; }
  return '';
}

// This public convenience gate opens a local editor only. Never use it as
// identity, or read the draft keys from the student catalog or GitHub forms.
function createCurator() {
  const base=window.PublishedEdits;
  const validate=data=>{
    if (!data || [data.courses,data.questions,data.notes || {}].some(v=>!v || typeof v!=='object' || Array.isArray(v)))
      throw Error('Select a Router JSON patch.');
    if (JSON.stringify(data).includes('"__proto__"')) throw Error('Unsupported key');
    applyPublications(data,true);
    for (const c of Object.values(data.courses).filter(Boolean)) {
      const issue=[c.driveUrl,...c.materials.map(m=>m.url)].filter(Boolean).map(v=>linkIssue(v,true)).find(Boolean);
      if (issue) throw Error(issue);
    }
  };
  let enabled=false,draft,history=[],mode='vault',preview=false,reviewed=false;
  const selection={vault:'',notes:'',questions:''};
  const unlock=()=>{
    enabled=true;
    draft=readStorage('draft.v2',structuredClone(base));
    history=readStorage('snapshots.v2',[]);
    try { validate(draft); } catch { draft=structuredClone(base); }
    $('#draft-access').title='Open local drafts';
  };
  $('#draft-access').onclick=()=>{
    if (!enabled) {
      const code=prompt('Local draft workspace only. Publishing requires GitHub. Enter the draft passcode.');
      if (code!=='THEABZ2026') { if (code!==null) announce('Incorrect draft code.'); return; }
      unlock();
    }
    navigate('curator');
  };
  function stage(next) {
    validate(next);
    const versions=[{time:Date.now(),data:draft},...history].slice(0,10);
    if (!saveStorage('snapshots.v2',versions)) throw Error('Snapshot storage full. Export a backup first.');
    history=versions;
    draft=next;
    preview=false;
    reviewed=false;
  }
  const courses=()=>UnilagVault.courses.map(c=>draft.courses[c.id] || c);
  function audit() {
    const issues=[];
    let count=0;
    function check(key,value,drive=false) {
      count++;
      const issue=linkIssue(value,drive);
      if (issue) issues.push(esc(key+' · '+issue));
    }
    for (const r of [...openstaxDownloads,...mitNotes]) check(r.label,r.url);
    for (const c of courses()) {
      check(c.code,c.driveUrl,true);
      for (const m of c.materials) check(c.code+' '+m.title,m.url,true);
      if (!c.materials.length) issues.push(esc(c.code)+' · No materials');
    }
    for (const {section} of caseIndex.values()) for (const r of section.resources) {
      check(section.title,r.url);
      if (r.fullBook) check(section.title,r.fullBook.url);
    }
    return `<details><summary>Link check · ${count} slots · ${issues.length} warnings</summary>
      <p>Checks URL format and missing materials. Open files separately to verify sharing permissions and availability.</p>
      ${issues.map(line=>'<p>'+line+'</p>').join('')}</details>`;
  }
  async function fullPatch(name) {
    const response=await fetch('./js/'+name+'.js');
    if (!response.ok) throw Error('Source unavailable. Reconnect and try again.');
    const source=(await response.text()).split('// Router local patch')[0];
    const json=data=>JSON.stringify(data,null,2);
    let patch;
    if (name==='unilag-vault') {
      patch=`{ const v=window.UnilagVault;
        v.courses.splice(0,v.courses.length,...${json(courses())});
        v.byId.clear();
        for (const c of v.courses) v.byId.set(c.id,c);
        v.levels.splice(0,v.levels.length,...new Set(v.courses.map(c=>c.level)));
      }`;
    } else {
      patch=`{ const notes=${json(draft.notes||{})};
        for (const t of window.PhysicsCatalog.catalog) for (const s of t.cases) {
          const key=t.id+'/'+s.id;
          if (Object.hasOwn(notes,key)) s.note=notes[key];
        }
      }`;
    }
    download(source+'\n// Router local patch\n'+patch+'\n',name+'.js','text/javascript');
  }
  function show(pane) {
    if (!enabled) return;
    const options=(items,selected)=>items.map(([id,label])=>`<option value="${esc(id)}" ${id===selected?'selected':''}>${esc(label)}</option>`).join('');
    const list=mode==='vault'?courses().map(c=>[c.id,c.code+' · '+c.title]):
      mode==='notes'?[...caseIndex].map(([id,{section}])=>[id,section.title]):
      [...study.questions.map(q=>[q.id,q.id+' · '+q.prompt.slice(0,55)]),
        ...Object.entries(draft.questions).filter(([key])=>!study.bank.has(key)).map(([key,q])=>[key,key+' · '+q.prompt.slice(0,55)]),
        ['new','+ Add a question']];
    const id=list.some(([key])=>key===selection[mode])?selection[mode]:list[0][0];
    const course=mode==='vault'?courses().find(c=>c.id===id):null;
    const section=caseIndex.get(id)?.section;
    const q=draft.questions[id] || study.bank.get(id) || {prompt:'',options:['','','',''],answerIndex:0,solution:''};
    const note=draft.notes?.[id] ?? section?.note ?? '';
    const input=(label,key,value='')=>`<label>${label}<input name="${key}" value="${esc(value)}"></label>`;
    const area=(label,key,value)=>`<label>${label}<textarea rows="4" name="${key}" required>${esc(value)}</textarea></label>`;
    let content;
    if (course) {
      content=preview?`<h3>${esc(course.title)}</h3><p>${esc(course.synopsis)}</p>
        ${course.driveUrl?`<a class="button primary" target="_blank" rel="noopener noreferrer" href="${esc(course.driveUrl)}">Open main resource</a>`:''}
        ${course.materials.map(m=>`<a target="_blank" rel="noopener noreferrer" href="${esc(m.url)}">${esc(m.type+' · '+m.title)} ↗</a>`).join('')}`:
        `${input('Main Drive link','driveUrl',course.driveUrl)}
        ${input('Lecturer','lecturer',course.lecturer)}
        <label>Semester<select name="semester">${options([['','Automatic'],['1','1st Semester'],['2','2nd Semester']],course.semester)}</select></label>
        <label>Material<select id="material" name="item"><option value="">Add a material or update course only</option>
        ${options(course.materials.map((m,i)=>[i,m.title]))}</select></label>
        ${input('Material title','title')}${input('Material link','url')}
        <label>Category<select name="type">${options(UnilagVault.materialTypes.map(t=>[t,t]))}</select></label>`;
    } else if (section) {
      content=preview?`<h3>${esc(section.title)}</h3><p class="equation">${esc(section.equation)}</p><p class="explain">${esc(note)}</p>`:
        area('Sub-case study note','note',note);
    } else {
      content=preview?`<h3>${esc(q.prompt)}</h3>${q.options.map((a,i)=>`<p>${'ABCD'[i]} · ${esc(a)} ${i===q.answerIndex?'✓':''}</p>`).join('')}<p class="explain">${esc(q.solution)}</p>`:
        (id==='new'?`<label>Sub-case<select name="caseKey">${options([...caseIndex].map(([k,{section}])=>[k,section.title]))}</select></label>`:'')+
        area('Question','prompt',q.prompt)+q.options.map((a,i)=>input('Option '+'ABCD'[i],i,a)).join('')+
        `<label>Correct answer<select name="answer">${options([...'ABCD'].map((a,i)=>[i,a]),q.answerIndex)}</select></label>`+
        area('Worked solution','solution',q.solution);
    }
    pane.innerHTML=toolHeading('LOCAL WORKSPACE','Curator Mode','Drafts stay in this browser. Only authorized GitHub commits change the public site.')+
      `<div class="two-up"><section class="sheet stacked"><div class="actions">${[['vault','Vault'],['notes','Sub-case notes'],['questions','Questions']].map(([k,t])=>
      `<button data-edit-tab="${k}" class="button ${mode===k?'primary':''}">${t}</button>`).join('')}</div>
      <label>Editing<select id="edit-id">${options(list,id)}</select></label>
      ${mode==='questions' && id!=='new'?'<button class="text-button" id="new-question">+ Add a question</button>':''}
      <form class="stacked" id="draft-form">${content}
      ${preview?'':'<button class="button primary">Stage changes</button>'}</form>
      <button class="button" id="preview" aria-pressed="${preview}">${preview?'Return to draft':'Preview as Student'}</button></section>
      <aside class="stacked"><section class="sheet stacked"><h3>Review & export</h3>
      <p>Stage edits, then preview them. For GitHub use the combined edits.js file, which takes precedence over base file patches.</p>
      <div class="actions"><button class="button" id="save-local">Save local version</button>
      <button class="button" id="export-json">Export JSON</button>
      <button class="button" id="export-js">Export edits.js</button></div>
      <button class="button" id="copy-patch">Copy combined GitHub patch</button>
      <a class="text-button" href="https://github.com/TheABZ/physics-concept-router/edit/main/js/edits.js" target="_blank" rel="noopener noreferrer">Review and commit on GitHub ↗</a>
      <details><summary>Export complete JS patches</summary><p>Use these for the base files only. Questions are in edits.js.</p>
      ${['unilag-vault','knowledge-base'].map(k=>`<button class="button" data-patch="${k}">Export complete ${k}.js patch</button>`).join('')}</details>
      ${audit()}</section><section class="sheet stacked"><h3>Snapshot history</h3>
      <label>Restore / Rollback Snapshot<select id="snapshot">${options(history.map((s,i)=>[i,new Date(s.time).toLocaleString()]))}</select></label>
      <button class="button" id="rollback" ${history.length?'':'disabled'}>Restore snapshot</button>
      <label>Import Router JSON<input type="file" accept=".json" id="import-local"></label></section>
      <button class="button" id="lock-drafts">Close curator workspace</button></aside></div>`;
    pane.querySelectorAll('[data-edit-tab]').forEach(b=>b.onclick=()=>{mode=b.dataset.editTab;preview=false;show(pane);});
    $('#edit-id').onchange=e=>{selection[mode]=e.target.value;show(pane);};
    if ($('#new-question')) $('#new-question').onclick=()=>{selection.questions='new';preview=false;show(pane);};
    const form=$('#draft-form');
    if ($('#material')) $('#material').onchange=e=>{
      const m=course.materials[e.target.value];
      for (const key of ['title','url','type']) form.elements[key].value=m?.[key] || (key==='type'?'Lecture Notes':'');
    };
    let dirty=false,previewAfterStage=false;
    form.oninput=()=>{
      dirty=true;
      pane.querySelectorAll('#save-local,#export-json,#export-js,#copy-patch,[data-patch]').forEach(b=>b.disabled=true);
    };
    const replace=next=>{
      try {
        stage(next);
        if (previewAfterStage) preview=reviewed=true;
        show(pane);
        announce(preview?'Previewing local draft.':'Staged locally. Preview before saving.');
      }
      catch(err) {announce(err.message);}
    };
    form.onsubmit=e=>{
      e.preventDefault();
      const values=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
      const next=structuredClone(draft);
      if (course) {
        const {url,title,type,item,driveUrl,lecturer,semester}=values;
        for (const link of [url,driveUrl].filter(Boolean)) {
          const issue=linkIssue(link,true);
          if (issue) return announce(issue);
        }
        const updated={...structuredClone(course),driveUrl,lecturer,semester};
        if (item!=='' || url || title) {
          if (!title || !url) return announce('Supply both a material title and its link.');
          const index=item===''?updated.materials.length:Number(item);
          if (!driveUrl || updated.materials[index]?.url===driveUrl) updated.driveUrl=url;
          updated.materials[index]={title,type,url,added:studyDay()};
        }
        next.courses[id]=updated;
      } else if (section) (next.notes ||= {})[id]=values.note;
      else {
        let key=id;
        if (id==='new') {
          const template=study.questions.find(item=>item.route==='case/'+values.caseKey);
          const prefix=template.id.slice(0,3);
          let n=101;
          while (study.bank.has(prefix+n) || next.questions[prefix+n]) n++;
          key=prefix+n;
          selection.questions=key;
        }
        next.questions[key]={caseKey:values.caseKey || q.caseKey,prompt:values.prompt,
          options:[0,1,2,3].map(i=>values[i]),answerIndex:Number(values.answer),solution:values.solution};
      }
      replace(next);
    };
    $('#preview').onclick=()=>{
      if (dirty || id==='new') {
        previewAfterStage=true;
        form.requestSubmit();
        previewAfterStage=false;
        return;
      }
      preview=!preview;
      reviewed=true;
      show(pane);
    };
    $('#rollback').onclick=()=>replace(history[Number($('#snapshot').value)].data);
    $('#import-local').onchange=async e=>{
      const file=e.target.files[0];
      if (!file) return;
      try { replace(JSON.parse(await file.text())); } catch {announce('Invalid JSON file.');}
    };
    pane.querySelectorAll('#save-local,#export-json,#export-js,#copy-patch,[data-patch]').forEach(button=>{
      button.disabled=!reviewed;
      button.onclick=async()=>{
        if (button.id==='save-local') return announce(saveStorage('draft.v2',draft)?'Saved locally. Public catalog unchanged.':'Unable to save locally.');
        if (button.dataset.patch) {
          try { await fullPatch(button.dataset.patch); } catch(e) { announce(e.message); }
          return;
        }
        const json=JSON.stringify(draft,null,2);
        if (button.id==='copy-patch') return copy('window.PublishedEdits = '+json+';\n');
        if (button.id==='export-json') download(json,'router-draft.json','application/json');
        else download('window.PublishedEdits = '+json+';\n','edits.js','text/javascript');
      };
    });
    $('#lock-drafts').onclick=()=>{enabled=false;preview=false;reviewed=false;navigate('courses');};
  }
  return {enabled:()=>enabled,unlock,show};
}
