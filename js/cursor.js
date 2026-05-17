const glow = document.querySelector('.cursor-glow');

if (!glow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

  glow?.remove();

}

else {

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  window.addEventListener(
    'mousemove',
    (e) => {

      targetX = e.clientX;
      targetY = e.clientY;

    },
    { passive: true },
  );

  function tick() {

    currentX += (targetX - currentX) * 0.15;
    currentY += (targetY - currentY) * 0.15;

    glow.style.left = currentX + 'px';
    glow.style.top = currentY + 'px';

    requestAnimationFrame(tick);

  }

  requestAnimationFrame(tick);

}
