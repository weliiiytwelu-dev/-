<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Для тебя</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
  body{margin:0;padding:12px;background:#070b1a;color:#fff;font:16px/1.5 system-ui,sans-serif;text-align:center}
  h1{font:24px monospace;margin:8px 0;min-height:36px}
  canvas{display:block;margin:0 auto;width:100%;max-width:360px}
  .win{max-width:360px;margin:12px auto;background:#131a33;border-radius:12px;padding:12px;text-align:left;font:13px/1.7 monospace}
  .win div{padding:0 6px;border-radius:4px;white-space:pre-wrap}
  .win .on{background:#33427a}
</style>
</head>
<body>
  <h1 id="title"></h1>
  <canvas id="c" width="720" height="840"></canvas>
  <div class="win" id="win">
    <div>angle += 0.01            // поворачиваем</div>
    <div>for (const word of tree) // берём слова</div>
    <div>  move(word, angle)      // двигаем по кругу</div>
    <div>draw(heart)              // сердце сверху</div>
  </div>
<script>
  // Здесь можно поменять надпись
  const message = 'с Новым годом, любимая';

  if (window.Telegram && window.Telegram.WebApp) {
    Telegram.WebApp.ready();
    Telegram.WebApp.expand();
  }

  let n = 0;
  const typing = setInterval(() => {
    document.getElementById('title').textContent = message.slice(0, ++n);
    if (n >= message.length) clearInterval(typing);
  }, 120);

  const ctx = document.getElementById('c').getContext('2d');
  const words = ['люблю', 'сүйөм', 'love', 'amore', 'aşk', 'ты моя', 'чудо'];
  const tree = [];
  for (let i = 0; i < 420; i++) {
    const h = Math.sqrt((i + 1) / 420);       // 0 сверху, 1 снизу
    const tier = 0.6 + 0.4 * ((h * 5) % 1);   // ярусы веток
    tree.push({ text: words[i % words.length], y: 130 + h * 660,
      r: h * tier * 320, a: i * 2.4 });
  }

  let angle = 0;
  function draw() {
    ctx.clearRect(0, 0, 720, 840);
    angle += 0.01;
    ctx.textAlign = 'center';
    for (const w of tree) {
      const x = 360 + Math.cos(w.a + angle) * w.r;
      const depth = (Math.sin(w.a + angle) + 1) / 2;  // 1 ближе к нам
      ctx.fillStyle = `hsl(155, 80%, ${25 + depth * 55}%)`;
      ctx.font = `${16 + depth * 10}px monospace`;
      ctx.fillText(w.text, x, w.y + depth * 20);
    }
    ctx.font = `${80 + Math.sin(angle * 8) * 8}px sans-serif`;
    ctx.fillText('❤️', 360, 110);
    requestAnimationFrame(draw);
  }
  draw();

  const lines = document.querySelectorAll('#win div');
  let k = 0;
  setInterval(() => {
    lines.forEach((l, i) => l.classList.toggle('on', i === k));
    k = (k + 1) % lines.length;
  }, 700);
</script>
</body>
</html>
