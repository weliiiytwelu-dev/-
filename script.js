const $=id=>document.getElementById(id);
window.Telegram?.WebApp?.expand();
const DEF={name:'Алина',text:'Ты моя вселенная',extra:'',colors:'#ff4fc3 #38d9ff #a66bff',size:28,weight:'400',font:'Georgia',speed:1,count:220,psize:1.6,glow:12};
const FIELDS=[['name','Имя','text'],['text','Признание','text'],['extra','Фразы через запятую','text'],['colors','Цвета #rrggbb через пробел','text'],['pick','Добавить цвет','color'],['font','Шрифт',['Georgia','cursive','monospace','system-ui']],['weight','Толщина',['400','700']],['size','Размер текста','range',16,48,1],['speed','Скорость','range',.2,3,.1],['count','Частицы','range',50,2000,50],['psize','Размер частиц','range',.5,4,.1],['glow','Свечение','range',0,30,1]];
let cfg={...DEF},id='tree',time=0,paused=false,photos=[],audio,beep;
const final=s=>{const pro=isPremium(), list=s.colors.match(/#[0-9a-f]{6}/gi)||['#ff4fc3'];return{...s,colors:list.slice(0,pro?10:3),count:Math.min(+s.count,pro?2000:400),size:+s.size,glow:+s.glow,psize:+s.psize}};
function show(page){for(const p of document.querySelectorAll('.page'))p.hidden=p.id!==page;if(page==='mine')mine();if(page!=='editor')sound(false);}
function controls(){
 $('controls').replaceChildren(...FIELDS.map(([k,title,type,min,max,step])=>{
  const l=document.createElement('label');l.textContent=title;
  const el=document.createElement(Array.isArray(type)?'select':'input');
  if(Array.isArray(type))type.forEach(v=>el.add(new Option(v)));else{el.type=type;if(type==='range')Object.assign(el,{min,max,step});}
  el.value=k==='pick'?'#ffffff':cfg[k];
  el.oninput=()=>{if(k!=='pick')cfg[k]=el.value};
  if(k==='pick')el.onchange=()=>{cfg.colors+=' '+el.value;controls()};
  l.append(el);return l;}));
 if(id==='memory'){const f=document.createElement('input');f.type='file';f.accept='image/*';f.multiple=true;
  f.onchange=()=>photos=[...f.files].slice(0,6).map(x=>{const i=new Image();i.src=URL.createObjectURL(x);return i});$('controls').append(f);}
}
function open_(next,settings){id=next;cfg={...DEF,...settings};time=0;paused=false;controls();show('editor');scrollTo(0,0);}
$('cards').append(...Object.entries(ANIMS).map(([key,[title,info]])=>{
 const d=document.createElement('div');d.className='glass card';
 d.innerHTML=`<canvas data-id="${key}"></canvas><b>${title}</b><br><small>${info}</small><br><button>♡</button> <button>Открыть</button>`;
 const [fav,go]=d.querySelectorAll('button'), mark=()=>fav.textContent=store.get('fav',[]).includes(key)?'♥':'♡';
 fav.onclick=()=>{const f=store.get('fav',[]);store.set('fav',f.includes(key)?f.filter(x=>x!==key):[...f,key]);mark()};mark();
 go.onclick=d.querySelector('canvas').onclick=()=>open_(key);return d;}));
function mine(){
 const items=[...store.get('fav',[]).map(k=>['♥ '+ANIMS[k][0],k]),...store.get('saved',[]).map(x=>[x.cfg.name+' · '+ANIMS[x.id][0],x.id,x.cfg])];
 $('list').replaceChildren(...items.map(([title,k,s])=>{const b=document.createElement('button');b.textContent=title;b.onclick=()=>open_(k,s);return b;}));
 if(!items.length)$('list').textContent='Пока пусто';
}
function sound(on){clearInterval(beep);$('sound').textContent=on?'🔊':'🔇';if(!on)return;audio??=new AudioContext();audio.resume();
 let n=0;beep=setInterval(()=>{const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=[523,659,784,988][n++%4];g.gain.setValueAtTime(.05,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+1);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+1)},700);}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
$('surprise').onclick=()=>{const k=Object.keys(ANIMS);open_(k[Math.random()*k.length|0])};
$('restart').onclick=()=>time=0;
$('pause').onclick=()=>paused=!paused;
$('sound').onclick=()=>sound($('sound').textContent==='🔇');
$('full').onclick=()=>$('view').classList.add('full');
$('stage').onclick=()=>$('view').classList.remove('full');
$('reset').onclick=()=>{cfg={...DEF};controls()};
$('random').onclick=()=>{const hex=()=>'#'+(0x808080+(Math.random()*0x7f7f7f|0)).toString(16);Object.assign(cfg,{colors:[hex(),hex(),hex()].join(' '),speed:(.5+Math.random()).toFixed(1),glow:5+Math.random()*20|0,psize:(1+Math.random()*2).toFixed(1)});controls()};
$('save').onclick=()=>{store.set('saved',[{id,cfg},...store.get('saved',[])].slice(0,isPremium()?100:5));alert('Сохранено')};
$('share').onclick=async()=>{const url=location.origin+location.pathname+'?d='+encodeURIComponent(JSON.stringify({id,cfg}));
 try{if(navigator.share)await navigator.share({url});else{await navigator.clipboard.writeText(url);alert('Ссылка скопирована')}}catch{prompt('Скопируйте ссылку',url)}};
try{const d=JSON.parse(new URLSearchParams(location.search).get('d'));if(d&&ANIMS[d.id]){const s={};for(const k in DEF)if(['string','number'].includes(typeof d.cfg[k]))s[k]=String(d.cfg[k]);open_(d.id,s)}}catch{}

function fit(cv){const w=cv.clientWidth,h=cv.clientHeight,r=Math.min(devicePixelRatio,1.5);if(cv.width!==(w*r|0)||cv.height!==(h*r|0)){cv.width=w*r;cv.height=h*r}const c=cv.getContext('2d');c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,w,h);return[c,w,h]}
let last=0;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
requestAnimationFrame(function loop(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 const [b,W,H]=fit($('bg'));stars(b,W,H,now/1000,{count:calm?30:80,psize:1.4},calm?0:5);
 if(!$('editor').hidden){if(!paused)time+=dt*cfg.speed;const[c,w,h]=fit($('stage'));scene(c,id,w,h,time,final(cfg),photos);}
 else if(!$('home').hidden)for(const cv of document.querySelectorAll('.card canvas')){const r=cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;const[c,w,h]=fit(cv);scene(c,cv.dataset.id,w,h,3+(now/1000)%20,{...final(DEF),count:90,size:16,name:''});}
 requestAnimationFrame(loop);
});
