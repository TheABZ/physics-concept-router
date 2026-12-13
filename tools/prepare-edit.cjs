'use strict';

const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
global.window = {};
for (const file of ['breakdowns','knowledge-base','question-bank','unilag-vault','edits']) require('../js/'+file+'.js');
const apply = require('../js/publications.js');
const vault = window.UnilagVault;
const baseIds = new Set(vault.byId.keys());
apply(window.PublishedEdits);

function courseKeys(course) {
  const prefix = course.code.split(' ')[0];
  return course.code.split('/').map(s=>s.trim().replace(/^(?=\d)/,prefix+' ').toLowerCase().replace(' ','-'));
}

function updateVault(edits,input) {
  const {action,title,url,synopsis,topics,category,current} = input;
  const code = input.course.toUpperCase().replace(/^([A-Z]{2,5})[ -]?([1-4]\d\d)$/,'$1 $2');
  if (!/^[A-Z]{2,5} [1-4]\d\d$/.test(code)) throw Error('Use a code such as PHS 121');
  const key = code.toLowerCase().replace(' ','-');
  const original = vault.courses.find(c=>courseKeys(c).includes(key));
  const id = original?.id || key;
  if (action==='Add course') {
    if (original || vault.route('vault/'+key)!=='vault') throw Error('Course already exists');
    if (['phs-209','phs-205','phs-202'].includes(key)) throw Error('Use the original course ID for a paired code');
    edits.courses[id] = {id,code,level:Number(code.split(' ')[1][0])*100,title,synopsis,
      matches:topics.split(/[,\s]+/),materials:[],driveUrl:url,notes:'',questions:''};
    return;
  }
  if (!original) throw Error('No matching course');
  if (action==='Remove course') {
    if (baseIds.has(id)) edits.courses[id] = null;
    else delete edits.courses[id];
    return;
  }
  const course = structuredClone(original);
  const {materials} = course;
  if (action==='Edit course') {
    if (title) course.title = title;
    if (synopsis) course.synopsis = synopsis;
    if (topics) course.matches = topics.split(/[,\s]+/);
    if (url) course.driveUrl = url;
  } else if (action==='Change main link') {
    if (!url) throw Error('Enter the new main link');
    course.driveUrl = url;
  } else if (action==='Add material') {
    const type = category==='Keep current' ? 'Lecture Notes' : category;
    materials.push({title,type,url,added:new Date().toISOString().slice(0,10)});
    if (!course.driveUrl) course.driveUrl = url;
  } else if (action==='Edit material' || action==='Remove material') {
    const index = materials.findIndex(m=>m.url===current);
    if (index<0) throw Error('Paste the exact current material link from the Vault');
    if (action==='Remove material') {
      materials.splice(index,1);
      if (current===course.driveUrl) course.driveUrl = materials[0]?.url || '';
    } else {
      const material = materials[index];
      if (title) material.title = title;
      if (category && category!=='Keep current') material.type = category;
      if (url) material.url = url;
      if (current===course.driveUrl) course.driveUrl = material.url;
    }
  } else throw Error('Choose a Vault action');
  if (JSON.stringify(original)===JSON.stringify(course)) throw Error('No changes supplied');
  edits.courses[id] = course;
}

function updateQuestion(edits,input) {
  const domains = window.PhysicsCatalog.domains;
  const course = Object.keys(domains).find(id=>domains[id]===input.course);
  const question = window.PhysicsQuestionBank.courses[course]?.[Number(input.number)-1];
  if (!question) throw Error('Choose a practice course and a question from 1 to 100');
  const {id,prompt,options,solution,answerIndex} = question;
  const updated = {
    prompt:input.prompt || prompt,
    options:options.map((option,i)=>input['abcd'[i]] || option),
    solution:input.solution ? input.solution.split(/\s*\|\s*/).join('\n') : solution,
    answerIndex: input.answer && input.answer!=='Keep current' ? ['A','B','C','D'].indexOf(input.answer) : answerIndex
  };
  if (JSON.stringify({prompt,options,solution,answerIndex})===JSON.stringify(updated)) throw Error('No question changes supplied');
  edits.questions[id] = updated;
}

function prepare(type,fields) {
  const edits = structuredClone(window.PublishedEdits);
  const input = Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,String(v).trim()]));
  if (type==='vault') updateVault(edits,input);
  else if (type==='question') updateQuestion(edits,input);
  else throw Error('Invalid form');
  return edits;
}

if (require.main===module) {
  const env = process.env;
  const repo = 'TheABZ/physics-concept-router';
  if (env.GITHUB_REPOSITORY!==repo || env.GITHUB_REF!=='refs/heads/main' ||
      env.GITHUB_EVENT_NAME!=='workflow_dispatch' || env.GITHUB_ACTOR_ID!=='192420316' ||
      env.GITHUB_TRIGGERING_ACTOR!=='TheABZ') throw Error('Only the owner can prepare changes from main');

  // Read the event as data. Form text is never a command, a file path or a branch name.
  const {inputs} = JSON.parse(fs.readFileSync(env.GITHUB_EVENT_PATH,'utf8'));
  const type = process.argv[2];
  const edits = prepare(type,inputs);
  // Revalidate against the unmodified base so previously removed courses are handled once.
  const file = 'js/edits.js';
  fs.writeFileSync(file,'window.PublishedEdits = '+JSON.stringify(edits,null,2)+';\n');
  execFileSync(process.execPath,['-e',"require('./tools/prepare-edit.cjs')"],{stdio:'inherit'});
  const branch = 'review/'+type+'-'+env.GITHUB_RUN_ID+'-'+env.GITHUB_RUN_ATTEMPT;
  const git = (...args)=>execFileSync('git',args,{stdio:'inherit'});
  git('add','--',file);
  git('-c','user.name=github-actions[bot]','-c','user.email=41898282+github-actions[bot]@users.noreply.github.com',
    'commit','-m',type==='vault'?'Update UNILAG Vault':'Update practice question');
  git('push','origin','HEAD:refs/heads/'+branch);
  const compare = 'https://github.com/'+repo+'/compare/main...'+branch+'?expand=1';
  fs.appendFileSync(env.GITHUB_STEP_SUMMARY,'## [Review your update]('+compare+')\n\nCheck the changes, then select **Create pull request** and **Merge pull request** to publish. Closing without merging leaves the site unchanged.\n');
}
module.exports = {prepare,apply};
