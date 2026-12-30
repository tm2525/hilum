// Operative detail: set-up, how each step is done, finish. The text is in data/opd.json, written in opd/*.json (brief: OPD.md).
let D=null,wait=null;export const load=()=>D?Promise.resolve(D):wait||(wait=fetch('./data/opd.json').then(r=>r.json()).then(j=>D=j).catch(()=>{wait=null;return null}));
export const ready=()=>!!D,of=t=>D?.[t.n]||null;
const B=[['when','When, and when not'],['plan','Know before you start'],['pos','Position and monitoring'],['in','Way in'],['by','Bypass or ventilation'],['kit','Kit']],F=[['chk','Before you close'],['close','Drains and closure'],['post','First two days'],['comp','Complications'],['alt','Other ways']],R=[['kit','Kit'],['risk','At risk'],['ok','Check'],['bad','If it goes wrong']];
const rows=(K,o,esc)=>K.filter(([k])=>o?.[k]).map(([k,l])=>`<dt class="k-${k}">${l}</dt><dd>${esc(o[k])}</dd>`).join('');
export const stepOf=(t,s)=>{const o=of(t);return o?(s.nx!=null?o.x?.[s.nx]:o.s?.[s.n]):null};
export const how=(o,esc)=>o?`<ol class="do">${o.do.map(d=>`<li>${esc(d)}</li>`).join('')}</ol><dl class="od">${rows(R,o,esc)}</dl>`:'';
export const part=(t,k,esc)=>{const o=of(t);return o?`<dl class="od wide">${k=='set'?rows(B,o.b,esc):rows(F,o.e,esc)}</dl>`:''};
export const src=(t,esc)=>{const o=of(t);return o?.src?.length?`<h3>Written from</h3><ul class="aud">${o.src.map(([n,u])=>`<li>${u?`<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`:esc(n)}</li>`).join('')}</ul>`:''};
export const all=(t,i,esc)=>`<h3>Set-up</h3>${part(t,'set',esc)}${t.s.map((s,j)=>`<section class="os"><button data-oj="${j}" ${j==i?'aria-current="true"':''}><i>${j+1}</i><b>${esc(s.n)}</b><span>See it</span></button><p>${esc(s.t)}</p>${how(stepOf(t,s),esc)}</section>`).join('')}<h3>Finish</h3>${part(t,'fin',esc)}${src(t,esc)}<p class="src">Study aid, written from the sources above. Not a protocol: follow your consultant and your unit.</p>`;
