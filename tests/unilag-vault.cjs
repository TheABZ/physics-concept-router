'use strict';

const assert = require('node:assert/strict');
global.window = {};
for (const name of ['breakdowns','knowledge-base','unilag-vault']) require('../js/'+name+'.js');

const {catalog} = window.PhysicsCatalog;
const {levels,courses,byId,matches,route,driveUrl,materialGroups,materialTypes} = window.UnilagVault;
assert.deepEqual(levels,[100,200,300,400]);
assert.deepEqual(levels.map(level=>courses.filter(item=>item.level===level).length),[5,6,6,6]);
assert.equal(byId.size,23);

const counts = {
  'phy-101':6, 'phy-103':7, 'phs-121':2, 'phs-122':1, 'phs-123':1,
  'phs-207':2, 'phs-213':4, 'phs-216':5, 'phs-222':11, 'phs-225':7, 'phs-229':6,
  'phs-302':1, 'phs-331':1, 'phs-411':1, 'phs-420':17, 'phs-427':1, 'phs-429':2
};
const folders = {
  'phy-101':'1Wt75P7KwC5Y784mM55FUwW_StndKAz6L',
  'phy-103':'1JvzopUB71ZIybM5Dy4Ca5LAxYhFbUR6V',
  'phs-122':'1rVDsQfpE57qpWx7QdZxAjuyFbbnW1JXd?usp=drive_link',
  'phs-123':'1qRE4uSqPH4UmgZhWOsNijvWalHGP9lIb?usp=sharing'
};
for (const [id,folder] of Object.entries(folders)) {
  assert.equal(byId.get(id).driveUrl,'https://drive.google.com/drive/folders/'+folder);
}
const phs121File = 'https://drive.google.com/file/d/1lqvhMOst5TCyCvRtJCl9buWghlyzY2vP/view?usp=sharing';
assert.equal(byId.get('phs-121').driveUrl,phs121File);
assert.equal(byId.get('phs-121').materials[0].url,phs121File);
const crossLinks = byId.get('phy-101').materials.filter(m=>m.title.includes('PHS 121'));
assert.deepEqual(crossLinks.map(m=>m.url),[phs121File]);
assert.deepEqual(byId.get('phy-103').materials[0],{
  title:'PAST QUESTIONS — PHY 103 Folder', type:'Past Questions',
  url:'https://drive.google.com/drive/folders/1X0908T0q4DR5wGDuBT_i9b8-nX4LqsWy'
});
const urls = new Set();
const types = new Set();
for (const item of courses) {
  assert.equal(item.materials.length,counts[item.id] || 0,item.code);
  if (item.id!=='phy-103') assert.equal(item.driveUrl,item.materials[0]?.url || '');
  if (item.driveUrl) {
    assert.equal(driveUrl(item.driveUrl),item.driveUrl);
    urls.add(item.driveUrl);
  }
  for (const material of item.materials) {
    assert.ok(material.title.trim() && material.url);
    assert.equal(driveUrl(material.url),material.url);
    const share = 'vault/'+item.id+'?drive='+encodeURIComponent(material.url);
    assert.equal(route(share),'vault/'+item.id);
    urls.add(material.url);
    types.add(material.type);
  }
}
assert.equal(urls.size,74);
assert.equal(materialTypes.length,new Set(materialTypes).size);
const secondYear = {
  // Counts by section: reading, past questions, assignments, folders.
  'phs-229':[4,1,1,0], 'phs-225':[5,2,0,0], 'phs-222':[2,4,5,0],
  'phs-213':[2,1,0,1], 'phs-207':[1,0,0,1]
};
for (const [id,expected] of Object.entries(secondYear)) {
  const {materials} = byId.get(id);
  assert.deepEqual(materialGroups.map(group=>materials.filter(m=>group.types.includes(m.type)).length),expected,id);
  assert.equal(new Set(materials.map(m=>m.url)).size,materials.length);
}
for (const [alias,id] of [['phs-209','phs-229'],['phs-205','phs-225'],['phs-202','phs-222']]) {
  assert.equal(route('vault/'+alias),'vault/'+id);
  assert.equal(route('vault/'+alias+'/concepts'),'vault/'+id+'/concepts');
}
for (const id of ['phs-213','phs-207']) {
  assert.ok(byId.get(id).materials.some(m=>m.type==='Folder' &&
    m.url==='https://drive.google.com/drive/folders/10GFnRlV2kKd8AHDkbRTEhQQ6Gi7BGNGT'));
}
assert.deepEqual(types,new Set(materialTypes));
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
assert.ok(matches(byId.get('phy-101'),topics.get('momentum'),topics.get('momentum').cases[0]));
assert.ok(matches(byId.get('phy-103'),topics.get('hydrostatics'),topics.get('hydrostatics').cases[0]));
assert.ok(matches(byId.get('phs-121'),topics.get('refraction'),topics.get('refraction').cases[0]));
assert.equal(byId.get('phs-207').title,'Electronics');
assert.ok(matches(byId.get('phs-207'),topics.get('pn-junction'),topics.get('pn-junction').cases[0]));
const diffraction = topics.get('diffraction');
assert.equal(matches(byId.get('phs-207'),diffraction,diffraction.cases.find(s=>s.id==='bragg-x-ray-diffraction')),false);
assert.equal(route('vault/nonexistent'),'vault');
assert.equal(route('vault/300l'),'vault/300l');
for (const path of ['file/d/example_id/view?usp=sharing','drive/u/1/folders/folder-123?usp=sharing&resourcekey=key','open?id=abc']) {
  const url = 'https://drive.google.com/'+path;
  assert.equal(driveUrl(url),url);
  const share = 'vault/phs-122?drive='+encodeURIComponent(url);
  assert.equal(route(share),'vault/phs-122');
}
for (const url of ['javascript:alert(1)','http://drive.google.com/open?id=a','https://drive.google.com',
    'https://docs.google.com.example.org/document/d/abc/edit','https://docs.google.com/document/d/',
    'https://docs.google.com/redirect?url=example.org','https://user@docs.google.com/document/d/abc/edit',
    'https://drive.google.com.example.org/file/d/abc','https://user@drive.google.com/open?id=abc',
    'https://drive.google.com/redirect?url=example.org','https://drive.google.com/drive/folders/']) {
  assert.equal(driveUrl(url),'');
  assert.equal(route('vault/phs-121?drive='+encodeURIComponent(url)),'vault/phs-121');
}
console.log('Verified 23 UNILAG courses, 74 distinct Drive and Docs links, '+covered.size+' linked cases, level routes and Drive URL validation.');

// A visitor with old settings and a shared link still gets the published catalog.
const fs = require('node:fs');
const vm = require('node:vm');
const sandbox = {window:{},URL,URLSearchParams};
vm.runInNewContext(fs.readFileSync(require.resolve('../js/unilag-vault.js'),'utf8'),sandbox);
const unpublished = 'https://drive.google.com/file/d/unpublished/view';
const view = sandbox.createVaultView({
  catalog, esc:String, icon:()=>'', canEdit:()=>true, readStorage:()=>unpublished
});
const fields = {querySelectorAll:()=>[{value:''},{value:''},{value:''}]};
const results = {};
const pane = {querySelector:selector=>selector==='#vault-results'?results:fields};
for (const course of courses) {
  const path = route('vault/'+course.id+'?drive='+encodeURIComponent(unpublished));
  view.show(pane,path.split('/').slice(1));
  assert.ok(!results.innerHTML.includes(unpublished));
  assert.doesNotMatch(results.innerHTML,/<form|vault-editor|vault-tools/);
  if (course.driveUrl) assert.ok(results.innerHTML.includes('vault-primary" href="'+course.driveUrl+'"'));
}
const index = fs.readFileSync(require.resolve('../index.html'),'utf8');
assert.doesNotMatch(index,/type="password"|id="(?:curator-lock|curator-dialog|resource-dialog|open-backup)"/);
console.log('Verified read-only Vault rendering and removal of public editing controls.');
