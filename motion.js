'use strict';
// Coordinates refer to the transparent 1254px portrait, independent of display size.
const portrait=$('.portrait'),sprite=$('.sprite'),face=$('canvas',sprite),base=$('img',sprite);
const ctx=face.getContext('2d');
let x=-.55,y=.1,flipped=false,blink=false,wink=false,visible=true,drawn=false;
function box(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
function eye(left,top,closed,side){
 const ink='#21110e',skin=side?'#f8ac7d':'#f8ad7c';
 const width=side?108:101, height=side?101:112;
 if(closed){
  box(left,top,width,height,skin);
  box(left-3,top+height*.52,width+6,19,ink);
  box(left+width-8,top+height*.52-15,24,16,ink);
  return
 }
 const dir=flipped?-x:x;
 const px=left+Math.round((width-62)*(dir+1)/2);
 const py=top+12+Math.round(y*12);
 box(left,top,width,height,'#ffebd6');
 box(left,top,width,18,'#edb392');
 box(px,py,62,height-24,ink);
 box(px+9,py+6,18,19,'#fffdf5');
 box(left,top-1,width,9,ink);
}
function paint(){
 if(!drawn)return;
 ctx.clearRect(0,0,1254,1254);
 ctx.save();
 if(flipped){ctx.translate(1254,0);ctx.scale(-1,1)}
 ctx.drawImage(base,0,0);
 eye(359,786,blink||wink,false);
 eye(608,820,blink,true);
 if(wink){
  box(507,965,80,25,'#faad7b');
  box(500,962,18,24,'#8a3824');box(518,980,65,15,'#8a3824');box(583,962,18,24,'#8a3824')
 }
 ctx.restore();
}
function turn(){
 const mx=reduced.matches?0:x,my=reduced.matches?0:y;
 if(mx>.32)flipped=true;
 else if(mx<-.12)flipped=false;
 sprite.style.transform='translateX(-50%) translate3d('+mx*1.3+'%,'+my*.44+'%,0) rotateY('+mx*13+'deg) rotateX('+(-my*8)+'deg) rotateZ('+mx*2+'deg)';
 $$('.portrait .star').forEach((s,i)=>s.style.translate=(-mx*(i+1)*8)+'px '+(-my*(i+1)*6)+'px');
 paint();
}
function loadSprite(){
 drawn=true;paint();sprite.classList.add('loaded');
 if(reduced.matches)return;
 // Assemble the portrait in a staggered pixel wipe.
 const start=performance.now();
 function loadFrame(t){
  const elapsed=t-start;
  paint();
  for(let i=0;i<20;i++)for(let j=0;j<20;j++){
   if(elapsed<(19-j)*13+((i*17+j*23)%31)*9)ctx.clearRect(i*63,j*63,63,63)
  }
  if(elapsed<560)requestAnimationFrame(loadFrame);
 }
 requestAnimationFrame(loadFrame)
}
if(base.complete&&base.naturalWidth)loadSprite();else base.onload=loadSprite;
function blinkAgain(){
 setTimeout(()=>{
  if(visible&&!reduced.matches&&!wink&&!document.hidden){blink=true;paint();setTimeout(()=>{blink=false;paint()},130)}
  blinkAgain();
 },2700+Math.random()*3800)
}
blinkAgain();
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(portrait);
let pending=false,cx,cy;
const clamp=v=>Math.max(-1,Math.min(v,1));
function follow(e){
 if(!visible||reduced.matches||viewer.open)return;
 cx=e.clientX;cy=e.clientY;
 if(pending)return;
 pending=true;
 requestAnimationFrame(()=>{
  pending=false;
  const r=portrait.getBoundingClientRect();
  x=clamp((cx-r.x-r.width*.48)/(r.width*.39));y=clamp((cy-r.y-r.height*.66)/(r.height*.38));
  // Eight directional poses with finer pupil movement inside each pose.
  const direction=(Math.round(Math.atan2(y,x)/(Math.PI/4))+8)%8;
  portrait.dataset.look=['e','se','s','sw','w','nw','n','ne'][direction];
  turn()
 });
}
window.addEventListener('pointermove',follow,{passive:true});
window.addEventListener('pointerdown',follow,{passive:true});
window.addEventListener('scroll',()=>{if(visible&&scrollY>40&&!reduced.matches&&!viewer.open&&y!==1){y=1;turn()}},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{x=-.55;y=.1;turn()});
let reset;
portrait.onclick=()=>{
 wink=true;paint();clearTimeout(reset);reset=setTimeout(()=>{wink=false;paint()},720);
 if(!reduced.matches){
  portrait.animate([{translate:'0'},{translate:'0 -1.5%'},{translate:'0'}],{duration:330});
  $$('.star',portrait).forEach(s=>s.animate([{scale:'1'},{scale:'1.7',rotate:'90deg'},{scale:'1',rotate:'180deg'}],{duration:600}));
 }
};
if(!reduced.matches){
 sprite.animate([{scale:'1 1'},{scale:'1.006 0.99'},{scale:'1 1'}],{duration:3750,iterations:Infinity,easing:'ease-in-out'});
 const observer=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return;
  target.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:610,easing:'cubic-bezier(.18,.76,.3,1)'});
  observer.unobserve(target);
 }),{threshold:.1});
 $$('.reveal').forEach(el=>observer.observe(el));
}
// A short tile dissolve accents deliberate section changes without blocking input.
for(const link of $$('a[href^="#"]')){
 link.addEventListener('click',e=>{
  if(reduced.matches||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const sheet=document.createElement('canvas');
  sheet.width=24;sheet.height=Math.ceil(innerHeight*24/innerWidth);
  sheet.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:10;pointer-events:none;image-rendering:pixelated';
  sheet.setAttribute('aria-hidden','true');document.body.append(sheet);
  const brush=sheet.getContext('2d'),start=performance.now();
  brush.fillStyle='#e50d05';
  function dissolve(t){
   const v=(t-start)/610;
   if(v>=1){sheet.remove();return}
   brush.clearRect(0,0,sheet.width,sheet.height);
   for(let row=0;row<sheet.height;row++)for(let col=0;col<24;col++){
    const lag=(col*.6/24+row*.4/sheet.height)*.62+((col*11+row*7)%9)*.018;
    if(v>=lag&&v-lag<.17)brush.fillRect(col,row,1,1);
   }
   requestAnimationFrame(dissolve)
  }
  requestAnimationFrame(dissolve)
 });
}
