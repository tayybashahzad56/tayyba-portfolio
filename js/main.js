const $=s=>document.querySelector(s)||document.createElement("div"),esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
$("#yr").textContent=new Date().getFullYear();
$("#skillList").innerHTML=SKILLS.map(c=>`<div class="note"><h3>${c.g}</h3>${c.items.map(i=>`<p><b>${esc(i[0])}</b><br>${esc(i[1])}. Evidence: <a href="projects.html">${esc(i[2])}</a></p>`).join("")}</div>`).join("");
$("#learning").innerHTML=LEARNING.map(x=>`<li>${esc(x)}</li>`).join("");$("#gaps").innerHTML=GAPS.map(x=>`<li>${esc(x)}</li>`).join("");
$("#courses").innerHTML=COURSES.map(x=>`<li>${x}</li>`).join("");
// Project gallery with filters
let cur="All";const cats=["All",...new Set(PROJECTS.map(p=>p.cat))];
function draw(){const list=PROJECTS.filter(p=>cur=="All"||p.cat==cur);
$("#filters").innerHTML=cats.map(c=>`<button aria-pressed="${c==cur}" data-c="${c}">${c}</button>`).join("");
$("#gallery").innerHTML=list.map(p=>`<article class="card">${p.shots?`<img class="timg" src="${p.shots[0][0]}" alt="${esc(p.shots[0][1])}" loading="lazy">`:`<div class="thumb" style="background:${COLORS[p.cat]}" role="img" aria-label="${esc(p.title)} placeholder image">${esc(p.title)}</div>`}<h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p><p>${p.tech.map(t=>`<span class="pill">${esc(t)}</span>`).join("")}</p><p>Status: <b>${p.status}</b></p>${p.tag?`<p class="by">${esc(p.tag)}</p>`:p.by?`<p class="by">Made by ${esc(p.by)}</p>`:`<p class="by mine">My own project</p>`}${(p.links||[]).map(l=>`<a class="pill" href="${l[1]}" target="_blank" rel="noopener noreferrer">${esc(l[0])} (opens in a new tab)</a>`).join("")}<a class="btn alt" href="#cs-${p.id}" data-open="${p.id}">Read case study</a></article>`).join("");
$("#empty").hidden=list.length>0;$("#count").textContent=`Showing ${list.length} of ${PROJECTS.length} projects`}
$("#filters").addEventListener("click",e=>{if(e.target.dataset.c){cur=e.target.dataset.c;draw()}});
$("#reset").onclick=()=>{cur="All";draw()};draw();
$("#gallery").addEventListener("click",e=>{const id=e.target.dataset.open;if(id)document.getElementById("cs-"+id).open=true});
$("#cases").innerHTML=PROJECTS.map(p=>`<details class="case" id="cs-${p.id}"><summary>${esc(p.title)}</summary><dl>${Object.entries(p.cs).map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>${(p.shots||[]).length?`<div class="shots">${p.shots.map(s=>`<figure><img src="${s[0]}" alt="${esc(s[1])}" loading="lazy"><figcaption>${esc(s[2])}</figcaption></figure>`).join("")}</div>`:""}</details>`).join("");
window.addEventListener("hashchange",()=>{const d=document.getElementById(location.hash.slice(1));if(d&&d.tagName=="DETAILS")d.open=true});
$("#road").innerHTML=ROAD.map(r=>`<li class="${r.s.replace(" ","-")}"><h3>${esc(r.t)} <span class="st">${r.s}</span></h3><p><b>Milestone:</b> ${esc(r.goal)}</p><p><b>Output:</b> ${esc(r.out)}</p><p><b>Complete when:</b> ${esc(r.done)}</p><p><b>Resources:</b> ${esc(r.res)}</p></li>`).join("");
$("#entries").innerHTML=JOURNAL.map(j=>`<article class="card"><h3>${esc(j.title)}</h3><p class="muted"><time datetime="${j.date}">${j.date}</time> · ${esc(j.topic)}</p><p><b>Learned:</b> ${esc(j.learned)}</p><p><b>Challenge:</b> ${esc(j.challenge)}</p><p><b>How I solved it:</b> ${esc(j.how)}</p><p><b>To improve:</b> ${esc(j.better)}</p></article>`).join("");
// Navigation
const nav=$("#nav"),mb=$("#menuBtn");
mb.onclick=()=>{const o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.textContent=o?"Close":"Menu"};
nav.addEventListener("click",e=>{if(e.target.tagName=="A"){nav.classList.remove("open");mb.setAttribute("aria-expanded",false);mb.textContent="Menu"}});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&nav.classList.contains("open")){nav.classList.remove("open");mb.focus()}});
const page=location.pathname.split("/").pop()||"index.html";
nav.querySelectorAll("a").forEach(a=>{if(a.getAttribute("href")==page){a.classList.add("on");a.setAttribute("aria-current","page")}});
const tt=$("#toTop");addEventListener("scroll",()=>tt.hidden=scrollY<500);tt.onclick=()=>scrollTo({top:0});
// Contact form (demo: opens email app, never claims a message was sent)
const EMAIL="tayybashahzad56@gmail.com",f=$("#form");
const rules={n:v=>v.trim()?"":"Enter your name.",m:v=>!v.trim()?"Enter your email address.":/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?"":"Enter a valid email like name@example.com.",s:v=>v.trim()?"":"Enter a subject.",b:v=>v.trim().length<10?"Write a message of at least 10 characters.":""};
function chk(k){const el=$("#"+k),m=rules[k](el.value);$("#e-"+k).textContent=m;el.setAttribute("aria-invalid",!!m);return!m}
Object.keys(rules).forEach(k=>$("#"+k).addEventListener("blur",()=>chk(k)));
const note=$("#formnote"),sub=f.querySelector("button[type=submit]")||document.createElement("button");
note.textContent=FORM_ENDPOINT?"Messages from this form are sent to my email through Formspree. I use your name, email and message only to reply to you.":"Demo mode: this form does not send messages. When you submit, your email app opens with the message filled in. Nothing you type is stored or sent by this site.";
sub.textContent=FORM_ENDPOINT?"Send message":"Open in email app";
const clearErr=()=>Object.keys(rules).forEach(k=>{$("#e-"+k).textContent="";$("#"+k).setAttribute("aria-invalid","false")});
f.addEventListener("submit",async e=>{e.preventDefault();const st=$("#status"),ok=Object.keys(rules).map(chk).every(Boolean);
if(!ok){const bad=[...f.querySelectorAll("[aria-invalid=true]")];st.textContent="Please fix: "+bad.map(x=>document.querySelector(`label[for="${x.id}"]`).textContent).join(", ")+". Your text is kept.";bad[0].scrollIntoView({block:"center"});bad[0].focus();return}
if(f.querySelector("[name=_gotcha]").value)return;
if(!FORM_ENDPOINT){const q=`subject=${encodeURIComponent($("#s").value)}&body=${encodeURIComponent($("#b").value+"\n\nFrom: "+$("#n").value+" ("+$("#m").value+")")}`;
st.textContent="Demo form: nothing was sent from this page. Your email app should open. If it does not, email "+EMAIL+" directly.";location.href=`mailto:${EMAIL}?${q}`;return}
sub.disabled=true;st.textContent="Sending...";
try{const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({name:$("#n").value,email:$("#m").value,subject:$("#s").value,message:$("#b").value})});
if(r.ok){st.textContent="Message sent. Thank you, I will reply by email.";f.reset();clearErr()}
else{const x=await r.json().catch(()=>({}));st.textContent="The message was not sent"+(x.error?" ("+x.error+")":"")+". Your text is kept. You can email "+EMAIL+" instead."}}
catch(err){st.textContent="Network problem: the message was not sent. Your text is kept. You can email "+EMAIL+" instead."}
sub.disabled=false});
// Tabs (Education / Experience)
const tabs=[...document.querySelectorAll("[role=tab]")];
function pick(t){tabs.forEach(x=>{const on=x===t;x.setAttribute("aria-selected",on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute("aria-controls")).hidden=!on});t.focus()}
tabs.forEach((t,i)=>{t.addEventListener("click",()=>pick(t));t.addEventListener("keydown",e=>{if(e.key=="ArrowRight")pick(tabs[(i+1)%tabs.length]);if(e.key=="ArrowLeft")pick(tabs[(i-1+tabs.length)%tabs.length])})});


window.dispatchEvent(new Event("hashchange"));
