(()=>{
const $=id=>document.getElementById(id),canvas=$('game'),ctx=canvas.getContext('2d'),track=$('track');
let x=216,target=216,score=0,life=3,frame=0,speed=4,offset=0,cars=[],running=false,paused=false,drag=false,raf=0;
function rect(a,b,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(a,b,w,h,r);ctx.fill()}
function car(a,b,color){
 ctx.fillStyle='#0006';ctx.fillRect(a+5,b+7,40,78);rect(a,b,48,83,10,color);
 rect(a+6,b+9,36,23,5,'#9cc8d8');rect(a+7,b+39,34,21,4,'#253744');rect(a+7,b+64,34,11,3,'#17232d');
 ctx.fillStyle='#f8e9ae';ctx.fillRect(a+5,b+2,10,5);ctx.fillRect(a+33,b+2,10,5);
 ctx.fillStyle='#ef5149';ctx.fillRect(a+5,b+76,9,5);ctx.fillRect(a+34,b+76,9,5);
 ctx.fillStyle='#15191e';ctx.fillRect(a-4,b+15,5,17);ctx.fillRect(a+47,b+15,5,17);ctx.fillRect(a-4,b+58,5,17);ctx.fillRect(a+47,b+58,5,17);
}
function draw(){
 ctx.fillStyle='#287344';ctx.fillRect(0,0,480,640);ctx.fillStyle='#34383c';ctx.fillRect(48,0,384,640);
 ctx.fillStyle='#eee2bd';ctx.fillRect(48,0,5,640);ctx.fillRect(427,0,5,640);
 ctx.strokeStyle='#eee';ctx.lineWidth=5;ctx.setLineDash([35,30]);ctx.lineDashOffset=-offset;
 [144,240,336].forEach(a=>{ctx.beginPath();ctx.moveTo(a,0);ctx.lineTo(a,640);ctx.stroke()});ctx.setLineDash([]);
 for(let y=-30;y<640;y+=100){ctx.fillStyle='#d9dfbd';ctx.fillRect(12,y+(offset%100),18,5);ctx.fillRect(450,y+(offset%100),18,5)}
 cars.forEach(t=>car(t.x,t.y,t.color));car(x,510,'#e53935');
}
function end(){running=false;cancelAnimationFrame(raf);$('overlay').classList.remove('hidden');$('message').innerHTML=`بازی تمام شد!<br>امتیاز نهایی: <b>${score}</b>`;$('start').textContent='دوباره بازی کن'}
function tick(){
 if(!running||paused)return;
 frame++;speed=4+Math.min(7,score/150);offset=(offset+speed)%65;x+=(target-x)*.24;x=Math.max(57,Math.min(375,x));
 if(frame%Math.max(28,75-Math.floor(speed*5))===0){let lane=[95,192,289,386][Math.floor(Math.random()*4)];if(!cars.some(t=>Math.abs(t.x-lane)<15&&t.y<145))cars.push({x:lane,y:-95,color:['#2196f3','#ffca28','#ab47bc','#eee','#ff7043'][Math.floor(Math.random()*5)],hit:false})}
 cars.forEach(t=>{t.y+=speed;if(!t.hit&&x<t.x+43&&x+48>t.x+5&&510<t.y+77&&593>t.y+5){t.hit=true;life--;t.y=750;if(life<=0)end()}if(!t.hit&&t.y>640){t.hit=true;score+=10}});
 cars=cars.filter(t=>t.y<750);if(frame%4===0)score++;
 $('score').textContent=score;$('speed').textContent=1+Math.floor(speed-4);$('life').textContent=life;draw();
 if(running&&!paused)raf=requestAnimationFrame(tick);
}
function start(){cancelAnimationFrame(raf);x=216;target=216;score=0;life=3;frame=0;speed=4;offset=0;cars=[];running=true;paused=false;$('overlay').classList.add('hidden');$('pause').textContent='⏸ توقف';draw();raf=requestAnimationFrame(tick)}
function move(e){const r=canvas.getBoundingClientRect();target=Math.max(57,Math.min(375,(e.clientX-r.left)/r.width*480-24))}
track.addEventListener('pointerdown',e=>{if(!running||paused)return;drag=true;track.setPointerCapture(e.pointerId);move(e)});
track.addEventListener('pointermove',e=>{if(drag)move(e)});
track.addEventListener('pointerup',()=>drag=false);track.addEventListener('pointercancel',()=>drag=false);
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')target=Math.max(57,target-45);if(e.key==='ArrowRight')target=Math.min(375,target+45)});
$('start').addEventListener('click',start);$('restart').addEventListener('click',start);
$('pause').addEventListener('click',()=>{if(!running)return;paused=!paused;$('pause').textContent=paused?'▶️ ادامه':'⏸ توقف';if(!paused)raf=requestAnimationFrame(tick)});
draw();
let installPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('install').classList.remove('hidden')});
$('install').addEventListener('click',async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('install').classList.add('hidden')});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.error));
})();