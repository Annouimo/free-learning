Reveal.initialize({width:1600,height:900,margin:.008,center:false,controls:false,transition:'fade',hash:true,scrollActivationWidth:null});

const el=id=>document.getElementById(id);
for(let i=-4;i<9;i++){
 el('mesh').innerHTML+='<path d="M'+(135+50*i)+' 0v202 M0 '+(165-50*i)+'h460"/>';
}
const paths=document.querySelectorAll('.paths button');
const explanations=[
 '高度不变，底边不动。越高的点右移越远，正方形就变成了平行四边形。',
 '怎样让字母倾斜？把每个点 (x, y) 移到 (x + y, y)，底边不动，顶部向右移。',
 '先看两个基向量。(1, 0) 不动，(0, 1) 变成 (1, 1)。这就是变换矩阵的两列。'
];
function selectPath(i){
 paths.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 el('matrixText').textContent=explanations[i];
 el('glyph').style.display=i===1?'':'none';
 el('basis').style.display=i===2?'':'none';
}
paths.forEach((b,i)=>b.onclick=()=>selectPath(i));
selectPath(0);
const sliders=[...document.querySelectorAll('#sliders input')];
let shot;
function updateShot(){
 const [height,angle,speed]=sliders.map(s=>+s.value);
 const g=9.81,d=10,dy=3.05-height,scale=28;
 const theta=Math.PI/4+Math.atan2(dy,d)/2;
 const min=Math.sqrt(g*(Math.hypot(d,dy)+dy));
 const rad=angle*Math.PI/180;
 sliders.forEach((s,i)=>s.nextElementSibling.value=s.value+[' m','°',' m/s'][i]);
 function point(a,v,x){
  const y=x*Math.tan(a)-g*x*x/(2*(v*Math.cos(a))**2);
  return [30+scale*x,82+scale*(dy-y)];
 }
 function trajectory(a,v){
  return Array.from({length:101},(_,i)=>point(a,v,d*i/100)).map(p=>p.join(',')).join(' L');
 }
 el('actual').setAttribute('d','M'+trajectory(rad,speed));
 el('best').setAttribute('d','M'+trajectory(theta,min));
 el('optimum').textContent='虚线　'+(theta*180/Math.PI).toFixed(1)+'° · '+min.toFixed(2)+' m/s（10 m，无风阻）';
 shot=t=>point(rad,speed,Math.min(d,t*speed*Math.cos(rad)));
}
sliders.forEach(s=>s.oninput=updateShot);
updateShot();
let running=false;
function animateDemo(t){
 running=Reveal.getCurrentSlide()===el('explore');
 if(!running)return;
 const k=(1-Math.cos(t*Math.PI/2400))/2;
 el('shear').setAttribute('transform','matrix(1 0 '+(-k)+' 1 '+165*k+' 0)');
 const [x,y]=shot(t%5000/2000);
 el('ball').setAttribute('cx',x);
 el('ball').setAttribute('cy',y);
 el('ball').style.visibility=y>168?'hidden':'visible';
 requestAnimationFrame(animateDemo);
}
Reveal.on('slidechanged',()=>{if(!running)animateDemo(performance.now())});
Reveal.on('ready',()=>{if(!running)animateDemo(performance.now())});
