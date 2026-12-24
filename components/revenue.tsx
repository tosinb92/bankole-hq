"use client";
import {useEffect,useState} from "react";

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
export default function Revenue(){
 const [rows,set]=useState(initial),[brand,select]=useState(""),[stage,filter]=useState(""),[input,type]=useState(""),[msg,say]=useState(""),[ready,start]=useState(false);
 useEffect(()=>{try{set(merge(merge([],localStorage.getItem(storage)??"[]"),JSON.stringify(initial)));start(true)}catch{say("Stored queue unavailable. Export before leaving.")}},[]);
 function save(data:Row[]){
 try{if(!ready)throw Error();localStorage.setItem(storage,JSON.stringify(data));say("Saved on this browser.")}
 catch{say("Not saved. Export before leaving.")} set(data)
 }
 function update(row:Row,patch:Partial<Row>){save(rows.map(x=>x===row?{...x,...patch}:x))}
 const today=new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/London"});
 const active=(r:Row)=>!stages.slice(5).includes(r.stage);
 const late=(r:Row)=>active(r)&&r.follow&&r.follow<=today;
 const expired=(r:Row)=>r.due&&r.due<today;
 const rank=(r:Row)=>!active(r)?9:late(r)?0:expired(r)?8:r.due?1:["Buyer request","Application"].includes(r.kind)?2:3;
 const scope=rows.filter(r=>!brand||r.brand===brand);
 const show=scope.filter(r=>!stage||r.stage===stage||(stage==="Due"&&late(r))).sort((a,b)=>rank(a)-rank(b)||a.due.localeCompare(b.due));
 const sum=(key:"cash"|"cost")=>scope.reduce((n,r)=>n+Number(r[key]),0);
 return <details className="panel sales"><summary style={{cursor:"pointer",fontWeight:700}}>Commercial operations · {brands.length} brands · {rows.filter(late).length} follow-ups due</summary>
 <p>Research queue · Public sources only. No messages sent. Private edits stay on this browser profile. Use a trusted device and export before clearing data.</p>
 <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
 <select aria-label="Business" value={brand} onChange={e=>select(e.target.value)}><option value="">All businesses</option>{brands.map(b=><option key={b}>{b}</option>)}</select>
 <select aria-label="Stage filter" value={stage} onChange={e=>filter(e.target.value)}><option value="">All stages</option>{["Due",...stages].map(b=><option key={b}>{b}</option>)}</select>
 <button onClick={()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(rows)],{type:"application/json"}));a.download="HQ-"+today+".json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}}>Export all</button>
 </div>
 <p>{scope.length} records · {scope.filter(r=>r.stage==="Won").length} won · £{sum("cash").toFixed(2)} collected · £{(sum("cash")-sum("cost")).toFixed(2)} after recorded costs</p>
 <details><summary>Import research or restore a backup</summary>
 <p>Paste a JSON array. Existing organisation or source within the same brand wins. Required fields include brand, org, kind, evidence, next, url, seen and due (empty if unknown).</p>
 <textarea aria-label="Paste records" value={input} onChange={e=>type(e.target.value)}/>
 <button onClick={()=>{try{const d=merge(rows,input);save(d);type("")}catch{say("Invalid batch. Nothing imported.")}}}>Add new records</button>
 <button onClick={()=>{try{const d=merge([],input);if(d.length&&window.confirm("Replace all local progress with this backup?")){save(merge(d,JSON.stringify(initial)));type("")}}catch{say("Invalid backup. Nothing changed.")}}}>Restore backup</button></details>
 <small role="status">{msg}</small>
 <div style={{maxHeight:"65vh",overflow:"auto"}}>{!show.length&&<p>No matching records.</p>}{show.map(r=><article key={r.brand+r.url} style={{borderTop:"1px solid #8899aa66",padding:"18px 0"}}>
 <small>{r.brand} · {r.kind} · Seen {r.seen} {r.due&&" · "+(expired(r)?"Expired ":"Deadline ")+r.due} {late(r)&&" · FOLLOW UP"}</small>
 <h3>{r.org}</h3><p>{r.evidence} <a href={r.url} target="_blank" rel="noreferrer">Source ↗</a></p>
 <p>{r.next}</p>
 <div style={{display:"flex",flexWrap:"wrap",gap:12}}>
 <select aria-label={"Stage for "+r.org} value={r.stage} onChange={e=>update(r,{stage:e.target.value})}>{stages.map(s=><option key={s}>{s}</option>)}</select>
 <label>Follow up <input type="date" value={r.follow} onChange={e=>update(r,{follow:e.target.value})}/></label>
 {(["cash","cost"] as const).map(k=><label key={k}>{k==="cash"?"Collected":"Cost"} £ <input style={{width:90}} inputMode="decimal" value={r[k]} onChange={e=>{if(/^\d+(\.\d{0,2})?$|^$/.test(e.target.value))update(r,{[k]:e.target.value})}} onBlur={()=>{if(r[k].endsWith("."))update(r,{[k]:r[k]+"00"})}}/></label>)}
 </div></article>)}</div></details>
}
