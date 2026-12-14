import {checkProfiles} from './student-profiles.mjs';
// Run from the repository root with Node and Playwright installed for testing only.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {createServer} from 'node:http';
import {extname} from 'node:path';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
for (const f of ['sw.js',...readdirSync('js').filter(f=>f.endsWith('.js')).map(f=>'js/'+f)]) {
  execFileSync(process.execPath,['--check',f]);
}
for (const test of readdirSync('tests').filter(f=>f.endsWith('.cjs'))) {
  execFileSync(process.execPath,['tests/'+test],{stdio:'inherit'});
}
global.window=global;
for (const n of ['breakdowns','knowledge-base','question-bank','unilag-vault','edits','publications']) require('../js/'+n+'.js');
require('../js/publications.js')(PublishedEdits);
const unique=rows=>assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
unique(PhysicsCatalog.catalog);
const cases=PhysicsCatalog.catalog.flatMap(t=>t.cases);
unique(cases);
unique(UnilagVault.courses);
const questions=Object.values(PhysicsQuestionBank.courses).flat();
unique(questions);
for (const s of cases) {
  for (const text of [s.equation,s.latex,s.trap,s.condition]) {
    assert(text.trim());
    assert.doesNotMatch(text,/undefined|NaN|\[object Object\]/);
  }
  for (const r of s.resources) {
    const url=new URL(r.url);
    assert.match(url.protocol,/^https?:$/);
    if (url.hostname.endsWith('youtube.com')) assert.match(url.pathname,/^\/(watch|results)$/);
  }
}
for (const q of questions) {
  assert.equal(new Set(q.options).size,4);
  assert.ok(q.options[q.answerIndex] && q.solution);
}
const {equations,solve}=require('../js/calculator.js');
assert.ok(equations.length>=40);
let runs=0;
for (const eq of equations) {
  const test=eq.fields.map((_,i)=>i+2);
  if (eq.name==='Lorentz factor') test[1]=149896229;
  test[0]=solve(eq,0,test).answer;
  eq.fields.forEach((_,i)=>{
    const actual=solve(eq,i,test).answer;
    assert(Math.abs(actual/test[i]-1)<1e-8,eq.name+' #'+i);
    runs++;
  });
}
const calc=(name,...values)=>solve(equations.find(e=>e.name===name),0,[0,...values]).answer;
assert.equal(calc('Rest energy',1),299792458**2);
assert.equal(calc('Photon energy',1),6.62607015e-34);
assert.equal(calc('Kinetic energy',2,3),9);
assert.equal(calc('Hydrogen Bohr levels',2),-3.4*1.602176634e-19);
assert.throws(()=>calc('Lorentz factor',299792458));
assert.throws(()=>calc('Hydrogen Bohr levels',.5));
console.log(equations.length+' equations, '+runs+' solve targets verified.');

const mime={'.js':'text/javascript','.css':'text/css','.json':'application/json','.html':'text/html','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg'};
let portraitFixture;
const server=createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  const file=pathname.replace(/^\/physics-concept-router\//,'') || 'index.html';
  if (!/^(?:(?:vendor\/katex(?:\/fonts)?|css|js|icons|assets|fonts)\/)?[\w.-]+$/.test(file) || !mime[extname(file)] || !existsSync(file)) {
    res.writeHead(404);res.end();return;
  }
  res.setHeader('Content-Type',mime[extname(file)]);
  res.end(file==='assets/gabriel.jpg' && portraitFixture ? portraitFixture : readFileSync(file));
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base=`http://127.0.0.1:${server.address().port}/physics-concept-router/`;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--no-sandbox']});
try {
  for (const width of [1440,390,320]) {
    for (const theme of ['light','dark']) await checkProfiles(browser,base,width,theme);
    const context=await browser.newContext({viewport:{width,height:820}});
    const p=await context.newPage();
    p.setDefaultTimeout(5000);
    const errors=[];
    p.on('pageerror',e=>{errors.push(e.message);console.error(e);});
    p.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
    p.on('dialog',d=>d.accept());
    const click=s=>p.locator(s).first().click();
    const route=async path=>{
      await p.evaluate(path=>navigate(path),path);
      assert.equal(await p.evaluate(()=>location.hash),'#/'+path);
    };
    const check=async name=>{
      const state=await p.evaluate(()=>{
        const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
        return {overflow:document.documentElement.scrollWidth-innerWidth,duplicate:ids.filter((id,i)=>ids.indexOf(id)!==i)};
      });
      assert.deepEqual(state,{overflow:0,duplicate:[]},width+' '+name+' '+JSON.stringify(state));
      assert.deepEqual(errors,[]);
    };
    await p.goto(base);
    await p.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));
    assert(await p.evaluate(async()=> (await caches.open('pcr-v2.2.0')).keys().then(keys=>
      ['dashboard','revision','cbt-engine','calculator','curator-admin','edits','publications','about'].every(m=>keys.some(k=>k.url.endsWith('/js/'+m+'.js'))))));
    assert.equal(await p.locator('#draft-form').count(),0);
    await click('.curator-badge');
    await p.waitForSelector('#creator-name');
    const hasPortrait=await p.evaluate(async()=>{
      const image=new Image();
      image.src='assets/gabriel.jpg';
      await image.decode();
      return image.naturalWidth>1;
    });
    if (hasPortrait) await p.waitForSelector('.creator-portrait');
    else assert.equal(await p.locator('.creator-portrait').count(),0);
    const destinations=[
      'https://github.com/TheABZ','https://substack.com/@gabrielunomah',
      'https://www.linkedin.com/in/gabriel-unomah-56730023a/','https://wa.me/2348131010817'
    ];
    for (const group of ['.creator-connect','.footer .curator-links']) {
      assert.deepEqual(await p.locator(group+' a').evaluateAll(links=>links.map(a=>a.href)),destinations);
    }
    assert.equal(await p.innerText('#creator-name'),'Gabriel Chiazor Unomah');
    assert.equal(await p.locator('.creator-story p').count(),8);
    assert.match(await p.innerText('.creator-story'),/WALTERSAM TUTORIALS, IBMATHS TUTORIALS, and/);
    for (const theme of ['light','dark']) {
      if (theme==='dark') await click('#theme');
      await p.evaluate(()=>document.fonts.ready);
      assert.equal(await p.getAttribute('html','data-theme'),theme);
      assert(await p.evaluate(async()=>{
        const hero=document.querySelector('.creator-hero');
        await Promise.all([...hero.querySelectorAll('img')].map(img=>img.decode()));
        return [...document.querySelectorAll('.creator :is(p,h2,h3,a,strong,span)')].every(el=>
          el.getBoundingClientRect().left>=0 && el.getBoundingClientRect().right<=innerWidth &&
          el.scrollWidth<=el.clientWidth+1);
      }));
      await check('about '+theme);
    }
    await click('#theme');
    // Test an owner photo upload without putting a test portrait in the site.
    if (!hasPortrait) {
      const data=await p.evaluate(()=>{
        const canvas=document.createElement('canvas');
        canvas.width=718;
        canvas.height=1080;
        return canvas.toDataURL('image/jpeg').split(',')[1];
      });
      portraitFixture=Buffer.from(data,'base64');
      await p.reload();
      await p.waitForSelector('.creator-portrait');
      await check('portrait');
      await context.setOffline(true);
      await p.reload();
      await p.waitForSelector('.creator-portrait');
      await check('portrait offline');
      await context.setOffline(false);
      portraitFixture=undefined;
    }
    await click('.creator a[href="#/courses"]');
    await p.waitForSelector('.curator-badge');
    for (const view of ['directory','vault','quiz','cbt','calculator','revision','dashboard','formulas','map']) {
      if (width<901) await click('#menu');
      await click('[data-view="'+view+'"]');
      await check(view);
      if (view==='vault') {
        assert.equal(await p.locator('.vault-materials li').count(),75);
        await p.fill('#vault-search','PHS 420');
        assert.equal(await p.locator('.vault-card').count(),1);
        await p.selectOption('#lecturer',{label:'Dr. Akala'});
        await click('[data-group="1"]');
        await p.waitForSelector('[data-list="1"]');
        await click('.vault-card a[href="#/cbt/phs-420"]');
        assert.equal(await p.inputValue('#exam-scope'),'phs-420');
        assert(await p.evaluate(()=>UnilagVault.courses.every(c=>{
          const rows=cbt.pool(c.id);
          return rows.length && rows.every(q=>c.matches.includes(q.conceptId) || c.matches.includes(q.route.slice(5)));
        })));
      }
      if (view==='calculator') {
        await p.fill('[name=x1]','500');
        await p.selectOption('[name=u1]',{label:'g'});
        await p.fill('[name=x2]','4');
        await click('#solver button');
        assert.equal(await p.innerText('output'),'F = 2 N');
      }
    }
    await route('course/waves/diffraction/far-field-apertures');
    await click('[data-pin]');
    await click('[data-tab=resources]');
    await p.waitForSelector('.watch-lesson:visible');
    await check('case');
    await route('quiz/quantum/all/1');
    const bad=await p.evaluate(()=> (PhysicsQuestionBank.courses.quantum[0].answerIndex+1)%4);
    await click('[data-quiz-option="'+bad+'"]');
    await p.waitForSelector('.solution');
    await route('dashboard');
    await p.waitForSelector('.weak');
    await click('[data-daily]');
    assert.equal(await p.locator('[data-daily]:disabled').count(),4);
    await route('revision/mistakes');
    await click('[data-flip]');
    await click('[data-grade="2"]');
    assert.equal(await p.evaluate(()=>study.data.deck['QM-001'].interval),3);
    await route('revision/formulas');
    await click('[data-flip]');
    await check('flashcard');
    await route('cbt/phs-420');
    await p.selectOption('[name=penalty]','0.25');
    await click('#exam-setup button');
    await p.waitForSelector('[data-exam="a"]');
    await p.keyboard.press('f');
    await p.keyboard.press('a');
    await p.keyboard.press('n');
    assert.equal(await p.locator('.palette .flagged.answered').count(),1);
    await check('exam');
    await route('dashboard');
    await click('a[href="#/cbt/resume"]');
    await p.reload();
    await p.waitForSelector('.palette .flagged');
    await p.keyboard.press('p');
    await click('[data-exam="submit"]');
    await p.waitForSelector('#slip');
    const right=await p.evaluate(()=>{const r=readStorage('cbt.v2',null).rows[0];return r.order[0]===r.q.answerIndex;});
    assert((await p.innerText('.result')).includes((right?'1':'-0.25')+' / 10'));
    const slip=p.waitForEvent('download');
    await click('#slip');
    assert.match(readFileSync(await (await slip).path(),'utf8'),/THEABZBRAND · CBT RESULT/);
    await click('#deck-send');
    await p.waitForSelector('[data-flip]');
    await route('cbt');
    await click('#exam-setup button');
    await p.waitForSelector('#exam-time');
    await p.evaluate(()=>{const now=Date.now();Date.now=()=>now+901000;});
    await p.waitForSelector('#slip');
    await p.goto(base+'?curator=theabz');
    await p.waitForSelector('#draft-form');
    await check('curator');
    const current=await p.inputValue('[name=driveUrl]');
    await p.fill('[name=driveUrl]','https://drive.google.com/file/d/test/view');
    await click('#draft-form button');
    await click('#preview');
    await p.waitForSelector('#draft-form a[href*="/test/"]');
    await click('#save-local');
    await click('#rollback');
    assert.equal(await p.inputValue('[name=driveUrl]'),current);
    await click('[data-edit-tab="notes"]');
    await p.fill('textarea','Local notes');
    await click('#draft-form button');
    await click('#preview');
    const patch=p.waitForEvent('download');
    await click('#export-js');
    assert.match(readFileSync(await (await patch).path(),'utf8'),/Local notes/);
    await click('[data-edit-tab="questions"]');
    await p.fill('[name=prompt]','A new question?');
    await click('#draft-form button');
    await click('#preview');
    assert.match(await p.innerText('#draft-form'),/A new question/);
    if (width===1440) {
      await click('#new-question');
      await p.fill('[name=prompt]','New sample for validation');
      for (const i of [0,1,2,3]) await p.fill('[name="'+i+'"]','Answer '+i);
      await p.fill('[name=solution]','Steps of the solution');
      await click('#preview');
      assert.match(await p.innerText('#draft-form'),/New sample for validation/);
      for (const file of ['unilag-vault','knowledge-base']) {
        const source=p.waitForEvent('download');
        const selector='[data-patch="'+file+'"]';
        if (!await p.isVisible(selector)) await click('details:has([data-patch]) summary');
        await click(selector);
        const data=readFileSync(await (await source).path(),'utf8');
        assert(data.includes('// Router local patch'));
        new Function(data);
      }
      assert(await p.evaluate(()=>linkIssue('https://www.youtube.com/@test') && linkIssue('invalid')));
    }
    await click('#lock-drafts');
    await route('vault/phy-101');
    assert.equal(await p.getAttribute('[data-vault-course="phy-101"] .vault-primary','href'),current);
    if (width===1440) {
      await p.goto(base+'#/vault/phy-101');
      await p.waitForSelector('#draft-access',{state:'attached'});
      assert.equal(await p.locator('#draft-form').count(),0);
    }
    await click('#theme');
    await click('#data-saver');
    await p.selectOption('#font-size','120%');
    await check('large text');
    await context.setOffline(true);
    await p.reload();
    await p.waitForSelector('.vault-card');
    await route('dashboard');
    assert.equal(await p.innerText('#queue-count'),'1');
    await check('offline dashboard');
    for (const tab of ['about','calculator','revision','cbt','quiz','courses','formulas','map']) {
      await route(tab);
      if (tab==='about') {
        await p.reload();
        await p.waitForSelector('#creator-name');
        if (hasPortrait) await p.waitForSelector('.creator-portrait');
        assert(await p.evaluate(()=>document.querySelector('.creator .brand-icon').naturalWidth>0));
      }
      await check('offline '+tab);
    }
    await context.close();
    console.log(width+' px · desktop/mobile flows, timing, offline storage, exports, no console errors');
  }
} finally {
  await browser.close();
  server.close();
}
