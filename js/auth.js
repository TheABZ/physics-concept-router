'use strict';

// Profiles are local workspaces. Only the keys below travel with a student.
// Keep the original unprefixed student keys as the permanent Guest workspace.
function createStudentProfiles() {
  const prefix='physics-router.';
  const registry=prefix+'profiles.v1';
  const tracks={UTME:'JAMB / UTME','100L':'100 Level','200L':'200 Level','300L':'300 Level',
    '400L':'400 Level',Educator:'Educator / Researcher'};
  const keys=['queue','activity.v2','cbt.v2','results.v1',
    ...Object.keys(PhysicsQuestionBank.courses).map(id=>'practice.v1.'+id)];
  function readRegistry() {
    try {
      const saved=JSON.parse(localStorage.getItem(registry));
      if (Array.isArray(saved?.profiles)) return saved;
    } catch { /* Storage may be disabled. The Guest workspace still works. */ }
    return {profiles:[]};
  }
  const {active,profiles}=readRegistry();
  const profile=profiles.find(p=>p.id===active);
  const vaultLevel=UnilagVault.levels.find(level=>profile?.level===level+'L');
  const keyFor=(key,id)=>prefix+(id && keys.includes(key)?'student.'+id+'.':'')+key;
  const storageKey=key=>keyFor(key,profile?.id);
  const button=$('#account'),dialog=$('#account-dialog'),panel=$('#account-panel');
  const initials=name=>name.split(/\s+/).filter((_,i,a)=>!i || i===a.length-1)
    .map(word=>Array.from(word)[0]).join('').toUpperCase();
  const avatar=name=>'<span class="avatar" aria-hidden="true">'+esc(initials(name))+'</span>';
  function status(text) {
    const note=$('#account-status');
    note.textContent=text;
    if (text) note.scrollIntoView({block:'nearest'});
  }
  const action=(id,label,style='button')=>`<button type="button" class="${style}" id="${id}">${label}</button>`;
  const unavailable='Browser storage is full or unavailable. Free some space or enable site storage and try again.';
  const snapshot=()=>Object.fromEntries(keys.map(k=>[k,readStorage(k,null)]).filter(([,v])=>v!==null));

  // Each page holds a fixed identity, including timer and pagehide callbacks.
  // Rebuild every in-memory view after switching to a different workspace.
  function activate(id,list=profiles) {
    try { localStorage.setItem(registry,JSON.stringify({active:id,profiles:list})); }
    catch { status(unavailable); return false; }
    if (/^#\/(cbt|vault)(\/|$)/.test(location.hash)) history.replaceState(null,'',location.hash.split('/').slice(0,2).join('/'));
    if (location.hash==='#/curator') history.replaceState(null,'','#/courses');
    location.reload();
    return true;
  }
  function create(details,records={}) {
    const id=Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16).padStart(8,'0')).join('');
    const stored=[];
    try {
      for (const k of keys) {
        if (!Object.hasOwn(records,k)) continue;
        localStorage.setItem(keyFor(k,id),JSON.stringify(records[k]));
        stored.push(k);
      }
      if (activate(id,[...profiles,{...details,id}])) return;
    } catch { status(unavailable); }
    for (const k of stored) localStorage.removeItem(keyFor(k,id));
  }
  function page(title,html) {
    $('#account-title').textContent=title;
    status('');
    panel.innerHTML=html;
    dialog.querySelector('.dialog-content').scrollTop=0;
    if (dialog.open) panel.querySelector('input,button')?.focus({preventScroll:true});
  }
  function account() {
    if (!profile) return signIn();
    page('My account',`
      <div class="profile-row actions">${avatar(profile.name)}<div><strong>${esc(profile.name)}</strong>
      <p>${tracks[profile.level]} · Saved on this device</p></div></div>
      ${action('profile-edit','Edit profile')}
      ${action('profile-export',icon('download')+' Download profile (.json)','button primary')}
      ${action('profile-key',icon('copy')+' Copy Sync Key')}
      ${action('profile-restore','Restore / Transfer Profile','text-button')}
      <p>Backups include your personal details and study history. Keep them private.</p>
      <div class="profile-list divider">${action('profile-switch','Switch Profile')}${action('profile-out','Sign Out')}</div>
      ${action('profile-reset','Reset Local Data','text-button reset')}`);
    $('#profile-switch').onclick=()=>signIn();
    $('#profile-edit').onclick=()=>signIn(true);
    $('#profile-out').onclick=()=>activate(null);
    $('#profile-reset').onclick=()=>{
      if (!confirm('Delete '+profile.name+' and all their study data from this browser? Other profiles and Guest data will stay.')) return;
      // Suppress late writes from an active exam as this page unloads.
      if (activate(null,profiles.filter(p=>p.id!==profile.id))) {
        removed=true;
        for (const k of keys) localStorage.removeItem(storageKey(k));
      }
    };
    const backup=()=>JSON.stringify({format:'PCR-1',student:{name:profile.name,level:profile.level,tag:profile.tag},records:snapshot()});
    $('#profile-export').onclick=()=>download(backup(),'PCR-profile-'+studyDay()+'.json','application/json');
    $('#profile-restore').onclick=restore;
    $('#profile-key').onclick=async()=>{
      const bytes=new TextEncoder().encode(backup());
      let binary='';
      for(let i=0;i<bytes.length;i+=8192) binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
      const key='PCR1.'+btoa(binary);
      if (await copy(key,false)) status('Sync Key copied. Keep it private.');
      else {
        const area=document.createElement('textarea');
        area.setAttribute('aria-label','Sync Key to copy');
        area.value=key;
        panel.append(area);
        area.select();
        status('Copy the selected Sync Key manually.');
      }
    };
  }

  function signIn(edit=false) {
    const others=profiles.filter(p=>p!==profile);
    const saved=others.map((p,i)=>`<button class="button profile-row" data-profile="${i}">
      ${avatar(p.name)}<span>${esc(p.name)}</span><small>${p.level}</small></button>`).join('');
    const guestWork=!profile && (study.data.days.length || state.queue.length || readStorage('cbt.v2',null));
    page(edit?'Edit profile':profile?'Switch Profile':'Sign In',`
      ${!edit && saved?'<div class="profile-list"><p>Saved on this device</p>'+saved+'</div>':''}
      <form id="profile-form" class="tool-form profile-form">
        ${edit?'':'<div><h3>Quick Student Sign-In</h3><p>Works offline. Anyone using this browser can switch profiles.</p></div>'}
        <label>Full Name<input required maxlength="90" name="fullName" autocomplete="name" placeholder="Your name"></label>
        <label>Academic Track / Level<select required name="level"><option value="">Choose your level</option>
        ${Object.entries(tracks).map(([key,title])=>`<option value="${key}">${title}</option>`).join('')}</select></label>
        <label>Email / Matric Tag (optional)<input name="tag" maxlength="120" autocomplete="off"></label>
        ${guestWork?'<label class="check"><input type="checkbox" name="carry">Copy my Guest study progress into this profile</label>':''}
        <button class="button primary">${edit?'Save changes':'Sign In Offline'}</button>
      </form>
      ${edit?'':action('google-signin','<span class="google-g" aria-hidden="true">G</span> Continue with Google')+
        action('profile-restore','Restore / Transfer Profile','text-button')}
      ${action('profile-back',profile?'Back to account':'Continue as Guest','text-button')}`);
    panel.querySelectorAll('[data-profile]').forEach(b=>b.onclick=()=>activate(others[b.dataset.profile].id));
    $('#profile-back').onclick=()=>profile?account():dialog.close();
    const form=$('#profile-form');
    const fields=form.elements;
    let uid=edit?profile.uid:undefined;
    if (edit) {
      fields.fullName.value=profile.name;
      fields.tag.value=profile.tag;
      fields.level.value=profile.level;
    } else {
      $('#profile-restore').onclick=restore;
      $('#google-signin').onclick=async e=>{
        const control=e.currentTarget;
        if (!window.PCR_FIREBASE_CONFIG?.apiKey || !navigator.onLine) {
          status('Google sign-in is unavailable here. Use the offline form above to save your profile.');
          return;
        }
        control.disabled=true;
        status('Connecting to Google…');
        try {
          const user=await googleStudent(window.PCR_FIREBASE_CONFIG);
          if (!dialog.open || !control.isConnected) return;
          const existing=profiles.find(p=>p.uid===user.uid);
          if (existing) return activate(existing.id);
          uid=user.uid;
          fields.fullName.value=user.displayName || '';
          fields.tag.value=user.email || '';
          fields.level.focus();
          status('Google sign-in complete. Confirm your name and level to save this local profile.');
        } catch {
          status('Google sign-in did not finish. You can still use the offline form.');
        } finally { control.disabled=false; }
      };
    }
    form.onsubmit=e=>{
      e.preventDefault();
      const name=fields.fullName.value.trim().replace(/\s+/g,' ');
      if (!name) return status('Enter your full name.');
      const details={name,level:fields.level.value,tag:fields.tag.value.trim(),uid};
      if (edit) activate(profile.id,profiles.map(p=>p===profile?{...p,...details}:p));
      else create(details,fields.carry?.checked?snapshot():{});
    };
  }

  function restore() {
    page('Restore / Transfer Profile',`
      <p>Import a private backup as a separate profile. Your existing profiles will stay on this device.</p>
      <label class="profile-list">Profile backup (.json)<input type="file" id="profile-file" accept=".json,application/json"></label>
      <label class="profile-list divider">Or paste a Sync Key<textarea id="sync-key" rows="3" spellcheck="false"></textarea></label>
      ${action('profile-import','Restore from Sync Key','button primary')}
      ${action('profile-back','Back','text-button')}`);
    $('#profile-back').onclick=account;
    const invalid=()=>status('Invalid or incompatible profile. Choose a Router profile backup or paste the complete Sync Key.');
    const load=text=>{
      const data=validateStudentBackup(JSON.parse(text),tracks);
      create(data.student,data.records);
    };
    $('#profile-file').onchange=async e=>{
      const file=e.target.files[0];
      if (!file) return;
      try {
        if (file.size>20*1024*1024) return invalid();
        const text=await file.text();
        if (dialog.open && e.target.isConnected) load(text);
      } catch { invalid(); }
    };
    $('#profile-import').onclick=()=>{
      try {
        const key=$('#sync-key').value.trim();
        if (!key.startsWith('PCR1.')) return invalid();
        const bytes=Uint8Array.from(atob(key.slice(5)),ch=>ch.charCodeAt(0));
        load(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
      } catch { invalid(); }
    };
  }

  let removed=false;
  function mount() {
    button.innerHTML=profile?`${avatar(profile.name)}<b>${esc(profile.name.split(' ')[0])}</b><small>• ${profile.level}</small>`:
      icon('account')+' Sign In';
    if (profile) {
      button.classList.add('signed');
      button.setAttribute('aria-label','Account for '+profile.name+', '+profile.level);
    }
    button.onclick=()=>{ account(); dialog.showModal(); };
    $('#account-close').onclick=()=>dialog.close();
    dialog.onclose=()=>panel.replaceChildren();
    window.addEventListener('storage',e=>{
      if (e.key===registry || e.key===null) {
        removed=profile && !readRegistry().profiles.some(p=>p.id===profile.id);
        location.reload();
      }
    });
  }
  return {profile,vaultLevel,storageKey,mount,canSave:()=>!removed};
}

// Load the optional SDK only after a deliberate online Google sign-in.
// No Google tokens or Firebase session are needed for subsequent local use.
async function googleStudent(config) {
  const {initializeApp,getApps}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js');
  const {initializeAuth,inMemoryPersistence,browserPopupRedirectResolver,signInWithPopup,GoogleAuthProvider,signOut}=
    await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js');
  const app=getApps().find(a=>a.name==='pcr-student') || initializeApp(config,'pcr-student');
  const auth=initializeAuth(app,{persistence:inMemoryPersistence,popupRedirectResolver:browserPopupRedirectResolver});
  const {user}=await signInWithPopup(auth,new GoogleAuthProvider());
  await signOut(auth);
  return user;
}

// Treat backups as untrusted input. Only accept study records and reattach
// CBT questions from the installed catalog, never imported HTML or routes.
function validateStudentBackup({format,student,records},tracks) {
  const check=ok=>{if (!ok) throw Error('Invalid study record');};
  const text=(s,n)=>typeof s==='string' && s.length<=n;
  const count=n=>Number.isSafeInteger(n) && n>=0;
  const day=s=>typeof s==='string' && /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s));
  const choice=n=>[0,1,2,3].includes(n);
  const object=v=>v && typeof v==='object' && !Array.isArray(v);
  const {name,level,tag}=student;
  check(format==='PCR-1' && text(name,90) && name.trim() && text(tag,120) &&
    typeof level==='string' && Object.hasOwn(tracks,level) && object(records));
  const a=records['activity.v2'];
  check(object(a) && a.migrated===true && a.days.every(day) && a.topics.every(k=>byId.has(k)));
  check(object(a.scores) && object(a.daily) && object(a.deck));
  for (const [key,s] of Object.entries(a.scores)) check(byId.has(key) && count(s.total) && s.total && count(s.right) && s.right<=s.total);
  for (const [key,v] of Object.entries(a.daily)) check(day(key) && choice(v.choice) && (!v.id || study.bank.has(v.id)));
  for (const [key,v] of Object.entries(a.deck)) check((caseIndex.has(key) || study.bank.has(key)) &&
    day(v.due) && count(v.interval) && v.interval<=10000000);
  if (a.last!==null) {
    const {path,label}=a.last;
    check(text(label,500) && text(path,500) && /^(course|vault)\/[\w/-]+$/.test(path) && resolveRoute(path)===path);
  }
  if (records.queue) check(records.queue.every(key=>caseIndex.has(key)));
  for (const id of Object.keys(PhysicsQuestionBank.courses)) {
    const practice=records['practice.v1.'+id];
    if (!practice) continue;
    const matches=k=>study.bank.get(k)?.courseId===id;
    check(practice.flags.every(matches) && practice.history.every(r=>matches(r.id) && choice(r.choice) && count(r.time)));
  }
  const exam=records['cbt.v2'];
  if (exam) {
    check(text(exam.title,500) && [0,.25,1].includes(exam.penalty) && count(exam.start) &&
      (exam.end===null || count(exam.end)) && (exam.finished===undefined || count(exam.finished)));
    check(Array.isArray(exam.rows) && exam.rows.length<=60 && count(exam.index) && exam.index<exam.rows.length);
    exam.stamp=null;
    for (const row of exam.rows) {
      check(study.bank.has(row.q.id) && count(row.time) && (row.choice===null || choice(row.choice)) &&
        Array.isArray(row.order) && row.order.length===4 && row.order.every(choice) && new Set(row.order).size===4);
      row.q=study.bank.get(row.q.id);
    }
  }
  if (records['results.v1']) check(records['results.v1'].every(r=>
    text(r.title,500) && count(r.finished) && count(r.total) && Number.isFinite(r.score)));
  return {student:{name:name.trim(),level,tag},records};
}
