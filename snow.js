// snow.js — полностью автономный модуль
(function() {
  // 1. Создаём свой canvas прямо в DOM (не ищем в HTML)
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed; inset:0; pointer-events:none; z-index:1;';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let flakes = [];
  const COUNT = 120; // количество снежинок

  // 2. Инициализация снежинок
  function initFlakes() {
    flakes = [];
    for (let i = 0; i < COUNT; i++) {
      flakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1 + Math.random() * 2.5,
        speed: 0.4 + Math.random() * 1.2,
        drift: (Math.random() - 0.5) * 0.6,
        opacity: 0.4 + Math.random() * 0.6
      });
    }
  }

  // 3. Обработка изменения размера окна
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initFlakes();
  }
  window.addEventListener('resize', resize);
  resize();

  // 4. Анимация
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ffffff';

    for (const f of flakes) {
      ctx.globalAlpha = f.opacity;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();

      // Движение
      f.y += f.speed;
      f.x += f.drift;

      // Зацикливание (когда снежинка улетает за край)
      if (f.y > canvas.height + 5) {
        f.y = -5;
        f.x = Math.random() * canvas.width;
      }
      if (f.x < -5) f.x = canvas.width + 5;
      if (f.x > canvas.width + 5) f.x = -5;
    }
    requestAnimationFrame(draw);
  }
  draw();
})();
