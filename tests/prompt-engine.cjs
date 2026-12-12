'use strict';

const assert = require('node:assert/strict');
global.window = global;
for (const name of ['breakdowns','knowledge-base','models','prompt-engine']) require('../js/'+name+'.js');

const {catalog,domains} = PhysicsCatalog;
const {modes,build,session} = PhysicsPrompts;
const prompts = new Set();
const pins = new Map();
let models = 0;
assert.deepEqual(modes.map(mode=>mode.id),['derive','drill','compare','lab']);
for (const topic of catalog) {
  for (const section of topic.cases) {
    if (!pins.has(topic.domain)) pins.set(topic.domain,{topic,section});
    const book = section.resources.find(resource=>resource.kind==='book');
    const guide = section.guide || PhysicsModels.guide(section);
    if (!section.resources.some(resource=>resource.kind==='sim')) models++;
    for (const {id} of modes) {
      const full = build(topic,section,id);
      const brief = build(topic,section,id,false);
      for (const text of [full,brief]) {
        assert.doesNotMatch(text,/\bundefined\b|\[object Object\]/,section.id);
        for (const field of [domains[topic.domain],topic.name,section.title,section.breakdown.intuition,section.trap]) {
          assert.ok(field && text.includes(field),section.id+' '+field);
        }
        if (id==='compare') {
          for (const sibling of topic.cases) assert.ok(text.includes(sibling.title),sibling.id);
        }
        if (id==='lab') assert.ok(guide && text.includes(guide),section.id);
      }
      for (const field of [section.equation,section.condition,section.breakdown.limit,book.citation,book.title,book.url]) {
        assert.ok(field && full.includes(field),section.id+' '+field);
      }
      for (const field of [book.url,section.breakdown.limit,'Governing equation — ','When it applies — ']) {
        assert.ok(!brief.includes(field),section.id+' '+field);
      }
      prompts.add(full);
    }
  }
}
assert.equal(catalog.length,67);
assert.equal(prompts.size,202*4);
assert.equal(models,122);
assert.equal(pins.size,11);
const combined = session([...pins.values()]);
let previous = -1;
for (const {section} of pins.values()) {
  const index = combined.indexOf(section.title);
  assert.ok(index>previous && combined.includes(section.equation) && combined.includes(section.breakdown.limit));
  previous = index;
}
console.log(prompts.size+' distinct prompts, context toggle, lab guides and combined session verified.');
