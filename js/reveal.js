const reduced =
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const staggerPairs = [
  ['.hero-inner .reveal', 72],
  ['.page-hero .reveal', 82],
  ['.products-header .reveal', 70],
  ['.products-grid .reveal', 105],
  ['.story-inner .reveal', 80],
  ['.features-header .reveal', 70],
  ['.features-grid .reveal', 88],
  ['.quote-inner .reveal', 95],
];

staggerPairs.forEach(([selector, gapMs]) => {

  document.querySelectorAll(selector).forEach((el, index) => {

    el.style.setProperty('--reveal-delay', `${index * gapMs}ms`);

  });

});

const reveals = document.querySelectorAll('.reveal');

if (reduced) {

  reveals.forEach((el) => {
    el.classList.add('active');
  });

}

else {

  const observer = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add('active');
        observer.unobserve(entry.target);

      });

    },
    {
      root: null,
      threshold: 0.08,
      rootMargin: '0px 0px -6% 0px',
    },
  );

  reveals.forEach((el) => {
    observer.observe(el);
  });

}
