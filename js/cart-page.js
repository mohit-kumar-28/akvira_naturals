(function () {

  const root = document.querySelector('[data-cart-page]');

  if (!root) return;

  const emptyEl = root.querySelector('[data-cart-empty]');
  const listEl = root.querySelector('[data-cart-lines]');
  const subEl = root.querySelector('[data-cart-subtotal]');
  const shipEl = root.querySelector('[data-cart-shipping]');
  const discountEl = root.querySelector('[data-cart-discount]');
  const totalEl = root.querySelector('[data-cart-total]');

  const checkoutBtn = root.querySelector('[data-cart-checkout]');
  const clearBtn = document.querySelector('[data-cart-clear]');

  const SHIPPING = 49;
  const DISCOUNT = 49;

  function tpl(line) {

    const { product, qty } = line;

    const variant = line.variant || '';

    const lineTotal = product.price * qty;

    const lineKey = `${product.id}::${variant}`;

    return `
      <article class="cart-line" data-line-key="${lineKey}">

        <a href="products.html#${product.id}" class="cart-line-media">
          <img
            src="${product.image}"
            alt="${product.name}"
            width="96"
            height="96"
            loading="lazy"
          >
        </a>

        <div class="cart-line-body">

          <div class="cart-line-titles">

            <h2 class="cart-line-name">
              ${product.name}
            </h2>

            <p class="cart-line-meta">
              ${product.hindi} · ${product.weight}
            </p>

            <p class="cart-line-price-unit">
              ${window.AkviraCart.formatPrice(product.price)} each
            </p>

          </div>

          <div class="cart-line-controls">

            <label class="cart-qty-label">

              <span class="visually-hidden">
                Quantity for ${product.name}
              </span>

              <input
                type="number"
                class="cart-qty-input"
                min="1"
                max="99"
                value="${qty}"
                data-qty-for="${lineKey}"
                aria-label="Quantity"
              >

            </label>

            <button
              type="button"
              class="cart-remove"
              data-remove="${lineKey}"
            >
              Remove
            </button>

          </div>

        </div>

        <p class="cart-line-total">
          ${window.AkviraCart.formatPrice(lineTotal)}
        </p>

      </article>
    `;
  }

  function render() {

    const lines = window.AkviraCart.linesWithProducts();

    if (lines.length === 0) {

      emptyEl.hidden = false;

      listEl.hidden = true;

      listEl.innerHTML = '';

      subEl.textContent =
        window.AkviraCart.formatPrice(0);

      shipEl.textContent =
        window.AkviraCart.formatPrice(0);

      discountEl.textContent =
        window.AkviraCart.formatPrice(0);

      totalEl.textContent =
        window.AkviraCart.formatPrice(0);

      if (checkoutBtn)
        checkoutBtn.disabled = true;

      return;
    }

    emptyEl.hidden = true;

    listEl.hidden = false;

    listEl.innerHTML =
      lines.map(tpl).join('');

    const sub =
      window.AkviraCart.getSubtotal();

    subEl.textContent =
      window.AkviraCart.formatPrice(sub);

    shipEl.textContent =
      window.AkviraCart.formatPrice(SHIPPING);

    discountEl.textContent =
      window.AkviraCart.formatPrice(-DISCOUNT);

    totalEl.textContent =
      window.AkviraCart.formatPrice(
        sub + SHIPPING - DISCOUNT
      );

    if (checkoutBtn)
      checkoutBtn.disabled = false;

    listEl.querySelectorAll('.cart-qty-input')
      .forEach((input) => {

        input.addEventListener('change', () => {

          const key =
            input.getAttribute('data-qty-for');

          window.AkviraCart.updateLineQty(
            key,
            input.value
          );

          render();

        });

      });

    listEl.querySelectorAll('[data-remove]')
      .forEach((btn) => {

        btn.addEventListener('click', () => {

          window.AkviraCart.removeLine(
            btn.getAttribute('data-remove')
          );

          render();

        });

      });

  }

  window.addEventListener(
    'akvira-cart-changed',
    render
  );

  document.addEventListener(
    'DOMContentLoaded',
    render
  );

  if (checkoutBtn) {

    checkoutBtn.addEventListener(
      'click',
      () => {

        const lines =
          window.AkviraCart.linesWithProducts();

        let message =
          `🛒 *NEW ORDER - AKVIRA NATURALS*%0A%0A`;

        let total = 0;

        lines.forEach((line) => {

          const { product, qty } = line;

          const itemTotal =
            product.price * qty;

          total += itemTotal;

          message +=
            `📦 *${product.name}*%0A` +
            `Variant: ${product.weight}%0A` +
            `Qty: ${qty}%0A` +
            `Price: ₹${itemTotal}%0A%0A`;

        });

        message +=
          `🚚 Shipping: ₹49%0A`;

        message +=
          `💸 Discount: -₹49%0A`;

        message +=
          `💰 *Grand Total: ₹${total}*`;

        const whatsappURL =
          `https://wa.me/918005993858?text=${message}`;

        window.open(
          whatsappURL,
          '_blank'
        );

      }
    );

  }

  if (clearBtn) {

    clearBtn.addEventListener(
      'click',
      () => {

        localStorage.removeItem(
          'akvira-cart-v1'
        );

        window.location.reload();

      }
    );

  }

})();