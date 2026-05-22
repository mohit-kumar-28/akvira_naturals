/* =========================================
MAIN.JS
========================================= */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* NAV + SCROLL (class + parallax targets) */

const nav = document.querySelector('nav');
const heroBg = document.querySelector('.hero-bg');
const spiceOrbs = document.querySelector('.spice-orbs');

let scrollProgressTarget = 0;
let mouseNormX = 0;
let mouseNormY = 0;

window.addEventListener(
  'scroll',
  () => {

    if (nav) {
      nav.classList.toggle('nav--scrolled', window.scrollY > 48);
    }

    if (heroBg && !prefersReducedMotion) {
      const y = window.scrollY * 0.14;
      heroBg.style.transform = `translate3d(0, ${y}px, 0)`;
    }

    const total =
      document.documentElement.scrollHeight - window.innerHeight;
    scrollProgressTarget =
      total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;

  },
  { passive: true },
);

window.addEventListener(
  'mousemove',
  (e) => {

    if (prefersReducedMotion || !spiceOrbs) return;

    mouseNormX = e.clientX / window.innerWidth - 0.5;
    mouseNormY = e.clientY / window.innerHeight - 0.5;

  },
  { passive: true },
);

/* SMOOTH SCROLL FOR IN-PAGE # LINKS */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

  const href = anchor.getAttribute('href');

  if (href === '#') return;

  anchor.addEventListener('click', (e) => {

    const target = document.querySelector(href);

    if (target) {

      e.preventDefault();

      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });

    }

  });

});

/* MAGNETIC BUTTONS */

document.querySelectorAll(
  '.btn-primary,.btn-ghost,.product-buy,.nav-cta',
).forEach((button) => {

  button.addEventListener('mousemove', (e) => {

    const rect = button.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;

    const y = e.clientY - rect.top - rect.height / 2;

    button.style.transform = `translate3d(${x * 0.12}px, ${y * 0.12}px, 0)`;

  });

  button.addEventListener('mouseleave', () => {

    button.style.transform = 'translate3d(0,0,0)';

  });

});

/* PARALLAX: spice orbs wrapper (keeps orb keyframe floats intact) */

let orbsTx = 0;
let orbsTy = 0;

/* HERO TILT */

const heroTilt = document.querySelector('.hero-product-tilt');

const heroSection = document.querySelector('.hero');

if (heroTilt && !prefersReducedMotion) {

  window.addEventListener(
    'mousemove',
    (e) => {

      const x = (window.innerWidth / 2 - e.clientX) / 50;

      const y = (window.innerHeight / 2 - e.clientY) / 50;

      heroTilt.style.transform =
        `perspective(900px) rotateY(${-x}deg) rotateX(${y}deg)`;

    },
    { passive: true },
  );

  if (heroSection) {

    heroSection.addEventListener('mouseleave', () => {

      heroTilt.style.transform =
        'perspective(900px) rotateY(0deg) rotateX(0deg)';

    });

  }

}

/* PRODUCT GLOW FOLLOW */

document.querySelectorAll('.product-card').forEach((card) => {

  card.addEventListener('mousemove', (e) => {

    const rect = card.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;

    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const glow = card.querySelector('.product-glow');

    if (glow) {

      glow.style.left = x - 20 + '%';
      glow.style.top = y - 20 + '%';

    }

  });

});

/* BUTTON RIPPLE */

document.querySelectorAll(
  '.btn-primary,.product-buy,.nav-cta',
).forEach((button) => {

  button.addEventListener('click', function (e) {

    if (prefersReducedMotion) return;

    const ripple = document.createElement('span');

    ripple.classList.add('ripple');

    this.appendChild(ripple);

    const rect = this.getBoundingClientRect();

    ripple.style.left = e.clientX - rect.left + 'px';
    ripple.style.top = e.clientY - rect.top + 'px';

    setTimeout(() => {
      ripple.remove();
    }, 600);

  });

});

/* PAGE LOAD */

window.addEventListener('load', () => {

  document.body.classList.add('loaded');

});

/* SCROLL PROGRESS + ORB PARALLAX (smooth RAF loop) */

const progressBar = document.createElement('div');

progressBar.classList.add('scroll-progress');

document.body.appendChild(progressBar);

let progressSmoothed = 0;

function motionTick() {

  if (!prefersReducedMotion && spiceOrbs) {

    const targetX = mouseNormX * 2 * 24;
    const targetY = mouseNormY * 2 * 18;

    orbsTx += (targetX - orbsTx) * 0.07;
    orbsTy += (targetY - orbsTy) * 0.07;

    spiceOrbs.style.transform =
      `translate3d(${orbsTx}px, ${orbsTy}px, 0)`;

  }

  progressSmoothed +=
    (scrollProgressTarget - progressSmoothed) * 0.11;

  progressBar.style.width = progressSmoothed + '%';

  requestAnimationFrame(motionTick);

}

requestAnimationFrame(motionTick);

(() => {

  const total =
    document.documentElement.scrollHeight - window.innerHeight;

  scrollProgressTarget =
    total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;

  progressSmoothed = scrollProgressTarget;

  if (nav) {
    nav.classList.toggle('nav--scrolled', window.scrollY > 48);
  }

  if (heroBg && !prefersReducedMotion) {
    heroBg.style.transform =
      `translate3d(0, ${window.scrollY * 0.14}px, 0)`;
  }

})();

window.addEventListener("load", () => {

  const loader = document.querySelector(".page-loader");

  setTimeout(() => {
    loader.classList.add("hide");
  }, 500);

});

document.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", function(e){

    const href = this.getAttribute("href");

    if(
      href &&
      !href.startsWith("#") &&
      !href.startsWith("mailto") &&
      !href.startsWith("tel")
    ){

      e.preventDefault();

      document.querySelector(".page-loader")
      .classList.remove("hide");

      setTimeout(() => {
        window.location.href = href;
      }, 400);

    }

  });

});
document.addEventListener('DOMContentLoaded', () => {

  const shopBtns =
  document.querySelectorAll(
    'a.nav-cta'
  );

  function updateShopButton() {

    const cartQty =
      window.AkviraCart.getTotalQty();

    shopBtns.forEach((btn) => {

      if (cartQty > 0) {

        btn.textContent = 'Checkout';

        btn.setAttribute(
          'href',
          'cart.html'
        );

      } else {

        btn.textContent = 'Shop Now';

        btn.setAttribute(
          'href',
          'products.html'
        );

      }

    });

  }

  updateShopButton();

  window.addEventListener(
    'akvira-cart-changed',
    updateShopButton
  );

});
