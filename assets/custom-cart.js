// custom-cart.js
document.addEventListener('click', function(event) {
  var btn = event.target.closest('.add-to-cart-btn');
  if (!btn) return;

  var variantId = btn.getAttribute('data-variant-id');
  if (!variantId) return;

  btn.disabled = true;
  btn.textContent = 'Adding...';

  fetch('/cart/add.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: variantId, quantity: 1 })
  })
  .then(function(response) {
    return response.json();
  })
  .then(function(item) {
    console.log('🛒 Товар додано:', item);

    // Оновлюємо HEADER (іконка кошика)
    fetch('/?section_id=header')
      .then(function(res) { return res.text(); })
      .then(function(html) {
        var parser = new DOMParser();
        var doc = parser.parseFromString(html, 'text/html');
        var newHeader = doc.querySelector('header');
        var oldHeader = document.querySelector('header');
        if (newHeader && oldHeader) oldHeader.replaceWith(newHeader);
      })
      .catch(function(err) { console.error(err); });

    // 🔄 ОНОВЛЮЄМО CART-DRAWER
    fetch('/?section_id=cart-drawer')
      .then(function(res) { return res.text(); })
      .then(function(html) {
        var parser = new DOMParser();
        var doc = parser.parseFromString(html, 'text/html');
        var newDrawer = doc.querySelector('cart-drawer');
        var oldDrawer = document.querySelector('cart-drawer');

        if (newDrawer && oldDrawer) {
          oldDrawer.replaceWith(newDrawer);
          // Відкриваємо дровер після оновлення
          if (typeof newDrawer.open === 'function') {
            newDrawer.open();
          } else {
            newDrawer.setAttribute('open', true);
          }
        }
      })
      .catch(function(err) { console.error('Помилка оновлення дровера:', err); });

  })
  .catch(function(err) {
    console.error('Помилка додавання в корзину:', err);
  })
  .finally(function() {
    btn.disabled = false;
    btn.textContent = 'Add to Cart';
  });
});
