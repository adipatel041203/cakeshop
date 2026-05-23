// JS for user cakes, order, and my orders pages
// Fetch cakes for cakes.html
if (document.getElementById('cakes-list')) {
  fetch('/api/cakes')
    .then(res => res.json())
    .then(cakes => {
      document.getElementById('cakes-list').innerHTML = cakes.map(cake => `
        <div>
          <strong>${cake.name}</strong> - ₹${cake.price}
          <button onclick="location.href='order_cake.html?cake=${encodeURIComponent(cake.name)}'">Order Now</button>
        </div>
      `).join('');
    });
}

// Handle order form submit for order_cake.html
if (document.getElementById('order-cake-form')) {
  document.getElementById('order-cake-form').onsubmit = function(e) {
    e.preventDefault();
    document.getElementById('order-message').innerText = 'Order placed! (Demo)';
    this.reset();
  };
}

// Fetch orders for my_orders.html (mock)
if (document.getElementById('orders-list')) {
  document.getElementById('orders-list').innerHTML = '<p>No orders yet.</p>';
}
