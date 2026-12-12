'use strict';

const assert = require('node:assert/strict');
global.window = {};
for (const name of ['breakdowns','knowledge-base','live-lookup']) require('../js/'+name+'.js');

const {catalog,resolveVideoLessonUrl,animationUrl} = window.PhysicsCatalog;
let direct = 0;
let searches = 0;
const channels = /\/(?:@|c\/|channel\/|user\/)/i;
function validate(value,expectedQuery) {
  assert.doesNotMatch(value,channels);
  const url = new URL(value);
  assert.equal(url.origin,'https://www.youtube.com');
  assert.equal(url.hash,'');
  if (expectedQuery) {
    assert.equal(url.pathname,'/results');
    assert.deepEqual([...url.searchParams],[['search_query',expectedQuery]]);
  } else {
    assert.match(url.search,/^\?v=[a-zA-Z0-9_-]{11}$/);
    assert.equal(url.pathname,'/watch');
  }
}
for (const topic of catalog) {
  for (const section of topic.cases) {
    const videos = section.resources.filter(r=>r.kind==='video');
    assert.ok(videos.length,section.id);
    for (const video of videos) {
      assert.equal(resolveVideoLessonUrl(video,section,topic),video.url);
      validate(video.url,video.search ? [section.title,topic.name,video.source,'physics lecture'].join(' ') : null);
      if (video.search) searches++;
      else direct++;
    }
    validate(animationUrl(section.title),section.title+' physics animation visualization');
    for (const path of ['@mitocw','@mitocw/search?query=other','c/mitocw','user/mitocw','channel/UC123456789','watch?v=broken','results?search_query=other']) {
      const legacy = {custom:true,source:'Your library',url:'https://m.youtube.com/'+path};
      validate(resolveVideoLessonUrl(legacy,section,topic),section.title+' '+topic.name+' MIT OpenCourseWare physics lecture');
    }
  }
}
assert.ok(direct>=66 && searches>0);
const section = {title:'Café & p–n + B → λ'};
const topic = {name:'Physics'};
for (const url of ['https://youtu.be/spUNpyF58BY?t=1','https://youtube.com/shorts/spUNpyF58BY',
  'https://www.youtube-nocookie.com/embed/spUNpyF58BY','https://m.youtube.com/watch?v=spUNpyF58BY&feature=share']) {
  assert.equal(resolveVideoLessonUrl({url},section,topic),'https://www.youtube.com/watch?v=spUNpyF58BY');
}
for (const handle of ['@3blue1brown','c/3Blue1Brown','user/3blue1brown']) {
  const url = 'https://www.youtube.com/'+handle;
  validate(resolveVideoLessonUrl({url},section,topic),section.title+' Physics 3Blue1Brown physics lecture');
}
const [lookup] = window.PhysicsLookup.relatedSources(section.title);
validate(lookup.url,section.title+' MIT OpenCourseWare physics lecture');
console.log(direct+' direct lessons, '+searches+' topic searches, 0 channel links. Animation, live and legacy URLs checked.');
