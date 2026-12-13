'use strict';

// Only committed course and question data can change the catalog. Validate a
// complete revision before touching the live arrays or the bookmark index.
function applyPublications({courses,questions,notes={}},validateOnly=false) {
  const vault = window.UnilagVault;
  const {catalog} = window.PhysicsCatalog;
  const topics = new Set(catalog.flatMap(t=>[t.id,...t.cases.map(s=>t.id+'/'+s.id)]));
  const next = new Map(vault.byId);
  const changes = [];
  const check = (condition,message)=>{ if (!condition) throw new Error(message); };
  const text = s=>typeof s==='string' && s.trim().length>0;
  for (const [key,note] of Object.entries(notes)) {
    check(topics.has(key) && key.includes('/') && typeof note==='string','Invalid sub-case note');
  }
  for (const [id,course] of Object.entries(courses)) {
    if (course===null) {
      check(/^[a-z]{2,5}-[1-4]\d\d$/.test(id),'Invalid course to remove');
      next.delete(id);
      continue;
    }
    check(/^[a-z]{2,5}-[1-4]\d\d$/.test(id) && course.id===id &&
      course.level===Number(id.split('-')[1][0])*100,'Invalid course ID or level');
    check([course.code,course.title,course.synopsis].every(text),'Supply a course code, title and summary');
    check(Array.isArray(course.materials) && Array.isArray(course.matches) &&
      typeof course.driveUrl==='string' && (!course.semester || ['1','2'].includes(course.semester)) &&
      (!course.lecturer || text(course.lecturer)),'Check course metadata');
    check(course.matches.length && course.matches.every(key=>topics.has(key)),'Check matching topic IDs');
    check(!course.driveUrl || vault.driveUrl(course.driveUrl),'Invalid main Google Drive or Docs link');
    const links = new Set();
    for (const material of course.materials) {
      check(text(material.title) && vault.materialTypes.includes(material.type),'Check material title and type');
      check(vault.driveUrl(material.url) && !links.has(material.url),'Invalid or duplicate material link');
      links.add(material.url);
    }
    next.set(id,course);
  }
  check(next.size,'The Vault must contain a course');
  const bank = Object.values(window.PhysicsQuestionBank.courses).flat();
  // Extend a folder only after its numbered bank, keeping original routes stable.
  const additions=[];
  for (const [id,edit] of Object.entries(questions).sort()) {
    if (bank.some(q=>q.id===id)) continue;
    const template=bank.find(q=>q.route==='case/'+edit?.caseKey);
    check(template,'Choose a sub-case for the new question');
    const list=window.PhysicsQuestionBank.courses[template.courseId];
    const number=list.length+1+additions.filter(q=>q.courseId===template.courseId).length;
    check(number<=999 && id===template.id.slice(0,3)+number,'Check the new question number');
    const q={...template,id,number,moduleNumber:Math.ceil(number/10)};
    bank.push(q);
    additions.push(q);
  }
  const prompts = new Set();
  for (const q of bank) {
    const edit = questions[q.id];
    check(!prompts.has(edit?.prompt ?? q.prompt),'Repeated question');
    prompts.add(edit?.prompt ?? q.prompt);
    if (!edit) continue;
    const {prompt,options,solution,answerIndex} = edit;
    check(text(prompt) && text(solution),'Include the question and worked solution');
    check(Array.isArray(options) && options.length===4 && options.every(text) && new Set(options.map(s=>s.trim())).size===4 &&
      [0,1,2,3].includes(answerIndex),'Supply four different answers and one correct choice');
    changes.push([q,{prompt,options,solution,answerIndex}]);
  }
  check(changes.length===Object.keys(questions).length,'Unknown question ID');
  if (validateOnly) return;
  for (const topic of catalog) for (const section of topic.cases) {
    const key=topic.id+'/'+section.id;
    if (Object.hasOwn(notes,key)) section.note=notes[key];
  }
  vault.courses.splice(0,vault.courses.length,...[...next.values()].sort((a,b)=>a.level-b.level));
  vault.levels.splice(0,vault.levels.length,...new Set(vault.courses.map(c=>c.level)));
  vault.byId.clear();
  for (const course of vault.courses) vault.byId.set(course.id,course);
  for (const [q,edit] of changes) Object.assign(q,edit);
  for (const q of additions) window.PhysicsQuestionBank.courses[q.courseId].push(q);
}
if (typeof module!=='undefined') module.exports = applyPublications;
else if (window.PublishedEdits) {
  try { applyPublications(window.PublishedEdits); }
  catch (error) { console.warn('Using the bundled catalog.',error.message); }
}
