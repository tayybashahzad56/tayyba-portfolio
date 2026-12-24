// Motion layer. Everything here is decoration: the site works fully without it, and it is off for reduced-motion users.
(()=>{const rm=matchMedia("(prefers-reduced-motion: reduce)").matches,$$=s=>[...document.querySelectorAll(s)];
// 1. scroll progress bar
const bar=document.createElement("div");bar.id="prog";bar.setAttribute("aria-hidden","true");document.body.append(bar);
const upd=()=>{const h=document.documentElement;bar.style.transform=`scaleX(${scrollY/Math.max(1,h.scrollHeight-innerHeight)})`};addEventListener("scroll",upd,{passive:true});upd();
// 2. floating mascot (the hamster)
const m=document.createElement("img");m.src="assets/img/hamster.png";m.alt="";m.className="mascot";m.setAttribute("aria-hidden","true");document.body.append(m);
// 3. skills deck: fan the cards out in 3D
const dc=$$(".dc");dc.forEach((c,i)=>{c.style.setProperty("--m",i-(dc.length-1)/2);c.style.animationDelay=(i*.35)+"s"});
if(rm)return;
// 4. hero headline letter-by-letter reveal
const h=document.querySelector(".hero h1");if(h){const t=h.textContent;h.setAttribute("aria-label",t);let n=0;h.innerHTML=t.split(" ").map(w=>`<span class="w">${[...w].map(c=>`<span aria-hidden="true" class="ch" style="animation-delay:${.15+(n++)*.05}s">${c}</span>`).join("")}</span>`).join(" ")}
// 5. reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
$$("main h2,.stats li,.note,.card,.case,.road li,.cards.plain li,.photo,.cta,form,.lead,.dc").forEach((el,i)=>{el.classList.add("rv");io.observe(el)});
// 6. count-up numbers in the quick facts
$$(".stats b").forEach(b=>{const v=parseFloat(b.textContent);if(isNaN(v)||!/^[\d.]+$/.test(b.textContent))return;const d=(b.textContent.split(".")[1]||"").length;
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1200);b.textContent=(v*(1-Math.pow(1-p,3))).toFixed(d);if(p<1)requestAnimationFrame(f)})(t0)}}).observe(b)});
// 7. 3D tilt on cards and the photo frame (pointer only)
let cur=null;const reset=()=>{if(cur){cur.style.transform="";cur=null}};
document.addEventListener("mousemove",e=>{const c=e.target.closest&&e.target.closest(".card,.photo");if(c!==cur)reset();if(!c)return;cur=c;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`});
document.addEventListener("mouseleave",reset);
// 8. magnetic buttons
$$(".btn").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.2}px ${(e.clientY-r.top-r.height/2)*.3}px`});b.addEventListener("mouseleave",()=>b.style.translate="")});
})();
