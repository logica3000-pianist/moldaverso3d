'use strict';
const $=s=>document.querySelector(s), icon=(id,c='')=>'<svg aria-hidden="true" class="'+c+'"><use href="#'+id+'"/></svg>';
const byId=new Map(catalog.map(p=>[p[0],p])), norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const search=$('input'),type=$('#type'),sort=$('#sort'),rail=$('.rail'),dialog=$('dialog'),grid=$('#grid'),local=new Set(featured);
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const labels=['Coraline','Jack Sparrow','Stitch','Deadpool','David Bowie','Katniss Everdeen','Coringa • DC Comics','Casal com pets','Capitão América','Infectologia','Dodge Charger R/T','Vaso moderno','Slash','Frida Kahlo','Pikachu','Kyojuro Rengoku','David Bowie • Rock','Hermione Granger','Seu Madruga','Águia e serpente','Elvis Presley','Darth Vader','Tails','Chaves','Michael Jackson','Taylor Swift','Gandalf','Dr. Eggman','Arlequina','Sêneca','Pneumologia','Freddie Mercury'];
const title=p=>escapeText(({'7932909522':'Michael Jackson • Thriller','7933539264':'Michael Jackson • The Wiz'})[p[0]]||labels[featured.indexOf(p[0])]||p[1].replace(/^(Bonec[oa] |Figura )?(Estilo )?Funko (Pop )?(Pintad[oa] À Mão )?/i,'').replace(/^(Busto|Diorama|Placa) 3d (Pintura )?Manual (Luxo |Artesanal )?/i,'').replace(/ (15cm|3d)$/i,'').trim()||p[1]);
const picks=[15,13,21,3,26,14,12,16,23,17,28,22].map(i=>featured[i]);
const ordered=[...picks.map(id=>byId.get(id)),...featured.filter(id=>!picks.includes(id)).map(id=>byId.get(id)),...catalog.filter(p=>!local.has(p[0]))];
const terms=new Map(catalog.map(p=>[p[0],norm([p[1],title(p),categories[p[2]],'MLB'+p[0]].join(' '))]));
const src=(p,i=0,large=false)=>!i&&local.has(p[0])?'mv/'+p[0]+'.webp':'https://http2.mlstatic.com/D_NQ_NP_'+p[4][i]+(large?'-F.webp':'-O.webp');
const altCovers={'5661167353':'fantasia','5696790277':'vader','5663384873':'rock'};
const cover=p=>altCovers[p[0]]?'mv/'+altCovers[p[0]]+'.webp':src(p);
const img=(p,lazy=true)=>'<img '+(lazy?'loading="lazy"':'')+' alt="'+title(p)+'" src="'+cover(p)+'">';
document.addEventListener('error',e=>{const el=e.target;if(el.tagName==='IMG'&&!el.dataset.retry){el.dataset.retry=1;el.src=el.src.includes('-O.webp')?el.src.replace('-O.webp','-F.jpg'):'mv/mark.svg'}},true);
let liked=new Set(),only=false,results=[],offset=0;
try{liked=new Set(JSON.parse(localStorage.getItem('mv-likes')||'[]').filter(k=>byId.has(k)))}catch{}
const like=id=>'<button class="like" aria-label="Favoritar peça" data-like="'+id+'" aria-pressed="'+liked.has(id)+'">'+icon('heart')+'</button>';
function badge(){$('#saved small').textContent=liked.size||''}
badge();
for(const i of [0,1,3,5,6,2,4,7]){
 const p=byId.get(['5694016655','5794889223','5779692659','5795038475','7433093848','5699834425','8250080266','8175762692'][i]);
 const file=({1:'bustos',3:'dioramas',5:'carros'})[i];
 const art=file?'<img alt="" src="mv/'+file+'.webp">':img(p,false);
 const count=catalog.filter(x=>x[2]===i).length.toLocaleString('pt-BR');
 rail.insertAdjacentHTML('beforeend','<button data-category="'+i+'">'+art+'<small>'+count+' anúncios</small><span>'+categories[i]+icon('arrow','out')+'</span></button>');
 type.add(new Option(categories[i],i));
}
const arrows=()=>{$('.prev').disabled=rail.scrollLeft<2;$('.next').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2};
rail.onscroll=window.onresize=arrows;arrows();
for(const d of [-1,1])$(d<0?'.prev':'.next').onclick=()=>rail.scrollBy({left:d*rail.clientWidth*.72,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
const topics=['Harry Potter','Marvel','Disney','Star Wars','Pokémon','One Piece','Minecraft','Chaves','Dragon Ball','Batman','Naruto'];
$('#themes').innerHTML=topics.map(t=>'<button data-topic="'+t+'">'+t+'</button>').join('');
const films=[
 {key:'frida',name:'Frida Kahlo',length:30,product:'8005744216',copy:'O vermelho das flores no cabelo reaparece na saia. Na mão, Frida segura uma pequena paleta de cores.'},
 {key:'deathstroke',name:'Deathstroke',length:34,product:'5700100359',copy:'O laranja divide a máscara ao meio e reaparece nas fivelas, nas botas e nas placas da armadura.'},
 {key:'lulu',name:'Lulu da Pomerânia',length:34,query:'Lulu da Pomerânia',copy:'Os tons de caramelo dão lugar ao creme nas pontas dos pelos. Na bandana vermelha, uma patinha branca.'},
 {key:'britney',name:'Britney Spears',length:29,product:'5392846621',copy:'As duas tranças, os laços cor-de-rosa e a camisa com nó lembram o primeiro clipe da cantora.'},
 {key:'maskara',name:'O Máskara',length:29,product:'7811595784',copy:'A aba do chapéu projeta uma sombra sobre o rosto verde. Repare na faixa preta e nos detalhes da gravata.'},
 {key:'personalizados',name:'Personalizados',length:26,copy:'Óculos, becas e vestidos de festa. A câmera passeia pelas miniaturas e mostra os detalhes escolhidos para cada uma.'},
 {key:'dexter',name:'Dexter Morgan',length:30,product:'5655424173',copy:'O verde da camisa e o preto do avental destacam o vermelho na lâmina. Observe o desenho das mechas do cabelo.'},
 {key:'palco',name:'Michael Jackson • Coleção',length:33,query:'Michael Jackson',copy:'Uma coleção de figurinos do Michael Jackson. A câmera percorre as miniaturas e revela as diferentes poses, jaquetas e penteados.'},
 {key:'estilos',name:'Três estilos',wide:true,length:34,copy:'Um conjunto branco, um vestido azul de babados e uma calça verde com franjas. Três peças lado a lado, cada uma com seu próprio figurino.'},
 {key:'formatura',name:'Futebol e formatura',wide:true,length:37,copy:'Uma camisa de futebol, duas becas e bases com nomes. Peças personalizadas para guardar uma lembrança.'},
 {key:'5569412901',name:'David Bowie',length:28},
 {key:'7932909522',name:'Michael Jackson • Thriller',length:28},
 {key:'8036289508',name:'Katniss Everdeen',length:27},
 {key:'7933539264',name:'Michael Jackson • The Wiz',length:28}
];
const movies=films.map(f=>f.product||f.key).filter(id=>byId.has(id));
const findFilm=id=>films.find(f=>f.key===id||f.product===id);
function movieTag(f,playing=false){
 const source=f.copy?'mv/gallery/'+f.key:'mv/MLB'+f.key;
 const poster=f.copy?source:'mv/film'+f.key;
 return '<video muted playsinline '+(playing?'autoplay controls aria-label="'+f.name+'"':'loop preload="none" aria-hidden="true"')+' poster="'+poster+'.webp" src="'+source+'.mp4?v=8"></video>';
}
$('#clips').innerHTML=films.map(f=>'<button class="'+(f.wide?'wide':f.copy?'portrait-film':'original-film')+'" data-video="'+f.key+'" aria-label="Assistir a '+f.name+'">'+movieTag(f)+'<b>0:'+f.length+'</b><span>'+icon('play')+f.name+'</span></button>').join('');
const previews=document.querySelectorAll('#clips video,#macro video');
function playClips(){
 for(const v of previews){
 if(v.dataset.visible==='1'&&(!v.closest("#clips")||v.matches(":hover")||v.parentNode.matches(":hover,:focus-visible"))&&!dialog.open&&!document.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData){v.muted=true;v.play().catch(()=>{})}else v.pause()
 }
}
for(const v of previews){for(const ev of ['pointerenter','pointerleave','focus','blur'])v.parentElement.addEventListener(ev,()=>requestAnimationFrame(playClips))}
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>e.target.dataset.visible=e.intersectionRatio>.35?'1':'0');playClips()},{threshold:[0,.36]});
previews.forEach(v=>observer.observe(v));document.addEventListener('visibilitychange',playClips);
function more(){
 grid.insertAdjacentHTML('beforeend',results.slice(offset,offset+12).map(p=>'<article><button class="view" data-open="'+p[0]+'"><span class="frame">'+img(p)+'</span><span class="tag">'+categories[p[2]]+(movies.includes(p[0])?' • Vídeo':'')+'</span><strong>'+title(p)+'</strong></button>'+like(p[0])+'</article>').join(''));
 offset+=12;$('#more').hidden=offset>=results.length
}
function render(){
 $("#themes").hidden=only||!!type.value;document.querySelectorAll("[data-topic]").forEach(b=>b.classList.toggle("selected",b.dataset.topic===search.value));
 const words=norm(search.value).split(' ');
 results=(sort.value==='best'?ordered:catalog).filter(p=>(!only||liked.has(p[0]))&&(!type.value||p[2]===+type.value)&&words.every(s=>terms.get(p[0]).includes(s)));
 if(sort.value==='abc')results.sort((a,b)=>title(a).localeCompare(title(b),'pt-BR'));
 $('#total').textContent=results.length.toLocaleString('pt-BR')+(results.length===1?' anúncio':' anúncios');
 $('#active').innerHTML=only||search.value||type.value?'<button data-clear>'+(only?'Favoritos • Ver tudo':'Limpar filtros')+' ×</button>':'';
 grid.innerHTML=results.length?'':'<div class="empty"><h3>'+(only&&!liked.size?'Você ainda não salvou nenhuma peça.':'Nenhuma peça encontrada.')+'</h3><p>'+(only&&!liked.size?'Toque no coração de uma peça para guardá-la neste navegador.':'Tente outro nome ou retire um filtro.')+'</p><button data-clear>Ver catálogo completo</button></div>';offset=0;more()
}
function reset(c='',fav=false){search.value='';type.value=c;only=fav;sort.value='best';render()}
function go(){$('#catalogo').scrollIntoView()}
$('#saved').onclick=()=>{reset('',true);go()};
$('#searchBtn').onclick=()=>{reset();go();search.focus({preventScroll:true})};
search.oninput=type.onchange=sort.onchange=render;$('#more').onclick=more;render();
function stopPlayer(){
 const video=$('#detail video');
 if(video){video.pause();video.muted=true}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPlayer()});
function showPlayer(){
 const video=$('#detail video');
 const sound=document.createElement('button');
 sound.className='sound';
 sound.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="waves" d="M15.5 8a6 6 0 0 1 0 8M18.5 5a10 10 0 0 1 0 14"/><path class="mute" d="m16 10 5 5m0-5-5 5"/></svg><span></span>';
 const audible=()=>!video.muted&&video.volume>0;
 function sync(){
  sound.classList.toggle('active',audible());
  sound.querySelector('span').textContent=audible()?'Desativar som':'Ativar som';
 }
 sound.onclick=()=>{
  if(audible())video.muted=true;
  else{
   if(!video.volume)video.volume=0.6;
   video.muted=false;
   if(video.paused)video.play().catch(sync)
  }
  sync()
 };
 video.addEventListener('volumechange',sync);
 $('#detail .eyebrow').append(sound);
 sync();
 dialog.onkeydown=null;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 playClips()
}
$('#macro').onclick=()=>{
 stopPlayer();
 $('#detail').innerHTML='<div class="media macro"><video autoplay muted playsinline controls loop aria-label="Close da pintura de David Bowie" src="mv/close.mp4?v=8" poster="mv/close.webp"></video></div><div class="info"><div class="eyebrow">Filmagem original</div><h2>De perto</h2><p>Repare nas pinceladas que acompanham as mechas e no encontro entre o vermelho e o azul do raio.</p><p>Trecho ampliado e em câmera lenta da peça pintada à mão pela equipe do ateliê.</p><button class="btn dark" data-video="5569412901">Ver vídeo completo '+icon('play')+'</button><button class="btn" data-open="5569412901">Conhecer a peça '+icon('arrow')+'</button></div>';
 showPlayer()
};
function addShare(kind,id){
 const share=document.createElement('button');share.className='share';share.textContent=kind==='video'?'Copiar link do vídeo':'Copiar link da peça';$('.info').append(share);
 const link=new URL(location.href);link.hash='';link.search='?'+kind+'='+id;
 share.onclick=async()=>{try{await navigator.clipboard.writeText(link.href);share.textContent='Link copiado ✓'}catch{const box=document.createElement('input');box.value=link.href;box.readOnly=true;share.replaceWith(box);box.select()}};
}
function playFilm(f){
 if(!f)return;
 const index=films.indexOf(f);
 const product=byId.get(f.product||f.key);
 const action=product?'<button class="btn gold" data-open="'+product[0]+'">Ver peça no catálogo '+icon('arrow')+'</button>':
 f.query?'<button class="btn gold" data-collection="'+escapeText(f.query)+'">Explorar a coleção '+icon('arrow')+'</button>':
 '<a class="btn gold" href="#encomenda" data-custom>Encomendar uma peça '+icon('arrow')+'</a>';
 const about=f.copy||'Filmagem da peça pronta. Veja as fotos e o prazo de fabricação no catálogo.';
 stopPlayer();
 $('#detail').innerHTML='<div class="media screening '+(f.wide?'panorama':'')+'">'+movieTag(f,true)+'</div><div class="info screening-info"><div class="eyebrow">Filmagem original</div><h2>'+f.name+'</h2><p>'+about+'</p>'+action+
 '<div class="film-controls"><button class="thumbArrow prev" aria-label="Vídeo anterior" data-video="'+films[(index+films.length-1)%films.length].key+'">'+icon('arrow')+'</button><span>'+(index+1)+' / '+films.length+'</span><button class="thumbArrow next" aria-label="Próximo vídeo" data-video="'+films[(index+1)%films.length].key+'">'+icon('arrow')+'</button></div></div>';
 addShare('video',f.key);
 showPlayer();
}
function show(id){
 const p=byId.get(id);if(!p)return;
 const url='https://produto.mercadolivre.com.br/MLB-'+id+'-'+p[3],n=p[4].length;
 stopPlayer();
 $('#detail').innerHTML='<div class="media">'+('<img alt="'+title(p)+'" src="'+src(p,0,true)+'">'+(n>1?'<div class="thumbs"><button aria-label="Foto anterior" class="thumbArrow prev">'+icon('arrow')+'</button><span>1 / '+n+'</span><button aria-label="Próxima foto" class="thumbArrow next">'+icon('arrow')+'</button></div>':''))+'</div><div class="info"><div class="line"><span class="eyebrow">'+categories[p[2]]+'</span>'+like(id)+'</div><h2>'+title(p)+'</h2><p>'+escapeText(p[1])+'</p>'+(p[5]?'<strong>Prazo de fabricação • '+escapeText(p[5])+'</strong>':'')+'<p>Confira o preço de hoje, o frete e a previsão de entrega no Mercado Livre.</p><a target="_blank" rel="noopener" class="btn gold" href="'+escapeText(url)+'">Ver no Mercado Livre '+icon('arrow','out')+'</a>'+(movies.includes(id)?'<button class="btn" data-video="'+id+'">'+icon('play')+'Assistir ao vídeo</button>':'')+'</div>';
 dialog.onkeydown=null;
 if(n>1){let i=0;const move=d=>{i=(i+d+n)%n;const el=$('.media img');delete el.dataset.retry;el.src=src(p,i,true);$('.thumbs span').textContent=(i+1)+' / '+n};$('.thumbs .prev').onclick=()=>move(-1);$('.thumbs .next').onclick=()=>move(1);dialog.onkeydown=e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}
 addShare('peca',id);
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;playClips()
}
$('#exit').onclick=()=>dialog.close();dialog.onclose=()=>{if(dialog.open)return;stopPlayer();$('#detail').replaceChildren();playClips()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}});
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a');if(e.target===dialog)dialog.close();
 const menu=t?.id==='menu'&&!$('nav').classList.contains('open');$('nav').classList.toggle('open',menu);$('#menu').setAttribute('aria-expanded',menu);
 if(!t)return;const d=t.dataset;
 if(d.topic){search.value=search.value===d.topic?'':d.topic;render()}
 if(d.category!==undefined){reset(d.category);go()}
 if(d.clear!==undefined)reset();
 if(t.hash==='#catalogo')reset();
 if(d.open)show(d.open);
 if(d.video)playFilm(findFilm(d.video));
 if(d.collection){dialog.close();reset();search.value=d.collection;render();requestAnimationFrame(go)}
 if(d.custom!==undefined){dialog.close();requestAnimationFrame(()=>$('#encomenda').scrollIntoView())}
 if(d.like){
 const id=d.like;liked.has(id)?liked.delete(id):liked.add(id);
 try{localStorage.setItem('mv-likes',JSON.stringify([...liked]))}catch{}
 badge();document.querySelectorAll('[data-like="'+id+'"]').forEach(b=>b.setAttribute('aria-pressed',liked.has(id)));if(only)render()
 }
});

const initial=new URLSearchParams(location.search).get('peca');
const initialFilm=findFilm(new URLSearchParams(location.search).get('video'));
if(initialFilm||byId.has(initial)){if(initialFilm)playFilm(initialFilm);else show(initial);dialog.addEventListener('close',()=>history.replaceState(null,'',location.pathname+location.hash),{once:true})}

const glass=$('.lens'),detailImage=$('.portrait img');
detailImage.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 const box=detailImage.getBoundingClientRect(),bounds=$('.scene').getBoundingClientRect();
 const x=e.clientX-box.x,y=e.clientY-box.y;
 glass.classList.add('show');
 const z=Math.min(2.6,detailImage.naturalWidth/box.width);
 Object.assign(glass.style,{left:e.clientX-bounds.x+'px',top:e.clientY-bounds.y+'px',backgroundSize:box.width*z+'px '+box.height*z+'px',backgroundPosition:(glass.clientWidth/2-x*z)+'px '+(glass.clientHeight/2-y*z)+'px'});
});
for(const event of ['pointerleave','pointerdown','pointercancel'])detailImage.addEventListener(event,()=>glass.classList.remove('show'));
