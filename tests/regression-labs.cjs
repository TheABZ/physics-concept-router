'use strict';
const assert=require('node:assert/strict');
global.window=global;
require('../js/interactive-diagrams.js');
require('../js/lab-plotter.js');
const {fit}=LabPlotter;
const near=(v,expected,tolerance=1e-9)=>assert(Math.abs(v-expected)<tolerance, v+' vs '+expected);
const result=fit([[0,1,0,1],[1,3,0,1],[2,5,0,1]]);
near(result.m,2);
near(result.c,1);
near(result.dm,Math.SQRT1_2);
near(result.dc,Math.sqrt(5/6));
near(result.r2,1);
near(result.extremes[0].m,1);
near(result.extremes[1].m,3);
near(fit([[0,1,0,1],[1,3,0,1],[2,8,0,2]]).m,3);
const descending=fit([[0,5,.25],[2,1,.25]]);
near(descending.extremes[0].m,-4/1.5);
near(descending.extremes[1].m,-4/2.5);
assert.equal(fit([[0,1,1],[1,2,1]]).extremes,null);
assert.deepEqual(fit([[0,0,0,.1],[1,3,0,.1],[2,1,0,.1]]).extremes,[]);
near(fit([[1,2],[2,8],[3,18]],'log','log').m,2);
near(fit([[1,2],[2,8],[3,18]],'square').m,2);
near(fit([[1,2],[4,4]],'root').m,2);
near(fit([[1,2],[2,1]],'inverse').m,2);
assert.throws(()=>fit([[0,1],[1,2]],'inverse'));
assert.throws(()=>fit([[1,2],[1,3]]));
const {transmission,apparent}=PhysicsDiagrams;
near(transmission(2,0,.8),1);
near(transmission(1,1,.5),1/(1+.25/(4*.03809982)));
assert(transmission(.1,1,1)<transmission(.1,1,.5));
for (const spacing of [.5,2,10,100,500]) {
  near(apparent(spacing,{r1:100,r2:100,r3:100,h1:2,h2:5}),100,1e-8);
  // Compare to the method of images for a two-layer half-space.
  for (const r2 of [20,400]) {
    const k=(r2-100)/(r2+100);
    let exact=100;
    for (let i=1;i<=150;i++) exact+=200*k**i/(1+(4*i/spacing)**2)**1.5;
    near(apparent(spacing,{r1:100,r2,r3:r2,h1:2,h2:5}),exact,.00001);
  }
}
console.log('Verified regression, error-box limits, transforms, barrier transmission and Schlumberger response.');
