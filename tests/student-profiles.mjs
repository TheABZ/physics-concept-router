import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

export async function checkProfiles(browser,base,width,theme) {
  const context=await browser.newContext({viewport:{width,height:820},permissions:['clipboard-read','clipboard-write']});
  const page=await context.newPage();
  page.setDefaultTimeout(6500);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if (m.type()==='error') errors.push(m.text());});
  page.on('dialog',d=>d.accept());
  const click=s=>page.locator(s).first().click();
  const route=path=>page.evaluate(path=>navigate(path),path);
  const check=async label=>{
    assert.equal(await page.getAttribute('html','data-theme'),theme);
    assert(await page.evaluate(()=>[document.documentElement,...document.querySelectorAll('dialog[open] .dialog-content')].every(e=>e.scrollWidth<=e.clientWidth+1)),label);
    assert.deepEqual(errors,[]);
  };
  const switchTo=async fn=>{
    await Promise.all([page.waitForEvent('load'),fn()]);
    await page.waitForSelector('#account');
  };
  await page.goto(base+'#/dashboard');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  assert(await page.evaluate(async()=>Boolean(await caches.match(new URL('js/auth.js',location.href)))));
  if (theme==='dark') await click('#theme');
  assert.equal(await page.innerText('#account'),'Sign In');
  assert.equal(await page.locator('dialog[open]').count(),0);
  await check('guest');
  await click('#account');
  await click('#google-signin');
  assert.match(await page.innerText('#account-status'),/offline form/);
  await check('sign in');
  await click('#profile-back');
  await context.setOffline(true);
  await route('course/waves/diffraction/far-field-apertures');
  await click('[data-pin]');
  await route('dashboard');
  await click('#account');
  await page.fill('[name=fullName]','Gabriel Chiazor Unomah');
  await page.selectOption('[name=level]','200L');
  await page.fill('[name=tag]','PHS-004');
  await page.check('[name=carry]');
  await switchTo(()=>click('#profile-form button'));
  await page.waitForSelector('.greeting');
  assert.match(await page.innerText('.greeting'),/Gabriel Chiazor Unomah · 200L/);
  assert.equal(await page.innerText('#account .avatar'),'GU');
  assert.equal(await page.innerText('#queue-count'),'1');
  assert(await page.evaluate(()=>[...document.querySelectorAll('.recommended a')].every(a=>
    UnilagVault.courses.some(c=>c.level===200 && c.matches.some(m=>m.split('/')[0]===a.hash.split('/').pop())))));
  await check('student dashboard');
  await route('vault');
  assert.equal(await page.innerText('.vault-head [aria-current]'),'200L');
  await click('.vault-head a[href="#/vault/all"]');
  await page.waitForSelector('.vault-level:nth-child(4)');
  await check('all levels');
  await route('quiz/quantum/all/1');
  const bad=await page.evaluate(()=>(study.bank.get('QM-001').answerIndex+1)%4);
  await click('[data-quiz-option="'+bad+'"]');
  await route('cbt');
  assert.equal(await page.inputValue('#exam-scope'),'200L');
  await click('#exam-setup button');
  await click('[data-exam=a]');
  await click('[data-exam=submit]');
  await page.waitForSelector('#slip');
  const slip=page.waitForEvent('download');
  await click('#slip');
  assert.match(readFileSync(await (await slip).path(),'utf8'),/Gabriel Chiazor Unomah<\/strong> · 200L/);
  await check('result');
  await route('cbt');
  assert.match(await page.innerText('#result-history'),/history \(1\)/);
  await click('#account');
  await check('account');
  const file=page.waitForEvent('download');
  await click('#profile-export');
  const backup=JSON.parse(readFileSync(await (await file).path(),'utf8'));
  assert.equal(backup.student.tag,'PHS-004');
  assert.equal(backup.records['practice.v1.quantum'].history.length,1);
  assert.equal(backup.records['results.v1'].length,1);
  assert(backup.records['activity.v2'].deck['QM-001']);
  await click('#profile-key');
  await page.waitForFunction(()=>document.querySelector('#account-status').textContent.includes('copied'));
  const key=await page.evaluate(()=>navigator.clipboard.readText());
  assert.deepEqual(JSON.parse(Buffer.from(key.slice(5),'base64').toString()),backup);
  await click('#profile-switch');
  await page.fill('[name=fullName]','Second Student');
  await page.selectOption('[name=level]','UTME');
  await switchTo(()=>click('#profile-form button'));
  assert.equal(await page.inputValue('#exam-scope'),'UTME');
  assert.equal(await page.innerText('#queue-count'),'0');
  assert.equal(await page.locator('#result-history').count(),0);
  assert(await page.evaluate(()=>study.preferred.length>0 && study.preferred.every(q=>q.difficulty==='Foundational')));
  await click('#account');
  await click('#profile-switch');
  await switchTo(()=>click('[data-profile]'));
  assert.equal(await page.innerText('#queue-count'),'1');
  await click('#account');
  await switchTo(()=>click('#profile-out'));
  assert.equal(await page.innerText('#account'),'Sign In');
  assert.equal(await page.locator('#result-history').count(),0);
  await click('#account');
  await click('#profile-restore');
  await page.fill('#sync-key','PCR1.invalid');
  await click('#profile-import');
  assert.match(await page.innerText('#account-status'),/Invalid/);
  await check('restore');
  if (theme==='dark') {
    await page.fill('#sync-key',key);
    await switchTo(()=>click('#profile-import'));
  } else {
    await switchTo(()=>page.setInputFiles('#profile-file',{name:'PCR.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))}));
  }
  assert(await page.evaluate(()=>study.data.deck['QM-001'] && study.streak()===1 && readStorage('cbt.v2').finished));
  assert.equal(await page.innerText('#queue-count'),'1');
  await check('imported profile');
  if (width===1440 && theme==='light') {
    for (const level of ['100L','300L','400L','Educator']) {
      await click('#account');
      await click('#profile-edit');
      await page.selectOption('[name=level]',level);
      await switchTo(()=>click('#profile-form button'));
      await route('vault');
      assert.equal(await page.innerText('.vault-head [aria-current]'),level==='Educator'?'All Levels':level);
      await route('dashboard');
      assert.equal(await page.locator('.recommended a').count(),3);
      assert(await page.evaluate(()=>study.preferred.length>0 && study.streak()===1));
      await check(level);
    }
  }
  await click('#account');
  await switchTo(()=>click('#profile-reset'));
  assert.equal(await page.innerText('#account'),'Sign In');
  await click('#account');
  assert.equal(await page.locator('[data-profile]').count(),2);
  await check('other profiles preserved');
  await context.close();
  console.log(width+' px · '+theme+' · guest, offline profiles, Vault, CBT slip, restore and reset verified');
}
