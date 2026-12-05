const $ = (id) => document.getElementById(id);
const money = (n) => '₹' + n.toLocaleString('en-IN');

WatchScene($('scene'), 'scroll');

const products = [
  { id: 1, brand: 'Rolex', name: 'Submariner Date', price: 899000, c1: '#0b3d2e', c2: '#d4af37', desc: 'Iconic diver watch, 300m water resistant.' },
  { id: 2, brand: 'Rolex', name: 'Datejust 36', price: 749000, c1: '#1a237e', c2: '#c0c0c0', desc: 'Classic everyday luxury with fluted bezel.' },
  { id: 3, brand: 'Omega', name: 'Seamaster 300M', price: 549000, c1: '#0d47a1', c2: '#e0e0e0', desc: 'Famous diver with wave dial.' },
  { id: 4, brand: 'Omega', name: 'Speedmaster Moonwatch', price: 629000, c1: '#111111', c2: '#bdbdbd', desc: 'The watch that went to the Moon.' },
  { id: 5, brand: 'Tag Heuer', name: 'Carrera Chronograph', price: 389000, c1: '#212121', c2: '#c62828', desc: 'Racing heritage, sporty chronograph.' },
  { id: 6, brand: 'Seiko', name: 'Presage Cocktail', price: 38500, c1: '#4a148c', c2: '#e1bee7', desc: 'Automatic with gradient dial.' },
  { id: 7, brand: 'Casio', name: 'G-Shock GA-2100', price: 9995, c1: '#000000', c2: '#76ff03', desc: 'Tough, slim carbon core guard.' },
  { id: 8, brand: 'Titan', name: 'Edge Ceramic', price: 24995, c1: '#37474f', c2: '#ffd54f', desc: 'Ultra slim ceramic beauty.' },
  { id: 9, brand: 'Fossil', name: 'Grant Chronograph', price: 12995, c1: '#3e2723', c2: '#d7ccc8', desc: 'Vintage-style leather strap.' },
  { id: 10, brand: 'Titan', name: 'Raga Women', price: 8995, c1: '#880e4f', c2: '#f8bbd0', desc: 'Elegant rose-gold watch for women.' }
];

/* reveal on scroll */
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('show')), { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

$('menuBtn').onclick = () => $('links').classList.toggle('show');
document.querySelectorAll('.links a').forEach((a) => (a.onclick = () => $('links').classList.remove('show')));

/* products */
let activeBrand = 'All';
const brands = ['All', ...new Set(products.map((p) => p.brand))];
$('filters').innerHTML = brands.map((b) => `<button class="${b === 'All' ? 'active' : ''}" data-b="${b}">${b}</button>`).join('');
function setBrand(b) {
  activeBrand = b;
  document.querySelectorAll('#filters button').forEach((x) => x.classList.toggle('active', x.dataset.b === b));
  renderProducts();
}
$('filters').onclick = (e) => e.target.dataset.b && setBrand(e.target.dataset.b);
$('ring').onclick = (e) => { if (e.target.dataset.brand) { setBrand(e.target.dataset.brand); $('shop').scrollIntoView({ behavior: 'smooth' }); } };

function renderProducts() {
  const list = products.filter((p) => activeBrand === 'All' || p.brand === activeBrand);
  $('grid').innerHTML = list.map((p, i) => `
    <div class="card" style="animation-delay:${i * 0.07}s">
      <div class="watch" style="--c1:${p.c1};--c2:${p.c2}"><i></i></div>
      <div class="brand">${p.brand}</div><h3>${p.name}</h3><p>${p.desc}</p>
      <div class="price">${money(p.price)}</div>
      <button class="btn" data-add="${p.id}">Add to Cart</button>
    </div>`).join('');
  document.querySelectorAll('.card').forEach((card) => {
    card.onmousemove = (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `rotateY(${x * 20}deg) rotateX(${-y * 20}deg) scale(1.04)`;
    };
    card.onmouseleave = () => (card.style.transform = '');
  });
}
$('grid').onclick = (e) => e.target.dataset.add && addToCart(+e.target.dataset.add);

/* cart */
let cart = JSON.parse(localStorage.getItem('tl_cart') || '[]');
function saveCart() { localStorage.setItem('tl_cart', JSON.stringify(cart)); renderCart(); }
function addToCart(id) { const it = cart.find((c) => c.id === id); it ? it.qty++ : cart.push({ id, qty: 1 }); saveCart(); $('drawer').classList.add('open'); }
function renderCart() {
  $('cartCount').textContent = cart.reduce((a, c) => a + c.qty, 0);
  let total = 0;
  $('cartItems').innerHTML = cart.length ? cart.map((c, i) => {
    const p = products.find((x) => x.id === c.id); total += p.price * c.qty;
    return `<div class="ci"><div>${p.name}<small>${p.brand} · ${money(p.price)} × ${c.qty}</small></div><button data-rm="${i}">🗑</button></div>`;
  }).join('') : '<p style="opacity:.5;padding:20px 0">Cart empty.</p>';
  $('cartTotal').textContent = money(total);
}
$('cartItems').onclick = (e) => { if (e.target.dataset.rm !== undefined) { cart.splice(+e.target.dataset.rm, 1); saveCart(); } };
$('cartBtn').onclick = () => $('drawer').classList.add('open');
$('closeCart').onclick = () => $('drawer').classList.remove('open');
$('checkoutBtn').onclick = () => {
  if (!cart.length) return alert('Cart empty.');
  if (!localStorage.getItem('tl_session')) { alert('Checkout-ku mudhalla login pannunga.'); location.href = 'login.html'; return; }
  alert('Demo order placed! 🎉');
  cart = []; saveCart(); $('drawer').classList.remove('open');
};

/* user box */
const sess = JSON.parse(localStorage.getItem('tl_session') || 'null');
$('userBox').innerHTML = sess
  ? `<div class="user-pill">Hi, ${sess.name.split(' ')[0]} <button id="logout">Logout</button></div>`
  : `<a class="btn small" href="login.html">Login</a>`;
if (sess) $('logout').onclick = () => { localStorage.removeItem('tl_session'); location.reload(); };

renderProducts(); renderCart();