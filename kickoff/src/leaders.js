const panel=document.querySelector('dialog');
function closeCase(){
 panel.querySelector('iframe')?.remove();
 panel.close();
 Reveal.configure({keyboard:true,touch:true});
}
function showCase(name){
 if(!panel.open){
  Reveal.configure({keyboard:false,touch:false});
  panel.showModal();
 }
 if(!name)return;
 const frame=document.createElement('iframe');
 frame.title='案例演示';
 const key=name==='rank'?'algebra':name;
 frame.onload=()=>{
  frame.contentWindow.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();closeCase()}
  },true);
  frame.focus();
 };
 frame.name=name;
 const embedded=document.getElementById(key+'-source');
 if(embedded)frame.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(embedded.textContent),c=>c.charCodeAt(0)));
 else frame.src=key+'.html';
 panel.append(frame);
}
panel.oncancel=e=>{e.preventDefault();closeCase()};
panel.querySelector('button').onclick=closeCase;
document.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>showCase(b.dataset.case));
window.addEventListener('keydown',e=>{
 if(panel.open||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key.toLowerCase()==='e'&&!e.repeat)showCase();
});
Reveal.initialize({width:1600,height:900,margin:.008,center:false,controls:false,transition:'fade',hash:true,scrollActivationWidth:null});
