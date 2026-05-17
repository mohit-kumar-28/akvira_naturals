(function () {
  function refreshBadge() {
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      const n = window.AkviraCart.getTotalQty();
      el.textContent = n > 0 ? String(n) : '';
      const wrap = el.closest('.nav-cart');
      if (wrap) wrap.classList.toggle('has-items', n > 0);
    });
  }

  function onAddClick(e) {

  const btn =
    e.target.closest('[data-add-to-cart]');

  if (!btn) return;

  const id =
    btn.getAttribute('data-add-to-cart');

  if (
    !id ||
    !window.AkviraCart.CATALOG[id]
  ) return;

  e.preventDefault();

  const card =
    btn.closest('.product-card');

  const sel =
    card &&
    card.querySelector('[data-weight-select]');

  const variant =
    sel
      ? sel.value
      : (
          window.AkviraCart.CATALOG[id]
          .defaultVariant || '200'
        );

  window.AkviraCart.addToCart(
    id,
    1,
    variant
  );

  refreshBadge();

  const totalQty =
  window.AkviraCart.getCart()
    .filter(item => item.id === id)
    .reduce((sum, item) => sum + item.qty, 0);

btn.innerHTML = `Added (${totalQty})`;

btn.classList.add('cart-added');

}

  window.addEventListener('akvira-cart-changed', refreshBadge);
  document.addEventListener('DOMContentLoaded', () => {
    refreshBadge();
    // initialize product price displays from catalog defaults
    document.querySelectorAll('.product-card').forEach((card) => {
      const id = card.getAttribute('id');
      if (!id || !window.AkviraCart || !window.AkviraCart.CATALOG[id]) return;
      const p = window.AkviraCart.CATALOG[id];
      const def = p.defaultVariant || '200';
      const v = p.variants && p.variants[def];
      const price = v ? v.price : p.price;
      const priceEl = card.querySelector('.product-price');
      if (priceEl) priceEl.textContent = window.AkviraCart.formatPrice(price);
      const sel = card.querySelector('[data-weight-select]');
      if (sel) sel.value = def;
    });
  });
  document.addEventListener('click', onAddClick);
  // update product price display when weight selection changes
  document.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-weight-select]');
    if (!sel) return;
    const card = sel.closest('.product-card');
    if (!card) return;
    const id = card.getAttribute('id');
    if (!id || !window.AkviraCart.CATALOG[id]) return;
    const variant = sel.value || (window.AkviraCart.CATALOG[id].defaultVariant || '200');
    const p = window.AkviraCart.CATALOG[id];
    const v = p.variants && p.variants[variant];
    const price = v ? v.price : p.price;
    const priceEl = card.querySelector('.product-price');
    if (priceEl) priceEl.textContent = window.AkviraCart.formatPrice(price);
  });
})();