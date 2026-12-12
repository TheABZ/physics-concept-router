'use strict';

// Run with node tests/question-bank.cjs. No dependencies or network required.
const assert = require('node:assert/strict');
global.window = {};
for (const moduleName of ['breakdowns','knowledge-base','question-bank']) require('../js/'+moduleName+'.js');

const {catalog,summaries} = window.PhysicsCatalog;
const {courses,modules} = window.PhysicsQuestionBank;
const routes = new Map(catalog.flatMap(topic=>topic.cases.map(section=>
  ['case/'+topic.id+'/'+section.id,topic.domain])));
const ids = new Set();
const prompts = new Set();
const coverage = new Set();
assert.equal(modules.length,10);
assert.deepEqual(Object.keys(courses),Object.keys(summaries));
for (const [course,questions] of Object.entries(courses)) {
  assert.equal(questions.length,100);
  for (const [i,q] of questions.entries()) {
    assert.match(q.id,new RegExp('^[A-Z]{2}-'+String(i+1).padStart(3,'0')+'$'));
    assert.equal(q.courseId,course);
    assert.equal(q.number,i+1);
    assert.equal(q.moduleNumber,Math.floor(i/10)+1);
    assert.ok(['Foundational','Undergraduate','Advanced'].includes(q.difficulty));
    assert.equal(q.route,'case/'+q.conceptId+'/'+q.subCaseId);
    assert.equal(routes.get(q.route),course,q.id);
    assert.equal(q.options.length,4);
    assert.equal(new Set(q.options.map(s=>s.trim())).size,4,q.id);
    assert.ok([0,1,2,3].includes(q.answerIndex));
    for (const text of [q.prompt,...q.options,q.solution,q.abstractRoute]) {
      assert.ok(text.trim().length>0,q.id);
      assert.doesNotMatch(text,/\bNaN\b|^undefined$|\[object Object\]/);
    }
    assert.ok(q.solution.split('\n').length>=2,q.id);
    assert.ok(!ids.has(q.id) && !prompts.has(q.prompt),q.id);
    ids.add(q.id);
    prompts.add(q.prompt);
    coverage.add(q.route);
  }
}
assert.equal(ids.size,1100);
assert.equal(coverage.size,202);
assert.equal(coverage.size,routes.size);
console.log('Verified 1,100 distinct questions, 110 sets and all 202 routes.');

// Independent spot checks of the answer key and unit conversions.
for (const [id,answer] of Object.entries({
  'FD-061':'54 kg/s', 'EM-061':'88.5 pA', 'OW-002':'Bragg X-Ray Crystal Diffraction',
  'QM-062':'3.315 fJ', 'CM-029':'Zero', 'TM-061':'99.768 kPa',
  'SS-025':'3.53', 'MM-063':'72', 'GE-068':'251.32 Ω m',
  'CN-090':'0.16667', 'AN-071':'0.0015 s⁻¹'
})) {
  const question = Object.values(courses).flat().find(q=>q.id===id);
  assert.equal(question.options[question.answerIndex],answer,id);
}
