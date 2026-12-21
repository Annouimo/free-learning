const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
const current=()=>Reveal.getCurrentSlide();
const step=()=>(Reveal.getIndices().f??-1)+1;
function redraw(animate){
 current()?.draw?.(step(),animate&&motion()&&!Reveal.isOverview());
}
function next(){
 if(!current().finish?.())Reveal.next();
}
function jump(id,f=-1){
 Reveal.slide(Reveal.getIndices(document.getElementById(id)).h,0,f);
}
const actions={
 prev:()=>Reveal.prev(),last:()=>Reveal.prev(),back2:()=>Reveal.prev(),
 begin:next,start:next,next,join:next,again:()=>redraw(true),
 skip:()=>jump('map-4'),review:()=>jump('act-3',5),home:()=>jump('cover')
};
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-action]');
 if(button&&!Reveal.isOverview())actions[button.dataset.action]();
});
Reveal.on('slidechanged',e=>{
 e.previousSlide?.finish?.();
 redraw(!e.previousSlide||Reveal.getIndices(e.previousSlide).h<e.indexh);
});
for(const event of ['fragmentshown','fragmenthidden']){
 Reveal.on(event,e=>{
  if(current()?.contains(e.fragment))redraw(event==='fragmentshown');
 });
}
Reveal.on('overviewshown',()=>current()?.finish?.());
Reveal.on('overviewhidden',()=>redraw(false));
Reveal.initialize({
 plugins:window.RevealNotes?[RevealNotes]:[],
 width:1600,height:900,margin:0.008,center:false,controls:false,progress:false,
 transition:'fade',transitionSpeed:'fast',backgroundTransition:'none',
 hash:true,fragmentInURL:true,scrollActivationWidth:null,touch:true,
 keyboardCondition:e=>{
  if(Reveal.isOverview()||Reveal.isPaused())return true;
  if(!e.shiftKey&&['ArrowRight','PageDown',' ','n'].includes(e.key)&&current()?.finish?.()){
   e.preventDefault();return false;
  }
  return !e.repeat;
 },
 keyboard:{82:()=>redraw(true)}
}).then(()=>redraw(false));
