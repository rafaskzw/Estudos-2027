// Menu, página inicial, rotas e eventos.
const IC={sol:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',check:'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="m8 12 3 3 5-6"/>',relogio:'<circle cx="12" cy="13.500" r="7.500"/><path d="M9.500 2.500h5M12 9.500v4l2.500 1.500"/>',alvo:'<path d="M20.500 10a9 9 0 1 1-6.500-6.700M16.500 11a5 5 0 1 1-3.500-3.800M12 12l7-7M17 3v4h4"/>',casa:'<path d="M3 11.500 12 3l9 8.500V21h-6v-7H9v7H3z"/>',ano:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',prova:'<path d="M5 2.500h10l4 4v15H5zM15 2.500v4h4M9 12h6M9 16h6"/>',livros:'<path d="M3 4h4v16H3zM7 4h5v16H7zM14 5l3.500-1 4 15.500-3.500 1z"/>',leitura:'<path d="M4 3h16v18H4zM8 8h8M8 12h8M8 16h5"/>',gramatica:'<path d="M12 6c-3-2-6-2-9-2v14c3 0 6 0 9 2 3-2 6-2 9-2V4c-3 0-6 0-9 2zM12 6v14"/>',cartoes:'<path d="M8 3h13v13H8zM8 8H3v13h13v-5"/>',ingles:'<path d="M3 4h18v13H9l-4 4v-4H3zM7 9h10M7 13h6"/>',vocab:'<path d="m2 19 5-14 5 14M4 14h6M14 7h8M18 4v3M21 7c0 6-3 10-7 12M15 11c1 4 4 7 7 8"/>',quiz:'<path d="M5 4h14v17H5zM9 2h6v4H9zM8.500 13l2.500 2.500L15.500 11"/>',conversa:'<path d="M3 4h13v9H8l-3 3v-3H3zM19 9h2v9h-2v3l-3-3h-6"/>',fala:'<rect x="9" y="2.500" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3.500"/>',simulados:'<path d="M3 12h4v9H3zM10 4h4v17h-4zM17 9h4v12h-4z"/>',barras:'<path d="M4 20V11M12 20V4M20 20v-6"/>',mais:'<path d="M12 4v16M4 12h16"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',estrela:'<path d="m12 3 2.700 5.900 6.300.700-4.700 4.300 1.300 6.300-5.600-3.200-5.600 3.200 1.300-6.300L3 9.600l6.300-.7z"/>',cor:'<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 2-2 0-1.500-1-1.500-1-2.500s.8-1.500 2-1.500h2a4 4 0 0 0 4-4c0-4.500-4-8-9-8z"/><path d="M7.500 11.500h.01M10 7.500h.01M14.500 7.500h.01M17.200 11h.01" stroke-width="3"/>',pessoa:'<circle cx="12" cy="7.500" r="4"/><path d="M4.500 21v-1a5.500 5.500 0 0 1 5.500-5.500h4a5.500 5.500 0 0 1 5.500 5.500v1"/>'};
$('#defs').innerHTML=Object.entries(IC).map(([k,v])=>`<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('');
$('#flor').innerHTML=[0,72,144,216,288].map(a=>`<path transform="rotate(${a} 32 32)" d="M32 29C22 21 22 10 28 4l4 5 4-5c6 6 6 17-4 25z"/>`).join('')+'<circle cx="32" cy="32" r="3" fill="#fff"/>';
const NAV=[['Meu dia',[['hoje','Hoje','sol'],['pomodoro','Pomodoro','relogio'],['painel','Painel','casa']]],['Estudar',[['livros','Livros','livros'],['leitura','Leitura','leitura'],['gramatica','Gramática','gramatica'],['cartoes','Cartões','cartoes'],['ingles','Inglês','ingles'],['vocabulario','Vocabulário','vocab']]],['Praticar',[['provas','Provas','prova'],['quiz','Quiz','quiz'],['conversa','Conversa','conversa'],['fala','Fala','fala'],['simulados','Simulados','simulados']]]];
$('#nav').innerHTML=NAV.map(([g,l])=>`<div><p>${g}</p><ul>${l.map(([h,n,i])=>`<li><a href="#${h}">${ic(i)}${n}${h==='pomodoro'?'<small id="n-tempo"></small>':''}</a></li>`).join('')}</ul></div>`).join('')+`<div><p>Site</p><ul><li><button class="ap">${ic('cor')}Aparência</button></li></ul></div>`;
const DICAS=[['Lembrar, não reler','Feche o material e escreva o que ficou','O que você não lembrar é o que precisa revisar.'],['Revisão espaçada','Volte ao assunto em dias diferentes','Por exemplo: 1, 7 e 30 dias depois.'],['Misture assuntos','Alterne tipos de exercício','Isso treina a escolher o método certo.'],['Explique em voz alta','Como se ensinasse a alguém','Onde travar, ainda falta entender.'],['Anote seus erros','Questão, motivo e correção','Releia a lista antes da próxima prova.'],['Tarefa pequena','Defina o fim antes de começar','Prefira 10 questões a estudar o capítulo.'],['Proteja o sono','Dormir ajuda a fixar o que estudou','Evite trocar a noite por mais horas.']];
let sel=hoje,vis=D(hoje),rota='';
function inicio(){
 const n=new Date(),h=n.getHours(),tar=todos('tar'),T=tar.filter(t=>t.d===hoje),f=T.filter(t=>t.ok).length,nome=R.cfg?.nome;
 $('#ola').textContent=(h<5||h>=18?'Boa noite':h<12?'Bom dia':'Boa tarde')+(nome?', '+nome:'')+'!';
 $('#data').textContent=`${SEM[n.getDay()]}, ${n.getDate()} de ${MES[n.getMonth()]}`;
 $('#feitas').textContent=f+'/'+T.length;$('#arco').setAttribute('stroke-dasharray',`${T.length?f/T.length*100:0} 100`);$('#seq').textContent=pl(seq(),'dia');
 const px=todos('pv').filter(p=>p.d>=hoje).sort((a,b)=>a.d<b.d?-1:1)[0];$('#falta').textContent=px?pl(difd(D(px.d),D(hoje)),'dia'):'Sem data';$('#faltaq').textContent=px?'até '+px.n:'de prova';
 const W=[...Array(7)].map((_,i)=>mais(D(hoje),i-6)),M=W.map(a=>min(K(a))),mx=Math.max(...M,60),to=M.reduce((a,b)=>a+b,0);
 $('#minutos').textContent=to?`${to} min nos últimos 7 dias`:'Seus minutos de estudo aparecem aqui';$('#barras').innerHTML=W.map((a,i)=>`<div class="${i===6?'h':''}" title="${M[i]} min"><i style="height:${M[i]/mx*72}%"></i>${L[a.getDay()]}</div>`).join('');
 const Q=tar.filter(t=>t.d===sel),r=Q.reduce((a,t)=>a+(t.ok?0:+t.m),0);$('#ttit').textContent=sel===hoje?'Minhas tarefas':'Tarefas de '+br(sel);$('#resta').textContent=r?`Faltam uns ${r} min`:Q.length?'Tudo feito':'';
 let pri=1;$('#lista').innerHTML=Q.map(t=>{const c=t.ok?'':`<button class="pil${pri?'':' s'}" data-vai="${t.id}">Começar</button>`;if(!t.ok)pri=0;return`<li class="${t.ok?'ok':''}"><label for="t${t.id}"><input type="checkbox" id="t${t.id}" data-t="${t.id}"${t.ok?' checked':''}><span><b>${esc(t.n)}</b><span class="sub">${esc(t.a)}, ${+t.m} min</span></span></label>${c}<button class="x" data-ac="tira" data-id="${t.id}" aria-label="Remover ${esc(t.n)}">×</button></li>`}).join('')||'<li class="sub">Nenhuma tarefa neste dia. Inclua a primeira abaixo.</li>';
 opMat($('#ta'));const com=new Set([...tar,...todos('pv')].map(t=>t.d)),i0=new Date(vis.getFullYear(),vis.getMonth(),1),ini=mais(i0,-i0.getDay()),lin=Math.ceil((i0.getDay()+new Date(vis.getFullYear(),vis.getMonth()+1,0).getDate())/7);
 $('#mes').textContent=`${cap(MES[vis.getMonth()])} de ${vis.getFullYear()}`;
 $('#cal').innerHTML=[...L].map(c=>`<span>${c}</span>`).join('')+[...Array(lin*7)].map((_,i)=>{const d=mais(ini,i),k=K(d);return`<button data-d="${k}" aria-pressed="${k===sel}" aria-label="${d.getDate()} de ${MES[d.getMonth()]}" class="${d.getMonth()!==vis.getMonth()?'fora ':''}${k===hoje?'hj ':''}${k===sel?'sel ':''}${com.has(k)?'p':''}">${d.getDate()}</button>`}).join('');
 const dc=DICAS[((difd(D(hoje),new Date(2027,0,1))%7)+7)%7];$('#dica').innerHTML=`<h3 class="risco">${dc[0]}</h3><p>${dc[1]}</p><p>${dc[2]}</p>`}
function atualiza(){if(rota==='hoje')inicio();else PG[rota]?.up()}
function vai(){const r=location.hash.slice(1),n=PG[r]?r:'hoje',pri=!rota;if(n===rota)return;if(ouvindo)ditado?.stop().catch(()=>{});voz?.stop?.();$('#aviso').hidden=true;rota=n;erroIA='';if(n!=='leitura')lendo='';
 $('#v-hoje').hidden=n!=='hoje';$('#v-pg').hidden=n==='hoje';$('#v-pg').innerHTML=n==='hoje'?'':`<header class="topo2"><h1 tabindex="-1">${PG[n].t}</h1><p>${PG[n].s}</p></header><div class="pg">${PG[n].h()}</div>`;
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));$('#nav').classList.remove('ab');$('#menu').setAttribute('aria-expanded',false);
 atualiza();if(!pri){scrollTo({top:0,behavior:'instant'});$('#v-pg h1')?.focus({preventScroll:true})}}
$('#nav').addEventListener('click',()=>{$('#nav').classList.remove('ab');$('#menu').setAttribute('aria-expanded',false)});
document.addEventListener('click',e=>{const w=e.target.closest('.ler span');if(w){$('.ler .on')?.classList.remove('on');w.classList.add('on');$('#pp').value=w.textContent;$('#ps').focus({preventScroll:innerWidth>1180});return}
 const b=e.target.closest('button');if(!b)return;const v=b.dataset;
 if(v.ac){AC[v.ac](v.id,b);const id=b.id,s=`[data-ac="${v.ac}"]${v.id!==undefined?`[data-id="${CSS.escape(v.id)}"]`:''}${v.m?`[data-m="${v.m}"]`:''}`;atualiza();if(!document.contains(b))(id&&$('#'+id)||v.ac==='resp'&&$('#qp')||$(s))?.focus({preventScroll:true})}
 else if(v.d){sel=v.d;vis=D(sel);inicio();$(`[data-d="${sel}"]`).focus({preventScroll:true})}
 else if(v.vai){const t=R[v.vai];arma({dur:+t.m,tar:t.id,a:t.a});liga();location.hash='pomodoro'}
 else if(b.id==='ant'||b.id==='prox'){vis=new Date(vis.getFullYear(),vis.getMonth()+(b.id==='ant'?-1:1),1);inicio()}
 else if(b.id==='menu')b.setAttribute('aria-expanded',$('#nav').classList.toggle('ab'));
 else if(b.id==='perfil'){$('#nome').value=R.cfg?.nome||'';$('#dlg').showModal()}});
$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg')e.target.close()});
document.addEventListener('change',e=>{const t=e.target,v=t.dataset;
 if(v.t){if(P.tar===v.t)arma({});poe({...R[v.t],ok:t.checked?1:0})}
 else if(v.pag){const l=R[v.pag];poe({...l,at:Math.max(0,Math.min(+l.tot,Math.round(+t.value)||0))})}
 else if(v.niv)poe({...R[v.niv],st:+t.value});
 else if(v.ct){const p=R[v.ct];poe({...p,ct:p.ct.map((c,j)=>j===+v.j?{...c,ok:t.checked?1:0}:c)})}
 else if(t.id==='im')poe({...R.cfg,id:'cfg',k:'cfg',ing:Math.max(10,Math.min(600,+t.value||60))});
 else if(t.id==='pa'){P.a=t.value;gP();return}else return;
 const id=t.id;atualiza();$('#'+CSS.escape(id))?.focus({preventScroll:true})});
document.addEventListener('input',e=>{if(e.target.id==='vb')atualiza()});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,id=f.id;
 if(id==='nova'){const n=val('tn');if(!n)return;poe({k:'tar',n,a:$('#ta').value,m:+val('tm')||30,d:sel,ok:0});$('#tn').value='';atualiza();$('#tn').focus();return}
 if(id==='fnome'){poe({...R.cfg,id:'cfg',k:'cfg',nome:val('nome')});$('#dlg').close();atualiza();return}
 if(f.dataset.prova){const p=R[f.dataset.prova],c=f.querySelector('input'),i=c.id,n=c.value.trim();if(!n)return;c.value='';poe({...p,ct:[...(p.ct||[]),{n,ok:0}]});atualiza();$('#'+i).focus();return}
 for(const c of f.querySelectorAll('[required]'))if(!c.value.trim()){c.focus();return}
 if(FO[id.slice(2)]()!==false){f.reset();atualiza();f.querySelector('input')?.focus({preventScroll:true})}});
document.addEventListener('keydown',e=>{if(e.target.id==='ct'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#f-cv').requestSubmit()}});
addEventListener('hashchange',vai);
setInterval(()=>{const k=K(new Date());if(k!==hoje){if(sel===hoje)sel=k;hoje=k;atualiza()}},30000);
// ---------- início
const campos=()=>[...document.querySelectorAll('main input:not([type=checkbox]):not([type=file]),main textarea,main select')].filter(c=>c.id).map(c=>[c.id,c.value]);
function comeca(d){migra();abreVisual();const t=le('estudos2027-timer');if(t?.dur){P={...P,...t};if(P.fim){if(P.fim<=Date.now())bate();else tique=setInterval(bate,500)}}if(d?.lendo)lendo=d.lendo;if(d?.quiz)quiz=d.quiz;if(d?.sessao)sessao=d.sessao;const l=lendo;vai();if(l&&rota==='leitura'){lendo=l;atualiza()}mostra();d?.campos?.forEach(([i,v])=>{const c=$('#'+CSS.escape(i));if(c&&!c.dataset.pag&&!c.dataset.niv)c.value=v});if(d?.ap)painel(1);
 conecta();if(window.claude?.use){claude.use('sample').then(s=>{sample=s;atualiza()}).catch(()=>{});claude.use('tts').then(s=>{voz=s}).catch(()=>{});
 claude.use('dictation').then(s=>{ditado=s;if(!s)return;s.onPartial(({text})=>{if($('#fs'))$('#fs').textContent=text});s.onFinal(({text})=>{ouviu+=' '+text;if($('#fs'))$('#fs').textContent=ouviu.trim()});s.onState(({state})=>{const a=ouvindo;ouvindo=state!=='idle';if(a&&!ouvindo)setTimeout(confere,150);if(rota==='fala')atualiza()});if($('#fs'))$('#fs').textContent='';atualiza()}).catch(()=>{})}}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({campos:campos(),lendo,quiz,sessao,ap:!$('#pn-ap').hidden}));
if(hot?.ready)hot.ready(comeca);else comeca(hot?.data);
