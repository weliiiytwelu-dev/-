<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Мой код</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
  body{margin:0;padding:16px;font:16px/1.5 system-ui,sans-serif;
    background:var(--tg-theme-bg-color,#fff);color:var(--tg-theme-text-color,#17212b)}
  h1{font-size:22px;margin:0 0 12px}
  h2{font-size:18px;margin:24px 0 8px}
  pre{margin:0;padding:12px;border-radius:8px;overflow-x:auto;font-size:14px;
    background:var(--tg-theme-secondary-bg-color,#eef1f4)}
  button{margin-top:12px;width:100%;padding:12px;border:0;border-radius:8px;font:inherit;
    background:var(--tg-theme-button-color,#2481cc);color:var(--tg-theme-button-text-color,#fff)}
</style>
</head>
<body>
  <h1>Мой код</h1>

  <!-- Вставьте свой код между pre. Знак < пишите как &lt; а знак & как &amp; -->
<pre><code id="code">def hello(name):
    print("Привет, " + name)

hello("Элзар")</code></pre>
  <button id="copy">Скопировать код</button>

  <h2>Как работает этот код</h2>
  <!-- Замените пункты на объяснение своего кода -->
  <ol>
    <li><b>def hello(name):</b> создаёт функцию, которая принимает имя.</li>
    <li><b>print(...)</b> выводит приветствие вместе с этим именем.</li>
    <li><b>hello("Элзар")</b> вызывает функцию.</li>
  </ol>

<script>
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) { tg.ready(); tg.expand(); }

  const btn = document.getElementById('copy');
  btn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById('code').textContent);
      btn.textContent = 'Скопировано';
    } catch (e) {
      btn.textContent = 'Выделите код и скопируйте вручную';
    }
  };
</script>
</body>
</html>
