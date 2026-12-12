'use strict';

const assert = require('node:assert/strict');
global.window = global;
for (const file of ['breakdowns','knowledge-base','models','ai-tutor']) require('../js/'+file+'.js');

const {answer,questions} = PhysicsTutor;
const derivations = new Set();
assert.equal(questions.length,5);
for (const topic of PhysicsCatalog.catalog) {
  assert.ok(topic.description && !topic.description.includes(' · '),topic.name);
  for (const section of topic.cases) {
    const ask = q=>answer(topic,section,q);
    const replies = questions.map(ask);
    for (const {heading,steps,check} of replies) {
      assert.ok(heading && steps.length>=3 && steps.every(Boolean) && check.includes('?'),section.id);
      assert.doesNotMatch(steps.join(' '),/undefined|\[object Object\]/,section.id);
    }
    const [derive,limits,example,compare,units] = replies;
    assert.equal(derive.heading,'Derivation walkthrough');
    assert.ok(derive.steps.includes(section.equation));
    assert.ok(derive.steps.includes(section.breakdown.intuition));
    assert.ok(derive.steps.includes(units.steps[1]));
    derivations.add(derive.steps[2]);
    assert.deepEqual(limits.steps,[section.condition,section.breakdown.limit,section.trap]);
    assert.deepEqual(example.steps.slice(1,1+section.breakdown.steps.length),section.breakdown.steps);
    assert.match(example.steps.slice(1,-1).join(' '),/[0-9]/,section.id);
    for (const sibling of topic.cases) {
      assert.ok(compare.steps.some(line=>line.includes(sibling.title) && line.includes(sibling.equation)));
    }
    assert.deepEqual(ask('Show me how to derive this.'),derive);
    assert.deepEqual(ask('Is this approximation valid?'),limits);
    assert.deepEqual(ask('How do the dimensions cancel?'),units);
    assert.ok(ask('What should I plot?').steps.includes(section.guide || PhysicsModels.guide(section)));
    assert.ok(ask('How do I avoid a mistake?').steps.includes(section.trap));
  }
}
assert.equal(derivations.size,202);
console.log('Verified 202 case-specific derivations and all five offline tutor questions per case.');
