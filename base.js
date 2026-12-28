// Utilidades e armazenamento. Cada registro é {id, k (tipo), ...}; fica neste navegador e, quando disponível, na conta da pessoa.
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],SEM=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'],L='DSTQQSS';
const pad=n=>String(n).padStart(2,'0'),K=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,D=k=>{const[a,m,d]=String(k).split('-');return new Date(a,m-1,d)},mais=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),difd=(a,b)=>Math.round((a-b)/864e5),cap=s=>s[0].toUpperCase()+s.slice(1),pl=(n,s,p)=>n+' '+(n===1?s:p||s+'s'),br=k=>{const d=D(k);return`${d.getDate()} de ${MES[d.getMonth()]}`+(d.getFullYear()===2027?'':' de '+d.getFullYear())},horas=m=>m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'');
const ic=n=>`<svg class="i"><use href="#i-${n}"/></svg>`,embaralha=l=>{l=[...l];for(let i=l.length;i>1;){const j=Math.floor(Math.random()*i--);[l[i],l[j]]=[l[j],l[i]]}return l};
let hoje=K(new Date());
const CR='estudos2027-dados',CS='estudos2027-pendente';
let R={},pend={},col=null,enviando=0;
const le=c=>{try{return JSON.parse(localStorage.getItem(c)||'null')}catch{return null}};
const grava=()=>{try{localStorage.setItem(CR,JSON.stringify(R));localStorage.setItem(CS,JSON.stringify(pend))}catch{}};
const novoId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const todos=k=>Object.values(R).filter(r=>r.k===k).sort((a,b)=>(a.c||0)-(b.c||0));
const poe=r=>{r={...r};if(!r.id)r.id=novoId();if(!r.c)r.c=Date.now();R[r.id]=r;pend[r.id]=1;grava();envia();return r};
const tira=(id,txt='Item removido.')=>{const v=R[id];if(!v)return;delete R[id];pend[id]=1;grava();envia();avisa(txt,()=>{poe(v);atualiza()})};
async function envia(){if(!col||enviando)return;enviando=1;
 try{for(let id;id=Object.keys(pend)[0];){const v=R[id],j=JSON.stringify(v);if(v)await col.doc(id).set(JSON.parse(j));else await col.doc(id).delete();if(JSON.stringify(R[id])===j){delete pend[id];grava()}}}
 catch{setTimeout(envia,20000)}finally{enviando=0}}
async function conecta(){try{if(!window.claude?.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const c=db.collection('data/users/'+id);
 c.onSnapshot(s=>{if(s.metadata?.fromCache)return;const vem=new Set();s.docs.forEach(d=>{vem.add(d.id);if(!pend[d.id])R[d.id]={...d.data(),id:d.id}});for(const i in R)if(!vem.has(i)&&!pend[i])delete R[i];grava();if(!col){col=c;envia()}recebeVisual();atualiza()},()=>{})}catch{}}
let relAviso;function avisa(t,desfaz){const a=$('#aviso');a.innerHTML=`<span></span>${desfaz?'<button>Desfazer</button>':''}`;a.firstChild.textContent=t;a.hidden=false;clearTimeout(relAviso);relAviso=setTimeout(()=>a.hidden=true,7000);if(desfaz)a.lastChild.onclick=()=>{a.hidden=true;desfaz()}}
// traz os dados das versões anteriores do site, sem os exemplos
function migra(){R=le(CR)||{};pend=le(CS)||{};const g=le('estudos2027');if(!g?.t||Object.keys(R).length)return;const x=!!g.p;
 g.t.filter(t=>!x||t.n!=='1 rodada de cartões'&&!t.n.startsWith('Passado, futuro, -')).forEach(t=>poe({k:'tar',n:t.n,a:t.a,m:t.m,d:t.d,ok:t.ok}));
 (g.m||[]).forEach(n=>poe({k:'mat',n}));(g.pv||[]).forEach(p=>poe({k:'pv',n:p.n,d:p.d}));Object.entries(g.s||{}).forEach(([d,m])=>poe({k:'ses',a:'Geral',m,d}));if(g.nome)poe({id:'cfg',k:'cfg',nome:g.nome});try{localStorage.removeItem('estudos2027')}catch{}}
const materias=()=>['Geral',...new Set(todos('mat').map(m=>m.n).filter(n=>n!=='Geral'))];
// cada matéria ganha uma das cinco cores da combinação
const corMat=a=>Math.max(0,materias().indexOf(a)-1)%5+1;
const opMat=(s,at=s?.value)=>{if(!s)return;const l=materias();s.innerHTML=l.map(a=>`<option>${esc(a)}</option>`).join('');if(l.includes(at))s.value=at};
const estudo=()=>[...todos('tar').filter(t=>t.ok),...todos('ses')],min=k=>estudo().reduce((s,x)=>s+(x.d===k?+x.m:0),0);
// a sequência conta dias úteis: fim de semana sem estudo não quebra, e com estudo soma
// feriados nacionais do Brasil em 2027; o terceiro campo marca ponto facultativo
const FER=[['2027-01-01','Confraternização Universal'],['2027-02-08','Carnaval',1],['2027-02-09','Carnaval',1],['2027-03-26','Sexta-feira Santa'],['2027-04-21','Tiradentes'],['2027-05-01','Dia do Trabalho'],['2027-05-27','Corpus Christi',1],['2027-09-07','Independência'],['2027-10-12','Nossa Senhora Aparecida'],['2027-11-02','Finados'],['2027-11-15','Proclamação da República'],['2027-11-20','Consciência Negra'],['2027-12-25','Natal']];
const folga=k=>{const f=todos('fol').find(f=>k>=f.d&&k<=f.f);if(f)return f.n;const n=FER.find(f=>f[0]===k);return n&&!(R.cfg?.estudo||[]).includes(k)?n[1]:''};
const util=d=>d.getDay()%6>0&&!folga(K(d));
// ritmo de um módulo com data: aulas que faltam divididas pelos dias úteis até lá
const vistas=(m,v)=>{v=Math.max(0,Math.min(m.tot,v));return{...m,v,dh:hoje,vh:Math.max(0,(m.dh===hoje?m.vh||0:0)+v-m.v)}};
const feito=m=>m.v>=m.tot&&(!m.at||!!m.atv);
const ritmo=m=>{if(!m.e||m.v>=m.tot)return null;const f=m.tot-m.v;if(m.i>hoje)return{n:0,txt:pl(f,'aula')};if(m.e<hoje)return{n:f,txt:`O prazo era ${br(m.e)}. ${f===1?'Falta 1 aula':`Faltam ${f} aulas`}`};let u=0;for(let d=D(hoje);K(d)<=m.e;d=mais(d,1))if(util(d))u++;
 const vh=m.dh===hoje?m.vh||0:0,meta=Math.ceil((f+vh)/Math.max(1,u));return{n:util(D(hoje))||!u?Math.max(0,meta-vh):0,txt:`${pl(meta,'aula')} por dia útil para concluir até ${br(m.e)}`}};
const seq=()=>{const ds=new Set(estudo().map(x=>x.d));let s=0,d=D(hoje);if(!ds.has(hoje))d=mais(d,-1);for(;;d=mais(d,-1)){if(ds.has(K(d)))s++;else if(util(d))break}return s};
// rotina: tarefa que se repete nos dias úteis; só vira registro próprio quando a pessoa marca ou começa
const virtuais=k=>util(D(k))?todos('rot').filter(r=>k>=r.d&&!R[r.id+'_'+k]&&!r.ex?.includes(k)).map(r=>({id:r.id+'_'+k,k:'tar',n:r.n,a:r.a,m:r.m,d:k,ok:0,rot:r.id,c:r.c})):[];
const tarefasDe=k=>[...todos('tar').filter(t=>t.d===k),...virtuais(k)].sort((a,b)=>(a.c||0)-(b.c||0));
const tarefa=id=>{if(R[id])return R[id];const i=id.lastIndexOf('_');return i<0?null:virtuais(id.slice(i+1)).find(t=>t.id===id)};
const pulaTarefa=id=>{const t=tarefa(id);if(!t)return;const r=t.rot&&R[t.rot],antes=R[id];if(!r)return tira(id);if(antes){delete R[id];pend[id]=1}poe({...r,ex:[...(r.ex||[]),t.d]});avisa('Removida só deste dia. Para encerrar a rotina, vá ao Painel.',()=>{const q=R[r.id];if(q)poe({...q,ex:q.ex.filter(d=>d!==t.d)});if(antes)poe(antes);atualiza()})};
const venc=()=>todos('car').filter(c=>c.px<=hoje);
// cronômetro: continua contando ao trocar de página ou recarregar
let P={dur:25,rest:1500,fim:0,tar:'',a:'Geral',pausa:0},tique,recado='';
const gP=()=>{try{localStorage.setItem('estudos2027-timer',JSON.stringify(P))}catch{}};
const relogio=()=>pad(Math.floor(P.rest/60))+':'+pad(P.rest%60);
const arma=x=>{clearInterval(tique);P={dur:25,fim:0,tar:'',a:P.a,pausa:0,...x};P.rest=P.dur*60;recado='';gP();mostra()};
const bate=()=>{P.rest=Math.max(0,Math.ceil((P.fim-Date.now())/1e3));if(P.rest)return mostra();const{dur,tar,a,pausa,fim}=P,d=K(new Date(fim));
 if(!pausa){if(R[tar])poe({...R[tar],ok:1});else poe({k:'ses',a,m:dur,d,h:new Date(fim).getHours()+':'+pad(new Date(fim).getMinutes())})}
 arma(pausa?{}:{dur:dur>=50?10:5,pausa:1});recado=pausa?'Pausa encerrada. Pronto para outro foco?':`Pronto, ${dur} min concluídos. Que tal uma pausa?`;avisa(recado);atualiza();mostra()};
const liga=()=>{recado='';if(P.fim){P.rest=Math.max(1,Math.ceil((P.fim-Date.now())/1e3));P.fim=0;clearInterval(tique)}else{P.fim=Date.now()+P.rest*1e3;clearInterval(tique);tique=setInterval(bate,500)}gP();mostra()};
function mostra(){const n=$('#n-tempo');if(n)n.textContent=P.fim?relogio():'';if(!$('#rel'))return;$('#rel').textContent=relogio();$('#play').textContent=P.fim?'Pausar':P.rest<P.dur*60?'Continuar':'Iniciar';$('#rarco').setAttribute('stroke-dasharray',`${P.rest/(P.dur*60)*100} 100`);
 $('#foco').textContent=recado||(P.pausa?'Pausa: levante, beba água, descanse os olhos.':R[P.tar]?`${R[P.tar].n}: ao terminar, a tarefa é marcada como feita.`:'Ao terminar, os minutos entram no seu progresso.');
 document.querySelectorAll('[data-dur]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.dur===P.dur&&!!+b.dataset.pa===!!P.pausa));$('#pa').closest('label').hidden=!!(P.pausa||R[P.tar])}
