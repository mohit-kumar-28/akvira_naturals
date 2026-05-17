(function () {
  const STORAGE_KEY = 'akvira-cart-v1';

  const CATALOG = {
    chilli: {
      id: 'chilli',
      name: 'Red Chilli',
      hindi: 'लाल मिर्च',
      // default/top-level for backwards compatibility (200g)
      price: 189,
      image: 'assets/images/chilli.jpeg',
      weight: '200g',
      tagline: 'Stone ground · bold aroma',
      defaultVariant: '200',
      variants: {
        '100': { price: 99, weight: '100g' },
        '200': { price: 189, weight: '200g' },
      },
    },
    coriander: {
      id: 'coriander',
      name: 'Coriander',
      hindi: 'धनिया',
      price: 149,
      image: 'assets/images/coriander.jpeg',
      weight: '200g',
      tagline: 'Stone ground · earthy & fresh',
      defaultVariant: '200',
      variants: {
        '100': { price: 69, weight: '100g' },
        '200': { price: 149, weight: '200g' },
      },
    },
    turmeric: {
      id: 'turmeric',
      name: 'Turmeric',
      hindi: 'हल्दी',
      price: 149,
      image: 'assets/images/turmeric.jpeg',
      weight: '200g',
      tagline: 'Stone ground · golden purity',
      defaultVariant: '200',
      variants: {
        '100': { price: 79, weight: '100g' },
        '200': { price: 149, weight: '200g' },
      },
    },
  };

  function emit() {
    window.dispatchEvent(new CustomEvent('akvira-cart-changed'));
  }

  function getCart() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const data = JSON.parse(raw);
        if (!Array.isArray(data)) return [];
        // normalize older lines that might not have variant
        return data.map((l) => {
          if (l && typeof l === 'object' && l.id) {
            return { id: l.id, qty: l.qty || 1, variant: l.variant || (CATALOG[l.id] && CATALOG[l.id].defaultVariant) || '200' };
          }
          return null;
        }).filter(Boolean);
      } catch {
        return [];
      }
    }

  function setCart(lines) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    emit();
  }

  function addToCart(productId, qty, variant) {
    const add = Math.max(1, parseInt(qty, 10) || 1);
    if (!CATALOG[productId]) return;
    const v = variant || CATALOG[productId].defaultVariant || '200';
    const lines = getCart();
    const i = lines.findIndex((l) => l.id === productId && l.variant === v);
    if (i >= 0) lines[i].qty += add;
    else lines.push({ id: productId, qty: add, variant: v });
    setCart(lines);
  }

  function updateLineQty(key, qty) {
    // key may be 'id::variant' or just 'id'
    const q = parseInt(qty, 10);
    const parts = String(key).split('::');
    const id = parts[0];
    const variant = parts[1] || (CATALOG[id] && CATALOG[id].defaultVariant) || '200';
    const lines = getCart().filter((l) => !(l.id === id && l.variant === variant));
    if (q > 0) lines.push({ id, qty: q, variant });
    setCart(lines);
  }

  function removeLine(key) {
    const parts = String(key).split('::');
    const id = parts[0];
    const variant = parts[1] || (CATALOG[id] && CATALOG[id].defaultVariant) || '200';
    setCart(getCart().filter((l) => !(l.id === id && l.variant === variant)));
  }

  function getTotalQty() {
    return getCart().reduce((s, l) => s + l.qty, 0);
  }

  function getSubtotal() {
    return getCart().reduce((s, l) => {
      const p = CATALOG[l.id];
      if (!p) return s;
      const variant = l.variant || p.defaultVariant || '200';
      const v = p.variants && p.variants[variant];
      const price = v ? v.price : p.price;
      return s + price * l.qty;
    }, 0);
  }

  function formatPrice(n) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(n);
  }

  function linesWithProducts() {
    return getCart()
      .map((l) => {
        const p = CATALOG[l.id];
        if (!p) return null;
        const variant = l.variant || p.defaultVariant || '200';
        const v = p.variants && p.variants[variant];
        const product = { ...p, price: v ? v.price : p.price, weight: v ? v.weight : p.weight };
        return { ...l, product };
      })
      .filter(Boolean);
  }

  window.AkviraCart = {
    CATALOG,
    getCart,
    setCart,
    addToCart,
    updateLineQty,
    removeLine,
    getTotalQty,
    getSubtotal,
    formatPrice,
    linesWithProducts,
  };
})();
