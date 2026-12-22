'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const el=(t,p={},...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c);return e};

/* menyu, mavzu */
const nav=$('#nav'),mb=$('#menu');
mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){mb.click();mb.focus()}});
$('#theme').onclick=()=>{const r=document.documentElement,d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=d?'light':'dark';store.set('ns-theme',r.dataset.theme)};

/* Isloh qilingan yozuv -> amaldagi lotin. Faqat ko'rinish: asl qiymat saqlanadi. */
const map={'ş':'sh','ç':'ch','ö':'oʻ','ğ':'gʻ'}, orig=new Map(); let cur=false;
const toCur=s=>s.replace(/[şçöğŞÇÖĞ]/g,(c,i)=>{const l=c.toLowerCase(),o=map[l];if(c===l)return o;const n=s[i+1]||'';return n&&n!==n.toLowerCase()?o.toUpperCase():o[0].toUpperCase()+o.slice(1)});
function script(root=document.body){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  for(let n;n=w.nextNode();){const p=n.parentElement;if(!p||p.closest('script,style,code,[data-raw],.langs'))continue;
    if(cur){if(/[şçöğ]/i.test(n.data)){orig.set(n,n.data);n.data=toCur(n.data)}}else if(orig.has(n)){n.data=orig.get(n);orig.delete(n)}}
  for(const i of $$('[placeholder]',root)){i.dataset.ph??=i.placeholder;i.placeholder=cur?toCur(i.dataset.ph):i.dataset.ph}
}
const sw=$('#script'); if(sw){cur=sw.checked=store.get('ns-script')==='1';if(cur)script();sw.onchange=()=>{cur=sw.checked;store.set('ns-script',cur?'1':'0');script()}}

/* bosh sahifa: bayt */
const fig=$$('.hikmat figure'); if(fig.length){let i=0;const show=n=>{fig[i].hidden=true;i=n%fig.length;fig[i].hidden=false};show(Math.floor(Date.now()/864e5));$('#another').onclick=()=>show(i+1)}

/* asarlar filtri */
const gf=$('#gf'); if(gf)gf.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',gf).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.grp').forEach(s=>s.hidden=b.dataset.g&&s.dataset.g!==b.dataset.g)};

/* mutolaa */
const read=$('.read'); if(read){let z=+store.get('ns-z')||1;const set=()=>read.style.setProperty('--z',z);set();
  $$('[data-z]').forEach(b=>b.onclick=()=>{z=Math.min(1.7,Math.max(.85,z+.12*b.dataset.z));store.set('ns-z',z);set()});
  read.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const was=b.textContent;
    try{await navigator.clipboard.writeText(cur?toCur(b.dataset.copy):b.dataset.copy);b.textContent=cur?toCur(b.dataset.ok):b.dataset.ok;setTimeout(()=>b.textContent=was,1600)}
    catch{const r=document.createRange();r.selectNodeContents(b.closest('li').firstElementChild);const s=getSelection();s.removeAllRanges();s.addRange(r)}})}

/* 100 jildlik */
const vd=$('#vd'); if(vd){const D=JSON.parse(vd.textContent),vp=$('#vp'),bs=$$('.pick button');
  const pick=(n,focus)=>{bs.forEach((b,i)=>{b.setAttribute('aria-pressed',i===n-1);b.tabIndex=i===n-1?0:-1});if(focus)bs[n-1].focus();
    const j=D.j.find(x=>n>=x.r[0]&&n<=x.r[1]);vp.replaceChildren(el('h2',{textContent:D.vol.replace('%',n)}));
    if(j){vp.append(el('p',{className:'intro'},el('a',{href:vp.dataset.base+j.w+'/'+vp.dataset.tail,textContent:j.t}),` (${j.m})`),el('p',{},el('span',{className:'st ok',textContent:D.pub+', 2025'})));
      if(j.by)vp.append(el('p',{textContent:`${D.by}: ${j.by}`}));vp.append(el('p',{textContent:D.ed}),el('p',{textContent:`${D.ef}: ${D.prep.toLowerCase()}`}))}
    else vp.append(el('p',{},el('span',{className:'st wip',textContent:D.plan})),el('p',{textContent:D.planP}));
    if(cur)script(vp)};
  $('.pick').onclick=e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.v)};
  $('.pick').onkeydown=e=>{const n=+e.target.dataset.v,d={ArrowRight:1,ArrowLeft:-1,PageDown:10,PageUp:-10}[e.key];if(d){e.preventDefault();pick(Math.min(100,Math.max(1,n+d)),true)}};
  pick(1)}

/* Korpus. Uch yozuvni bitta kalitga keltiradi: isloh qilingan, amaldagi lotin, kirill. */
const cyr={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'x',ц:'ts',ч:'ç',ш:'ş',ъ:'',ь:'',э:'e',ю:'yu',я:'ya',ў:'ö',қ:'q',ғ:'ğ',ҳ:'h',ы:'i',щ:'ş'};
const fold=s=>s.toLowerCase().normalize('NFC').replace(/(^|[^а-яёўқғҳ])е/g,'$1ye').replace(/[а-яёўқғҳ]/g,c=>cyr[c]??c).replace(/o['ʻʼ‘’`]/g,'ö').replace(/g['ʻʼ‘’`]/g,'ğ').replace(/sh/g,'ş').replace(/ch/g,'ç').replace(/['ʻʼ‘’`]/g,'');
const cf=$('#cf'); if(cf){const D=JSON.parse($('#cd').textContent),box=$('#cr'),q=$('#cq'),fw=$('#cw'),fm=$('#cm');let data;
  const load=async()=>data??=await(await fetch(box.dataset.src)).json();
  const WORD=/[\p{L}ʼ]+/gu;
  async function run(push){const terms=(fold(q.value).match(/\p{L}+/gu)||[]);
    if(push){try{const u=new URL(location);q.value?u.searchParams.set('q',q.value):u.searchParams.delete('q');history.replaceState(null,'',u)}catch{}}
    if(!terms.length){box.replaceChildren();return}
    let rows;try{rows=await load()}catch{box.replaceChildren(el('p',{textContent:D.none}));return}
    const ok=(w,t)=>fm.value==='e'?w===t:w.startsWith(t);
    const hits=rows.filter(r=>(!fw.value||r.w===fw.value)&&terms.every(t=>r.l.some(l=>(l.match(WORD)||[]).some(w=>ok(fold(w),t)))));
    const all=terms.join(''),wk=Object.entries(D.t).filter(([,v])=>all.length>2&&v.slice(0,2).some(x=>fold(x).replace(/[^\p{L}]/gu,'').includes(all)));
    box.replaceChildren();
    if(wk.length){const d=el('div',{className:'wl'});wk.forEach(([id,v])=>d.append(el('a',{href:box.dataset.base+id+'/'+box.dataset.tail,textContent:v[0]})));box.append(el('p',{className:'hits',textContent:D.wf}),d)}
    if(!hits.length){if(!wk.length)box.append(el('p',{className:'hits',textContent:D.none}))}
    else{box.append(el('p',{className:'hits',textContent:D.found.replace('%',hits.length)}));const ol=el('ol',{className:'kw'});
      for(const r of hits){const bq=el('blockquote',{lang:'chg'});
        for(const l of r.l){const s=el('span');let p=0;for(const m of l.matchAll(WORD))if(terms.some(t=>ok(fold(m[0]),t))){s.append(l.slice(p,m.index),el('mark',{textContent:m[0]}));p=m.index+m[0].length}s.append(l.slice(p));bq.append(s)}
        const v=D.t[r.w];ol.append(el('li',{},bq,el('a',{href:box.dataset.base+r.w+'/'+box.dataset.tail+'#'+r.id,textContent:`${v[0]}. ${D.c.replace('%m',v[2]).replace('%p',r.p)}`})))}
      box.append(ol)}
    if(cur)script(box)}
  cf.onsubmit=e=>{e.preventDefault();run(true)};fw.onchange=fm.onchange=()=>run();
  let tm;q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>run(true),220)};
  $('.freq').onclick=e=>{const b=e.target.closest('button');if(b){q.value=b.dataset.q;fm.value='e';run(true);$('.phead').scrollIntoView({behavior:'smooth'})}};
  let s=new URLSearchParams(location.search).get('q');try{s??=sessionStorage.getItem('ns-q');sessionStorage.removeItem('ns-q')}catch{}
  if(s){q.value=s;run()}}
else $$('form.search').forEach(f=>f.addEventListener('submit',()=>{try{sessionStorage.setItem('ns-q',f.q.value)}catch{}}));

/* kichik ekranda jadval kataklariga ustun nomi */
$$('.stack').forEach(t=>{const h=[...t.rows[0].cells].map(c=>c.textContent);$$('tbody tr',t).forEach(r=>[...r.cells].forEach((c,i)=>{c.dataset.l=h[i];if(!c.children.length||c.childNodes.length>1){const s=el('span');s.append(...c.childNodes);c.append(s)}}))});
