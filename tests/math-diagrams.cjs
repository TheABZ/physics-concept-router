'use strict';

const assert=require('node:assert/strict');
global.window=global;
global.esc=s=>s.replaceAll('<','&lt;');
for (const file of ['breakdowns','knowledge-base','question-bank','math-render','interactive-diagrams']) {
  require('../js/'+file+'.js');
}
assert.equal(PhysicsMath.display('x < y'),'x &lt; y');
const katexEngine=require('../vendor/katex/katex.min.js');
const errors=new Set();
global.katex={renderToString(tex,options) {
  try { return katexEngine.renderToString(tex,options); }
  catch(e) { errors.add(tex); throw e; }
}};
const {inline,display,normalize}=PhysicsMath;
assert.match(inline('Use $x^2$ here and $$V/R$$ below'),/math-inline.*math-block/s);
assert.match(normalize('Vc(t) = V∞ + (V0 - V∞)e^(-t/RC)'),/V_C.*V_.*\\infty.*e\^\{-\\frac\{t\}\{RC\}/);
assert.match(normalize('vec(E) = vec(B)/epsilon_0'),/\\vec\{E\}.*\\frac.*\\vec\{B\}.*\\varepsilon/);
assert.match(normalize('10⁻¹²/0.09'),/\\frac\{10\^\{-12\}\}\{0\.09\}/);
assert.match(normalize('n²/L² eV'),/\\frac\{n\^\{2\}\}\{L\^\{2\}\} eV/);
assert.match(display('I = V/R',true),/<math/);
for (const c of PhysicsCatalog.catalog.flatMap(t=>t.cases)) {
  assert.match(display(c.equation),/katex-display/,c.id);
  for(const s of Object.values(c.breakdown).flat()) inline(s);
}
for (const eq of require('../js/calculator.js').equations) assert.match(display(eq.law),/katex-display/,eq.name);
for (const q of Object.values(PhysicsQuestionBank.courses).flat()) {
  for (const s of [q.prompt,...q.options,q.solution]) inline(s);
}
assert.deepEqual([...errors],[]);

const bench=(mode,on=true,R=10)=>PhysicsDiagrams.response({mode,V:10,R,C:100,L:10,on});
const near=(x,y)=>assert(Math.abs(x-y)<1e-8, x+' ≠ '+y);
assert.deepEqual(bench('DC').value(0),[10,1]);
near(bench('RC').value(.001)[0],10*(1-1/Math.E));
near(bench('RC',false).value(.001)[1],-1/Math.E);
near(bench('RL').value(.001)[1],1-1/Math.E);
near(bench('RL',false).value(.001)[0],-10/Math.E);
// Under, critical and overdamping. Charge and discharge are complementary.
for (const R of [5,20,80]) {
  const charge=bench('RLC',true,R), discharge=bench('RLC',false,R);
  near(charge.value(0)[0],0);
  near(charge.value(0)[1],0);
  for (const t of [0,.001,.002,charge.duration]) {
    const [v,i]=charge.value(t), [u,j]=discharge.value(t);
    near(v+u,10);
    near(i+j,0);
    const h=1e-8;
    near((charge.value(t+h)[0]-charge.value(t-h)[0])/(2*h)*1e-4,i);
  }
  near(charge.value(10*charge.duration)[0],10);
}
console.log('Verified KaTeX catalog, calculator, question bank, offline fallback and circuit responses.');
