'use strict';
const $=id=>document.getElementById(id);
const paths={
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.2"/>',
 reset:'<path d="M3 5v5h5M3.3 10A9 9 0 1 1 5 18"/>',
 radio:'<circle cx="12" cy="12" r="1.6"/><path d="M8 8a5.7 5.7 0 0 0 0 8m8 0a5.7 5.7 0 0 0 0-8M5 5a10 10 0 0 0 0 14m14 0a10 10 0 0 0 0-14"/>',
 link:'<path d="M10 13a4.8 4.8 0 0 0 7 .2l3-3a4.8 4.8 0 0 0-7-7l-1.6 1.6M14 11a4.8 4.8 0 0 0-7-.2l-3 3a4.8 4.8 0 0 0 7 7l1.6-1.6"/>',
 bitcoin:'<circle cx="12" cy="12" r="10"/><path transform="rotate(14 12 12)" d="M8 7h6a2.5 2.5 0 0 1 0 5H9h5.5a2.5 2.5 0 0 1 0 5H8M9.5 7v10M11 5v2m3-2v2m-3 10v2m3-2v2"/>',
 arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',
 shield:'<path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5Z"/><path d="m8 12 3 3 5-6"/>',
 close:'<path d="M6 6l12 12M6 18 18 6"/>',check:'<path d="m4 12 5 5 11-11"/>',
 swap:'<path d="M4 8h16l-4-4m4 12H4l4 4"/>',flag:'<path d="M5 22V4c4-5 9 4 15-1v11c-5 5-10-4-15 1"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
 doc:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h4"/>',
 spark:'<path d="m10 4 2.3 6L18 12l-5.7 2L10 20l-2.3-6L2 12l5.7-2ZM19 2v6m-3-3h6"/>'
};
function icon(name){return '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>{el.outerHTML=icon(el.dataset.icon)});
const logos={
 mountain:'<path d="m3 26 13-22 4 7-9 15zm12 0 7-12 7 12z"/>',
 flame:'<path d="M16 2q1 7-5 12L9 9C-2 23 13 33 20 28q14-6 1-20l-1 8Q20 8 16 2"/><path d="M17 17q0 3-3 5-4 6 2 7 8-2 1-12" fill="var(--brand)"/>',
 arc:'<path d="M4 26V17a12 12 0 0 1 24 0v9h-6v-9a6 6 0 0 0-12 0v9zm10 0V15h4v11z"/>',
 orb:'<circle cx="16" cy="16" r="9" fill="none" stroke="white" stroke-width="4"/><path d="M2 20 29 9l1 4L3 24z"/>',
 bars:'<path d="M3 15h5v9H3zm7-6h5v18h-5zm7-5h5v18h-5zm7 4h5v8h-5z"/>',
 bolt:'<path d="M17 3 5 19h10l-1 11 14-18H18l3-9z"/>'
};
function logo(p){return `<span class="logo" style="--brand:${p.ink}"><svg aria-hidden="true" viewBox="0 0 32 32" fill="white">${logos[p.icon]}</svg></span>`}
const num=n=>n.toLocaleString('en-US',{maximumFractionDigits:2}),cash=n=>(n<0?'−':'')+'$'+num(Math.abs(n));
const s=Desk.fresh();
let mode='all', filter='all',active=null,stage='brief';
function announce(msg){$('live').textContent=msg}
function pick(v){
 const {winner:w,next:n,score,tie,lead,cross}=v;
 const other=w!==lead&&Desk.can(s,lead)?lead:n;
 const booked=w&&Desk.qualified(s,w),started=w&&s.steps[w.id];
 const detail=!w?'Restore a source in the table to compare partners.':tie?'Both prospects have the same projected contribution. Confirm the terms before choosing a call.':!n?'Only one prospect passes the current checks.':`Ahead of <strong>${other.name}</strong> by <strong>${cash(score(w).net-score(other).net)}</strong> after costs.`;
 let reason='';
 if(cross!==null&&cross>=0&&cross<=75&&!tie) reason=`The lead changes at ${num(cross)}% ${lead.name} overlap.`;
 else if(!Desk.can(s,lead))reason='The adjustable prospect is on hold.';
 $('choice').innerHTML=`<div class="flag"><span></span>${!w?'No eligible prospects':tie?'Tied forecast':booked?'Call booked · Handoff ready':started?'Qualification in progress':'Recommended first call'}</div>
 <div class="pick-title">${!w?'On hold':tie?'Two equal options':logo(w)+w.name}</div>
 <div class="big-money">${w?cash(score(w).net):'—'} <small>${tie?'each':'projected net'}</small></div>
 <p>${detail} ${reason}</p>
 <div class="action-row">${w?`<button class="primary" data-id="${w.id}" data-stage="${started?'qualify':'brief'}">${booked?'View handoff':started?'Continue qualification':tie?'Compare '+w.name:'Review prospect'} ${icon('arrow')}</button>${tie?`<button class="alt" data-id="${n.id}">${n.name} ${icon('right')}</button>`:`<button class="alt" data-id="${w.id}" data-stage="math">See math</button>`}`:`<button class="primary" data-op="reset">Reset demo</button>`}</div>`;
}
function plotChart(v){
 const {c,lead,fixed,score,cross}=v, on=Desk.can(s,lead), val=s.overlap[s.track];
 const w=Math.max(200,$('plot').clientWidth-52), h=112;
 const x=t=>t/75*w, y=t=>h-t/c.axis*h;
 const net=t=>Desk.project(lead,t).net;
 const label=(p,style)=>p?`<span class="${style}"><i></i>${p.name} <b>${cash(score(p).net)}</b></span>`:'';
 $('legend').innerHTML=(on?label(lead,'l1'):'')+label(fixed,'l2')+(!on&&!fixed?'No remaining offers':'');
 const line=(x1,y1,x2,y2,color,dash='',width=1)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash||'none'}"/>`;
 let grid='';
 for(let i=0;i<=c.axis;i+=c.tick)grid+=line(0,y(i),w,y(i),'#ffffff29')+`<text x="-7" y="${y(i)+4}" font-size="11" text-anchor="end" fill="#b0c3e4">${cash(i)}</text>`;
 for(let t=0;t<=75;t+=25)grid+=line(x(t),0,x(t),h,'#ffffff12');
 const dot=(a,b,r,fill)=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${fill}" stroke="#142951" stroke-width="2"/>`;
 const x0=x(val),y0=y(net(val)),fy=fixed?y(score(fixed).net):0;
 const showCross=on&&fixed&&cross>=0&&cross<=75;
 const curve=on?`<path d="M0 ${y(net(0))} L${w} ${y(net(75))} V${h} H0Z" fill="url(#fill)"/>${line(0,y(net(0)),w,y(net(75)),'#6cf7da','',2.8)}`:'';
 $('plot').innerHTML=`<svg width="${w+52}" height="130" aria-hidden="true">
 <defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#59e9da" stop-opacity=".29"/><stop offset="1" stop-color="#59e9da" stop-opacity=".015"/></linearGradient></defs>
 <g transform="translate(44,9)">${grid}${curve}
 ${fixed?line(0,fy,w,fy,'#b3acff','6 4',2.5):''}
 ${showCross?line(x(cross),fy,x(cross),h,'#cedcf4aa','2 3')+dot(x(cross),fy,4,'#fff'):''}
 ${on?line(x0,0,x0,h,'#d5ecff8c','3 3')+(fixed?dot(x0,fy,5,'#b3acff'):'')+`<circle cx="${x0}" cy="${y0}" r="11" fill="#64f9d544"/>`+dot(x0,y0,6,'#6cf7da'):''}
 </g></svg>`;
 $('slider').disabled=!on;$('slider').value=val;
 $('slider').style.setProperty('--pct',val/75*100+'%');
 $('slider').setAttribute('aria-label',lead.name+' audience overlap');
 $('slider').setAttribute('aria-valuetext',val+' percent');
 $('control-label').textContent=lead.name+' overlap';
 $('pct').textContent=val+'%';
 $('try').innerHTML=icon('swap')+(!on?'Restore source':val===65?'Back to 25%':'Try 65%');
}
function table(v){
 const {c,rows,list,score,tie,winner,next}=v;
 const passed=rows.filter(p=>Desk.qualified(s,p));
 $('total').textContent=rows.length;$('qualified').textContent=passed.length;
 $('audit').hidden=s.track!=='offer'||!!s.checkedOffer||mode==='handoff';
 $('filters').hidden=mode==='handoff';
 document.querySelectorAll('[data-track],[data-mode],[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.track===s.track||b.dataset.mode===mode||b.dataset.filter===filter)));
 const visible=mode==='handoff'?passed:rows.filter(p=>filter==='all'||(filter==='ok')===Desk.can(s,p));
 const numCol=(name,t)=>`<span class="datum"><small>${name}</small>${t}</span>`;
 const content=visible.map(p=>{
  const ok=Desk.can(s,p),top=ok&&(p===winner||(tie&&p===next)),q=ok?score(p):null;
  const tag=Desk.qualified(s,p)?'Qualified':s.steps[p.id]===2?'Interested':s.steps[p.id]===1?'Reached':top?(tie?'Tied':'First call'):Desk.stateOf(s,p);
  const isHard=p.optOut||p.duplicate;
  return `<button class="row ${top?'best':''}" data-id="${p.id}" data-stage="${mode==='handoff'?'qualify':'brief'}">
  <span class="company">${logo(p)}<span><b>${p.name}</b><small>${p.type}</small></span></span>
  ${numCol(c.volume,ok?num(p.vol):'—')}${numCol('Overlap',ok?q.overlap+'%':'—')}${numCol(c.cost,ok?cash(p.cost):'—')}
  <span class="amount">${ok?cash(q.net):'—'}</span>
  <span class="pill ${isHard?'stop':!ok?'hold':Desk.qualified(s,p)?'won':top?'win':'ok'}">${tag}</span>${icon('right')}</button>`;
 }).join('');
 $('table').innerHTML=visible.length?`<div class="row thead" aria-hidden="true"><span>Prospect</span><span>${c.volume}</span><span>Overlap</span><span>${c.cost}</span><span>Net · 30 days ↓</span><span>Status</span></div>${content}`:`<div class="empty">${icon('flag')}<h3>${mode==='handoff'?'No qualified calls yet':'No eligible prospects'}</h3><p>${mode==='handoff'?'Open a prospect and simulate a decision-maker reply, confirmed interest and a booking.':'Review the missing sources or reset the example.'}</p><button class="solid" data-op="back">See all prospects ${icon('arrow')}</button></div>`;
}
function render(){
 const v=Desk.view(s);
 $('subtitle').textContent=v.c.about+' Pick the first call for a 30-day pilot.';
 pick(v);plotChart(v);table(v);
}
const modal=$('review');
function shell(title,sub,markup,mark=''){
 $('body').innerHTML=`<div class="dialog-head">${mark}<div><div class="micro">${sub}</div><h2 id="modal-title">${title}</h2></div><button class="close" aria-label="Close" data-op="close">${icon('close')}</button></div>${markup}`;
 if(!modal.open) modal.showModal();
 if(!modal.contains(document.activeElement))modal.querySelector('.close').focus({preventScroll:true});
 modal.scrollTop=0;
}
function audit(){
 const p=Desk.get('oro'),a=Desk.proposed,e=Desk.offerEvidence;
 const backed=Desk.verify(e.quote,a);
 shell('Can we use $120?',p.name+' · Simulated AI review',`<div class="inside">
  <div class="source"><div class="source-line">${icon('spark')} Proposed extraction · Fictional</div>
  <blockquote>“${p.quote}”</blockquote>
  <p><b>Suggested payout</b> · ${cash(a.usd)} per ${a.event}</p></div>
  <div class="audit-proof"><h3>Check the primary source</h3>
  <div class="source-line">${icon('doc')} ${e.source}</div><blockquote>“${e.quote}”</blockquote></div>
  <div class="locked">${icon('lock')} ${backed?'Verified':'$120 blocked · Wrong partner tier'}</div>
  <p class="fine">The directory gives a ceiling. The fixed-rate check requires the exact channel, amount and payable event in the pilot terms. Only a reviewer can add this offer.</p>
  <div class="buttons"><button class="solid" data-op="approve">Use $45 and rerank ${icon('arrow')}</button><button data-op="close">Keep on hold</button></div></div>`,logo(p));
}
function method(){
 shell('How it works','Model notes',`<div class="inside method">
 <h3>One call, two different decisions</h3>
 <p>In <b>Affiliate partners</b>, a provider pays the comparison site for an approved action. In <b>Media partners</b>, the site pays for an audience and earns an assumed $40 per approved downstream referral. Compare partners within one tab only.</p>
 <h3>Check the source before ranking</h3>
 <p>Unsupported terms, missing traffic proof, duplicates and opt-outs stop both scoring and outreach. The case files simulate extracted facts. The $120 claim uses a simulated extraction and a local check against a fixed sentence format. Drafts use templates. No live AI or real contact data is used.</p>
 <h3>Compare expected contribution</h3>
 <div class="formula">Clicks or visits × (1 − overlap) × action rate × payout − pilot cost</div>
 <p>Overlap estimates the share of traffic already reached through other partners. Move the slider to change only the named prospect. The chart compares that prospect with the best eligible alternative, holding everything else fixed. A tie leaves both options open.</p>
 <p>Each forecast covers one 30-day cohort, conditional on signing a pilot. Approval and payment may happen later. Figures exclude overhead, uncertainty about closing and any repeat business. These are fictional assumptions, not measured results.</p>
 <h3>Keep the deal stages separate</h3>
 <p>Use <b>Review prospect</b> to inspect the source, then <b>Qualify</b> to simulate a reply, interest and a booked call. Only all three together create a handoff. Nothing is sent or stored. Reset or reload to start over.</p></div>`);
}
function mathView(p,v){
 const q=v.score(p),c=v.c;
 const line=(a,b)=>`<div class="sum"><span>${a}</span><strong>${b}</strong></div>`;
 return `<h3>30-day forecast</h3>${line(c.volume,num(p.vol))}${line('New after '+q.overlap+'% overlap',num(q.fresh))}${line('Expected actions at '+p.rate+'%',num(q.count))}${line('Value at '+cash(p.usd)+' per action',cash(q.gross))}${line(c.cost+' cost','−'+cash(p.cost))}<div class="net">${line('Projected contribution',cash(q.net))}</div>
 <p class="fine">${s.track==='media'?'The $40 payout is an assumed downstream commission. The placement fee comes from the case file.':'Payout comes from the case file. Setup cost is estimated.'} Traffic, overlap and action rate are assumptions. Counts are expected values, so fractions are possible.</p>
 <button class="solid" data-tab="brief">Review evidence ${icon('arrow')}</button>`;
}
function brief(p){
 return `<div class="source"><div class="source-line">${icon('doc')}${p.source}</div><blockquote>“${p.quote}”</blockquote><p>${p.proof}</p></div>
 <button class="small-link" data-op="source">Test a missing source ${icon('right')}</button>
 <h3>Draft for the ${p.role}</h3>
 <div class="letter">${Desk.draft(s,p)}</div>
 <p class="fine">Template based on the sample record. For review only. Sending is disabled.</p>
 <button class="solid" data-tab="qualify">Simulate qualification ${icon('arrow')}</button>`;
}
function qualify(p){
 const step=s.steps[p.id]||0, hand=Desk.handoff(s,p);
 const labels=['Decision-maker reached','Interest confirmed','First call booked'];
 const steps=labels.map((l,i)=>`<li class="${step>i?'done':''}"><span>${step>i?icon('check'):i+1}</span><div><b>${l}</b><small>${step>i?[p.role+' replied.','Open to discussing the 30-day pilot.',hand?.meeting][i]:['Waiting for the right person.','A reply alone is insufficient.','The first meeting must be on the calendar.'][i]}</small></div></li>`).join('');
 return `<h3>${hand?'Qualified for handoff':'Would you pass this to Partnerships?'}</h3><p class="fine">Simulated events only. No messages, meetings or CRM entries are created.</p>
 <ol class="steps">${steps}</ol>${hand?`<div class="source success"><div class="source-line">${icon('flag')}Handoff · ${hand.owner}</div><p><b>${hand.account} · ${hand.contact}</b><br>${hand.meeting}<br>Source · ${hand.source}</p><p><b>Pilot question</b><br>${hand.interest}</p><p><b>Next step</b><br>${hand.verify}</p></div><button class="solid" data-op="passes">View handoffs ${icon('arrow')}</button>`:`<div class="locked">${icon('lock')} Handoff locked · ${step} of 3 confirmed</div><button class="solid" data-op="next">${['Simulate decision-maker reply','Confirm interest','Simulate booked call'][step]} ${icon('arrow')}</button>`}${step?`<button class="small-link undo" data-op="undo">Undo last step</button>`:''}`;
}
function showProspect(p,tab='brief'){
 active=p;stage=tab;
 const v=Desk.view(s),good=Desk.can(s,p),removed=s.hidden[p.id];
 if(p.id==='oro'&&!s.checkedOffer){audit();return}
 if(!good){
  shell(p.name,p.type,`<div class="inside"><h3>${icon('lock')} ${Desk.stateOf(s,p)}</h3>
  ${removed?'<p>This prospect is excluded from the ranking. Drafts and handoffs are blocked while the evidence is missing. Prior meeting activity is preserved.</p>':`<div class="source"><div class="source-line">${icon('doc')}${p.source}</div><blockquote>“${p.quote}”</blockquote></div><p>${p.why}</p>`}
  <p class="fine">No forecast, outreach draft or handoff is available.</p>
  ${removed?'<button class="solid" data-op="source">Restore sample source</button>':p.duplicate?`<button class="solid" data-id="${p.duplicate}">Review parent account ${icon('arrow')}</button>`:'<button class="solid" data-op="close">Return to prospects</button>'}</div>`,logo(p));return;
 }
 const tabs=['brief','math','qualify'].map((t,i)=>`<button data-tab="${t}" aria-pressed="${tab===t}">${['Evidence & draft','Forecast','Qualify'][i]}</button>`).join('');
 shell(p.name,p.type+' · '+cash(v.score(p).net)+' projected net',`<div class="subtabs" role="group" aria-label="Prospect details">${tabs}</div><div class="inside">${tab==='brief'?brief(p):tab==='math'?mathView(p,v):qualify(p)}</div>`,logo(p));
}
document.addEventListener('click',event=>{
 const b=event.target.closest('button'); if(!b)return;
 const d=b.dataset;
 if(d.track){s.track=d.track;filter='all';mode='all';render();return}
 if(d.mode){mode=d.mode;filter='all';table(Desk.view(s));return}
 if(d.filter){filter=d.filter;table(Desk.view(s));return}
 if(d.id){showProspect(Desk.get(d.id,s),d.stage);return}
 if(d.tab){showProspect(active,d.tab);modal.querySelector('.subtabs [aria-pressed=true]').focus();return}
 switch(d.op){
 case 'method':method();break;
 case 'audit':audit();break;
 case 'approve':
  if(Desk.approve(s,{usd:45,event:'first funded account'})){
   mode='all';filter='all';render();showProspect(Desk.get('oro',s),'math');
  }
  break;
 case 'close':modal.close();break;
 case 'reset':Object.assign(s,Desk.fresh());mode='all';filter='all';render();announce('Demo reset');break;
 case 'try':{
  const p=Desk.view(s).lead;
  if(!Desk.can(s,p)) Desk.toggleSource(s,p);
  else s.overlap[s.track]=s.overlap[s.track]===65?25:65;
  render();announce($('choice').innerText);break;
 }
 case 'source':Desk.toggleSource(s,active);filter='all';mode='all';render();showProspect(active);modal.querySelector('[data-op=source]').focus();break;
 case 'next':case 'undo':
  if(d.op==='next') Desk.advance(s,active);else s.steps[active.id]=Math.max(0,s.steps[active.id]-1);
  render();showProspect(active,'qualify');modal.querySelector('.inside .solid').focus();break;
 case 'passes':modal.close();mode='handoff';table(Desk.view(s));document.querySelector('[data-mode=handoff]').focus();break;
 case 'back':filter='all';mode='all';table(Desk.view(s));document.querySelector('[data-mode=all]').focus();break;
 }
});
modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX!==0){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
$('slider').addEventListener('input',e=>{s.overlap[s.track]=+e.target.value;render()});
$('slider').addEventListener('change',()=>announce($('choice').innerText));
new ResizeObserver(()=>plotChart(Desk.view(s))).observe($('plot'));
render();
