/* aparência */
const PAL=[['Cerejeira','#b8485f'],['Pêssego','#c4552d'],['Girassol','#b98a14'],['Sálvia','#5b8a5f'],['Menta','#2b8f86'],['Céu','#2f74b5'],['Lavanda','#7a58b5'],['Grafite','#6b6b6b']];
const TIT={'Source Serif 4':'serif','Playfair Display':'serif','Young Serif':'serif',Outfit:'sans-serif',Quicksand:'sans-serif',Caveat:'cursive'},TXT={Figtree:'sans-serif',Nunito:'sans-serif',Lato:'sans-serif',Outfit:'sans-serif',Lora:'serif','Atkinson Hyperlegible':'sans-serif'};
const V0={cor:PAL[0][1],escuro:0,capa:'cerejeira',foto:'',pos:50,tit:'Source Serif 4',txt:'Figtree',frase:'“Disciplina hoje,\nliberdade amanhã.”'},CV='estudos2027-visual';
let V={...V0};
const limpaV=v=>{v={...V0,...v};if(!/^#[0-9a-f]{6}$/i.test(v.cor))v.cor=V0.cor;if(!TIT[v.tit])v.tit=V0.tit;if(!TXT[v.txt])v.txt=V0.txt;if(!/^data:image\/jpeg;base64,[\w+/=]+$/.test(v.foto))v.foto='';if(v.capa==='foto'?!v.foto:v.capa!=='nenhuma'&&!CAPAS[v.capa])v.capa=V0.capa;return v};
// a foto fica só neste aparelho; o resto do visual acompanha a pessoa
const guardaV=()=>{const{foto,...x}=V;poe({id:'vis',k:'vis',...x});try{localStorage.setItem(CV,JSON.stringify(V));return 1}catch{return 0}};
const hsl=x=>{const[r,g,b]=[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;return[d?((M===r?(g-b)/d:M===g?2+(b-r)/d:4+(r-g)/d)*60+360)%360:0,d?d/(1-Math.abs(2*l-1)):0]};
const lum=(h,s,l)=>{const f=n=>{const k=(n+h/30)%12,v=l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1));return v<=.04045?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(0)+.7152*f(8)+.0722*f(4)};
const uri=t=>`url("data:image/svg+xml,${encodeURIComponent(t)}")`;
const aparencia=()=>{
 const[h,s0]=hsl(V.cor),k=Math.min(1.5,s0/.44),e=V.escuro,c=(s,l)=>`hsl(${h.toFixed(1)},${Math.min(90,s*k).toFixed(1)}%,${l}%)`;
 let L=52;while(L>15&&1.05/(lum(h,Math.min(.9,.44*k),L/100)+.05)<4.6)L--;
 const vars=e?{bg:c(18,11),lado:c(18,14),card:c(16,17),ink:c(20,94),sub:c(16,74),rosa:c(26,36),claro:c(20,25),ac:c(48,74),sac:c(30,11),forte:c(40,84),mid:c(38,62),pt:c(16,26),lin:c(15,28),bor:c(16,46),campo:c(16,13)}
  :{bg:c(66,95),lado:c(62,93.5),card:c(90,98.6),ink:c(39,16),sub:c(20,38),rosa:c(58,84),claro:c(54,91),ac:c(44,L),sac:'#fff',forte:c(50,Math.min(36,L-8)),mid:c(46,65),pt:c(44,90),lin:c(40,88),bor:c(30,72),campo:'#fff'};
 const H=document.documentElement;for(const[n,v]of Object.entries(vars))H.style.setProperty('--'+n,v);
 H.style.colorScheme=e?'dark':'light';H.style.setProperty('--tit',`"${V.tit}",${TIT[V.tit]}`);H.style.setProperty('--txt',`"${V.txt}",${TXT[V.txt]}`);H.style.setProperty('--pos',V.pos+'%');
 const cor=(l,s=1,d=0)=>`hsl(${((h+d+360)%360).toFixed()},${Math.min(85,(e?27:46)*k*s).toFixed()}%,${(e?5+l*.46:l).toFixed(1)}%)`,cena=n=>uri(CAPAS[n].f(cor));
 H.style.setProperty('--capa',V.capa==='nenhuma'?'none':V.capa==='foto'?`url("${V.foto}")`:cena(V.capa));
 $('#cita').textContent=V.frase;$('#cita').hidden=!V.frase.trim();
 if($('#pn-ap').hidden)return;
 const foc=document.activeElement?.dataset?.v;
 const op=(id,l)=>$('#o-'+id).innerHTML=l.map(([v,n,x,st,cur])=>`<button data-g="${id}" data-v="${v}" aria-pressed="${!!cur}"${st?` style='${st}'`:''}>${x||''}${n}</button>`).join('');
 op('pal',PAL.map(([n,x])=>[x,n,`<i style="background:${x}"></i>`,'',x===V.cor]));
 op('modo',[['0','Claro','','',!e],['1','Escuro','','',e]]);
 op('capa',[...Object.entries(CAPAS).map(([n,x])=>[n,x.nome,'<u></u>','',V.capa===n]),['nenhuma','Sem imagem','<u></u>','',V.capa==='nenhuma'],...(V.foto?[['foto','Minha foto','<u></u>','',V.capa==='foto']]:[])]);
 document.querySelectorAll('#o-capa button').forEach(b=>{const v=b.dataset.v;if(v!=='nenhuma')b.firstChild.style.backgroundImage=v==='foto'?`url("${V.foto}")`:cena(v)});
 op('tit',Object.keys(TIT).map(n=>[n,n.replace(' 4',''),'',`font-family:"${n}"`,V.tit===n]));op('txt',Object.keys(TXT).map(n=>[n,n.replace(' Hyperlegible',''),'',`font-family:"${n}"`,V.txt===n]));
 if(foc)document.querySelector(`#pn-ap [data-v="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});
 $('#cor').value=V.cor;$('#pos').value=V.pos;if(document.activeElement!==$('#frase'))$('#frase').value=V.frase;$('#lpos').hidden=V.capa==='nenhuma';$('#lpos').style.display=V.capa==='foto'?'':'none';$('#ftxt').textContent=V.foto?'Trocar minha foto':'Usar uma foto minha';
};
const muda=x=>{V={...V,...x};guardaV();aparencia()};
const painel=a=>{$('#pn-ap').hidden=!a;if(a){aparencia();$('#fecha').focus({preventScroll:true})}};
document.addEventListener('click',e=>{if(e.target.closest('.ap'))painel($('#pn-ap').hidden)});
$('#fecha').addEventListener('click',()=>painel(0));
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#pn-ap').hidden)painel(0)});
$('#pn-ap').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const{g,v}=b.dataset;muda(g==='pal'?{cor:v}:g==='modo'?{escuro:+v}:{[g]:v})});
$('#cor').addEventListener('input',e=>muda({cor:e.target.value}));$('#pos').addEventListener('input',e=>muda({pos:+e.target.value}));$('#frase').addEventListener('input',e=>muda({frase:e.target.value}));
$('#volta').addEventListener('click',()=>muda({...V0,foto:V.foto}));
$('#foto').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('#fmsg').textContent='Preparando a foto...';const im=new Image(),u=URL.createObjectURL(f);
 try{im.src=u;await im.decode();const z=Math.min(1,1800/im.width,1800/im.height),cv=document.createElement('canvas');cv.width=im.width*z;cv.height=im.height*z;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(im,0,0,cv.width,cv.height);
  V={...V,foto:cv.toDataURL('image/jpeg',.82),capa:'foto',pos:50};const ok=guardaV();aparencia();$('#fmsg').textContent=ok?'Foto aplicada. Ajuste a posição abaixo.':'Foto aplicada, mas este navegador não conseguiu salvá-la.'}
 catch{$('#fmsg').textContent='Não consegui abrir este arquivo. Tente uma imagem JPG ou PNG.'}finally{URL.revokeObjectURL(u)}});
const abreVisual=()=>{try{V=limpaV(JSON.parse(localStorage.getItem(CV)||'{}'))}catch{}aparencia()};
const recebeVisual=()=>{const v=R.vis;if(!v||!$('#pn-ap').hidden)return;const n=limpaV({...v,foto:V.foto});if(JSON.stringify(n)!==JSON.stringify(V)){V=n;aparencia();try{localStorage.setItem(CV,JSON.stringify(V))}catch{}}};
