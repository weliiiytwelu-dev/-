const store={get(k,d){try{return JSON.parse(localStorage.getItem('lv_'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('lv_'+k,JSON.stringify(v))}catch{}}};
const isPremium=()=>store.get('until',0)>Date.now();
[[50,10,'10 дней'],[100,30,'30 дней'],[250,182,'6 месяцев'],[500,365,'1 год'],[1000,36500,'Навсегда']].forEach(([stars,days,name])=>{
 const b=document.createElement('button'); b.className='glass'; b.innerHTML=`<p class="neon">⭐ ${stars}</p>${name}<br><small>Выбрать (тест)</small>`;
 b.onclick=()=>{store.set('until',Date.now()+days*864e5);alert('Тестовый Premium включён: '+name)};
 document.getElementById('plans').append(b);
});
