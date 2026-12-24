"use client";
import {useEffect,useState,useRef} from "react";

import "./commercial.css";
const seed = [{"brand":"FireComplianceUK","org":"East of England Ambulance Service NHS Trust","kind":"Buyer request","evidence":"Secondary listing 26-T16 reports fire door repairs across six counties, deadline noon 6 January. Official notice not verified.","next":"Check Find a Tender 114318-2026 for changes, BM TRADA and subcontract rules. Only a qualified provider should consider bidding.","seen":"2026-12-24","due":"2027-01-06","url":"https://doorsha.co.uk/fire-door-tenders/"},
  {
    "brand": "Bubble Leisure",
    "org": "Babergh & Mid Suffolk HAF",
    "kind": "Application",
    "evidence": "Council accepts requests for provider forms. HAFenquiries@baberghmidsuffolk.gov.uk",
    "next": "Ask when 2027 applications open and whether a staffed activity can partner with an existing food provider.",
    "due": "",
    "url": "https://midsuffolk.gov.uk/w/school-holiday-activities",
    "seen": "2026-12-24"
  },
  {
    "brand": "Talent Headhunters",
    "org": "Prophius",
    "kind": "Vacancy",
    "evidence": "Third-party Lagos Finance Manager listing, apply by 10 January 2027.",
    "next": "Confirm the role directly and check agency policy before suggesting a shortlist.",
    "due": "2027-01-10",
    "url": "https://naijajobs.co/job-search/job-detail/finance-manager-lagos-a4a494b4-0558-4c0c-b200-bb9c62f5d5a2",
    "seen": "2026-12-24"
  },
  {
    "brand": "Brilliant AI Automation",
    "org": "Grand Hire Herts",
    "kind": "Fit",
    "evidence": "Event enquiry page requests dates, venues and services before quoting.",
    "next": "Ask how quotes are followed up. Offer a demonstration with fictional event details.",
    "due": "",
    "url": "https://www.grandhireherts.co.uk/enquire",
    "seen": "2026-12-24"
  },
  {
    "brand": "MiniMii",
    "org": "Two Feet Four Paws",
    "kind": "Partner",
    "evidence": "Animal portrait photographer serving Norfolk and Suffolk.",
    "next": "Explore a paid sample with permission to use the photo.",
    "due": "",
    "url": "https://www.twofeetfourpaws.co.uk/best-pet-photographer-norfolk-suffolk",
    "seen": "2026-12-24"
  },
  {
    "brand": "Bodyfolk",
    "org": "Lee Catling SMT",
    "kind": "Partner",
    "evidence": "Ipswich practitioner has a public sports massage booking menu.",
    "next": "Check interest in additional local bookings alongside existing scheduling.",
    "due": "",
    "url": "https://leecatlingsmt.setmore.com/",
    "seen": "2026-12-24"
  },
  {
    "brand": "AdvoiceMe",
    "org": "Build From Abroad",
    "kind": "Partner",
    "evidence": "Founder delivers Nigeria business sessions for diaspora entrepreneurs.",
    "next": "Explore a paid voice Q&A pilot after verifying adviser credentials and checkout.",
    "due": "",
    "url": "https://buildfromabroad.com/masterclass/",
    "seen": "2026-12-24"
  },
  {
    "brand": "MeritSplit",
    "org": "Finbud",
    "kind": "Fit",
    "evidence": "Public introducer programme across professional services.",
    "next": "Ask how multi-party referrals are reconciled. Offer a dummy deal walkthrough.",
    "due": "",
    "url": "https://www.finbud.co.uk/introducer/",
    "seen": "2026-12-24"
  },
  {
    "brand": "SeekSignal",
    "org": "Ambrose Doors",
    "kind": "Fit",
    "evidence": "Ipswich door contractor with commercial service pages.",
    "next": "Run five local buyer questions and capture dated evidence before proposing a £79 check.",
    "due": "",
    "url": "https://ambrosedoors.co.uk/",
    "seen": "2026-12-24"
  },
  {
    "brand": "ACB Construction",
    "org": "Asletts",
    "kind": "Application",
    "evidence": "South East supply chain registration with compliance requirements.",
    "next": "Confirm ACB trade fit, insurance and eligibility. No paid registration or submission.",
    "due": "",
    "url": "https://asletts.co.uk/join-our-supply-chain/",
    "seen": "2026-12-24"
  },
  {
    "brand": "BAM Additive",
    "org": "npd",
    "kind": "Partner",
    "evidence": "Prototypes in-house with additional manufacturing partners.",
    "next": "Confirm material and tolerance requirements for overflow work.",
    "due": "",
    "url": "https://npd.studio/expertise/prototyping/",
    "seen": "2026-12-24"
  },
  {
    "brand": "MiniMii Moments",
    "org": "Beacons Estate Agents",
    "kind": "Fit",
    "evidence": "Buyer guide describes key handover with a welcome pack.",
    "next": "Ask if a paid small-batch keepsake trial fits their handover budget.",
    "due": "",
    "url": "https://www.beaconshome.com/buyers-guide",
    "seen": "2026-12-24"
  },
  {
    "brand": "Bankole & Associates",
    "org": "Nigerian-British Chamber of Commerce",
    "kind": "Partner",
    "evidence": "Bilateral business chamber with a UK–Nigeria audience.",
    "next": "Check free introduction routes to UK suppliers looking for Nigerian distributors.",
    "due": "",
    "url": "https://nbcc.org.ng/main-home/",
    "seen": "2026-12-24"
  },
  {
    "brand": "Tosin Bankole",
    "org": "NDDIS British Nigerian Business Club",
    "kind": "Partner",
    "evidence": "Network focused on British and Nigerian business links.",
    "next": "Check unpaid panel opportunities on cross-border entrepreneurship.",
    "due": "",
    "url": "https://nddis.co.uk/british-nigerian-business-club/",
    "seen": "2026-12-24"
  },
  {
    "brand": "FireComplianceUK",
    "org": "Broadland Fire Safety",
    "kind": "Partner",
    "evidence": "Regional fire door remediation provider, not a buyer.",
    "next": "Verify accreditation and subcontract coverage. Keep separate from buyer opportunities.",
    "due": "",
    "url": "https://broadlandfire.co.uk/remediation/",
    "seen": "2026-12-24"
  },
  {
    "brand": "MiniMii Moments",
    "org": "Home Move Box",
    "kind": "Partner",
    "evidence": "Estate agency handover box service.",
    "next": "Check supplier intake and cost ceiling for a personalised insert.",
    "due": "",
    "url": "https://www.homemovebox.com/service/estate-agents/",
    "seen": "2026-12-24"
  },
  {
    "brand": "Talent Headhunters",
    "org": "Lizone Consulting",
    "kind": "Vacancy",
    "evidence": "Third-party Ikeja Finance Manager listing shows 8 January 2027.",
    "next": "Verify employer and avoid duplicate agency representation.",
    "due": "2027-01-08",
    "url": "https://www.drjobpro.com/nigeria/jobs/finance-manager-ikeja-lizone-consulting-limited-MV3OM47Y54BVEIE",
    "seen": "2026-12-24"
  },
  {
    "brand": "ACB Construction",
    "org": "Rooff",
    "kind": "Application",
    "evidence": "Subcontractor opportunities page.",
    "next": "Check free supply chain qualification for London works.",
    "due": "",
    "url": "https://rooff.co.uk/subcontractor-opportunities/",
    "seen": "2026-12-24"
  }
];
const brands = Array.from(new Set(seed.map(r=>r.brand))).sort();
const stages=["Review","Qualified","Contacted","Meeting","Quoted","Won","Lost","Do not contact"];
const kinds=["Application","Vacancy","Fit","Partner","Buyer request"];
const storage="bankole:commercial:v1";
const blank={stage:"Review",follow:"",cash:"",cost:""};
type Row=typeof seed[number]&typeof blank;
const initial=seed.map(r=>({...r,...blank}));
function valid(r:Row){
 return r && brands.includes(r.brand)&&kinds.includes(r.kind)&&stages.includes(r.stage)
 && Object.keys(initial[0]).every(k=>typeof r[k as keyof Row]==="string"&&r[k as keyof Row].length<2000)
 && [r.org,r.evidence,r.next,r.seen].every(v=>v.trim())
 && [r.follow,r.due,r.seen].every(v=>!v||/^\d{4}-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v)))
 && [r.cash,r.cost].every(v=>!v||/^\d+(\.\d{0,2})?$/.test(v))
 && /^https:\/\//i.test(r.url)&&Boolean(new URL(r.url).hostname);
}
function merge(rows:Row[],raw:string){
 const batch=JSON.parse(raw);
 if(!Array.isArray(batch)||batch.length>3000)throw Error();
 const result=[...rows];
 for(const item of batch){
 const r={...blank,...item};
 if(!valid(r))throw Error();
 if(!result.some(x=>x.brand===r.brand&&(x.url===r.url||x.org.trim().toLowerCase()===r.org.trim().toLowerCase())))result.push(r);
 }
 return result;
}
function catalog(batch?:Row[]):Promise<Row[]> {
 return new Promise((resolve,reject)=>{
 const req=indexedDB.open("bankole-commercial",1);
 req.onupgradeneeded=()=>req.result.createObjectStore("prospects",{keyPath:["brand","url"]});
 req.onerror=()=>reject(req.error);
 req.onblocked=()=>reject(Error("Database busy"));
 req.onsuccess=()=>{
 const db=req.result;
 const tx=db.transaction("prospects",batch?"readwrite":"readonly");
 const table=tx.objectStore("prospects");
 if(batch)for(const row of batch)table.put(row);
 const all=table.getAll();
 tx.oncomplete=()=>{db.close();resolve(all.result)};
 tx.onabort=()=>{db.close();reject(tx.error)};
 };
 })
}
const equipmentRoutes=new Set(["npd","modulabs","protolabs network","xometry europe","roslance","3dwk"]);
const eligible=(x:{brand:string;org:string})=>x.brand!=="BAM Additive"||!equipmentRoutes.has(x.org.trim().toLowerCase());
export default function Revenue({feedVersion=0,limited=false,portfolio=false}:{feedVersion?:number;limited?:boolean;portfolio?:boolean}={}){
 const [rows,set]=useState(initial),[brand,select]=useState(""),[stage,filter]=useState(""),[input,type]=useState(""),[msg,say]=useState(""),[ready,start]=useState(false);
 useEffect(()=>{try{set(merge(merge([],localStorage.getItem(storage)??"[]"),JSON.stringify(initial)));start(true)}catch{say("Stored queue unavailable. Export before leaving.")}},[]);
 function save(data:Row[]){
 try{if(!ready)throw Error();localStorage.setItem(storage,JSON.stringify(data));say("Saved on this browser.")}
 catch{say("Not saved. Export before leaving.")} set(data)
 }
 function update(row:Row,patch:Partial<Row>){save(rows.map(x=>x===row?{...x,...patch}:x))}
 const [sync,report]=useState("Connecting to prospect feed…"),[refresh,retry]=useState(0),[privateView,showPrivate]=useState(false);
 const sheet="https://docs.google.com/spreadsheets/d/1Bjnv5wHHMrCVbCbLzaN4Ds06LQwvnkLNUktpsGUolxc";
 useEffect(()=>{
 let off=false,busy=false;
 const append=(batch:Row[])=>{if(!off)set(prev=>merge(prev,JSON.stringify(batch)))};
 async function pull(){
 if(busy||off)return;
 busy=true;
 try{
 const response=await fetch("/hq-prospects.json",{cache:"no-store",signal:AbortSignal.timeout(18000)});
 if(!response.ok)throw Error();
 const raw=await response.json();
 if(!Array.isArray(raw)||raw.some(x=>!x||Object.keys(x).some(k=>!Object.keys(seed[0]).includes(k))))throw Error();
 const batch=merge([],JSON.stringify(raw));
 if(new Set(batch.map(x=>x.brand)).size!==brands.length)throw Error();
 if(off)return;
 append(batch);
 let cached=true;
 try{await catalog(batch)}catch{cached=false}
 if(!off)report("Public research · "+batch.filter(eligible).length+" records across "+brands.length+" businesses · Checked "+new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/London"})+" UK"+(cached?"":" · Offline copy unavailable"));
 }catch{if(!off)report("Feed unavailable · Showing saved research")}
 finally{busy=false}
 }
 void catalog().then(append).catch(()=>{});void pull();
 const interval=setInterval(pull,900000);
 window.addEventListener("focus",pull);
 return ()=>{off=true;clearInterval(interval);window.removeEventListener("focus",pull)};
 },[refresh,feedVersion]);
 const today=new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/London"});
 const active=(r:Row)=>!stages.slice(5).includes(r.stage);
 const late=(r:Row)=>active(r)&&r.follow&&r.follow<=today;
 const expired=(r:Row)=>r.due&&r.due<today;
 const rank=(r:Row)=>!active(r)?9:late(r)?0:expired(r)?8:r.due?1:verified(r)?2:3;
 const eligibleRows=rows.filter(eligible); const scope=eligibleRows.filter(r=>!brand||r.brand===brand);

 const [query,search]=useState(""),[page,go]=useState(0),[key,pick]=useState(""),[open,toggle]=useState(false);
 const modal=useRef<HTMLDialogElement>(null);
 const id=(r:Row)=>JSON.stringify([r.brand,r.url]);
 const r=eligibleRows.find(x=>id(x)===key);
 const date=(v:string)=>new Date(v+"T12:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"Europe/London"});
 const money=(v:number)=>v.toLocaleString("en-GB",{style:"currency",currency:"GBP",minimumFractionDigits:0,maximumFractionDigits:2});
 const sum=(k:"cash"|"cost")=>scope.reduce((n,x)=>n+Number(x[k]),0);
 const verified=(x:Row)=>x.kind==="Buyer request"&&x.evidence.startsWith("Confirmed buyer · ")&&!expired(x);
 const daily=(x:Row)=>verified(x)&&x.seen===today;

 const channels=brands.map(b=>({b,n:eligibleRows.filter(x=>x.brand===b&&daily(x)).length})).sort((a,b)=>b.n-a.n);

 const matches=(x:Row,v:string)=>!v||(v==="Today"&&daily(x))||(v==="Buyer"&&verified(x)&&x.kind==="Buyer request")||(v==="Routes"&&!expired(x)&&["Partner","Application"].includes(x.kind))||v===x.stage||(v==="Due"&&late(x))||(v==="Deadline"&&active(x)&&x.due&&!expired(x));
 const list=scope.filter(x=>matches(x,stage)&&[x.brand,x.org,x.kind,x.evidence].join(" ").toLowerCase().includes(query.trim().toLowerCase())).sort((a,b)=>rank(a)-rank(b)||a.due.localeCompare(b.due));
 const priorities=list.filter(x=>active(x)&&!expired(x)&&(late(x)||verified(x))).slice(0,3);
 const last=Math.max(0,Math.ceil(list.length/10)-1),index=Math.min(page,last);
 function choose(v:string){filter(v);go(0);toggle(true)}
 function reset(){select("");search("");choose("")}
 if(portfolio&&!open)return <section className="bq"><div className="bqLine"><b>Sales coverage · {brands.length} businesses</b><span role="status">{sync}</span></div><p>Select a business to review opportunities. Counts include research and saved records.</p><div className="hqPortfolio">{channels.map(({b,n})=>{const pool=eligibleRows.filter(x=>x.brand===b);return <button key={b} onClick={()=>{select(b);search("");choose("")}}><span>{b}</span><strong>{pool.length}</strong><em>{n} public buyers today · {pool.filter(late).length} follow-ups due</em><progress value={pool.length} max={Math.max(1,...brands.map(k=>eligibleRows.filter(x=>x.brand===k).length))}/></button>})}</div></section>; return <section className="bq" aria-label="Commercial operations">
 <div className="bqTop"><div><small>BANKOLE HQ / SALES</small><h2>Commercial operations</h2></div>
 <button className="bqMain" aria-expanded={open} onClick={()=>toggle(!open)}>{portfolio?"All businesses ←":open?"Hide queue −":"View queue →"}</button></div>
 <div className="bqLine"><span role="status">{sync}</span><div><button onClick={()=>{report("Checking feed…");retry(refresh+1)}}>Sync now</button>{" "}<button aria-expanded={privateView} onClick={()=>showPrivate(!privateView)}>{privateView?"Hide private inbox":"Private inbox"}</button></div></div>
 {privateView&&<div><p>Daily targets, verified buyers and seven inbound sources. Sign in with your Google account to view the restricted register. If the preview is blocked, <a href={sheet+"/edit"} target="_blank" rel="noreferrer">open the inbox in Google Sheets ↗</a>.</p>
 <iframe title="Restricted inbound register" referrerPolicy="no-referrer" src={sheet+"/preview"} style={{width:"100%",height:"46vh",border:"1px solid #dae8f3",borderRadius:12}}/></div>}
 <div className="hqTarget"><div><small>DAILY BUYER TARGET</small><h3>100 <span>/ day</span></h3><p>7 per business plus 2 rotating places</p><a style={{color:"white"}} href={sheet+"/edit#gid=21584764"} target="_blank" rel="noreferrer">View private progress ↗</a></div>
 <div><h2>Verified buyers</h2><p>Open the private register for buyer names, contact checks, outreach and follow-ups. Sign in with the owner Google account.</p><a href={sheet+"/edit#gid=21584763"} target="_blank" rel="noreferrer">Open buyer register ↗</a></div></div>
 <section className="hqActions" aria-label="Take action">
  <div><small>TURN RESEARCH INTO SALES</small><h2>Choose your next action</h2><p>Open the private buyer register to check verified contacts, prepare outreach and record follow-ups. Refresh public signals when you want to look for new opportunities.</p></div>
  <div className="hqActionButtons">
   <a className="bqMain" href={sheet+"/edit#gid=21584763"} target="_blank" rel="noreferrer">Review buyers and outreach ↗</a>
   <a href={sheet+"/edit#gid=21584764"} target="_blank" rel="noreferrer">Check today’s progress ↗</a>
   <button onClick={()=>{report("Refreshing public signals…");retry(refresh+1)}}>Refresh opportunities</button>
  </div>
 </section>
  {brand==="BAM Additive"&&<p>Only review buyer requests that allow outsourced production. Confirm a production partner before quoting.</p>}
  <div className="bqStats">{[["","Research records"],["Buyer","Confirmed public buyers"],["Routes","Open invitations"],["Due","Follow-ups due"]].map(([v,label])=><button key={v} aria-pressed={stage===v} onClick={()=>{search("");choose(v)}}><strong>{scope.filter(x=>matches(x,v)).length}</strong>{label}</button>)}</div>
 <p className="hqNote">This research list is separate from the daily buyer count. Supplier invitations, job vacancies and general enquiries do not count as verified buyers.</p><div className="bqLine"><span>{brand||brands.length+" businesses"} · {scope.filter(x=>x.stage==="Won").length} won</span><span>{money(sum("cash"))} collected · {money(sum("cash")-sum("cost"))} after costs</span></div>
 {!open&&<div className="hqNext">
 <small>Priority actions · {brand||"All businesses"}</small>
 {priorities.map(x=><button key={id(x)} className="hqTask" onClick={()=>{pick(id(x));modal.current?.showModal()}}>
 <span><b>{x.org}</b><em>{x.brand}</em></span><span className="hqWhen">{late(x)?"Follow up":x.due?date(x.due):x.kind}</span><span className="hqWhat">{x.next}</span><span aria-hidden>›</span></button>)}
 {!priorities.length&&<p>No confirmed public buyer actions due. Check the private register for direct enquiries.</p>}
 </div>}
 {limited&&<details style={{marginTop:16}}><summary>About this view</summary><p>Public prospects and browser-saved edits are shown here. Private source records are in Private inbox. The original HQ database is offline, so any tasks and deals below are from the last successful refresh.</p></details>}
 {open&&<>
 <div className="bqFilter">
 <input type="search" aria-label="Search records" placeholder="Search company or service" value={query} onChange={e=>{search(e.target.value);go(0)}}/>
 <select aria-label="Business" value={brand} onChange={e=>{select(e.target.value);go(0)}}><option value="">All businesses</option>{brands.map(b=><option key={b}>{b}</option>)}</select>
 <select aria-label="Stage" value={stage} onChange={e=>choose(e.target.value)}><option value="">All stages</option><option value="Today">Public buyers today</option><option value="Buyer">Buyer requests</option><option value="Routes">Open invitations</option><option value="Due">Follow-ups due</option><option value="Deadline">Open deadlines</option>{stages.map(b=><option key={b}>{b}</option>)}</select>
 <button onClick={reset}>Reset</button></div>
 <div className="bqGrid bqLabels"><span>Organisation / Business</span><span>Opportunity</span><span>Stage</span><span>Next date</span><span/></div>
 {list.slice(index*10,index*10+10).map(x=>{
 const follow=active(x)&&x.follow&&(!x.due||expired(x)||x.follow<=x.due);
 return <button key={id(x)} className="bqGrid bqItem" onClick={()=>{pick(id(x));modal.current?.showModal()}}>
 <span><b>{x.org}</b><em>{x.brand}</em></span><span>{verified(x)?x.kind+" ✓":x.kind+" · Review"}</span>
 <span><i data-won={x.stage==="Won"}>{x.stage}</i></span>
 <span className={late(x)||expired(x)?"bqAlert":""}>{follow?"Follow up":x.due?(expired(x)?"Expired":"Deadline"):"No date"}<em>{follow?date(x.follow):x.due?date(x.due):""}</em></span><span aria-hidden>›</span></button>})}
 {!list.length&&<p>No matching records. Reset the filters to see all businesses.</p>}
 <div className="bqLine"><span>{list.length?index*10+1:0}–{Math.min(list.length,index*10+10)} of {list.length} records</span><div><button disabled={!index} onClick={()=>go(index-1)}>Previous</button> <button disabled={index>=last} onClick={()=>go(index+1)}>Next</button></div></div>
 <p>Public research updates automatically. Sales edits stay on this browser. No outreach is sent.</p>
 <details><summary>Import &amp; backup</summary>
 <button onClick={()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(rows)],{type:"application/json"}));a.download="HQ-"+today+".json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}}>Export all</button>
 
 <p>Paste a JSON array. Existing organisation or source within the same brand wins. Required fields include brand, org, kind, evidence, next, url, seen and due (empty if unknown).</p>
 <textarea aria-label="Paste records" value={input} onChange={e=>type(e.target.value)}/>
 <button onClick={()=>{try{const d=merge(rows,input);save(d);type("")}catch{say("Invalid batch. Nothing imported.")}}}>Add new records</button>
 <button onClick={()=>{try{const d=merge([],input);if(d.length&&window.confirm("Replace all local progress with this backup?")){save(merge(d,JSON.stringify(initial)));retry(refresh+1);type("")}}catch{say("Invalid backup. Nothing changed.")}}}>Restore backup</button></details>
 
 <div role="status">{msg}</div></>}
 <dialog ref={modal} aria-label="Opportunity details" onClose={()=>pick("")}>
 <div className="bqLine"><small>{r?.brand}</small><button onClick={()=>modal.current?.close()}>Close ×</button></div>
 {r&&<><h2>{r.org}</h2><p>{r.kind} · Found {date(r.seen)} {r.due&&" · "+(expired(r)?"Expired ":"Deadline ")+date(r.due)}</p>
 <div className="bqAction"><b>Next step</b><p>{r.next}</p></div>
 <p>{r.evidence.replace("Verified signal · ","")}</p><a href={r.url} target="_blank" rel="noreferrer">Check source ↗</a>
 <div className="bqEdit">
 <label>Sales stage<select value={r.stage} onChange={e=>update(r,{stage:e.target.value})}>{stages.map(v=><option key={v}>{v}</option>)}</select></label>
 <label>Follow up<input type="date" value={r.follow} onChange={e=>update(r,{follow:e.target.value})}/></label>
 {(["cash","cost"] as const).map(k=><label key={k}>{k==="cash"?"Collected":"Cost"} £ <input placeholder="0.00" inputMode="decimal" value={r[k]} onChange={e=>{if(/^\d+(\.\d{0,2})?$|^$/.test(e.target.value))update(r,{[k]:e.target.value})}} onBlur={()=>{if(r[k].endsWith("."))update(r,{[k]:r[k]+"00"})}}/></label>)}
 
 </div><div className="bqLine"><span role="status">{msg||"Changes save in this browser"}</span><button className="bqMain" onClick={()=>modal.current?.close()}>Done</button></div></>}
 </dialog></section>
}