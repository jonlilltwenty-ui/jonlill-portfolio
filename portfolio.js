'use strict';
const $ = (selector,el=document)=>el.querySelector(selector);
const $$ = (selector,el=document)=>[...el.querySelectorAll(selector)];
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const ids={
  "d0_0": "10x2m7c7rxc2eM6eVenVlhRyKRdq-55Tl",
  "d0_1": "1GjcmNuu4GcguDa6Xd30RNV_av0B97am4",
  "d0_2": "1N_Q18PUUFqDE9LPnWykOqVEIx3NPDDip",
  "d0_3": "1hzffqEhIqww-khCu_H911hYmDedYDOza",
  "d0_4": "19ULreH8fqh2vtA2ri8xU89AzbChrWYpM",
  "d0_6": "1ohf9ofyDIxCOWkgd9aqVgDBWqNiuGnCs",
  "d0_7": "19TTNB5s9hB392CmD0QKgS7_JVJVqB0Cq",
  "d0_8": "1LC_14lOniM09e3I3blh4x1tDHOMYxCPg",
  "d0_9": "11XZoceU1ftj5qmUmWe9VTEN8bTFXuFqq",
  "d0_10": "157XbI9F26YUEwFyZ8ecXlc-QqhretG3E",
  "s1_0": "1bXZtqaswHq6_3vtpHB1nWyl24tacKkWu",
  "s2_0": "13SQAbDB8s5RnLgYZrLfrvEXjyXVxs-RO",
  "s2_1": "1K4vNzGHFAI9PaewyNnPvr9OPwuE1FXFE",
  "s2_2": "1jJyQFvu1JLcHExw1NxiG0O6_l5QMiOP3",
  "b_0": "181vsbpPiB13YOuGpBiBGfrTzj3viy3Qk",
  "b_1": "1MM8sGgIMUPukc4xsah4wuEib7Ltp-kPM",
  "b_2": "10PCYZI4pfcpbfLS5kshmRKPyPOFOSgLf",
  "b_3": "1QJMn0pmE6w4WF4gpbKksO_IsFm-r-ukm",
  "b_4": "1Unm1SnDj30iaYE_g9S718z4beQQG49hl"
};
const movie=(id,name,type,cat,pos)=>({key:'d0_'+id,name,type,cat,id,video:true,pos,clip:[3,4,7,8,9].includes(id)});
const still=(key,src,name,type,cat="Design")=>({key,src,name,type,cat});
const works=[
 movie(0,'PNR Railway Safety Ambassador','1st Place · Explainer · 12:15','Motion'),
 movie(3,'RagnaGO','Game trailer','Motion'),
 movie(1,'Balik','Short film','Film','0% 0%'),
 movie(9,'University of the East','Campus video','Film'),
 still('s2_0','shirt0.jpg','NSTP officer polo','Apparel design','Apparel'),
 still(null,'creative.jpg','Creative services','Poster design'),
 movie(2,'Japan vlog','Travel video','Film','100% 0%'),
 movie(4,'Green Cobras','CLSU team reveal','Motion'),
 movie(8,'Wedding highlights','Event film','Film'),
 movie(6,'Discerned','Video edit','Film','0% 100%'),
 movie(7,'Short-form edit','Vertical video','Motion'),
 movie(10,'Unicoss Garage','Automotive edit','Film','100% 100%'),
 still('s1_0','logo.webp','San Pablo Colleges','NSTP logo'),
 still('s2_1','shirt1.jpg','NSTP classic shirt','Apparel design','Apparel'),
 still('s2_2','shirt2.jpg','NSTP chevron shirt','Apparel design','Apparel'),
 ...['1:1','4:5','3:4','16:9','4:3'].map((ratio,n)=>still('b_'+n,'border'+n+'.webp','NSTP social frame · '+ratio,'Social media design'))
];
const gallery=$('#projects'), more=$('#more'), viewer=$('#viewer');
let chosen='All',expanded=false,selection=works,queue=[],current=0;
const trophy='<svg aria-hidden="true"><use href="#trophy"/></svg>';
const filterWrap=$('.filters');
for (const name of ['All','Film','Motion','Design','Apparel']){
 const b=document.createElement('button'); b.textContent=name;
 b.onclick=()=>{chosen=name;expanded=false;refresh()};
 filterWrap.append(b);
}
function refresh(){
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(chosen===b.textContent)));
 selection=works.filter(p=>chosen==='All'||p.cat===chosen);
 gallery.replaceChildren();
 selection.slice(0,expanded?selection.length:6).forEach((p,i)=>{
  const btn=document.createElement('button');
  btn.className='card';btn.style.setProperty('--i',Math.min(i,5));
  const src=p.video?p.id===0?'pnr.webp':p.id+'.jpg':p.src;
  const img=p.pos?'<span class="illustration" style="--pos:'+p.pos+'"></span>':
   '<img alt="" class="'+(p.id===7?'portrait-film':!p.video&&p.key?'design':'')+'" src="assets/'+src+'" loading="'+(i<3?'eager':'lazy')+'">';
  const media=img+(p.clip?'<video aria-hidden="true" muted playsinline loop preload="none" class="'+(p.id===7?'portrait-film':'')+'"></video>':'')+
    (p.id===0?'<span class="lights"></span><span class="winner">'+trophy+'1st Place</span>':'')+(p.video?'<i class="play"></i>':'');
  btn.innerHTML='<span class="tile">'+media+'</span><span class="label">'+p.name+'</span><span class="type">'+p.type+'</span>';
  btn.onclick=()=>openWork(p,selection);
  const preview=$('video',btn);
  if(preview){
   const start=()=>{if(reduced.matches||viewer.open)return;
    if(!preview.src)preview.src='assets/'+p.id+'.mp4';
    preview.muted=true;preview.play().catch(()=>{});
   };
   preview.onplaying=()=>{if(!preview.paused)preview.classList.add('ready')};
   btn.onpointerenter=e=>{if(e.pointerType==='mouse')start()};
   btn.onfocus=()=>{if(btn.matches(':focus-visible'))start()};
   btn.onblur=()=>stop(preview);
  }
  btn.onpointermove=e=>{
    if(reduced.matches||e.pointerType!=='mouse')return;
    const r=btn.getBoundingClientRect();
    btn.style.setProperty('--rx',(0.5-(e.clientY-r.y)/r.height)*10+'deg');
    btn.style.setProperty('--ry',((e.clientX-r.x)/r.width-.5)*13+'deg');
  };
  btn.onpointerleave=()=>{if(preview)stop(preview)};
  gallery.append(btn);
 });
 more.textContent=expanded?'Show less −':'View all '+selection.length+' works +';
 more.setAttribute('aria-expanded',expanded);
 more.parentElement.hidden=selection.length<=6;
}
function stop(video){video.pause();video.classList.remove('ready')}
more.onclick=()=>{
 expanded=!expanded;refresh();
 if(!expanded)$('#work').scrollIntoView();
 else $$('.card')[6]?.focus({preventScroll:true});
};
$('.layout').onclick=e=>{
 const list=gallery.classList.toggle('list'),b=e.currentTarget;
 b.setAttribute('aria-pressed',list);b.title='Switch to '+(list?'grid':'list');b.setAttribute('aria-label',b.title);
};
refresh();
function openWork(p,all=works){
 $$('video',gallery).forEach(stop);
 queue=all;current=queue.indexOf(p);showWork();viewer.showModal();
}
function showWork(){
 const p=queue[current],id=ids[p.key],media=$('#media');
 $('#title').textContent=p.name;$('#kind').textContent=p.type;
 const source=$('#source');
 source.href=id?'https://drive.google.com/file/d/'+id+'/view':'assets/'+p.src;
 source.textContent=id?'Open in Drive ↗':'Open image ↗';
 $('.count').textContent=(current+1)+' / '+queue.length;
 if(p.reel){
  const reel=document.createElement("video");reel.controls=true;reel.playsInline=true;reel.autoplay=true;reel.src="assets/showreel.mp4";media.replaceChildren(reel);reel.play().catch(()=>{});
  const watch=document.createElement('button');
  watch.textContent="Watch PNR explainer ▶";watch.className='dialog-cta';watch.hidden=true;
  watch.onclick=()=>{current=1;showWork()};
  reel.ontimeupdate=()=>watch.hidden=reel.currentTime<16;
  media.append(watch);
  source.href=reel.src;source.textContent="Open reel ↗";
 }else if(p.video){
  const frame=document.createElement('iframe');
  frame.title=p.name;frame.allow='autoplay; fullscreen; encrypted-media; picture-in-picture';frame.allowFullscreen=true;
  frame.src='https://drive.google.com/file/d/'+id+'/preview';
  media.replaceChildren(frame);
 }else{
  const img=new Image();img.alt=p.name;img.src='assets/'+p.src;media.replaceChildren(img)
 }
}
const change=d=>{current=(current+d+queue.length)%queue.length;showWork()};
$('.prev').onclick=()=>change(-1);$('.next').onclick=()=>change(1);
$('.award').onclick=()=>openWork(works[0]);
$('.close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer&&!viewer.classList.contains('wide'))viewer.close()});
viewer.onclose=()=>{$('#media').replaceChildren();viewer.classList.remove('wide');if(document.fullscreenElement===viewer)document.exitFullscreen()};
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')change(-1);if(e.key==='ArrowRight')change(1)};
$('.expand').onclick=async()=>{
 if(document.fullscreenElement)return document.exitFullscreen();
 if(!viewer.classList.contains('wide')&&viewer.requestFullscreen){
  try{await viewer.requestFullscreen();return}catch{}
 }
 viewer.classList.toggle('wide')
};
const services=[
 ['Video editing','Short films, trailers and event highlights',[['Pr','Premiere Pro'],['Ae','After Effects'],['Cc','CapCut Pro']],'M3 4h18v16H3z M3 8h18M3 16h18M7 4v4M12 4v4M17 4v4M7 16v4M12 16v4M17 16v4'],
 ['Photo editing','Portrait retouching, poster design and social graphics',[['Ai','ChatGPT Pro'],['G','Gemini Plus']],'M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'],
 ['Web design','Responsive portfolios and interactive landing pages',[['H','HTML'],['C','CSS']],'M2 3h20v14H2zM12 17v4M7 21h10'],
 ['Coding projects','Web interactions and custom applications',[['JS','JavaScript'],['J','Java']],'m7 6-5 6 5 6M17 6l5 6-5 6M14 2l-4 20'],
 ['3D modeling','Game environments, props and product renders',[['B','Blender']],'M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10']
];
let active=0;
const accordion=$('#accordion'),gear=$('#gear'),tool=$('.tool-sprite'),stage=$('.model-stage');
services.forEach(([name,copy,tools,path],i)=>{
 const part=document.createElement('div');part.className='service';
 part.innerHTML='<button aria-controls="details'+i+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="'+path+'"/></svg>'+name+'</button><div class="details" id="details'+i+'">'+copy+'<div class="tools">'+tools.map(([icon,label])=>'<span><b aria-hidden="true">'+icon+'</b>'+label+'</span>').join('')+'</div></div>';
 $('button',part).onclick=e=>setService(i,e.currentTarget.getAttribute('aria-expanded')!=='true');
 accordion.append(part);
});
function setService(i,open=true){
 active=i;
 $$('.service').forEach((row,k)=>{
  $('button',row).setAttribute('aria-expanded',k===i&&open);
  $('.details',row).hidden=!(k===i&&open);
 });
 tool.hidden=i===4;stage.hidden=i!==4;
 tool.style.setProperty('--pos',[(i%2)*100+'%',Math.floor(i/2)*100+'%'].join(' '));
 gear.setAttribute('aria-label',services[i][0]+'. Show '+services[(i+1)%5][0]);
 if(i===4)requestAnimationFrame(sizeCubes);
 if(!reduced.matches)gear.animate([{opacity:.1,transform:'scale(.82) rotateY(-20deg)'},{opacity:1,transform:'none'}],{duration:370,easing:'ease-out'});
}
gear.onclick=()=>setService((active+1)%5);
gear.onpointermove=e=>{if(reduced.matches||e.pointerType!=='mouse')return;const r=gear.getBoundingClientRect();$('.object').style.transform='rotateY('+((e.clientX-r.x)/r.width-.5)*32+'deg) rotateX('+(0.5-(e.clientY-r.y)/r.height)*25+'deg)'};
gear.onpointerleave=()=>$('.object').style.transform='';
setService(0);
function sizeCubes(){$$('.cube').forEach(c=>c.style.setProperty('--depth',c.offsetWidth/2+'px'))}
for(const holder of [$('.mini-cube'),stage]){
 const cube=document.createElement('div');cube.className='cube';
 for(const t of ['rotateY(0deg)','rotateY(90deg)','rotateY(180deg)','rotateY(270deg)','rotateX(90deg)','rotateX(-90deg)']){
  const face=document.createElement('i');face.style.setProperty('--side',t);cube.append(face)
 }
 holder.append(cube);
}
sizeCubes();window.addEventListener('resize',sizeCubes);
$('.timeline').onclick=()=>openWork(works[0]);
$('.jeep').onclick=()=>openWork(works[2]);
$('.lamp').onclick=()=>$('.studio').classList.toggle('dim');
$('.model').onclick=()=>{setService(4);$('#services').scrollIntoView()};
let tipTimer;
$('.coffee').onclick=()=>{const t=$('.desk-tip');t.textContent='Coffee break! +1 energy';clearTimeout(tipTimer);tipTimer=setTimeout(()=>t.textContent='',2300)};
let tap=0;
$('.waving').onclick=()=>{
 $('.speech').textContent=['Hey!','Salamat!','Hi!'][tap++%3];
 if(!reduced.matches)$('.hand').animate([{transform:'rotate(0)'},{transform:'rotate(-16deg)'},{transform:'rotate(8deg)'},{transform:'none'}],{duration:440,iterations:2});
};
let timer;
$('#copy').onclick=async()=>{
 const status=$('.mail span'),mail=$('.mail a');
 try{await navigator.clipboard.writeText(mail.textContent.trim());status.textContent='Email copied!'}
 catch{const range=document.createRange();range.selectNodeContents(mail);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);status.textContent=document.execCommand('copy')?'Email copied!':'Select and copy email'}
 clearTimeout(timer);timer=setTimeout(()=>status.textContent='',2200)
};
const reelWork={name:'Showreel',type:'Jonlill Dalawampo · 20 seconds',reel:true};
$('.watch').onclick=()=>openWork(reelWork,[reelWork,...works]);
