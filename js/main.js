/* Diabetes chart: percent change in length of stay, with 95% confidence intervals */
(() => {
  const d=[['One more diagnosis',8.39,8.05,8.72],['Urgent vs. elective',3.90,2.2,5.7],['Ten more years of age',2.69,2.28,3.11],['One more prior visit',2.59,2.02,3.16],['Emergency vs. elective',-2.83,-4.2,-1.5]];
  const svg=document.getElementById('forest'),narrow=matchMedia('(max-width:560px)');
  function plot(){
    const n=narrow.matches,W=n?340:740,x0=n?14:200,span=n?270:470,row=n?52:42,H=d.length*row+36;
    const X=v=>x0+(v+5)/15*span;let s='';
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    for(const v of [-4,0,4,8])s+=`<line class="${v?'g':'z'}" x1="${X(v)}" x2="${X(v)}" y1="4" y2="${H-32}"/><text class="m" x="${X(v)}" y="${H-10}" text-anchor="middle">${v>0?'+':v<0?'−':''}${Math.abs(v)}%</text>`;
    d.forEach(([name,m,l,h],i)=>{const y=(n?38:26)+i*row;
      s+=`<text class="lab" x="0" y="${n?y-14:y+5}">${name}</text><line x1="${X(l)}" x2="${X(h)}" y1="${y}" y2="${y}" stroke="var(--health)" stroke-width="3" stroke-linecap="round"/><circle cx="${X(m)}" cy="${y}" r="6" fill="var(--health)"/><text class="lab" x="${m<0?X(0)+10:X(h)+12}" y="${y+5}">${m>0?'+':'−'}${Math.abs(m).toFixed(1)}%</text>`});
    svg.innerHTML=s;
  }
  narrow.addEventListener('change',plot);plot();
})();

const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const links=[...document.querySelectorAll('#nav a')],secs=links.map(a=>document.querySelector(a.hash));
const mark=()=>{let c=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.35)c=i});if(innerHeight+scrollY>=root.scrollHeight-4)c=secs.length-1;
  links.forEach((a,i)=>i===c?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
addEventListener('scroll',mark,{passive:true});mark();

/* "a ..." line: types each one out, holds, then erases it. Goes round twice, then rests on the first. */
const ME=['machine learning researcher','data scientist','cognitive scientist','cafe hopper','musician'],me=document.getElementById('iam');
let mi=0,mn=ME[0].length,del=true,seen=0;
function type(){let wait=65;
  if(!document.hidden){
    if(del){mn--;wait=32;if(mn<=0){mn=0;del=false;seen++;mi=seen%ME.length;wait=260}}
    else{mn++;if(mn>=ME[mi].length){del=true;wait=1900}}
    me.textContent=ME[mi].slice(0,mn);
    if(del&&seen>=ME.length*2)return;
  }
  setTimeout(type,wait)}
if(!reduce)setTimeout(type,2200);

const tb=document.getElementById('theme'),setT=t=>{root.dataset.theme=t;tb.textContent=t==='dark'?'Light':'Dark';try{localStorage.setItem('theme',t)}catch(e){}};
tb.onclick=()=>setT(root.dataset.theme==='dark'?'light':'dark');try{const t=localStorage.getItem('theme');if(t)setT(t)}catch(e){}
