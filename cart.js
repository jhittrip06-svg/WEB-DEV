document.addEventListener('DOMContentLoaded', () => {
  const cartToggleBtn = document.getElementById('cart-toggle-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartOverlay = document.getElementById('cart-overlay');

  let cart = JSON.parse(localStorage.getItem('bounce_cart')) || [];

  // Open & Close Functions (Your Exact Logic + Auto-Render)
  function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cartSidebar && cartSidebar.classList.contains('open')) {
      closeCart();
    }
  });

  window.updateCartCount = function(itemCount) {
    if (!cartToggleBtn) return;
    const cartCountSpan = cartToggleBtn.querySelector('.cart-count');
    if (!cartCountSpan) return;

    cartCountSpan.textContent = itemCount;

    if (itemCount > 0) {
      cartToggleBtn.classList.add('has-items');
    } else {
      cartToggleBtn.classList.remove('has-items');
    }
  };


  const sizeButtons = document.querySelectorAll('.size-btn');
  sizeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      sizeButtons.forEach(b => b.classList.remove('selected'));
      e.target.classList.add('selected');
    });
  });

  const pdpAddBtn = document.querySelector('.pdp-add-to-bag-btn');
  if (pdpAddBtn) {
    pdpAddBtn.addEventListener('click', () => {
      const title = document.querySelector('.pdp-title')?.textContent.trim() || 'Volleyball Shoe';
      const rawPrice = document.querySelector('.pdp-price')?.textContent || '0';
      const price = parseFloat(rawPrice.replace(/[^0-9.]/g, '')) || 0;
      const imgSrc = document.querySelector('.pdp-main-img')?.getAttribute('src') || '';
      
      const selectedSizeBtn = document.querySelector('.size-btn.selected') || document.querySelector('.size-btn:focus');
      const size = selectedSizeBtn ? selectedSizeBtn.textContent.trim() : 'US 9';

      addItemToCart({
        id: `${title.toLowerCase().replace(/\s+/g, '-')}-${size.toLowerCase().replace(/\s+/g, '')}`,
        title,
        price,
        imgSrc,
        size
      });

      openCart();
    });
  }

  const quickAddButtons = document.querySelectorAll('.quick-add-btn');
  quickAddButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const card = e.target.closest('.product-card');
      if (card) {
        const title = card.querySelector('.product-title')?.textContent.trim() || 'Volleyball Item';
        const rawPrice = card.querySelector('.product-price')?.textContent || '0';
        const price = parseFloat(rawPrice.replace(/[^0-9.]/g, '')) || 0;
        const imgSrc = card.querySelector('.product-img')?.getAttribute('src') || '';

        addItemToCart({
          id: `${title.toLowerCase().replace(/\s+/g, '-')}-us9`,
          title,
          price,
          imgSrc,
          size: 'US 9'
        });

        openCart();
      }
    });
  });

  function addItemToCart(item) {
    const existingIndex = cart.findIndex(i => i.id === item.id);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }
    saveAndRender();
  }

  window.changeQty = function(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    saveAndRender();
  };

  function saveAndRender() {
    localStorage.setItem('bounce_cart', JSON.stringify(cart));
    renderCart();
  }

  function renderCart() {
    const cartBody = document.querySelector('.cart-body');
    const cartTotalEl = document.querySelector('.cart-total-price');

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    window.updateCartCount(totalCount);

    if (cartTotalEl) {
      cartTotalEl.innerHTML = `&#8369;${totalPrice.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    if (!cartBody) return;

    if (cart.length === 0) {
      cartBody.innerHTML = `<p class="cart-empty-msg">Your cart is currently empty.</p>`;
      return;
    }

    cartBody.innerHTML = cart.map((item, idx) => `
      <div class="cart-item">
        <img src="${item.imgSrc}" alt="${item.title}" class="cart-item-img">
        <div class="cart-item-details">
          <h4 class="cart-item-title">${item.title}</h4>
          <p class="cart-item-size">Size: ${item.size}</p>
          <span class="cart-item-price">&#8369;${(item.price * item.quantity).toLocaleString('en-PH')}</span>
          <div class="cart-item-qty-controls">
            <button type="button" onclick="changeQty(${idx}, -1)">-</button>
            <span>${item.quantity}</span>
            <button type="button" onclick="changeQty(${idx}, 1)">+</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  renderCart();
});