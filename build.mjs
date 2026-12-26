// Statik sayt generatori. Bog'liqliklarsiz: `node build.mjs` -> dist/
// SITE=https://... sayt manzili (standart: navoistudies.org). DRAFT=1 sinov nashri: qidiruv tizimlariga yopiq, CNAME'siz.
// PREVIEW=1 bo'lsa havolalar index.html bilan yoziladi (fayl sifatida ochish uchun).
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
import {works,groups} from './content/works.mjs'; import * as C from './content/site.mjs'; import {articles,extra} from './content/articles.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)), out=path.join(root,'dist'), SITE=process.env.SITE||'https://navoistudies.org', DRAFT=!!process.env.DRAFT, PREVIEW=!!process.env.PREVIEW;
// Google Analytics 4 o'lchov raqami (G-...). Bo'sh bo'lsa kod qo'yilmaydi; DRAFT, PREVIEW va boshqa manzilda ham o'chiq.
const GA_ID=process.env.GA_ID??'G-Z9071C0PH3';
if(GA_ID&&!/^G-[A-Z0-9]+$/.test(GA_ID)) throw Error('GA_ID notoʻgʻri: '+GA_ID);
const ga=GA_ID&&!DRAFT&&!PREVIEW&&SITE==='https://navoistudies.org'?`<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}')</script>`:'';
const BASE=new URL(SITE).pathname.replace(/\/$/,'')+'/';
const ex=JSON.parse(fs.readFileSync(path.join(root,'content/excerpts.json'),'utf8'));
const {ui,langs}=C, byId=Object.fromEntries(works.map(w=>[w.id,w])), exBy=Object.groupBy(ex,e=>e.w);
const nas=new Set(fs.readFileSync(path.join(root,'tools/nastaliq.txt'),'utf8'));
for(const w of works) for(const c of w.ar) if(!nas.has(c)) throw Error(`Nastaliq shriftida yoʻq harf: ${c} (${w.id}). README, "Shrift" boʻlimiga qarang.`);
for(const e of ex) if(!byId[e.w]) throw Error('Nomaʼlum asar: '+e.w);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
fs.rmSync(out,{recursive:true,force:true}); fs.cpSync(path.join(root,'static'),out,{recursive:true});
const put=(f,s)=>{const p=path.join(out,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
const ver=[...fs.readFileSync(path.join(root,'static/site.css'),'utf8')+fs.readFileSync(path.join(root,'static/site.js'),'utf8')].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7).toString(36);

// --- korpus so'zlari
const tok=s=>s.toLowerCase().match(/[a-zöğşçıʼ]+(?:-[a-zöğşç]+)*/g)||[];
const words=ex.flatMap(e=>e.l.flatMap(tok)).flatMap(x=>x.split('-'));
const stop=new Set('va ki kim bu ul u bir ham har ila bila birla birlan men sen anga oni ani aning oning ne ermas erur erdi emas gar agar bori uza uzra aro edi yöq bor deb qilib ölub bölub böldi qildi yu vu dam özi öz emdi andin mundin yana neça çun çu to vale hama barça manga sanga ey yo eding menga kim ayladi aylab etti bölsa qilsa bölmiş mening sening din ğa ga ning dur lek garçi uçun nav anda munda bölğay qilğay der dedi ya aylay heç şu kun söz yer'.split(' ').filter(x=>!['söz','yer','kun'].includes(x)));
const freq=Object.entries(words.reduce((m,x)=>(m[x]=(m[x]||0)+1,m),{})).filter(([k])=>k.length>2&&!stop.has(k)).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,30);

// --- 100 jild silueti: markazda peştoq, yonlarda gumbaz va minoralar
const h100=i=>{const x=(i+.5)/100,d=Math.abs(x-.5);let h=30+((i*37)%7);
 if(d<.15) h=52+46*Math.pow(1-Math.pow(d/.15,1.7),.62);
 else if(d<.17) h=66; else if(Math.abs(d-.27)<.07) h=38+34*Math.pow(1-Math.pow(Math.abs(d-.27)/.07,2.1),.55);
 else if(Math.abs(d-.405)<.0101) h=88; return h.toFixed(1)};
const dome=i=>{const d=Math.abs((i+.5)/100-.5);return Math.abs(d-.27)<.07||Math.abs(d-.405)<.0101||d<.15?'dome':''};
const vinfo=n=>C.jild100.find(j=>n>=j.r[0]&&n<=j.r[1]);
const facade=(btn,cap='')=>`<div class="facade${btn?' pick':''}"${btn?'':' aria-hidden="true"'}>${Array.from({length:100},(_,i)=>{const p=vinfo(i+1);return btn?`<button type="button" tabindex="${i?-1:0}" data-v="${i+1}" class="${p?'on':dome(i)}" style="--h:${h100(i)}%" aria-label="${esc(cap.replace('%',i+1))}"></button>`:`<i class="${p?'on':dome(i)}" style="--h:${h100(i)}%"></i>`}).join('')}</div>`;

const paths=[];
langs.forEach((lg,li)=>{
 const T=a=>Array.isArray(a)?a[li]:a, t=(k,v)=>{const s=ui[k][li];return v==null?s:s.replace('%',v)};
 const title=w=>T(w.t), pl=(n,s)=>{const f=s.split('|');return f.length<3?s:f[n%10===1&&n%100!==11?0:n%10>1&&n%10<5&&(n%100<12||n%100>14)?1:2]}, fill=(s,v)=>s.replace(/%([nm])/g,(_,k)=>num(v[k])).replace(/\{([nm]):([^}]*)\}/g,(_,k,f)=>pl(v[k],f)), num=n=>li==1?n.toLocaleString('en'):String(n).replace(/\B(?=(\d{3})+$)/g,' ');
 function page(p,{h,desc,body,cls='',ld,nf}){
  const file=lg.dir+p+(nf?'':'index.html'), depth=(lg.dir+p).split('/').length-1, up=nf?BASE:'../'.repeat(depth)||'./';
  const abs=(d,q)=>{const [a,hash]=q.split('#');return up+d+a+(PREVIEW&&(a===''||a.endsWith('/'))?'index.html':'')+(hash?'#'+hash:'')};
  const L=q=>abs(lg.dir,q), A=q=>up+q;
  const nav=[['volumes/','n_vol'],['works/','n_works'],['corpus/','n_corpus'],['manuscripts/','n_ms'],['life/','n_life'],['articles/','n_art'],['research/','n_res']];
  const cur=q=>p.startsWith(q)?(p===q?' aria-current="page"':' aria-current="true"'):'';
  const T1=p===''&&!nf?`Navoi Studies. ${t('tagline')}`:`${h} · Navoi Studies`;
  const url=SITE+'/'+lg.dir+p;
  const alt=nf?'':langs.map(x=>`<link rel="alternate" hreflang="${x.code}" href="${SITE}/${x.dir}${p}">`).join('')+`<link rel="alternate" hreflang="x-default" href="${SITE}/${p}"><link rel="canonical" href="${url}">`;
  if(!nf) paths.push(url);
  put(file,`<!DOCTYPE html>
<html lang="${lg.code}"><head><meta charset="utf-8"><title>${esc(T1)}</title><meta name="claude:search" content="${esc(desc)}">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#17213A">${nf||DRAFT?'<meta name="robots" content="noindex">':''}
${alt}
<meta property="og:type" content="website"><meta property="og:site_name" content="Navoi Studies"><meta property="og:title" content="${esc(T1)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(`${t('name')}. ${t('triad')}`)}"><meta property="og:locale" content="${['uz_UZ','en_US','ru_RU','tr_TR'][li]}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${A('img/icon.svg')}" type="image/svg+xml"><link rel="icon" href="${A('favicon.ico')}" sizes="32x32"><link rel="apple-touch-icon" href="${A('img/touch.png')}"><link rel="preload" href="${A('fonts/disp-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${A('site.css')}?${ver}"><script>document.documentElement.classList.add('js');try{const m=localStorage.getItem('ns-theme');if(m)document.documentElement.dataset.theme=m}catch{}</script>${ld?`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>`:''}${ga}</head>
<body class="${cls}"><a class="skip" href="#main">${t('skip')}</a>
<p class="beta">${t('beta')}</p>
<header class="top"><a class="logo" href="${L('')}" aria-label="Navoi Studies, ${t('home')}">navoistudies.</a>
<nav id="nav" aria-label="${t('menu')}">${nav.map(([q,k])=>`<a href="${L(q)}"${cur(q)}>${t(k)}</a>`).join('')}</nav>
<div class="tools"><div class="langs" role="group" aria-label="${t('lang')}">${langs.map((x,i)=>`<a href="${abs(x.dir,nf?'':p)}" lang="${x.code}" hreflang="${x.code}" title="${x.name}"${i===li?' aria-current="true"':''}>${x.short}</a>`).join('')}</div>
<button type="button" id="theme" class="ic" aria-label="${t('theme')}" title="${t('theme')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg></button>
<button type="button" id="menu" class="ic" aria-controls="nav" aria-expanded="false" aria-label="${t('menu')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg></button></div></header>
<main id="main">${body({L,A})}</main>
<footer><div class="tiles"></div><div class="wrap foot"><div><a class="logo" href="${L('')}">navoistudies.</a><p>${t('tagline')}</p><p>${t('foot')}</p>${li?'':`<label class="switch"><input type="checkbox" id="script"> <span data-raw>Amaldagi imlo: sh, ch, oʻ, gʻ</span></label>`}</div>
<nav aria-label="Navoi Studies">${[...nav,['about/','n_about']].map(([q,k])=>`<a href="${L(q)}">${t(k)}</a>`).join('')}</nav>
<div><h2>${t('chanH')}</h2>${C.channels.map(([n,u])=>`<a href="${u}" rel="noopener">${n}</a>`).join('')}<a href="https://akrommalik.uz" rel="noopener">akrommalik.uz</a></div></div></footer>
<script src="${A('site.js')}?${ver}" defer></script></body></html>`);
 }
 const head=(h,p,x='')=>`<div class="phead"><div class="wrap"><h1>${h}</h1><p>${p}</p>${x}</div></div><div class="tiles"></div>`;
 const search=(L,id)=>`<form class="search" role="search" action="${L('corpus/')}" method="get"><label class="vh" for="${id}">${t('search')}</label><input id="${id}" name="q" type="search" autocomplete="off" placeholder="${t('searchPh')}"><button>${t('search')}</button></form>`;
 const card=(w,L)=>`<a class="card g-${w.g}" href="${L(`works/${w.id}/`)}" data-g="${w.g}"><span class="lavha" lang="chg" dir="rtl"><span${w.ar.length>13?' class="long"':''}>${w.ar}</span></span><span class="cb"><b>${title(w)}</b>${w.mean?`<span>${T(w.mean)}</span>`:''}<small>${dateOf(w)}</small></span></a>`;
 const dateOf=w=>{if(!w.date)return t('undated');let d=w.date;
  if(w.decade)d=w.id==='mj'?['XV asr oxiri','late 15th century','конец XV в.','XV. yy. sonu'][li]:['1490-yillar','1490s','1490-е годы','1490’lar'][li];
  else if(w.approx)d=['taxminan %','c. %','около %','yaklaşık %'][li].replace('%',d);else if(w.after)d=['%-yildan keyin','after %','после %','% sonrası'][li].replace('%',d);return d};
 const cite=e=>{const w=byId[e.w];return `${li==2?'Навои':'Navoiy'}. ${title(w)}. ${['MAT','MAT','MAT','MAT'][li]}, ${['%-tom','vol. %','т. %','c. %'][li].replace('%',w.mat)}, ${li?t('page')+' '+e.p:e.p+'-'+t('page')}`};
 const verse=e=>e.l.map((x,i)=>`<span>${esc(x)}</span>`).join('');
 const size=w=>w.size?Object.entries(w.size).map(([k,n])=>`${num(n)} ${pl(n,T(C.units[k]))}`).join(', ')+(w.sizeNote?` (${T(w.sizeNote)})`:''):null;
 const rWorks=[...works.filter(w=>w.r808),{id:null,g:'lyric',r808:[4,5],t:['Xutbai devon','Khutba-yi divan','Хутба-йи диван','Hutbe-i Dîvân']}].sort((a,b)=>a.r808[0]-b.r808[0]);
 const strip=L=>`<div class="strip" role="img" aria-label="${esc(t('r808H'))}">${rWorks.map(w=>`<i class="g-${w.g}" style="flex-grow:${w.r808[1]-w.r808[0]+1}" title="${esc(title(w))}, ${w.r808.join('–')}">${w.r808[1]-w.r808[0]>44?`<span>${title(w)}</span>`:''}</i>`).join('')}</div>`;
 const legend=`<ul class="legend">${Object.entries(groups).map(([k,v])=>`<li><i class="g-${k}"></i>${T(v)}</li>`).join('')}</ul>`;

 const acard=(a,L,h='h2')=>`<a class="acard" href="${L(`articles/${a.id}/`)}"><small>${a.y}</small><${h}>${T(a.t)}</${h}><p>${T(a.d)}</p></a>`;

 const sum=s=>s.length<=160?s:s.slice(0,157).replace(/[\s,;:.(«“]+\S*$/,'')+'…';

 // ---- Bosh sahifa
 const picks=['fs-q068','bb-q002','si-q018','lm-q018','fs-q058','si-q041','ha-q016'].map(i=>ex.find(e=>e.id===i));
 page('',{h:'Navoi Studies',desc:`${t('tagline')}. ${t('heroP')}`,cls:'home',ld:{'@context':'https://schema.org','@type':'WebSite',name:'Navoi Studies',url:SITE+'/'+lg.dir,inLanguage:lg.code,description:t('tagline'),about:{'@type':'Person',name:t('name'),birthDate:'1441-02-09',deathDate:'1501-01-03'}},
 body:({L})=>`<section class="hero"><div class="wrap hgrid"><div><h1>${t('name').replace(/ (\S+)$/,' <em>$1</em>')}</h1><p class="lead">${t("triad")}</p><p class="heroP">${t("heroP")}</p>${search(L,'hq')}<dl class="stats">${[[works.length,'s_w'],[100,'s_v'],[ex.length,'s_e'],[C.kull.length,'s_k']].map(([n,k])=>`<div><dt>${n}</dt><dd>${pl(n,t(k))}</dd></div>`).join('')}</dl></div><p class="shamsa" lang="chg" dir="rtl"><span><span>علی‌شیر</span> <span>نوایی</span></span></p></div>
 <a class="shelf" href="${L('volumes/')}">${facade()}<span class="wrap cap">${t('shelfCap')}</span></a></section><div class="tiles"></div>
 <section class="hikmat"><div class="wrap"><h2 class="vh">${t('verseH')}</h2>${picks.map((e,i)=>`<figure${i?' hidden':''}><blockquote lang="chg">${verse(e)}</blockquote><figcaption><a href="${L(`works/${e.w}/#${e.id}`)}">${cite(e)}</a></figcaption></figure>`).join('')}<button type="button" class="btn" id="another">${t('another')}</button></div></section>
 <section class="wrap sec"><div class="sh"><h2>${t('worldH')}</h2><p>${t('worldP')}</p></div><div class="cards six">${['fs','gs','lt','ml','ha','mq'].map(i=>card(byId[i],L)).join('')}</div><p><a class="more" href="${L('works/')}">${t('allWorks')} (${works.length})</a></p></section>
 <section class="dark"><div class="wrap sec"><div class="sh"><h2>${t('msH')}</h2><p>${t('msP')}</p></div>${strip(L)}${legend}<p><a class="more" href="${L('manuscripts/')}">${t('msMore')}</a></p></div></section>
 <section class="wrap sec"><div class="sh"><h2>${t('artH')}</h2><p>${t('artP')}</p></div><div class="arts">${['hidden-book','khamsa','ikhlasiya'].map(i=>acard(articles.find(a=>a.id===i),L,'h3')).join('')}</div><p><a class="more" href="${L('articles/')}">${t('artAll')} (${articles.length})</a></p></section>
 <section class="warm"><div class="wrap sec two"><div class="box"><h2>${t('lifeH')}</h2><ol class="mini">${C.life.filter(x=>x[5]).map(x=>`<li><b>${x[0]}</b><span>${T(x[2])}</span></li>`).join('')}</ol><p><a class="more" href="${L('life/')}">${t('lifeMore')}</a></p></div>
 <div class="box"><h2>${t('edsH')}</h2><ol class="mini">${C.eds.map(([y,n,a])=>`<li><b>${y}</b><span>${T(a)}${n===100?'':', '+['% jild','% volumes','% т.','% cilt'][li].replace('%',n)}</span></li>`).join('')}</ol><p><a class="more" href="${L('research/')}">${t('resMore')}</a></p></div></div></section>`});

 // ---- Asarlar
 page('works/',{h:t('n_works'),desc:fill(t('worksP'),{n:works.length}),body:({L})=>head(t('n_works'),fill(t('worksP'),{n:works.length}),`<div class="chips" id="gf" role="group" aria-label="${t('genre')}"><button type="button" aria-pressed="true" data-g="">${t('all')}</button>${Object.entries(groups).map(([k,v])=>`<button type="button" aria-pressed="false" data-g="${k}">${T(v)}</button>`).join('')}</div>`)+`<div class="wrap sec">${Object.entries(groups).map(([k,v])=>`<section class="grp" data-g="${k}"><h2>${T(v)}</h2><div class="cards">${works.filter(w=>w.g===k).map(w=>card(w,L)).join('')}</div></section>`).join('')}</div>`});
 works.forEach((w,i)=>{const es=exBy[w.id]||[],pv=works[i-1],nx=works[i+1];
  const rows=[[t('date'),dateOf(w)],[t('basis'),T(C.basis[w.basis])],w.mean&&[t('meaning'),T(w.mean)],[t('genre'),T(groups[w.g])],size(w)&&[t('extent'),size(w)],w.mat&&[t('ed'),t('edv',w.mat)],w.r808&&[t('inR'),t('leaves',w.r808.join('–'))],w.jild&&[t('in100'),t('vols',w.jild.join('–'))],[t('status'),`<span class="st wip">${t('prep')}</span>`],[t('idl'),`<code>navoistudies.org/works/${w.id}/</code>`]].filter(Boolean);
  page(`works/${w.id}/`,{h:title(w),desc:T(w.desc),ld:{'@context':'https://schema.org','@type':'Book',name:title(w),alternateName:[...new Set([...w.t,w.ar])],author:{'@type':'Person',name:'Alisher Navoi'},inLanguage:['df','sz','fa','mf'].includes(w.id)?'fa':'chg',description:T(w.desc),url:`${SITE}/${lg.dir}works/${w.id}/`},
  body:({L})=>`<article><div class="whead g-${w.g}"><div class="wrap"><nav class="crumb" aria-label="${t('n_works')}"><a href="${L('works/')}">${t('n_works')}</a><span>${T(groups[w.g])}</span></nav><p class="nast" lang="chg" dir="rtl">${w.ar}</p><h1>${title(w)}</h1></div></div><div class="tiles"></div>
  <div class="wrap wgrid"><aside><h2>${t('passport')}</h2><dl>${rows.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></aside>
  <div class="read"><p class="intro">${T(w.desc)}</p><p class="note">${t('prepP')}</p>
  ${es.length?`<div class="rh"><h2>${t('excerpts')}</h2><div class="az"><button type="button" class="ic" data-z="-1" aria-label="A− ${t('smaller')}">A−</button><button type="button" class="ic" data-z="1" aria-label="A+ ${t('bigger')}">A+</button></div></div>${li?`<p>${t('origNote')}</p>`:''}<ol class="exs${es.every(e=>e.l.every(x=>x.length<=38))?' duo':''}">${es.map(e=>`<li id="${e.id}"><blockquote lang="chg">${verse(e)}</blockquote><p class="src"><span>${cite(e)}</span></p><p class="act"><button type="button" data-copy="${esc(`“${e.l.join(' / ')}” — ${cite(e)}. ${SITE}/${lg.dir}works/${w.id}/#${e.id}`)}" data-ok="${t('copied')}">${t('copy')}</button><a href="#${e.id}">${t('link')}</a></p></li>`).join('')}</ol>`:`<h2>${t('excerpts')}</h2><p>${t('noExc')}</p>`}
  ${C.studies.some(x=>x[0]===w.id)?`<h2>${t('studH')}</h2><ul class="mini">${C.studies.filter(x=>x[0]===w.id).map(([i,y,a,n,d,u])=>`<li><b>${y}</b><span><a href="${u}">${T(n)}</a><br>${T(a)}. ${T(d)}</span></li>`).join('')}</ul>`:''}
  <nav class="pn">${pv?`<a href="${L(`works/${pv.id}/`)}"><small>${t('prev')}</small>${title(pv)}</a>`:'<span></span>'}${nx?`<a href="${L(`works/${nx.id}/`)}"><small>${t('next')}</small>${title(nx)}</a>`:''}</nav></div></div></article>`});
 });

 // ---- 100 jildlik
 const vj={vol:t('vol'),pub:t('pub'),plan:t('plan'),planP:t('planP'),by:t('prepBy'),ed:t('editor'),ef:t('eform'),prep:t('prep'),j:C.jild100.map(j=>({r:j.r,w:j.w,t:title(byId[j.w]),m:T(byId[j.w].mean),by:j.by}))};
 page('volumes/',{h:t('volH'),desc:t('volP'),body:({L})=>`<div class="hero vh1"><div class="wrap"><h1>${t('volH')}</h1><p>${t('volP')}</p></div>${facade(true,t('vol'))}</div><div class="tiles"></div>
 <div class="wrap sec two"><section class="box" id="vp" aria-live="polite" data-base="${L('works/')}" data-tail="${PREVIEW?'index.html':''}"><noscript><p>${t('nojs')}</p></noscript></section><section class="box"><h2>${t('legal')}</h2><p>${t('legalP')}</p><p><a href="https://lex.uz/uz/acts/-7369484">${t('legalLink')}</a></p></section></div>
 <div class="wrap sec"><div class="scroll"><table class="stack"><thead><tr><th>${t('n_vol')}</th><th>${t('n_works')}</th><th>${t('prepBy')}</th><th>${t('status')}</th></tr></thead><tbody>${C.jild100.map(j=>`<tr><td>${j.r.join('–')}</td><td><a href="${L(`works/${j.w}/`)}">${title(byId[j.w])}</a></td><td>${j.by||'—'}</td><td><span class="st ok">${t('pub')}, 2025</span></td></tr>`).join('')}<tr><td>16–100</td><td>—</td><td>—</td><td><span class="st wip">${t('plan')}</span></td></tr></tbody></table></div></div><script type="application/json" id="vd">${JSON.stringify(vj)}</script>`});

 // ---- Korpus
 const cj={found:t('found'),none:t('none'),err:t('err'),wf:t('worksFound'),t:Object.fromEntries(works.map(w=>[w.id,[title(w),w.t[0],w.mat]])),c:['MAT, %m-tom, %p-bet','MAT, vol. %m, p. %p','MAT, т. %m, с. %p','MAT, c. %m, s. %p'][li]};
 const mx=freq[0][1];
 page('corpus/',{h:t('corpH'),desc:fill(t('corpP'),{n:ex.length,m:words.length}),body:({L,A})=>head(t('corpH'),fill(t('corpP'),{n:ex.length,m:words.length}),`<form class="search big" id="cf" role="search"><label class="vh" for="cq">${t('search')}</label><input id="cq" name="q" type="search" autocomplete="off" placeholder="${t('corpPh')}"><button>${t('search')}</button>
 <div class="opts"><label class="vh" for="cw">${t('n_works')}</label><select id="cw"><option value="">${t('allw')}</option>${works.filter(w=>exBy[w.id]).map(w=>`<option value="${w.id}">${title(w)} (${exBy[w.id].length})</option>`).join('')}</select><label class="vh" for="cm">${t('modeP')}</label><select id="cm"><option value="p">${t('modeP')}</option><option value="e">${t('modeE')}</option></select></div></form>`)+
 `<div class="wrap sec"><div id="cr" aria-live="polite" data-src="${A('data/excerpts.json')}" data-base="${L('works/')}" data-tail="${PREVIEW?'index.html':''}"><noscript><p class="note">${t('nojs')}</p></noscript></div><section><h2>${t('freqH')}</h2><p>${t('freqP')}</p><div class="freq">${freq.map(([k,n])=>`<button type="button" data-q="${k}"><span lang="chg">${k}</span><i style="width:${(n/mx*100).toFixed(1)}%"></i><b>${n}</b></button>`).join('')}</div></section>
 <section><h2>${t('dl')}</h2><p>${t('corpMeth')}</p><p class="dl"><a href="${A('data/excerpts.tei.xml')}" download>TEI XML</a><a href="${A('data/excerpts.csv')}" download>CSV</a><a href="${A('data/excerpts.json')}" download>JSON</a></p></section></div><script type="application/json" id="cd">${JSON.stringify(cj)}</script>`});

 // ---- Qo'lyozmalar
 const fm=C.fonds[0][1];
 page('manuscripts/',{h:t('n_ms'),desc:t('msPageP'),body:({L})=>head(t('n_ms'),t('msPageP'))+`<section class="dark"><div class="wrap sec"><div class="sh"><h2>${t('r808H')}</h2><p>${t('r808P')}</p></div>${strip(L)}${legend}<ol class="fol">${rWorks.map(w=>`<li><i class="g-${w.g}"></i>${w.id?`<a href="${L(`works/${w.id}/`)}">${title(w)}</a>`:`<span>${title(w)}</span>`}<b>${w.r808.join('–')}</b></li>`).join('')}</ol><p class="fine">${t('r808S')}</p></div></section>
 <section class="wrap sec"><h2>${t('kulH')}</h2><div class="scroll"><table class="stack"><thead><tr>${['k1','k2','k3','k4','k5'].map(k=>`<th>${t(k)}</th>`).join('')}</tr></thead><tbody>${C.kull.map(([a,b,c,d,e,f,g])=>`<tr><td><span><b>${a}</b> <span class="lib">${T(b)}</span></span></td><td>${c?c+(d?', '+T(d):''):t('unk')}</td><td>${e?T(e):t('unk')}</td><td>${f}</td><td>${g}</td></tr>`).join('')}</tbody></table></div></section>
 <section class="wrap sec"><div class="sh"><h2>${t('fondH')}</h2><p>${t('fondP')}</p></div><div class="bars">${C.fonds.map(([a,n,s])=>`<div><span>${T(a)}<small>${s==='—'?'':s}</small></span><i style="width:${(n/fm*100).toFixed(1)}%"></i><b>${n}</b></div>`).join('')}</div></section>`});

 // ---- Hayoti
 const y0=1464,y1=1502,X=y=>((y-y0)/(y1-y0)*100).toFixed(2), dated=works.filter(w=>w.range).sort((a,b)=>a.range[0]-b.range[0]||a.range[1]-b.range[1]);
 page('life/',{h:t('n_life'),desc:t('lifeP'),body:({L})=>head(t('n_life'),t('lifeP'))+`<section class="wrap sec"><ol class="tl">${C.life.map(x=>`<li${x[5]?' class="key"':''}><b>${x[0]}</b><div><h2>${T(x[2])}</h2><p>${T(x[3])}</p><small>${x[4]}</small></div></li>`).join('')}</ol></section>
 <section class="dark"><div class="wrap sec"><div class="sh"><h2>${t('chronH')}</h2><p>${t('chronP')}</p></div>${legend}<div class="chron"><div class="axis" aria-hidden="true">${[1465,1470,1475,1480,1485,1490,1495,1500].map(y=>`<span style="left:${X(y)}%">${y}</span>`).join('')}</div>${dated.map(w=>`<a href="${L(`works/${w.id}/`)}"><span>${title(w)}</span><em><i class="g-${w.g}${'ak'.includes(w.basis)?'':' est'}" style="left:${X(w.range[0])}%;width:${(X(w.range[1]+1)-X(w.range[0])).toFixed(2)}%"></i></em><b>${dateOf(w)}</b></a>`).join('')}</div></div></section>`});

 // ---- Maqolalar
 page('articles/',{h:t('n_art'),desc:t('artP'),body:({L})=>head(t('n_art'),t('artP'))+`<div class="wrap sec"><div class="arts">${articles.map(a=>acard(a,L)).join('')}</div></div>`});
 articles.forEach((a,i)=>{const pv=articles[i-1],nx=articles[i+1];
  page(`articles/${a.id}/`,{h:T(a.t),desc:sum(`${T(a.d)} ${a.b[li][0]}`),ld:{'@context':'https://schema.org','@type':'Article',headline:T(a.t),description:T(a.d),inLanguage:lg.code,about:{'@type':'Person',name:t('name')},image:SITE+'/img/og.jpg',publisher:{'@type':'Organization',name:'Navoi Studies',url:SITE+'/'},url:`${SITE}/${lg.dir}articles/${a.id}/`},
  body:({L})=>`<article>${head(T(a.t),T(a.d))}<div class="wrap wgrid"><aside><h2>${t('artS')}</h2><dl><div><dt>${t('year')}</dt><dd>${a.y}</dd></div></dl><ul class="asrc">${a.w.map(w=>`<li><a href="${L(`works/${w}/`)}">${title(byId[w])}</a></li>`).join('')}${a.x.map(k=>`<li>${T(extra[k])}</li>`).join('')}</ul></aside>
  <div class="read art">${a.b[li].map(x=>`<p>${esc(x)}</p>`).join('')}
  <nav class="pn" aria-label="${t('n_art')}">${pv?`<a href="${L(`articles/${pv.id}/`)}"><small>${t('aPrev')}</small>${T(pv.t)}</a>`:'<span></span>'}${nx?`<a href="${L(`articles/${nx.id}/`)}"><small>${t('aNext')}</small>${T(nx.t)}</a>`:''}</nav><div><a class="more" href="${L('articles/')}">${t('artAll')}</a></div></div></div></article>`});
 });

 // ---- Tadqiqotlar
 page('research/',{h:t('n_res'),desc:t('resPageP'),body:()=>head(t('n_res'),t('resPageP'))+`<section class="dark"><div class="wrap sec"><h2>${t('edsH')}</h2><div class="eds">${C.eds.map(([y,n,a,b])=>`<div><b>${n}</b><div><h3>${T(a)}</h3><p>${y}. ${T(b)}</p></div></div>`).join('')}</div></div></section>
 <section class="wrap sec"><div class="sh"><h2>${t('genH')}</h2><p>${t('genP')}</p></div><div class="gens">${C.gens.map(([y,a,b])=>`<div><h3>${T(a)}</h3><b>${y}</b><p>${b.split(', ').join('<br>')}</p></div>`).join('')}</div></section>
 <section class="wrap sec"><h2>${t('studH')}</h2><ul class="mini">${C.studies.map(([i,y,a,n,d,u])=>`<li><b>${y}</b><span><a href="${u}">${T(n)}</a><br>${T(a)}. ${T(d)}</span></li>`).join('')}</ul></section>
 <section class="wrap sec nt"><h2>${t('catH')}</h2><ul class="cats">${C.cats.map(([y,a,b])=>`<li><b>${y}</b><span>${T(a)}</span><small>${T(b)}</small></li>`).join('')}</ul></section>`});

 // ---- Loyiha
 page('about/',{h:t('n_about'),desc:t('aboutP'),body:()=>head(t('n_about'),t('aboutP'))+`<section class="wrap sec"><h2>${t('prinH')}</h2><div class="prin">${C.principles.map(x=>`<div><h3>${T(x[0])}</h3><p>${T(x[1])}</p></div>`).join('')}</div></section>
 <section class="dark"><div class="wrap sec"><h2>${t('procH')}</h2><ol class="steps">${C.steps.map(x=>`<li><h3>${T(x[0])}</h3><p>${T(x[1])}</p></li>`).join('')}</ol></div></section>
 <section class="wrap sec two"><div><h2>${t('stageH')}</h2><ul class="stage">${C.stage.map(([s,x])=>`<li><span class="st ${s}">${s==='ok'?['Tayyor','Ready','Готово','Hazır'][li]:t('prep')}</span>${T(x)}</li>`).join('')}</ul></div><div><h2>${t('legal')}</h2><p>${t('legalP')}</p><p><a href="https://lex.uz/uz/acts/-7369484">${t('legalLink')}</a></p><h2>${t('stH')}</h2><p class="dl">${C.standards.map(([n,u])=>`<a href="${u}">${n}</a>`).join('')}</p></div></section>
 <section class="wrap sec"><h2>${t('srcH')}</h2><ol class="srcs">${C.sources.map(s=>`<li>${s}</li>`).join('')}</ol></section>`});
 if(!li) page('404.html',{h:t('nf'),desc:t('nfP'),nf:1,body:({L})=>head(t('nf'),t('nfP'),`<p><a class="btn" href="${L('')}">${t('home')}</a></p>`)+`<div class="wrap sec"><ul class="mini">${langs.slice(1).map((x,i)=>`<li lang="${x.code}"><b>${x.short}</b><span>${ui.nf[i+1]}. <a href="${L(x.dir)}">${ui.home[i+1]}</a></span></li>`).join('')}</ul></div>`});
});

// --- ochiq ma'lumot
put('data/excerpts.json','[\n'+ex.map(e=>JSON.stringify(e)).join(',\n')+'\n]');
const q=s=>`"${String(s).replace(/"/g,'""')}"`;
put('data/excerpts.csv','\ufeff'+['id,work,title,text,edition,volume,page'].concat(ex.map(e=>[e.id,e.w,byId[e.w].t[0],e.l.join(' / '),'Mukammal asarlar töplami',byId[e.w].mat,e.p].map(q).join(','))).join('\r\n'));
put('data/excerpts.tei.xml',`<?xml version="1.0" encoding="UTF-8"?>
<TEI xmlns="http://www.tei-c.org/ns/1.0"><teiHeader><fileDesc><titleStmt><title>Alişer Navoiy asarlaridan parçalar</title><author>Alişer Navoiy</author></titleStmt><publicationStmt><publisher>Navoi Studies</publisher><pubPlace>${SITE}</pubPlace></publicationStmt><sourceDesc><bibl>Navoiy, Alişer. Mukammal asarlar töplami, 20 tomlik. Toşkent: Fan, 1987–2003.</bibl></sourceDesc></fileDesc></teiHeader><text xml:lang="chg-Latn"><body>
${Object.entries(exBy).map(([k,v])=>`<div type="work" xml:id="${k}"><head>${esc(byId[k].t[0])}</head>\n${v.map(e=>`<lg type="excerpt" xml:id="${e.id}">${e.l.map(l=>`<l>${esc(l)}</l>`).join('')}<bibl>MAT ${byId[k].mat}, <biblScope unit="page">${e.p}</biblScope></bibl></lg>`).join('\n')}</div>`).join('\n')}
</body></text></TEI>`);
put('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(u=>`<url><loc>${u}</loc></url>`).join('')}</urlset>`);
put('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`); if(!DRAFT)put('CNAME','navoistudies.org\n'); put('.nojekyll','');
console.log(paths.length,'sahifa,',ex.length,'parça,',words.length,'söz');
