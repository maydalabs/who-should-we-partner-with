const {test}=require('node:test');
const assert=require('node:assert/strict');
const d=require('./model.js');
const fs=require('node:fs');
test('two channels have distinct economics and crossover points',()=>{
 const s=d.fresh();
 for(const [track,lead,other,first,flat,tie,after] of [['offer','fjord','ember',2400,1500,50,960],['media','signal','rig',1200,840,40,240]]){
  s.track=track;
  let v=d.view(s);
  assert.equal(v.winner.id,lead);assert.equal(v.next.id,other);
  assert.equal(v.score(v.winner).net,first);assert.equal(v.score(v.next).net,flat);
  assert.equal(v.cross,tie);
  for(let pct=0;pct<=75;pct++){
    s.overlap[track]=pct;v=d.view(s);
    assert.equal(v.tie,pct===tie);
    assert.equal(v.winner.id,pct>tie?other:lead);
    assert.equal(v.score(v.fixed).net,flat);
    if(pct===65)assert.equal(v.score(v.lead).net,after);
    assert.equal(v.list.length,3);assert.equal(v.rows.length,6);
  }
 }
});
test('all combinations of missing sources preserve eligibility and ordering',()=>{
 for(const track of Object.keys(d.cases)){
  for(let mask=0;mask<8;mask++)for(const pct of [0,25,40,50,60,65,75]){
   const s=d.fresh();s.track=track;s.overlap[track]=pct;
   const initial=d.view(s).c.leads;
   initial.slice(0,3).forEach((p,i)=>{if(mask&(1<<i))d.toggleSource(s,p)});
   const v=d.view(s);
   assert.equal(new Set(v.rows.map(p=>p.id)).size,6);
   for(let i=1;i<v.list.length;i++)assert.ok(v.score(v.list[i-1]).net>=v.score(v.list[i]).net);
   if(mask===7)assert.equal(v.winner,undefined);
   for(const p of v.rows){
    assert.equal(v.list.includes(p),d.can(s,p));
    if(!d.can(s,p)){
     d.advance(s,p);assert.equal(s.steps[p.id],undefined);
     assert.equal(d.draft(s,p),null);assert.equal(d.handoff(s,p),null);
    }
   }
  }
 }
});
test('qualified means a decision-maker reached, interest and a booked call',()=>{
 const s=d.fresh(),slots=new Set();
 for(const c of Object.values(d.cases))for(const p of c.leads){
  if(!p.vol){assert.ok(p.why);if(p.duplicate)assert.ok(d.get(p.duplicate));continue}
  assert.ok(d.draft(s,p).includes(p.hook));
  for(let stage=0;stage<3;stage++){
   assert.equal(d.handoff(s,p),null);d.advance(s,p);
  }
  assert.equal(d.handoff(s,p).owner,'Partnership Manager');
  assert.equal(d.handoff(s,p).account,p.name);
  d.advance(s,p);assert.equal(s.steps[p.id],3);
  d.toggleSource(s,p);assert.equal(d.handoff(s,p),null);assert.equal(d.draft(s,p),null);
  d.toggleSource(s,p);assert.equal(d.handoff(s,p).account,p.name);assert.ok(d.draft(s,p));
  slots.add(d.handoff(s,p).meeting);
 }
 assert.equal(slots.size,6);
});
test('invalid inputs fail, costs can exceed expected value and rounded displays do not set rank',()=>{
 for(const n of [-1,Infinity,NaN,101,undefined])assert.throws(()=>d.project(d.get('fjord'),n));
 assert.throws(()=>d.project(d.get('oro'),10));
 assert.equal(d.project(d.get('fjord'),100).net,-300);
 assert.equal(d.project(d.get('arc'),20).net,900);
});
test('the bundled page is fully local and cannot send forms',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.doesNotMatch(html,/<(?:form|iframe|img)|\s(?:src|href)="https?:|\b(?:fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage)\b|mailto:|FONT_DATA/i);
 assert.ok(html.includes("connect-src 'none'"));assert.ok(html.includes("form-action 'none'"));
 for(const script of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(script[1]);
});
test('a simulated extraction can only add a rate supported by the exact partner tier and payable event',()=>{
 const s=d.fresh(),q=d.offerEvidence.quote;
 const right={usd:45,event:'first funded account'};
 assert.equal(d.verify(q,d.proposed),false);
 assert.equal(d.verify(d.get('oro').quote,right),false);
 assert.equal(d.verify(q,{usd:45,event:'signup'}),false);
 assert.equal(d.approve(s,d.proposed),false);
 assert.equal(d.draft(s,d.get('oro',s)),null);
 assert.equal(d.approve(s,right),true);
 let v=d.view(s);assert.equal(v.next.id,'oro');assert.equal(v.cross,40);
 assert.equal(v.score(v.next).net,1860);
 s.overlap.offer=65;v=d.view(s);assert.equal(v.winner.id,'oro');
 d.toggleSource(s,v.winner);assert.equal(d.view(s).winner.id,'ember');
 Object.assign(s,d.fresh());assert.equal(d.view(s).next.id,'ember');
});
