const TAU = Math.PI*2;
const rnd = i => { const x = Math.sin(i*127.1)*43758.5; return x-Math.floor(x); };
const color = (s,i) => s.colors[i % s.colors.length];
function dot(c,x,y,r,col,glow=0){ c.shadowColor=col; c.shadowBlur=glow; c.fillStyle=col; c.beginPath(); c.arc(x,y,Math.max(0,r),0,TAU); c.fill(); c.shadowBlur=0; }
function label(c,str,x,y,px,col,s){ c.font=`${s.weight} ${px}px ${s.font}`; c.textAlign='center'; c.shadowColor=col; c.shadowBlur=s.glow; c.fillStyle=col; c.fillText(str,x,y); c.shadowBlur=0; }
function stars(c,w,h,t,s,speed=6){ for(let i=0;i<s.count;i++){ const d=.3+rnd(i+2); c.globalAlpha=.3+.7*Math.abs(Math.sin(t*d+i)); dot(c,(rnd(i)*w+t*speed*d)%w,rnd(i+1)*h,d*s.psize*.6,'#fff'); } c.globalAlpha=1; }
const heart = a => [16*Math.sin(a)**3, -(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))];
const ease = t => 1-(1-Math.min(1,t))**3;

const ANIMS = {
 tree:['Eternal Christmas','Ёлка из света и снег',(c,w,h,t,s)=>{
  const n=s.count*2, m=Math.min(n,t*n/4);
  for(let i=0;i<m;i++){ const k=Math.sqrt(i/n), a=i*2.4+t*.5, r=k*(.6+.4*((k*5)%1))*Math.min(w*.4,h*.35);
   dot(c,w/2+Math.cos(a)*r,h*.14+k*h*.62,s.psize*(i%13?1:2.2),i%13?'#2fe0a0':color(s,i),i%13?0:s.glow); }
  for(let i=0;i<80;i++) dot(c,rnd(i)*w+Math.sin(t+i)*9,(rnd(i+1)*h+t*(18+rnd(i+2)*30))%h,s.psize,'#fff');
  label(c,'★',w/2,h*.15,34,'#ffd66b',s);
 }],
 confession:['Love Confession','Признание по буквам',(c,w,h,t,s)=>{
  for(let i=0;i<40;i++) label(c,'♥',rnd(i)*w+Math.sin(t+i)*20,h-(t*(20+rnd(i+1)*40)+rnd(i+2)*h)%h,8+rnd(i+3)*14,color(s,i),s);
  const full=s.text; label(c,full.slice(0,Math.floor(t*10)),w/2,h*.45,Math.min(s.size,w*1.6/Math.max(8,full.length)),color(s,0),s);
 }],
 universe:['Her Universe','Планеты и туманности',(c,w,h,t,s)=>{
  for(let i=0;i<3;i++){ const x=w*(.2+i*.3), y=h*(.3+.2*(i%2)), g=c.createRadialGradient(x,y,0,x,y,w*.4); g.addColorStop(0,color(s,i)+'44'); g.addColorStop(1,'transparent'); c.fillStyle=g; c.fillRect(0,0,w,h); }
  stars(c,w,h,t,s,12);
  for(let i=0;i<3;i++){ const a=t*(.2+i*.1)+i*2, x=w/2+Math.cos(a)*w*(.25+i*.07), y=h/2+Math.sin(a)*h*(.18+i*.08); dot(c,x,y,8+i*4,color(s,i),s.glow); c.strokeStyle='#fff5'; c.beginPath(); c.ellipse(x,y,16+i*7,5+i*2,-.4,0,TAU); c.stroke(); }
 }],
 infinity:['Infinite Love','Бесконечность из частиц',(c,w,h,t,s)=>{
  stars(c,w,h,t,s,3);
  for(let i=0;i<s.count;i++){ const a=i/s.count*TAU+t*.4, d=1+Math.sin(a)**2, j=(rnd(i)-.5)*14;
   dot(c,w/2+w*.4*Math.cos(a)/d+j,h/2+w*.4*Math.sin(a)*Math.cos(a)/d+j,s.psize*(1+rnd(i+1)),color(s,i),s.glow/2); }
 }],
 roses:['Rose Garden','Розы и лепестки',(c,w,h,t,s)=>{
  for(let f=0;f<5;f++){ const x=w*[.18,.82,.5,.22,.8][f], y=h*[.22,.25,.82,.72,.7][f], R=Math.min(w,h)*.13*ease((t-f*.4)/3);
   for(let i=0;i<18;i++){ const r=R*(1-i/22), a=i*2.4+Math.sin(t*.5)*.2; dot(c,x+Math.cos(a)*r*.45,y+Math.sin(a)*r*.45,r*.55,`hsl(${340+f*5},80%,${22+i*2.5}%)`,i?0:s.glow); } }
  for(let i=0;i<50;i++){ c.fillStyle=color(s,i); c.beginPath(); c.ellipse(rnd(i)*w+Math.sin(t+i)*25,(rnd(i+1)*h+t*(20+rnd(i+2)*30))%h,6,3,t+i,0,TAU); c.fill(); }
 }],
 galaxy:['Galaxy Heart','Сердце из галактик',(c,w,h,t,s)=>{
  stars(c,w,h,t,s,4);
  const p=ease(t/4), k=Math.min(w,h)/38; let prev;
  for(let i=0;i<s.count;i++){ const [hx,hy]=heart(i*.0857), f=.6+.4*rnd(i), x=w/2+hx*k*f*p+(rnd(i+3)-.5)*w*(1-p), y=h*.46+hy*k*f*p+(rnd(i+4)-.5)*h*(1-p);
   dot(c,x,y,s.psize*(1+Math.sin(t*3+i)*.5),color(s,i),s.glow/2);
   if(prev && Math.hypot(x-prev[0],y-prev[1])<40){ c.strokeStyle=color(s,i)+'44'; c.beginPath(); c.moveTo(...prev); c.lineTo(x,y); c.stroke(); } prev=[x,y]; }
 }],
 falling:['Falling Stars','Звездопад',(c,w,h,t,s)=>{
  stars(c,w,h,t,s,0);
  for(let i=0;i<22;i++){ const v=80+rnd(i)*220, m=(t*v+rnd(i+1)*900)%(h+300), x=rnd(i+2)*w*1.5-m*.4, y=m-100;
   const g=c.createLinearGradient(x+30,y-75,x,y); g.addColorStop(0,'transparent'); g.addColorStop(1,color(s,i)); c.strokeStyle=g; c.lineWidth=2; c.beginPath(); c.moveTo(x+30,y-75); c.lineTo(x,y); c.stroke(); c.lineWidth=1; dot(c,x,y,s.psize,'#fff',s.glow); }
 }],
 memory:['Memory of Us','Ваши фото в световых рамках',(c,w,h,t,s,photos)=>{
  stars(c,w,h,t,s,2);
  const n=Math.max(3,photos.length);
  for(let i=0;i<n;i++){ const a=t*.25+i*TAU/n, z=(Math.sin(a)+1)/2, size=w*(.18+z*.14), img=photos[i];
   c.save(); c.translate(w/2+Math.cos(a)*w*.3,h*.42+Math.sin(a)*h*.18); c.rotate(Math.sin(t+i)*.06); c.globalAlpha=.4+z*.6; c.shadowColor=color(s,i); c.shadowBlur=s.glow; c.fillStyle='#f4e9dc'; c.fillRect(-size/2-5,-size/2-5,size+10,size+22); c.shadowBlur=0;
   if(img){ const m=Math.min(img.width,img.height); c.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,-size/2,-size/2,size,size); } else { c.fillStyle='#3a1d4d'; c.fillRect(-size/2,-size/2,size,size); label(c,'♥',0,10,30,color(s,i),s); }
   c.restore(); }
 }]
};
const WORDS=['LOVE','FOREVER','MY STAR','ONLY YOU','INFINITY','MY EVERYTHING','ONE IN A MILLION'];
function scene(c,id,w,h,t,s,photos=[]){
 ANIMS[id][2](c,w,h,t,s,photos);
 const words=WORDS.concat(s.extra.split(',').filter(x=>x.trim()));
 for(let i=0;i<7;i++){ const p=t/5+i/7, n=Math.floor(p)*7+i; c.globalAlpha=Math.sin((p%1)*Math.PI)*.8; label(c,words[n%words.length],w*(.18+.64*rnd(n)),h*(.08+.84*rnd(n+1))-(p%1)*20,11,color(s,i),s); }
 c.globalAlpha=Math.max(0,Math.min(1,t-2)); label(c,s.name,w/2,h*.9,s.size*1.2,color(s,1),s); c.globalAlpha=1;
}
