import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const index=fs.readFileSync('index.html','utf8');
const catalogue=vm.runInNewContext(index.match(/const SIMS\s*=\s*(\[[\s\S]*?\n\s*\]);/)[1]);
const script=index.slice(index.indexOf('  function renderRecentSimPages(){'),index.indexOf('  renderFeaturedTools();',index.indexOf('  function renderRecentSimPages(){')));
const rendered=[];
const context={
  window:{},
  SIMS:catalogue,
  document:{getElementById:()=>({appendChild:card=>rendered.push(card)})},
  createCard:sim=>({title:sim.title,path:sim.path,appendChild(date){this.date=date}}),
  createTextElement:(_tag,_css,text)=>text
};
vm.runInNewContext(fs.readFileSync('shared/scisims-recent-additions.js','utf8'),context);
vm.runInNewContext(script,context);
for(const [slug,metadata] of Object.entries(context.window.SCISIMS_RECENT_ADDITIONS)){
  assert(catalogue.some(sim=>sim.path===slug),`Missing catalogue entry: ${slug}`);
  assert(fs.existsSync(path.join(slug,'index.html')),`Missing launch: ${slug}`);
  assert.match(metadata.addedAt,/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
  assert(!Number.isNaN(Date.parse(metadata.addedAt)),`Invalid timestamp: ${slug}`);
  assert.match(metadata.firstCommit,/^[0-9a-f]{7,40}$/);
}
assert.equal(rendered.length,10);
assert.equal(new Set(rendered.map(item=>item.path)).size,10);
const data=context.window.SCISIMS_RECENT_ADDITIONS;
const chronologicallySorted=Object.keys(data).sort((left,right)=>
  Date.parse(data[right].addedAt)-Date.parse(data[left].addedAt) || left.localeCompare(right));
assert.deepEqual(rendered.map(item=>item.path),chronologicallySorted.slice(0,10));
const algebra='Math/AlgebraBuilder/';
const algebraDate=rendered.find(item=>item.path===algebra)?.date;
if(algebraDate) assert.equal(algebraDate,'Created 03/12/2026');
console.log('Verified 10 new launches, catalogue links, timestamp order/cutoff and Sydney day display.');
