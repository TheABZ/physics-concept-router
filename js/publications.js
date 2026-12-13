'use strict';

// Only committed course and question data can change the catalog. Validate a
// complete revision before touching the live arrays or the bookmark index.
function applyPublications({courses,questions}) {
  const vault = window.UnilagVault;
  const {catalog} = window.PhysicsCatalog;
  const topics = new Set(catalog.flatMap(t=>[t.id,...t.cases.map(s=>t.id+'/'+s.id)]));
  const next = new Map(vault.byId);
  const changes = [];
  const check = (condition,message)=>{ if (!condition) throw new Error(message); };
  const text = s=>typeof s==='string' && s.trim().length>0;
  for (const [id,course] of Object.entries(courses)) {
    if (course===null) {
      check(next.delete(id),'Unknown course to remove');
      continue;
    }
    check(/^[a-z]{2,5}-[1-4]\d\d$/.test(id) && course.id===id &&
      course.level===Number(id.split('-')[1][0])*100,'Invalid course ID or level');
    check([course.code,course.title,course.synopsis].every(text),'Supply a course code, title and summary');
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
  const prompts = new Set();
  for (const q of bank) {
    const edit = questions[q.id];
    check(!prompts.has(edit?.prompt ?? q.prompt),'Repeated question');
    prompts.add(edit?.prompt ?? q.prompt);
    if (!edit) continue;
    const {prompt,options,solution,answerIndex} = edit;
    check(text(prompt) && text(solution),'Include the question and worked solution');
    check(options.length===4 && options.every(text) && new Set(options.map(s=>s.trim())).size===4 &&
      [0,1,2,3].includes(answerIndex),'Supply four different answers and one correct choice');
    changes.push([q,{prompt,options,solution,answerIndex}]);
  }
  check(changes.length===Object.keys(questions).length,'Unknown question ID');
  vault.courses.splice(0,vault.courses.length,...[...next.values()].sort((a,b)=>a.level-b.level));
  vault.levels.splice(0,vault.levels.length,...new Set(vault.courses.map(c=>c.level)));
  vault.byId.clear();
  for (const course of vault.courses) vault.byId.set(course.id,course);
  for (const [q,edit] of changes) Object.assign(q,edit);
}
if (typeof module!=='undefined') module.exports = applyPublications;
else if (window.PublishedEdits) {
  try { applyPublications(window.PublishedEdits); }
  catch (error) { console.warn('Using the bundled catalog.',error.message); }
}
