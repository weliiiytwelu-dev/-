// Дополнение: новые анимации и эффекты. Подключается после основного скрипта.
(() => {
const TAU = Math.PI * 2;
const heartXY = a => [16*Math.sin(a)**3, -(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))];
const glowDot = (ctx,x,y,r,col,glow) => { ctx.shadowColor = col; ctx.shadowBlur = 8*glow; dot(ctx,x,y,r,col); ctx.shadowBlur = 0; };
const title = (ctx,w,h,t,c,y=.9) => {
  ctx.globalAlpha = Math.min(1, t/2);
  text(ctx,c.name,w/2,h*y,h*.09,w,t,c);
  ctx.globalAlpha = 1;
};

const add = {
  heart: ['Живое сердце', (ctx,w,h,t,c) => {
    const s = Math.min(w,h)/42 * (1 + .07*Math.max(0, Math.sin(t*5))**3);
    const p = 1 - (1 - Math.min(1,t/3))**3;
    for (let i=0;i<420;i++){
      const [x,y] = heartXY(i*.137), k = .55 + .45*Math.sqrt(rnd(i));
      glowDot(ctx, w/2 + x*s*k*p + (rnd(i+1)-.5)*w*(1-p), h*.44 + y*s*k*p + (rnd(i+2)-.5)*h*(1-p),
        1 + rnd(i+3)*1.6, i%3 ? c.c1 : c.c2, c.glow);
    }
    title(ctx,w,h,t,c);
  }],
  fireworks: ['Салют любви', (ctx,w,h,t,c) => {
    for (let f=0;f<4;f++){
      const time = t + f*.7, n = Math.floor(time/2.8), p = (time%2.8)/2.8, id = n*7+f;
      const cx = w*(.15+.7*rnd(id)), cy = h*(.15+.4*rnd(id+1));
      const col = [c.c1,c.c2,'#ffd35a'][id%3];
      if (p < .25) { glowDot(ctx, cx, h - (h-cy)*p*4, 3, col, c.glow); continue; }
      const q = (p-.25)/.75, r = (1-(1-q)**3) * Math.min(w,h)*.014;
      ctx.globalAlpha = 1-q;
      for (let i=0;i<60;i++){
        const [x,y] = heartXY(i/60*TAU);
        glowDot(ctx, cx+x*r, cy+y*r + q*q*40, 2, col, c.glow);
      }
      ctx.globalAlpha = 1;
    }
    title(ctx,w,h,t,c);
  }],
  rose: ['Роза для неё', (ctx,w,h,t,c) => {
    const R = Math.min(w,h)*.3, grow = Math.min(1,t/5);
    ctx.save(); ctx.translate(w/2,h*.4); ctx.rotate(Math.sin(t*.5)*.08);
    for (let i=0;i<Math.floor(34*grow);i++){
      const r = R*(1 - i/38), a = i*2.4;
      ctx.beginPath(); ctx.moveTo(0,0);
      ctx.quadraticCurveTo(Math.cos(a-.9)*r*1.3, Math.sin(a-.9)*r*1.3, Math.cos(a)*r, Math.sin(a)*r);
      ctx.quadraticCurveTo(Math.cos(a+.9)*r*1.3, Math.sin(a+.9)*r*1.3, 0, 0);
      ctx.fillStyle = `hsl(${340+i%3*5},80%,${30+i}%)`;
      ctx.shadowColor = c.c1; ctx.shadowBlur = 10*c.glow; ctx.fill();
    }
    ctx.restore(); ctx.shadowBlur = 0;
    title(ctx,w,h,t,c,.86);
  }],
  lanterns: ['Небесные фонарики', (ctx,w,h,t,c) => {
    for (let i=0;i<22;i++){
      const s = 8 + rnd(i)*16;
      const y = h+40 - ((t*(14+s) + rnd(i+1)*h) % (h+80));
      const x = rnd(i+2)*w + Math.sin(t*.7+i)*14;
      ctx.shadowColor = '#ff9a3c'; ctx.shadowBlur = 24*c.glow; ctx.fillStyle = i%4 ? '#ffb347' : c.c1;
      ctx.beginPath(); ctx.roundRect(x-s/2, y-s*.7, s, s*1.4, s*.35); ctx.fill();
    }
    ctx.shadowBlur = 0;
    title(ctx,w,h,t,c,.5);
  }],
  butterflies: ['Бабочки', (ctx,w,h,t,c) => {
    for (let i=0;i<14;i++){
      const x = w*(.5 + .42*Math.sin(t*(.2+rnd(i)*.3)+i*2));
      const y = h*(.45 + .35*Math.sin(t*(.3+rnd(i+1)*.3)+i));
      const s = 8 + rnd(i+2)*10, flap = .25 + .75*Math.abs(Math.sin(t*8+i));
      ctx.fillStyle = i%2 ? c.c1 : c.c2; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 14*c.glow;
      for (const side of [-1,1]){
        ctx.beginPath(); ctx.ellipse(x+side*s*.6*flap, y-s*.35, s*.7*flap, s*.6, side*.5, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(x+side*s*.45*flap, y+s*.35, s*.5*flap, s*.4, -side*.5, 0, TAU); ctx.fill();
      }
    }
    ctx.shadowBlur = 0;
    title(ctx,w,h,t,c,.5);
  }],
  aurora: ['Северное сияние', (ctx,w,h,t,c) => {
    for (let b=0;b<3;b++){
      ctx.fillStyle = [c.c2,'#47f5a8',c.c1][b];
      for (let x=0;x<w;x+=6){
        const y = h*(.25+b*.08) + Math.sin(x*.015+t+b*2)*30;
        ctx.globalAlpha = .07*c.glow;
        ctx.fillRect(x, y, 6, h*.25 + Math.sin(x*.03-t)*25);
      }
    }
    for (let i=0;i<90;i++){
      ctx.globalAlpha = Math.abs(Math.sin(t+i));
      dot(ctx, rnd(i)*w, rnd(i+1)*h, rnd(i+2)*1.5, '#fff');
    }
    ctx.globalAlpha = 1;
    title(ctx,w,h,t,c,.75);
  }]
};
Object.entries(add).forEach(([id,[label,fn]]) => { SCENES[id] = label; draws[id] = fn; });

// Старые анимации: добавляем снег, летящие сердца и падающие звёзды
const oldTree = draws.tree, oldLove = draws.love, oldSpace = draws.space;
draws.tree = (ctx,w,h,t,c) => {
  oldTree(ctx,w,h,t,c);
  for (let i=0;i<70;i++){
    ctx.globalAlpha = .6;
    dot(ctx, rnd(i+20)*w + Math.sin(t+i)*10, (rnd(i+21)*h + t*(15+rnd(i)*30))%h, 1+rnd(i+22)*1.5, '#fff');
  }
  ctx.globalAlpha = 1;
};
draws.love = (ctx,w,h,t,c) => {
  const beat = 1 + .05*Math.sin(t*4), s = Math.min(w,h)/38*beat;
  ctx.globalAlpha = .18*c.glow; ctx.beginPath();
  for (let i=0;i<=80;i++){ const [x,y] = heartXY(i/80*TAU); ctx.lineTo(w/2+x*s, h/2+y*s); }
  ctx.fillStyle = c.c1; ctx.fill(); ctx.globalAlpha = 1;
  oldLove(ctx,w,h,t,c);
};
draws.space = (ctx,w,h,t,c) => {
  oldSpace(ctx,w,h,t,c);
  const p = (t%3)/3, n = Math.floor(t/3);
  const x = rnd(n)*w + p*160, y = rnd(n+1)*h*.4 + p*90;
  const g = ctx.createLinearGradient(x-60,y-34,x,y);
  g.addColorStop(0,'transparent'); g.addColorStop(1,'#fff');
  ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.globalAlpha = 1-p;
  ctx.beginPath(); ctx.moveTo(x-60,y-34); ctx.lineTo(x,y); ctx.stroke();
  ctx.globalAlpha = 1; ctx.lineWidth = 1;
};

// Не рисуем карточки, которых не видно на экране: так телефон не тормозит
const oldRender = render;
render = (cv,id,t,c) => {
  const box = cv.getBoundingClientRect();
  if (box.bottom > 0 && box.top < innerHeight) oldRender(cv,id,t,c);
};
cards();

// Открываем ссылки на новые анимации
try {
  const d = JSON.parse(new URLSearchParams(location.search).get('d'));
  if (d && add[d.scene]) {
    Object.keys(defaults).forEach(k => { if (typeof d[k] === 'string' || typeof d[k] === typeof defaults[k]) cfg[k] = d[k]; });
    if (!draws[cfg.mix]) cfg.mix = '';
    shared = true; open(d.scene);
  }
} catch {}
})();
