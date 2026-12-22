// Bezaklar: shamsa (qo'lyozma medalyoni), kitob muqovasi (turunj va lachaklar), koshin.
// Ishga tushirish: node tools/ornament.mjs  -> static/img/{shamsa,cover,tile,girih,icon}.svg
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const out=path.join(path.dirname(fileURLToPath(import.meta.url)),'../static/img');
const f=n=>+n.toFixed(1), P=(r,a)=>[f(r*Math.sin(a)),f(-r*Math.cos(a))], TAU=Math.PI*2, S=(n,fn)=>Array.from({length:n},(_,i)=>fn(i*TAU/n,i)).join('');
const save=(n,s)=>fs.writeFileSync(path.join(out,n),s);
// uchli gulbarg: a0..a1 burchak, r0 asos, r1 uch
const lobe=(a0,a1,r0,r1)=>{const m=(a0+a1)/2,w=a1-a0,d=r1-r0;return `C${P(r0+.62*d,a0-.02*w)} ${P(r0+.66*d,m-.2*w)} ${P(r1,m)}C${P(r0+.66*d,m+.2*w)} ${P(r0+.62*d,a1+.02*w)} ${P(r0,a1)}`};
const rosette=(n,r0,r1,off=0)=>{let s='M'+P(r0,off);for(let i=0;i<n;i++)s+=lobe(off+i*TAU/n,off+(i+1)*TAU/n,r0,r1);return s+'Z'};
// islimiy barg: uchi tashqariga
const leaf=(a,r0,r1,w)=>{const d=r1-r0;return `M${P(r0,a)}C${P(r0+.25*d,a-w)} ${P(r0+.7*d,a-w*.7)} ${P(r1,a)}C${P(r0+.7*d,a+w*.7)} ${P(r0+.25*d,a+w)} ${P(r0,a)}Z`};
const curl=(a,r,k,s)=>`M${P(r,a)}C${P(r+10*s,a+k*.05)} ${P(r+30*s,a+k*.1)} ${P(r+22*s,a+k*.145)}C${P(r+14*s,a+k*.16)} ${P(r+8*s,a+k*.125)} ${P(r+15*s,a+k*.11)}`;
const gold=`<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6E3A6"/><stop offset=".45" stop-color="#D9B65E"/><stop offset="1" stop-color="#A67C2E"/></linearGradient>`;

{ // --- shamsa
 const spiral=(a)=>{const c=P(196,a),pts=[];for(let i=0;i<=26;i++){const t=i/26,r=50*(1-t)+7,b=a+Math.PI+t*TAU*1.45;pts.push([f(c[0]+r*Math.sin(b)),f(c[1]-r*Math.cos(b))])}
  let s='M'+pts[0];for(let i=1;i<pts.length-1;i+=2)s+=`Q${pts[i]} ${pts[i+1]}`;
  const lv=[3,7,11,15,19].map(i=>{const p=pts[i],q=pts[i+1],an=Math.atan2(q[1]-p[1],q[0]-p[0])*57.3;return `<path d="M0 0C5-9 14-10 19-3 13 1 6 3 0 0Z" transform="translate(${p}) rotate(${f(an-38)})"/>`}).join('');
  return `<path d="${s}" fill="none" stroke="#D9B65E" stroke-width="2.2"/><g fill="#D9B65E">${lv}</g>${S(6,b=>`<circle cx="${f(c[0]+6*Math.sin(b))}" cy="${f(c[1]-6*Math.cos(b))}" r="3.6" fill="#E9A0A0"/>`)}<circle cx="${c[0]}" cy="${c[1]}" r="3" fill="#F6E3A6"/>`};
 save('shamsa.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-500 -500 1000 1000"><defs>${gold}<radialGradient id="l"><stop offset=".55" stop-color="#123066"/><stop offset="1" stop-color="#2A62B8"/></radialGradient><radialGradient id="t"><stop offset=".6" stop-color="#0F6A70"/><stop offset="1" stop-color="#35B0AE"/></radialGradient><radialGradient id="n"><stop offset="0" stop-color="#1B2C57"/><stop offset="1" stop-color="#101A36"/></radialGradient><radialGradient id="c"><stop offset=".6" stop-color="#7A1F33"/><stop offset="1" stop-color="#B5405A"/></radialGradient></defs>
${S(64,(a,i)=>{const L=i%2?452:490;return `<path d="M${P(405,a)}L${P(L-14,a)}" stroke="#D9B65E" stroke-width="${i%2?1.6:2.4}"/><path d="${leaf(a,L-26,L+4,.012)}" fill="#E9CB7E"/>${i%4===0?`<circle cx="${P(434,a)[0]}" cy="${P(434,a)[1]}" r="6" fill="#35B0AE" stroke="#F6E3A6" stroke-width="1.6"/>`:''}`})}
<path d="${rosette(32,372,424)}" fill="url(#l)" stroke="url(#g)" stroke-width="4"/>
${S(32,a=>`<path d="${leaf(a+TAU/64,378,411,.032)}" fill="url(#g)"/>`)}
<path d="${rosette(16,316,396,TAU/32)}" fill="url(#t)" stroke="url(#g)" stroke-width="5"/>
${S(16,a=>`<path d="${leaf(a,326,380,.052)}" fill="#F6E9C4"/><path d="${leaf(a,334,366,.026)}" fill="#7A1F33"/><g fill="none" stroke="#F6E3A6" stroke-width="2.6" stroke-linecap="round"><path d="${curl(a+.02,324,1,1)}"/><path d="${curl(a-.02,324,-1,1)}"/></g>`)}
<path d="${rosette(16,300,344)}" fill="url(#c)" stroke="url(#g)" stroke-width="4"/>
${S(16,a=>`<path d="${leaf(a+TAU/32,303,335,.045)}" fill="url(#g)"/>`)}
<circle r="302" fill="#101A36" stroke="url(#g)" stroke-width="7"/><circle r="286" fill="none" stroke="#2A62B8" stroke-width="16"/>
${S(48,(a,i)=>`<circle cx="${P(286,a)[0]}" cy="${P(286,a)[1]}" r="${i%2?3.2:5.2}" fill="${i%2?'#7FD3CF':'#F6E3A6'}"/>`)}
<circle r="273" fill="url(#n)" stroke="url(#g)" stroke-width="5"/><g opacity=".42">${S(10,a=>spiral(a))}</g>
<circle r="140" fill="none"/></svg>`);
}
{ // --- muqova: 300x410
 const sc=(d,kx,ky)=>d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(_,x,y)=>`${f(x*kx)},${f(y*ky)}`);
 const T=sc(rosette(16,92,108,TAU/32),1.06,1.2),T2=sc(rosette(16,84,97,TAU/32),1.06,1.2);
 // lachak: chorak rozetka burchakda
 const corner=(x,y,sx,sy)=>`<g transform="translate(${x} ${y}) scale(${sx} ${sy})"><path d="M0 0H92C84 6 80 14 78 22 66 20 60 28 60 38 48 36 40 42 38 60 28 60 20 66 22 78 14 80 6 84 0 92Z" fill="#000" fill-opacity=".2" stroke="url(#g)" stroke-width="1.8"/><path d="M8 8C30 10 44 14 62 10M8 8C10 30 14 44 10 62M8 8C22 22 30 26 40 28M22 13C30 20 32 28 24 30 18 30 18 24 22 24M13 22C20 30 28 32 30 24" fill="none" stroke="#E9CB7E" stroke-width="1.7" stroke-linecap="round"/><circle cx="46" cy="16" r="2.6" fill="#E9CB7E"/><circle cx="16" cy="46" r="2.6" fill="#E9CB7E"/><circle cx="40" cy="30" r="3" fill="#F6E3A6"/></g>`;
 const pend=k=>`<g transform="translate(150 205) scale(1 ${k})"><path d="M0 131C-13 141-15 151 0 170 15 151 13 141 0 131Z" fill="#000" fill-opacity=".22" stroke="url(#g)" stroke-width="1.8"/><path d="M0 139C-5 146-5 152 0 160 5 152 5 146 0 139Z" fill="#E9CB7E"/></g>`;
 save('cover.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 410" preserveAspectRatio="none"><defs>${gold}<linearGradient id="s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".5" stop-color="#fff" stop-opacity=".04"/><stop offset=".9" stop-color="#000" stop-opacity=".1"/><stop offset=".935" stop-color="#000" stop-opacity=".42"/><stop offset=".95" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient><radialGradient id="h" cx=".3" cy=".18" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient></defs>
<rect width="300" height="410" fill="url(#h)"/><g transform="translate(-6 0)"><g transform="translate(150 205) scale(.94 .96) translate(-150 -205)"><rect x="9" y="9" width="282" height="392" fill="none" stroke="url(#g)" stroke-width="3"/><rect x="15" y="15" width="270" height="380" fill="none" stroke="#E9CB7E" stroke-width="1"/>
${corner(17,17,1,1)}${corner(283,17,-1,1)}${corner(17,393,1,-1)}${corner(283,393,-1,-1)}${pend(1)}${pend(-1)}
<g transform="translate(150 205)"><path d="${T}" fill="#000" fill-opacity=".26" stroke="url(#g)" stroke-width="2.6"/><path d="${T2}" fill="none" stroke="#E9CB7E" stroke-width="1"/></g></g></g><rect width="300" height="410" fill="url(#s)"/></svg>`);
}
{ // --- koshin: yulduz va xoch
 const star="M80 40L68.28 51.72V68.28H51.72L40 80 28.28 68.28H11.72V51.72L0 40 11.72 28.28V11.72H28.28L40 0 51.72 11.72H68.28V28.28Z";
 const in8=k=>`M${Array.from({length:16},(_,i)=>{const [x,y]=P(i%2?k*.72:k,i*TAU/16);return `${f(40+x)} ${f(40+y)}`}).join('L')}Z`;
 save('tile.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" fill="#1C4A96"/><g fill="#E9CB7E"><circle r="5"/><circle cx="80" r="5"/><circle cy="80" r="5"/><circle cx="80" cy="80" r="5"/></g><path d="${star}" fill="#1E9294" stroke="#F1DCA0" stroke-width="2.4"/><path d="${in8(26)}" fill="#F8F1DC"/><path d="${in8(19)}" fill="#14264F"/><path d="${in8(9)}" fill="#D9B65E"/></svg>`);
 save('girih.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><g fill="none" stroke="#D9B65E" stroke-opacity=".55" stroke-width=".9"><path d="${star}"/><path d="${in8(17)}"/><path d="M68.28 51.72L55.7 46.5M51.72 68.28L46.5 55.7M28.28 68.28L33.5 55.7M11.72 51.72L24.3 46.5M11.72 28.28L24.3 33.5M28.28 11.72L33.5 24.3M51.72 11.72L46.5 24.3M68.28 28.28L55.7 33.5"/></g></svg>`);
 save('icon.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="18" fill="#14203C"/><g transform="translate(8 8) scale(.8)"><path d="${star}" fill="#1E7F86" stroke="#D9B65E" stroke-width="4"/><path d="${in8(22)}" fill="#D9B65E"/><path d="${in8(12)}" fill="#14203C"/></g></svg>`);
}
