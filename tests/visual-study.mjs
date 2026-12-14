import assert from 'node:assert/strict';

// Runs offline with the 200L profile restored from a backup.
export async function checkVisualStudy(page,check) {
  const click=s=>page.locator(s).first().click();
  const route=path=>page.evaluate(path=>navigate(path),path);
  const slider=(selector,value)=>page.locator(selector).evaluate((input,n)=>{
    input.value=n;
    input.dispatchEvent(new Event('input',{bubbles:true}));
  },value);
  assert(await page.evaluate(async()=>{
    const urls=(await (await caches.open('pcr-v2.1.0')).keys()).map(r=>r.url);
    return !navigator.onLine && urls.filter(s=>s.includes('KaTeX_')).length===20 &&
      ['js/math-render.js','js/interactive-diagrams.js','vendor/katex/katex.min.js','vendor/katex/katex.min.css']
        .every(name=>urls.some(url=>url.endsWith(name)));
  }));
  await route('course/em/kirchhoff/rc-transients');
  await page.waitForSelector('.explanation .equation .katex .mfrac');
  assert(await page.locator('.explanation .worked .katex').count());
  await page.selectOption('[aria-label="Circuit type"]','RLC');
  await click('[data-blueprint]');
  await click('[data-power]');
  await slider('[aria-label="Playback position"]',300);
  assert.equal(await page.getAttribute('[data-power]','aria-pressed'),'false');
  assert(await page.locator('.lab.blueprint svg').count());
  for(const [key,v] of Object.entries({V:12,R:25,L:32,C:120})) {
    const before=await page.innerHTML('.lab-scene');
    await slider('[data-param='+key+']',v);
    assert.notEqual(await page.innerHTML('.lab-scene'),before);
  }
  await click('[data-pin]');
  await click('[data-tab=resources]');
  await click('[data-sandbox]');
  assert.equal(await page.inputValue('[aria-label="Circuit type"]'),'RLC');
  await check('circuit');
  for(const [model,key,v] of [['incline','angle',42],['waves','n',5],['lens','u',6],
    ['well','n',3],['field','current',-4],['derive']]) {
    await page.selectOption('.lab-select select',model);
    if(key) await slider('[data-param='+key+']',v);
    if(model==='lens') assert.match(await page.innerText('.lab-values'),/Virtual/);
    if(model==='well') assert.match(await page.innerText('.lab-values'),/2 inner nodes/);
    await page.evaluate(()=>{for(let i=0;i<3;i++) document.querySelector('.lab [data-step="1"]').click();});
    assert.equal(await page.innerText('.lab-guide b'),'Step 4 / 4');
    await click('.lab [data-step="-1"]');
    assert.equal(await page.innerText('.lab-guide b'),'Step 3 / 4');
    assert.doesNotMatch(await page.innerHTML('.lab'),/NaN|undefined/);
    await check(model);
  }
  await click('[data-tab=assistant]');
  assert.equal(await page.inputValue('#coach-course'),'phs-213');
  assert(await page.evaluate(()=>UnilagVault.courses.every(c=>cbt.pool(c.id).length>0)));
  await page.selectOption('#coach-course','phs-122');
  await click('[data-begin]');
  const {id,principle,answer}=await page.evaluate(()=>{
    const id=document.querySelector('.coach-round .eyebrow').textContent.split(' · ').pop();
    const q=cbt.pool('phs-122').find(q=>q.id===id);
    const target=caseIndex.get(q.conceptId+'/'+q.subCaseId).section.short;
    const principle=[...document.querySelectorAll('[data-principle]')].findIndex(b=>b.textContent===target);
    return {id,principle,answer:q.answerIndex};
  });
  assert(principle>=0);
  assert(!await page.isVisible('.coach [data-response]'));
  await click('[data-principle="'+(principle+1)%3+'"]');
  assert.match(await page.innerText('.coach-round'),/Hint/);
  assert(await page.evaluate(id=>!!study.data.deck[id],id));
  await click('[data-principle="'+principle+'"]');
  await click('[data-response="'+(answer+1)%4+'"]');
  await click('[data-response="'+answer+'"]');
  await page.waitForSelector('.coach-feedback .equation .katex');
  await check('worked solution');
  await click('.coach [data-next]');
  assert.match(await page.innerText('.coach-round .eyebrow'),/QUESTION 2 /);
  await route('quiz/coach/phs-227');
  await page.waitForSelector('.coach-scope select');
  await click('[data-begin]');
  await check('topic selector');
  await route('formulas');
  assert.equal(await page.locator('.formula-card .katex').count(),await page.evaluate(()=>caseIndex.size));
  await check('formulas');
  await route('revision/formulas');
  await click('[data-flip]');
  await page.waitForSelector('.flash-face .katex');
  await check('flashcards');
  await route('calculator');
  await page.waitForSelector('#calculation .katex');
  await page.fill('[name=x1]','2');
  await page.fill('[name=x2]','4');
  await click('#solver button');
  await page.waitForSelector('#calculation li .katex');
  await check('calculator');
}
