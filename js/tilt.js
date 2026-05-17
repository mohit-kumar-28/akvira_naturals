if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

  /* Skip 3D tilt — hover lift from CSS still applies when not overridden. */

}

else {

  document.querySelectorAll('.product-card')
  .forEach((card) => {

    card.addEventListener('mousemove', (e) => {

      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX =
      ((y - centerY) / centerY) * -6;

      const rotateY =
      ((x - centerX) / centerX) * 6;

      card.style.transform =
      `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-8px)
      `;

    });

    card.addEventListener('mouseleave', () => {

      card.style.transform =
      `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      translateY(0px)
      `;

    });

  });

}
