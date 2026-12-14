import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

export async function checkLabs(page,check,width,theme) {
  const route=path=>page.evaluate(path=>navigate(path),path);
  const click=s=>page.locator(s).first().click();
  const clipboard=()=>page.evaluate(()=>navigator.clipboard.readText());
  const file=async s=>{
    const download=page.waitForEvent('download');
    await click(s);
    return readFileSync(await (await download).path());
  };
  const set=async (key,val)=>page.locator('[data-param='+key+']').evaluate((el,v)=>{
    el.value=v;
    el.dispatchEvent(new Event('input',{bubbles:true}));
  },val);
  assert(await page.evaluate(async()=>!navigator.onLine && (await caches.open('pcr-v2.2.0')).keys().then(keys=>
    ['lab-plotter','cheatsheet-generator'].every(s=>keys.some(k=>k.url.endsWith('/'+s+'.js'))))));
  await route('course/quantum/schrodinger/infinite-square-well');
  await click('[data-share-case]');
  await page.waitForFunction(()=>document.querySelector('#toast').textContent.startsWith('Link copied'));
  const url=new URL(await clipboard());
  assert.equal(url.href,'https://theabz.github.io/physics-concept-router/#/concept/schrodinger/infinite-square-well');
  await route('courses');
  await page.evaluate(hash=>location.hash=hash,url.hash);
  await page.waitForSelector('[data-param=barrier]');
  assert.equal(await page.inputValue('.lab-select select'),'well');
  await set('n',5);
  await set('length',3);
  await set('barrier',0);
  assert.match(await page.innerText('.lab-values'),/T = 100%/);
  await check('well');
  await route('course/em/maxwell/electromagnetic-waves');
  await page.waitForSelector('[aria-label="Waveguide mode"]');
  for(const mode of ['TE20','TM11','TE10']) {
    await page.selectOption('[aria-label="Waveguide mode"]',mode);
    await set('frequency',1);
    assert.match(await page.innerText('.lab-values'),/Evanescent/);
    await set('frequency',10);
    assert.match(await page.innerText('.lab-values'),/Group /);
    await check(mode);
  }
  await route('course/geo/resistivity-sounding/schlumberger-geometry');
  await set('h1',7);
  await set('h2',29);
  await set('spacing',25);
  for(const type of ['K','A','H','Q']) {
    await click('[data-sounding='+type+']');
    assert.match(await page.innerText('.lab-values'),new RegExp(type+' curve'));
    assert.doesNotMatch(await page.innerHTML('.lab-scene'),/NaN|Infinity/);
  }
  await check('VES');
  if(width<=900) await click('#menu');
  await click('[data-view=lab]');
  await page.waitForSelector('.plot-frame');
  assert.match(await page.innerText('.plot-stats'),/2\.01/);
  await click('[data-zoom]');
  await check('graph zoom');
  await click('[data-zoom]');
  for(const tx of ['square','inverse','root','log']) await page.selectOption('#transform-x',tx);
  await page.selectOption('#transform-y','log');
  await page.fill('tbody input[aria-label="x"] >> nth=0','-1');
  assert.match(await page.innerText('.plot-output'),/domain/);
  await click('[data-example]');
  await check('plotter');
  const png=await file('[data-png]');
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[3120,2040]);
  assert.match((await file('[data-summary]')).toString(),/THEABZBRAND · Lab summary/);
  await route('vault/phy-103');
  const html=(await file('[data-cheat=phy-103]')).toString();
  assert.match(html,/THEABZBRAND/);
  const print=await page.context().newPage();
  const errors=[];
  print.on('pageerror',error=>errors.push(error.message));
  print.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  async function sheet(source) {
    await print.goto('about:blank');
    await print.setContent(source);
    assert(await print.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    assert(await print.evaluate(()=>document.querySelectorAll('article').length===document.querySelectorAll('math').length));
    const pdf=await print.pdf({preferCSSPageSize:true});
    assert.equal(pdf.toString('latin1').match(/\/Type *\/Page\b/g)?.length,1);
    assert.deepEqual(errors,[]);
  }
  await sheet(html);
  if(width===1440 && theme==='light'){
    for(const source of await page.evaluate(()=>UnilagVault.courses.map(courseSheet))) await sheet(source);
  }
  await print.close();
  await click('[data-challenge=phy-103]');
  await page.waitForFunction(()=>document.querySelector('.play-link'));
  const path=await page.getAttribute('.play-link','href');
  await page.waitForFunction(hash=>navigator.clipboard.readText().then(t=>t.endsWith(hash)),path);
  assert.match(path,/^#\/challenge\/phy-103\/[a-z0-9]+$/);
  await click('.play-link');
  await page.waitForSelector('.challenge');
  const run=()=>page.evaluate(()=>{
    const ids=[];
    for(let i=0;i<5;i++){
      const id=document.querySelector('.challenge .eyebrow').textContent.split(' · ').pop();
      ids.push(id);
      document.querySelector('[data-pick="'+study.bank.get(id).answerIndex+'"]').click();
      document.querySelector('[data-advance]').click();
    }
    return ids;
  });
  const ids=await run();
  assert.equal(new Set(ids).size,5);
  assert.match(await page.innerText('.challenge'),/5 \/ 5/);
  await click('[data-score]');
  await page.waitForFunction(()=>navigator.clipboard.readText().then(t=>t.includes('I scored 5/5')));
  assert((await clipboard()).endsWith(path));
  await page.reload();
  await page.waitForSelector('.challenge');
  assert.deepEqual(await run(),ids);
  await check('friend quiz');
}
