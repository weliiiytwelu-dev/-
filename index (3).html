<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Love Animations</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:radial-gradient(circle at top,#2a1050,#07050f 60%);color:#fff;font:16px/1.4 system-ui,sans-serif}
main{max-width:640px;margin:auto;padding:16px}
h1{text-align:center;font:italic 36px Georgia,serif;text-shadow:0 0 20px #f5a}
.card,.panel{background:#ffffff12;border:1px solid #ffffff26;border-radius:18px;backdrop-filter:blur(12px);padding:12px;margin-bottom:14px}
canvas{display:block;width:100%;border-radius:12px;background:#05030c}
.card canvas{height:160px;cursor:pointer}
#stage{height:60vh;touch-action:manipulation}
#stage.full{position:fixed;inset:0;height:100%;z-index:5;border-radius:0}
button,input,select,textarea{font:inherit;color:#fff;border-radius:12px;border:1px solid #ffffff30;background:#ffffff14;padding:10px;width:100%;margin-top:8px}
option{color:#000}
input[type=color]{height:44px;padding:4px}
button{cursor:pointer;transition:.2s}
button:active{transform:scale(.97)}
.main{background:linear-gradient(90deg,#e4488f,#7b4dff);box-shadow:0 0 22px #e4488f88}
.row{display:flex;gap:8px;align-items:center;justify-content:space-between}
[hidden]{display:none!important}
dialog{background:#150d2b;color:#fff;border:1px solid #ffffff30;border-radius:18px;width:92%;max-width:420px}
#load{position:fixed;inset:0;background:#07050f;display:grid;place-items:center;font-size:60px;z-index:9;transition:.6s}
fieldset{border:0;padding:0;margin:0}
fieldset:disabled{opacity:.45}
</style>
</head>
<body>
<div id="load">💗</div>
<main>
<section id="home">
  <h1>Love Animations</h1>
  <div id="cards"></div>
  <button id="surprise">🎁 Сюрприз</button>
  <button id="premium" class="main">✨ Premium</button>
</section>
<section id="editor" hidden>
  <canvas id="stage"></canvas>
  <div class="row"><button id="back">← Назад</button><button id="full">⛶ На весь экран</button></div>
  <button id="run" class="main">▶ Запустить анимацию</button>
  <div class="panel">
    <input id="name" maxlength="20" placeholder="Имя девушки">
    <textarea id="text" rows="3" placeholder="Своё признание (каждая фраза с новой строки)"></textarea>
    <button id="random">Случайная фраза</button>
    <label>Скорость<input id="speed" type="range" min="0.3" max="2.5" step="0.1"></label>
    <div class="row"><label>Основной цвет<input id="c1" type="color"></label><label>Дополнительный<input id="c2" type="color"></label></div>
    <label>Размер текста<input id="size" type="range" min="0.6" max="1.6" step="0.1"></label>
    <label>Яркость эффектов<input id="glow" type="range" min="0" max="2" step="0.1"></label>
    <button id="share">🔗 Поделиться</button>
  </div>
  <div class="panel">
    <b>Premium</b> <small id="status"></small>
    <fieldset id="pro">
      <input id="extra" placeholder="Ещё до 8 цветов: #ff0000 #00ff88">
      <select id="font"><option value="Georgia">Классический шрифт</option><option value="cursive">Рукописный</option><option value="monospace">Кодовый</option><option value="system-ui">Современный</option></select>
      <select id="fx"><option value="">Без доп. частиц</option><option value="❤">Сердца</option><option value="❄">Снег</option><option value="✦">Искры</option></select>
      <select id="dir"><option value="up">Частицы вверх</option><option value="down">Вниз</option><option value="left">Влево</option><option value="right">Вправо</option></select>
      <select id="mix"><option value="">Без комбинации</option><option value="tree">+ Ёлка</option><option value="space">+ Вселенная</option></select>
      <label>Свечение букв (волна)<input id="letters" type="range" min="0" max="40"></label>
      <label>Кометы<input id="comets" type="range" min="0" max="8"></label>
      <select id="trans"><option value="fade">Переход: растворение</option><option value="zoom">Приближение</option><option value="slide">Выезд</option></select>
      <button id="save">💾 Сохранить настройки и шаблон</button>
      <button id="restore">Загрузить сохранённое</button>
    </fieldset>
  </div>
</section>
</main>
<dialog id="shop"><h2>Premium</h2><div id="plans"></div><button id="close">Закрыть</button></dialog>
<script>
const $ = id => document.getElementById(id);
const tg = window.Telegram?.WebApp; tg?.ready(); tg?.expand();
const store = {
  get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const SCENES = {tree:'Christmas Tree', love:'Love Confession', space:'Universe of Her Name'};
const defaults = {name:'Алина', text:'Ты моё чудо\nС тобой тепло\nЯ тебя люблю', speed:1, c1:'#ff5fa2', c2:'#6ad5ff', size:1, glow:1,
  extra:'', font:'Georgia', fx:'', dir:'up', mix:'', letters:0, comets:0, trans:'fade'};
const proKeys = ['extra','font','fx','dir','mix','letters','comets','trans'];
let cfg = {...defaults}, scene = 'tree', start = 0, shared = false;

const isPro = () => (store.get('proUntil') || 0) > Date.now();
function active(){
  if (isPro() || shared) return cfg;
  const c = {...cfg};
  proKeys.forEach(k => c[k] = defaults[k]);
  c.text = c.text.split('\n').slice(0,3).join('\n');
  return c;
}
const rnd = i => { const x = Math.sin(i*99.7)*43758.5; return x - Math.floor(x); };

function paint(ctx,w,t,c){
  const list = [c.c1, c.c2, ...(c.extra.match(/#[0-9a-f]{6}/gi) || []).slice(0,8)];
  const shift = (t*60) % w, g = ctx.createLinearGradient(shift-w, 0, shift+w, 0);
  const all = [...list, ...list, list[0]];
  all.forEach((col,i) => g.addColorStop(i/(all.length-1), col));
  return g;
}
function dot(ctx,x,y,r,col){ ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); }

function text(ctx,str,x,y,px,w,t,c){
  px *= c.size;
  ctx.font = `${px}px ${c.font}`;
  const wide = ctx.measureText(str).width;
  if (wide > w*.9) { px *= w*.9/wide; ctx.font = `${px}px ${c.font}`; }
  ctx.fillStyle = paint(ctx,w,t,c);
  ctx.shadowColor = c.c1; ctx.shadowBlur = 14*c.glow;
  ctx.textAlign = 'left';
  let left = x - ctx.measureText(str).width/2;
  if (+c.letters) [...str].forEach((ch,i) => {
    ctx.shadowBlur = c.letters*(.5+.5*Math.sin(t*3-i*.6));
    ctx.fillText(ch,left,y); left += ctx.measureText(ch).width;
  });
  else ctx.fillText(str,left,y);
  ctx.shadowBlur = 0; ctx.textAlign = 'center';
}

function tree(ctx,w,h,t,c){
  const n = 320, shown = Math.min(n, t*80);
  for (let i=0;i<shown;i++){
    const k = Math.sqrt(i/n), a = i*2.4 + t*.6;
    const r = k*(.6+.4*((k*5)%1))*Math.min(w*.38,h*.35);
    const p = Math.min(1,(shown-i)/60);
    const x = w/2 + Math.cos(a)*r, y = h*.16 + k*h*.6;
    ctx.globalAlpha = .45 + .55*Math.abs(Math.sin(t*2+i));
    dot(ctx, x*p + rnd(i)*w*(1-p), y*p + rnd(i+1)*h*(1-p), 1+(c.glow*1.2)*rnd(i+2), i%3 ? c.c2 : c.c1);
  }
  ctx.globalAlpha = 1;
  if (t>4) text(ctx,'★',w/2,h*.16,34,w,t,c);
  if (t>4.5) text(ctx,c.name,w/2,h*.9,h*.08,w,t,c);
}

function love(ctx,w,h,t,c){
  for (let i=0;i<24;i++){
    ctx.globalAlpha = .35; ctx.fillStyle = i%2 ? c.c1 : c.c2;
    ctx.font = `${10+rnd(i)*18}px serif`;
    ctx.fillText('❤', rnd(i+5)*w + Math.sin(t+i)*12, h - ((t*(20+rnd(i)*40)+rnd(i+9)*h)%h));
  }
  const lines = [c.name, ...c.text.split('\n').filter(s => s.trim())];
  const i = Math.floor(t/3) % lines.length, p = Math.min(1,(t%3)/.8);
  ctx.save(); ctx.globalAlpha = Math.min(p, (3 - t%3)/.5);
  if (c.trans==='zoom'){ ctx.translate(w/2,h/2); ctx.scale(.4+.6*p,.4+.6*p); ctx.translate(-w/2,-h/2); }
  if (c.trans==='slide') ctx.translate((1-p)*w,0);
  text(ctx,lines[i],w/2,h/2,h*.09,w,t,c);
  ctx.restore();
}

const cache = new Map();
function points(name,w,h,c){
  const key = [name,w|0,h|0,c.size,c.font].join();
  if (!cache.has(key)){
    const o = document.createElement('canvas'); o.width = w|0; o.height = h|0;
    const x = o.getContext('2d');
    x.font = `bold ${Math.min(h*.2, w*1.4/Math.max(3,name.length))*c.size}px ${c.font}`;
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(name,w/2,h/2,w*.94);
    const d = x.getImageData(0,0,o.width,o.height).data, p = [];
    for (let py=0;py<o.height;py+=4) for (let px=0;px<o.width;px+=4)
      if (d[(py*o.width+px)*4+3]>128) p.push([px,py]);
    if (cache.size>20) cache.clear();
    cache.set(key,p);
  }
  return cache.get(key);
}
function space(ctx,w,h,t,c){
  [[.25,.25,c.c1],[.75,.7,c.c2]].forEach(([x,y,col]) => {
    const g = ctx.createRadialGradient(x*w,y*h,0,x*w,y*h,w*.6);
    g.addColorStop(0,col); g.addColorStop(1,'transparent');
    ctx.globalAlpha = .18*c.glow; ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
  });
  for (let i=0;i<150;i++){
    ctx.globalAlpha = .3+.7*Math.abs(Math.sin(t+i));
    dot(ctx, (rnd(i)*w + t*rnd(i+3)*8)%w, rnd(i+1)*h, rnd(i+2)*1.6, '#fff');
  }
  ctx.globalAlpha = 1;
  [[.15,.8,18],[.85,.18,11]].forEach(([x,y,r],i) => {
    dot(ctx,x*w,y*h,r,i?c.c2:c.c1);
    ctx.strokeStyle = '#fff6'; ctx.beginPath(); ctx.ellipse(x*w,y*h,r*1.8,r*.5,-.4,0,7); ctx.stroke();
  });
  const p = 1 - Math.pow(1-Math.min(1,t/4),3);
  ctx.fillStyle = paint(ctx,w,t,c);
  points(c.name,w,h,c).forEach(([x,y],i) => {
    ctx.beginPath();
    ctx.arc(rnd(i)*w*(1-p)+x*p, rnd(i+7)*h*(1-p)+y*p, 1.5+Math.sin(t*3+i)*.6, 0, 7);
    ctx.fill();
  });
}
const draws = {tree,love,space};

function render(canvas,id,t,c){
  const w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(devicePixelRatio,1.5);
  if (!w) return;
  if (canvas.width !== (w*d|0) || canvas.height !== (h*d|0)) { canvas.width = w*d; canvas.height = h*d; }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(d,0,0,d,0,0); ctx.clearRect(0,0,w,h); ctx.textAlign = 'center';
  if (c.mix && c.mix!==id) draws[c.mix](ctx,w,h,t,c);
  draws[id](ctx,w,h,t,c);
  ctx.globalAlpha = .8;
  if (c.fx) for (let i=0;i<40;i++){
    const m = t*(30+rnd(i)*50);
    let x = rnd(i+2)*w, y = rnd(i+4)*h;
    if (c.dir==='up') y = (y-m%h+h)%h; else if (c.dir==='down') y = (y+m)%h;
    else if (c.dir==='left') x = (x-m%w+w)%w; else x = (x+m)%w;
    ctx.fillStyle = i%2 ? c.c1 : c.c2; ctx.font = '14px serif'; ctx.fillText(c.fx,x,y);
  }
  for (let i=0;i<c.comets;i++){
    const x = (t*200+rnd(i)*w*3)%(w*2), y = rnd(i+8)*h*.6 + x*.2;
    ctx.strokeStyle = c.c2; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-40,y-8); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function loop(now){
  const t = now/1000;
  if ($('editor').hidden) document.querySelectorAll('.card canvas').forEach(cv =>
    render(cv, cv.dataset.id, t%12, {...defaults, size:.9}));
  else render($('stage'), scene, (t-start)*cfg.speed, active());
  requestAnimationFrame(loop);
}
const restart = () => start = performance.now()/1000;

function fill(){
  Object.keys(defaults).forEach(k => $(k).value = cfg[k]);
  const pro = isPro();
  $('pro').disabled = !pro;
  $('status').textContent = pro ? 'активен' : 'недоступен в бесплатной версии (до 3 фраз, 2 цвета)';
  $('text').hidden = $('random').hidden = scene !== 'love';
}
function open(id){ scene = id; $('home').hidden = true; $('editor').hidden = false; fill(); restart(); scrollTo(0,0); }

function cards(){
  const fav = store.get('fav') || [];
  $('cards').replaceChildren(...Object.keys(SCENES).sort((a,b) => fav.includes(b)-fav.includes(a)).map(id => {
    const el = document.createElement('div'); el.className = 'card';
    el.innerHTML = `<canvas data-id="${id}"></canvas><div class="row"><b>${SCENES[id]}</b><button style="width:auto">${fav.includes(id)?'♥':'♡'}</button></div>`;
    el.querySelector('canvas').onclick = () => open(id);
    el.querySelector('button').onclick = () => {
      store.set('fav', fav.includes(id) ? fav.filter(f => f!==id) : [...fav,id]); cards();
    };
    return el;
  }));
}

Object.keys(defaults).forEach(k => $(k).oninput = e => cfg[k] = e.target.value);
$('run').onclick = () => { restart(); scrollTo({top:0,behavior:'smooth'}); };
$('stage').onclick = () => { if ($('stage').classList.contains('full')) $('stage').classList.remove('full'); else restart(); };
$('full').onclick = () => { $('stage').classList.add('full'); tg?.requestFullscreen?.(); };
$('back').onclick = () => { shared = false; $('editor').hidden = true; $('home').hidden = false; };
$('surprise').onclick = () => open(Object.keys(SCENES)[Math.random()*3|0]);
$('random').onclick = () => {
  const p = ['Ты мой самый тёплый свет','Рядом с тобой я дома','Ты делаешь мир добрее','Я выбираю тебя'];
  cfg.text = p[Math.random()*p.length|0]; $('text').value = cfg.text; restart();
};
$('save').onclick = () => { store.set('saved',cfg); alert('Сохранено'); };
$('restore').onclick = () => { const s = store.get('saved'); if (s) { cfg = {...defaults,...s}; fill(); } else alert('Пока ничего не сохранено'); };
$('share').onclick = async () => {
  const url = location.origin + location.pathname + '?d=' + encodeURIComponent(JSON.stringify({...active(),scene}));
  const link = 'https://t.me/share/url?url=' + encodeURIComponent(url);
  if (tg?.initData) tg.openTelegramLink(link);
  else try { await navigator.clipboard.writeText(url); alert('Ссылка скопирована'); } catch { prompt('Скопируйте ссылку', url); }
};

// Демо-оплата. Для настоящей: здесь запросить у своего сервера счёт и открыть его через tg.openInvoice
function buy(days){
  if (!confirm('Демо-покупка: деньги и звёзды не списываются. Включить Premium?')) return;
  store.set('proUntil', days ? Date.now()+days*864e5 : 9e15);
  $('shop').close(); alert('Premium включён');
  if (!$('editor').hidden) fill();
}
[[50,10,'10 дней: попробовать всё'],[100,30,'30 дней: для праздников'],[250,182,'6 месяцев: для пары'],[500,365,'1 год: все даты'],[1000,0,'Навсегда']].forEach(([s,days,info]) => {
  const el = document.createElement('div'); el.className = 'card';
  el.innerHTML = `<b>⭐ ${s}</b><div>${info}</div><button class="main">Купить</button>`;
  el.querySelector('button').onclick = () => buy(days);
  $('plans').append(el);
});
$('premium').onclick = () => $('shop').showModal();
$('close').onclick = () => $('shop').close();

cards();
try {
  const d = JSON.parse(new URLSearchParams(location.search).get('d'));
  if (d && SCENES[d.scene]) {
    Object.keys(defaults).forEach(k => { if (typeof d[k] === typeof defaults[k] || typeof d[k] === 'string') cfg[k] = d[k]; });
    if (!draws[cfg.mix]) cfg.mix = '';
    shared = true; open(d.scene);
  }
} catch {}
requestAnimationFrame(loop);
setTimeout(() => { $('load').style.opacity = 0; setTimeout(() => $('load').remove(), 600); }, 900);
</script>
</body>
</html>
