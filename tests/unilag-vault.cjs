'use strict';

const assert = require('node:assert/strict');
global.window = {};
for (const name of ['breakdowns','knowledge-base','unilag-vault']) require('../js/'+name+'.js');

const {catalog} = window.PhysicsCatalog;
const {levels,courses,byId,matches,route,driveUrl} = window.UnilagVault;
assert.deepEqual(levels,[100,200,300,400]);
assert.deepEqual(levels.map(level=>courses.filter(item=>item.level===level).length),[3,6,6,6]);
assert.equal(byId.size,21);
const topics = new Map(catalog.map(topic=>[topic.id,topic]));
const covered = new Set();
for (const item of courses) {
  assert.equal(route('vault/'+item.id+'/concepts'),'vault/'+item.id+'/concepts');
  assert.ok(item.title && item.synopsis && item.notes && item.questions && item.matches.length);
  for (const target of item.matches) {
    const [id,caseId] = target.split('/');
    const topic = topics.get(id);
    assert.ok(topic,item.code+' has unknown topic '+id);
    const cases = topic.cases.filter(section=>!caseId || section.id===caseId);
    assert.ok(cases.length,item.code+' has unknown sub-case '+target);
    for (const section of cases) {
      assert.ok(matches(item,topic,section));
      covered.add(id+'/'+section.id);
    }
  }
}
const diffraction = topics.get('diffraction');
assert.equal(matches(byId.get('phs-207'),diffraction,diffraction.cases.find(s=>s.id==='bragg-x-ray-diffraction')),false);
assert.equal(route('vault/nonexistent'),'vault');
assert.equal(route('vault/300l'),'vault/300l');
for (const path of ['file/d/example_id/view?usp=sharing','drive/u/1/folders/folder-123?usp=sharing&resourcekey=key','open?id=abc']) {
  const url = 'https://drive.google.com/'+path;
  assert.equal(driveUrl(url),url);
  const share = 'vault/phs-122?drive='+encodeURIComponent(url);
  assert.equal(route(share),share);
}
for (const url of ['javascript:alert(1)','http://drive.google.com/open?id=a','https://drive.google.com',
    'https://drive.google.com.example.org/file/d/abc','https://user@drive.google.com/open?id=abc',
    'https://drive.google.com/redirect?url=example.org','https://drive.google.com/drive/folders/']) {
  assert.equal(driveUrl(url),'');
  assert.equal(route('vault/phs-121?drive='+encodeURIComponent(url)),'vault/phs-121');
}
console.log('Verified 21 UNILAG courses, '+covered.size+' linked cases, level routes and Drive URL validation.');
