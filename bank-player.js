/* Question bank player: Summary → Test → Review. Shared by quizzes.html and test.html.
   The page sets window.BANK_ID ('quizzes' or 'test'). Content comes from the online bank
   (Supabase table quiz_bank) when config.js is filled in, otherwise from bank-data.js. */
(function(){
const ID=window.BANK_ID, KEYS='ABCD', CFG=window.JRC_CONFIG||{};
let DOC=null, SRC='built-in', VER='', VDATE='', cur=0, st={};
const $=s=>document.querySelector(s);
const valid=q=>q&&q.on!==false&&String(q.q||'').trim()&&Array.isArray(q.o)&&q.o.length===4&&q.o.every(x=>String(x||'').trim())&&q.a>=0&&q.a<4;
const qs=s=>s.q.filter(valid);
const stages=()=>DOC.stages.filter(s=>qs(s).length);
const need=s=>Math.ceil(qs(s).length*(s.pass||0.7));
const KEY='bank-'+ID+'-progress';
function load(){ try{ st=JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch(e){ st={}; } }
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(st)); }catch(e){} }
const S=s=>st[s.id]||(st[s.id]={ans:{},done:false,step:'sum'});
const score=s=>{const x=S(s);return qs(s).reduce((n,q)=>n+(x.ans[q.id]===q.a?1:0),0)};
function el(t,a={},...k){const e=document.createElement(t);for(const[x,v]of Object.entries(a)){if(x==='class')e.className=v;else if(x==='text')e.textContent=v;else if(x==='disabled'){if(v)e.disabled=true}else e.setAttribute(x,v)}k.forEach(c=>c!=null&&e.append(c));return e}
const label=(s,i)=>(DOC.unit||'Part')+' '+(s.no||i+1);
function header(){ $('#eyebrow').textContent=DOC.eyebrow||''; $('#title').textContent=DOC.title||''; $('#sub').textContent=DOC.sub||''; $('#foot').textContent=DOC.footer||'';
  const vd=VDATE?' · '+String(VDATE).slice(0,10):''; $('#srcnote').textContent=SRC==='online'?'Version '+VER+vd:SRC==='local'?(VER?'Version '+VER+vd+' (this browser)':'Questions edited in this browser (local mode).'):'Built-in questions (offline copy).'; }
function rail(){const r=$('#rail');r.replaceChildren();const L=stages();
r.style.gridTemplateColumns='';r.className='rail'+(L.length>6?' r5':'');
L.forEach((s,i)=>{const x=S(s),n=qs(s).length,sc=x.done?score(s):null;const b=el('button',{class:'chip','aria-current':String(i===cur),type:'button'},
el('span',{class:'n'},el('span',{text:label(s,i)}),el('span',{class:'sc'+(sc===null?'':sc>=need(s)?' pass':' fail'),text:sc===null?n+' Q':sc+'/'+n})),el('span',{class:'nm',text:s.t,title:s.t}));b.onclick=()=>{cur=i;render()};r.append(b)});
const passed=L.filter(s=>S(s).done&&score(s)>=need(s)).length, ok=L.reduce((n,s)=>n+(S(s).done?score(s):0),0), tq=L.reduce((n,s)=>n+qs(s).length,0);
$('#totlab').textContent=(DOC.unit||'Part')+'s passed';$('#tot').textContent=passed+' / '+L.length;$('#totq').textContent=ok+' / '+tq;$('#totbar').style.width=(L.length?passed/L.length*100:0)+'%'}
function go(step){const s=stages()[cur];S(s).step=step;save();render();$('#panel').scrollIntoView({block:'start'})}
function reset(){const s=stages()[cur];st[s.id]={ans:{},done:false,step:'quiz'};go('quiz')}
function steps(s){const x=S(s);const w=el('div',{class:'steps',role:'tablist'});
[['sum','Summary'],['quiz','Test'],['review','Review']].forEach(([k,l],i)=>{const b=el('button',{class:'step',role:'tab',type:'button','aria-selected':String(x.step===k),disabled:k==='review'&&!x.done},el('span',{class:'d',text:String(i+1)}),l);b.onclick=()=>go(k);w.append(b)});return w}
function wptTables(){const box=el('div',{class:'tbox'}),g=el('div',{class:'wpt'}),W=DOC.wpt||[];
[['Route A',W],['Route B (reverse)',[...W].reverse()]].forEach(([c,L])=>{const t=el('table',{},el('caption',{text:c}));t.append(el('tr',{},el('th',{text:'WPT'}),el('th',{text:'Position'})));L.forEach((p,i)=>t.append(el('tr',{},el('td',{text:'WPT '+i}),el('td',{text:p}))));g.append(t)});box.append(g);return box}
function qtitle(q,j){const sp=el('span',{},q.q);if(q.s)sp.append(el('span',{class:'src',text:q.s}));if(q.k)sp.append(el('span',{class:'ko',text:q.k}));return el('div',{class:'qt'},el('b',{text:'Q'+(j+1)}),sp)}
function vSum(p,s){const g=el('div',{class:'sum'});
(s.sum||[]).forEach(x=>g.append(el('div',{class:'pt'},el('h3',{text:x.h||''}),el('p',{text:x.t||''}),x.r?el('span',{class:'ref',text:x.r}):null)));
p.append(el('p',{class:'hint',text:`Read the key points, then take the ${qs(s).length}-question test. Pass: ${need(s)} correct.`}),g);
if(s.wpt&&(DOC.wpt||[]).length)p.append(wptTables());
const x=S(s);const b=el('button',{class:'btn primary',type:'button',text:x.done?'Retake test →':'Start test →'});b.onclick=()=>{if(x.done)reset();else go('quiz')};
const a=el('div',{class:'actions'},b);if(x.done){const r=el('button',{class:'btn',type:'button',text:'Open review'});r.onclick=()=>go('review');a.append(r)}p.append(a)}
function vQuiz(p,s){const x=S(s),L=qs(s);
if(x.done){p.append(el('p',{class:'hint',text:`You scored ${score(s)}/${L.length}. Open the review for explanations, or retake the test.`}));
const r=el('button',{class:'btn primary',type:'button',text:'Open review'});r.onclick=()=>go('review');const t=el('button',{class:'btn',type:'button',text:'Retake test'});t.onclick=reset;p.append(el('div',{class:'actions'},r,t));return}
if(s.wpt&&(DOC.wpt||[]).length)p.append(wptTables());
const ol=el('ol',{class:'qs'});
L.forEach((q,j)=>{const li=el('li',{class:'q'});li.append(qtitle(q,j));
const opts=el('div',{class:'opts',role:'radiogroup','aria-label':'Question '+(j+1)});
q.o.forEach((o,k)=>{const id=`${s.id}-${q.id}-${k}`;const inp=el('input',{type:'radio',name:`${s.id}-${q.id}`,id,value:k});if(x.ans[q.id]===k)inp.checked=true;
inp.onchange=()=>{x.ans[q.id]=k;save();upd()};opts.append(el('label',{class:'opt',for:id},inp,el('span',{class:'k',text:KEYS[k]}),el('span',{text:o})))});
li.append(opts);ol.append(li)});p.append(ol);
const b=el('button',{class:'btn primary',type:'button',id:'submit',text:'Submit test'});b.onclick=()=>{x.done=true;go('review')};
p.append(el('div',{class:'actions'},b,el('span',{class:'hint',id:'left'})))}
function vReview(p,s){const x=S(s),L=qs(s),sc=score(s),ok=sc>=need(s);
p.append(el('div',{class:'actions'},el('span',{class:'result '+(ok?'pass':'fail'),text:`${sc} / ${L.length} · ${ok?'Passed':'Not passed'}`}),el('span',{class:'hint',text:ok?'Check the notes on any you missed.':'Read the notes and the summary, then retake the test.'})));
const box=el('div',{style:'display:flex;flex-direction:column;gap:22px'});
L.forEach((q,j)=>{const mine=x.ans[q.id],good=mine===q.a;const r=el('div',{class:'rv'});
r.append(qtitle(q,j),el('span',{class:'verdict '+(good?'ok':'no'),text:good?'Correct':(mine==null?'Not answered':'Incorrect')}));
const ul=el('ul',{class:'why'});
q.o.forEach((o,k)=>{const c=k===q.a,y=mine===k;const li=el('li',{class:c?'c':y?'y':''});
const note=c?(q.e||''):((q.w||[])[k]||'');
li.append(el('span',{class:'mk',text:c?'✓':'✗','aria-label':c?'correct':'incorrect'}),el('span',{class:'k',text:KEYS[k]}),el('span',{},el('span',{class:'o'},o,y?el('span',{class:'mine',text:'Your answer'}):null),note?el('span',{class:'n',text:note}):null));ul.append(li)});
r.append(ul);if(q.r)r.append(el('span',{class:'ref',text:q.r}));box.append(r)});p.append(box);
const t=el('button',{class:'btn',type:'button',text:'Retake test'});t.onclick=reset;const sm=el('button',{class:'btn',type:'button',text:'Back to summary'});sm.onclick=()=>go('sum');const a=el('div',{class:'actions'},t,sm);
const Ls=stages();if(cur<Ls.length-1){const n=el('button',{class:'btn primary',type:'button',text:'Next '+(DOC.unit||'part').toLowerCase()+' →'});n.onclick=()=>{cur++;const y=S(Ls[cur]);if(!y.done)y.step='sum';render();window.scrollTo({top:0})};a.append(n)}p.append(a)}
function panel(){const p=$('#panel');p.replaceChildren();const L=stages();
if(!L.length){p.append(el('p',{class:'empty',text:'No questions are available yet.'}));return}
if(cur>=L.length)cur=0;const s=L[cur],x=S(s);if(x.step==='review'&&!x.done)x.step='sum';
p.append(el('div',{class:'ph'},el('h2',{text:label(s,cur)+' · '+s.t}),el('span',{class:'meta',text:`${qs(s).length} questions · pass ${need(s)}/${qs(s).length}`})),steps(s));
({sum:vSum,quiz:vQuiz,review:vReview})[x.step](p,s);upd()}
function upd(){const b=$('#submit');if(!b)return;const s=stages()[cur],x=S(s);const left=qs(s).filter(q=>x.ans[q.id]==null).length;b.disabled=left>0;$('#left').textContent=left?left+' question'+(left>1?'s':'')+' left to answer':'All answered'}
function render(){header();rail();panel()}
async function fetchOnline(){
  if(!CFG.url||!CFG.anonKey) return null;
  try{
    const ctl=new AbortController(); const tm=setTimeout(()=>ctl.abort(),8000);
    const r=await fetch(CFG.url.replace(/\/$/,'')+'/rest/v1/quiz_bank_versions?select=label,data,live_since,created_at&live=eq.true&bank=eq.'+encodeURIComponent(ID),{headers:{apikey:CFG.anonKey,Authorization:'Bearer '+CFG.anonKey},signal:ctl.signal});
    clearTimeout(tm); if(!r.ok) return null; const j=await r.json(); return j&&j[0]&&j[0].data&&Array.isArray(j[0].data.stages)?j[0]:null;
  }catch(e){ return null; }
}
async function start(){
  load(); DOC=(window.BANK_DEFAULTS||{})[ID];
  if(!CFG.url){ try{ const vs=JSON.parse(localStorage.getItem('bank-local-versions-'+ID)||'[]')||[]; const lv=vs.find(v=>v.live);
      if(lv&&lv.data&&Array.isArray(lv.data.stages)){ DOC=lv.data; SRC='local'; VER=lv.label; VDATE=lv.live_since||lv.created_at; }
      else { const d=JSON.parse(localStorage.getItem('bank-local-'+ID)||'null'); if(d&&Array.isArray(d.stages)){ DOC=d; SRC='local'; } } }catch(e){} }
  render();
  const row=await fetchOnline(); if(row){ DOC=row.data; VER=row.label; VDATE=row.live_since||row.created_at; SRC='online'; render(); }
}
start();
})();
