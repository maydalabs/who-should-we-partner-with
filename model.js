/* All prospect records are synthetic. No requests, storage, or CRM calls. */
const Desk = (() => {
  const cases = {
    offer: {
      name:'Affiliate partners', focus:'Fjordlane',
      about:'Choose a provider to feature on a Bitcoin comparison site.',
      cost:'Setup', costNote:'one-time integration cost', volume:'Outbound clicks', rate:'Action rate',
      unit:'Payout', event:'approved referrals', axis:3600, tick:1000,
      leads:[
        {id:'fjord',name:'Fjordlane',type:'Bitcoin exchange',icon:'mountain',ink:'#2156e6',vol:1000,rate:6,usd:60,cost:300,overlap:25,
          source:'Affiliate terms · §2',quote:'We pay $60 for a new account after its first funded bitcoin purchase. Comparison sites are eligible. Returning customers are excluded.',
          proof:'First-purchase payouts and the comparison channel are documented. Clean referral IDs in the sample export.',
          role:'Head of Partnerships',hook:'Your terms distinguish a funded purchase from a signup. We compare the total cost of a first bitcoin purchase.',
          ask:'Could we test a 30-day listing and reconcile first purchases using referral IDs?',due:'Confirm how returning customers are excluded and how long approvals take.'},
        {id:'ember',name:'Emberkey',type:'Hardware wallet',icon:'flame',ink:'#e85f2d',vol:1000,rate:4,usd:50,cost:300,overlap:10,
          source:'Partner guide · p. 3',quote:'Independent comparison publishers earn $50 per hardware wallet order that clears the 30-day return period. We support first-order tracking.',
          proof:'Returns are explicitly excluded. The sample report separates orders from cleared sales.',
          role:'Affiliate Lead',hook:'Your guide pays on wallet orders that clear the return period. We help people choose their first hardware wallet, and we’d like to measure which orders stick.',
          ask:'Could we test a listing with separate counts for orders placed and returns cleared?',due:'Agree on a final reconciliation date after the return window.'},
        {id:'arc',name:'Arcnode',type:'Bitcoin analytics',icon:'arc',ink:'#7946d8',vol:750,rate:5,usd:40,cost:300,overlap:20,
          source:'Referral brief · p. 1',quote:'Comparison listings qualify for $40 per new paid annual plan. Free trials do not earn a commission.',
          proof:'The sample export has separate trial and annual plan events. Small cohort, so check renewal terms.',
          role:'Growth Lead',hook:'Your annual-plan program excludes trial starts. We compare Bitcoin research tools for readers choosing a first subscription.',
          ask:'Could we run a limited comparison and reconcile new annual plans separately from trials?',due:'Ask whether cancellations reverse the commission.'},
        {id:'oro',name:'Oriel BTC',type:'Broker',icon:'orb',ink:'#a96a09',hold:'Missing terms',source:'Directory listing',quote:'Earn up to $120 per referral. Ask about our partner program.',why:'No payable event, eligible countries or binding rate are specified. Get a current rate card before using the headline number.'},
        {id:'pro',name:'Fjordlane Pro',type:'Trading interface',icon:'mountain',ink:'#2156e6',duplicate:'fjord',source:'Account match',quote:'Trading interface for Fjordlane. Same parent account and partnerships inbox.',why:'The parent already has an open prospect record. Keep all conversations with the Fjordlane owner.'},
        {id:'plain',name:'Plain Sats',type:'Bitcoin wallet',icon:'bars',ink:'#117969',optOut:true,source:'Contact preferences',quote:'No partner solicitations across any channel.',why:'The account opted out. Suppress every channel, including introductions via other teammates.'}
      ]
    },
    media: {
      name:'Media partners',focus:'Block Signal',
      about:'Choose a publisher to bring new readers to a Bitcoin fee guide.',
      cost:'Placement',costNote:'sponsorship cost',volume:'Reader visits',rate:'Action rate',unit:'Payout',event:'approved referrals',axis:2000,tick:500,
      leads:[
        {id:'signal',name:'Block Signal',type:'Bitcoin newsletter',icon:'bars',ink:'#6441cf',vol:1200,rate:5,usd:40,cost:600,overlap:25,
          source:'Media kit · p. 4',quote:'Our Friday Bitcoin newsletter includes a $600 sponsored explainer with a unique link and a post-send click report.',
          proof:'A sample issue separates editorial and paid content. The kit reports unique clicks, but overlap with existing readers needs testing.',
          role:'Newsletter Editor',hook:'I saw the sponsored explainer in your Friday newsletter. Our Bitcoin fee guide compares what readers actually pay on small purchases.',
          ask:'Could we test a single placement with a tagged link and a unique-click report?',due:'Agree on bot filtering, sponsorship disclosure and how to estimate incremental visits.'},
        {id:'rig',name:'Rig Letters',type:'Mining creator',icon:'bolt',ink:'#cd5508',vol:1000,rate:4,usd:40,cost:360,overlap:25,
          source:'Creator rate card · p. 2',quote:'A $360 sponsor slot in the home-mining series includes a tagged link and a seven-day traffic summary.',
          proof:'Recent episodes show clear sponsorship disclosures. The traffic sample separates unique viewers from repeat plays.',
          role:'Channel Owner',hook:'Your home-mining series offers a tagged sponsor link. Our fee guide looks at the cost of moving small amounts of bitcoin.',
          ask:'Could we try one segment and compare the seven-day traffic report with approved referrals?',due:'Confirm the link stays visible for 30 days and agree on disclosure.'},
        {id:'air',name:'Sats on Air',type:'Podcast',icon:'orb',ink:'#087c79',vol:500,rate:4,usd:40,cost:200,overlap:20,
          source:'Sponsorship sheet · p. 1',quote:'A $200 host-read spot includes a dedicated link in episode notes and a download report.',
          proof:'Episode notes are accessible without login. Downloads alone cannot establish referrals, so use a tagged URL.',
          role:'Producer',hook:'Your host-read spot includes an episode link. We have a Bitcoin fee calculator that listeners can use while following an example.',
          ask:'Would you be open to a short walkthrough with a dedicated link in the notes?',due:'Agree to use qualified visits rather than podcast downloads for the test.'},
        {id:'tile',name:'Hash Tile',type:'Mining publisher',icon:'arc',ink:'#bd4e80',hold:'Traffic check',source:'Sample traffic report',quote:'Our network delivers 80,000 monthly page views across all titles.',why:'The report mixes titles and gives no unique visits, outbound clicks or bot exclusions. Request the relevant title’s traffic breakdown.'},
        {id:'wire',name:'Signal Wire',type:'Syndicated column',icon:'bars',ink:'#6441cf',duplicate:'signal',source:'Account match',quote:'A syndicated edition of Block Signal, managed by the same editor.',why:'Merge the two placements under Block Signal. Count overlapping readership once.'},
        {id:'minter',name:'Miner Days',type:'Video creator',icon:'flame',ink:'#2b65bd',optOut:true,source:'Contact preferences',quote:'Please remove us from partner outreach.',why:'Respect the opt-out across channels. Never generate a message for this account.'}
      ]
    }
  };
  const leads = Object.values(cases).flatMap(c=>c.leads);
  // Simulated extraction followed by a deliberately narrow source check.
  // The validator only understands the explicit fixed-rate format in this fixture.
  const offerEvidence={
    source:'Publisher rate card · §4',quote:'For comparison publishers in the pilot market, we pay $45 per first funded account. The $120 tier applies only to a separate institutional program.',
    proof:'The pilot terms identify the channel, payable event and rate. The higher figure belongs to a different program.',
    vol:1000,rate:6,cost:300,overlap:20,role:'Partner Operations Lead',
    hook:'Your comparison program pays on first funding. We are testing a guide that explains what happens between account creation and a first bitcoin purchase.',
    ask:'Would you consider a short pilot that reports first funding separately from account signups?',
    due:'Agree on funding thresholds and a reversal window before forecasting collections.'
  };
  const proposed={usd:120,event:'first funded account'};
  function verify(quote,candidate){
    const found=quote.match(/For comparison publishers in the pilot market, we pay \$(\d+) per ([a-z ]+)\./);
    return !!found && Number(found[1])===candidate.usd && found[2]===candidate.event;
  }
  function approve(s,candidate){
    if(!verify(offerEvidence.quote,candidate))return false;
    s.checkedOffer={...get('oro'),...offerEvidence,hold:null,usd:candidate.usd};
    return true;
  }
  const get = (id,s)=>id==='oro'&&s?.checkedOffer?s.checkedOffer:leads.find(p=>p.id===id);
  const fresh=()=>({track:'offer',checkedOffer:null,overlap:{offer:25,media:25},hidden:{},steps:{}});
  function stateOf(s,p){
    if(p.optOut) return 'Do not contact';
    if(p.duplicate) return 'Duplicate';
    if(p.hold) return p.hold;
    if(s.hidden[p.id]) return 'Missing source';
    return 'Eligible';
  }
  const can=(s,p)=>stateOf(s,p)==='Eligible';
  const qualified=(s,p)=>can(s,p)&&s.steps[p.id]===3;
  function project(p,overlap){
    if(!Number.isFinite(overlap)||overlap<0||overlap>100||!p.vol) throw Error('Invalid projection');
    const fresh=p.vol*(100-overlap)/100;
    const count=fresh*p.rate/100;
    const gross=count*p.usd;
    return {overlap,fresh,count,gross,net:Math.round((gross-p.cost)*100)/100};
  }
  function view(s){
    const c=cases[s.track], lead=c.leads[0], team=c.leads.map(p=>get(p.id,s));
    const score=p=>project(p,p===lead?s.overlap[s.track]:p.overlap);
    const list=team.filter(p=>can(s,p)).sort((a,b)=>score(b).net-score(a).net);
    const fixed=list.find(p=>p!==lead);
    const winner=list[0], next=list[1];
    const tie=!!next && score(winner).net===score(next).net;
    const cross=can(s,lead)&&fixed?100*(1-(score(fixed).net+lead.cost)/project(lead,0).gross):null;
    return {c,lead,list,score,winner,next,tie,fixed,cross,rows:list.concat(team.filter(p=>!can(s,p)))};
  }
  function toggleSource(s,p){
    if(!p.vol) return;
    s.hidden[p.id]=!s.hidden[p.id];
    // Missing evidence suspends qualification without erasing observed events.
  }
  function advance(s,p){
    if(can(s,p))s.steps[p.id]=Math.min(3,(s.steps[p.id]||0)+1);
  }
  function draft(s,p){
    if(!can(s,p)) return null;
    return 'Hi '+p.name+' team,\n\n'+p.hook+' '+p.ask+'\n\nWould a 15-minute call next week work?\nMehmet';
  }
  function slot(p){
    const idx=leads.findIndex(x=>x.id===p.id);
    return 'Tuesday · '+(12+idx)+':00–'+(12+idx)+':15 UTC';
  }
  function handoff(s,p){
    if(!qualified(s,p))return null;
    return {account:p.name,contact:p.role,interest:p.ask,meeting:slot(p),owner:'Partnership Manager',source:p.source,verify:p.due};
  }
  return {cases,get,fresh,proposed,offerEvidence,verify,approve,stateOf,can,qualified,project,view,toggleSource,advance,draft,handoff};
})();
if(typeof module!=='undefined') module.exports=Desk;
