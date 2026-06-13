/* ═══════════════════════════════════════════════════════════
   MAISON ÉLEVÉ — script.js
═══════════════════════════════════════════════════════════ */

'use strict';

/* ══════════════════════ DATA ══════════════════════ */

const PRODUCTS = [
  {
    id: 1,
    name: 'Linen Relaxed Shirt',
    price: 4999,
    originalPrice: null,
    rating: 5,
    tag: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    imgHover: 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=600&q=80',
    desc: 'Crafted from European linen with a relaxed drape. Perfect for warm evenings.'
  },
  {
    id: 2,
    name: 'Premium Cotton Tee',
    price: 1999,
    originalPrice: 2499,
    rating: 4,
    tag: 'Sale',
    img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    imgHover: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80',
    desc: 'Supima cotton with a 200-thread count. A foundational wardrobe piece.'
  },
  {
    id: 3,
    name: 'Selvedge Denim',
    price: 7999,
    originalPrice: null,
    rating: 5,
    tag: 'New',
    img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
    imgHover: 'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&q=80',
    desc: 'Japanese selvedge denim cut straight with a raw hem. Builds character over time.'
  },
  {
    id: 4,
    name: 'Tailored Trousers',
    price: 5499,
    originalPrice: null,
    rating: 4,
    tag: null,
    img: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
    imgHover: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=600&q=80',
    desc: 'Wool-blend tailored trousers with a clean break above the ankle.'
  },
  {
    id: 5,
    name: 'Silk Blouse',
    price: 8999,
    originalPrice: null,
    rating: 5,
    tag: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    imgHover: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4de4?w=600&q=80',
    desc: 'Mulberry silk with a fluid drape. Available in four seasonal colorways.'
  },
  {
    id: 6,
    name: 'Linen Co-Ord Set',
    price: 9499,
    originalPrice: 11999,
    rating: 5,
    tag: 'Sale',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    imgHover: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    desc: 'A matching set in stone-washed linen. Elevates the everyday with effortless coordination.'
  },
  {
    id: 7,
    name: 'Structured Blazer',
    price: 12999,
    originalPrice: null,
    rating: 4,
    tag: 'New',
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
    imgHover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    desc: 'A single-button blazer in Italian virgin wool. Structured shoulders, relaxed body.'
  },
  {
    id: 8,
    name: 'Ethnic Kurta Set',
    price: 6499,
    originalPrice: null,
    rating: 4,
    tag: 'Trending',
    img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
    imgHover: 'https://images.unsplash.com/photo-1532453288672-3a17c2ea7b89?w=600&q=80',
    desc: 'Hand-block printed cotton kurta with matching churidar. Rooted in craft, modern in spirit.'
  }
];

const ARRIVALS = [
  {
    id: 9,
    name: 'Washed Linen Jacket',
    price: 10999,
    tag: 'New',
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80'
  },
  {
    id: 10,
    name: 'Fluid Midi Dress',
    price: 7499,
    tag: 'Trending',
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&q=80'
  },
  {
    id: 11,
    name: 'Pima Cotton Polo',
    price: 2999,
    tag: 'New',
    img: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500&q=80'
  },
  {
    id: 12,
    name: 'Wide Leg Trousers',
    price: 5999,
    tag: 'New',
    img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&q=80'
  },
  {
    id: 13,
    name: 'Oversize Linen Tee',
    price: 2499,
    tag: 'Trending',
    img: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&q=80'
  },
  {
    id: 14,
    name: 'Silk Scarf Blouse',
    price: 6999,
    tag: 'New',
    img: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4de4?w=500&q=80'
  },
];

const REVIEWS = [
  {
    text: 'The linen shirt I ordered exceeded every expectation. The fabric drapes beautifully and the construction is impeccably detailed.',
    name: 'Priya Mehta',
    location: 'Mumbai',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80'
  },
  {
    text: 'I have been searching for clothing this thoughtfully made for years. Every piece I have purchased has become a staple in my wardrobe.',
    name: 'Arjun Kapoor',
    location: 'Delhi',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80'
  },
  {
    text: 'The selvedge denim is genuinely exceptional. You can feel the quality the moment you put it on. Worth every rupee.',
    name: 'Nishita Rao',
    location: 'Bengaluru',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80'
  },
  {
    text: 'The packaging itself feels like an event. I received my order within two days and everything was pristine, beautifully wrapped.',
    name: 'Rahul Desai',
    location: 'Pune',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80'
  },
  {
    text: 'The co-ord set gets compliments every single time I wear it. The linen has softened beautifully after washing.',
    name: 'Anjali Singh',
    location: 'Hyderabad',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80'
  }
];

/* ══════════════════════ UTILITIES ══════════════════════ */

const fmt = (n) => `₹${n.toLocaleString('en-IN')}`;
const stars = (n) =>
  Array.from({ length: 5 }, (_, i) =>
    `<span class="star${i < n ? '' : ' empty'}">★</span>`
  ).join('');

/* ══════════════════════ NAVBAR ══════════════════════ */

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobileClose.addEventListener('click', closeMobileMenu);
mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

function closeMobileMenu() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

/* ══════════════════════ HERO SLIDER ══════════════════════ */

const slides = document.querySelectorAll('.slide');
const heroDots = document.getElementById('heroDots');
let currentSlide = 0;
let sliderInterval;

// Build dots
slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = `dot${i === 0 ? ' active' : ''}`;
  dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
  dot.addEventListener('click', () => goToSlide(i));
  heroDots.appendChild(dot);
});

function goToSlide(n) {
  slides[currentSlide].classList.remove('active');
  heroDots.children[currentSlide].classList.remove('active');
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  heroDots.children[currentSlide].classList.add('active');
}

function startSlider() {
  sliderInterval = setInterval(() => goToSlide(currentSlide + 1), 4000);
}

document.getElementById('heroPrev').addEventListener('click', () => {
  clearInterval(sliderInterval);
  goToSlide(currentSlide - 1);
  startSlider();
});
document.getElementById('heroNext').addEventListener('click', () => {
  clearInterval(sliderInterval);
  goToSlide(currentSlide + 1);
  startSlider();
});

startSlider();

/* ══════════════════════ RENDER PRODUCTS ══════════════════════ */

const productsGrid = document.getElementById('productsGrid');

PRODUCTS.forEach((p, i) => {
  const card = document.createElement('div');
  card.className = 'product-card fade-in';
  card.style.transitionDelay = `${i * 0.08}s`;

  const priceHTML = p.originalPrice
    ? `<span class="original">${fmt(p.originalPrice)}</span>${fmt(p.price)}`
    : fmt(p.price);

  const tagHTML = p.tag
    ? `<div class="product-tags"><span class="product-tag${p.tag === 'Sale' ? ' sale' : ''}">${p.tag}</span></div>`
    : '';

  card.innerHTML = `
    <div class="product-img-wrap">
      <img class="img-main" src="${p.img}" alt="${p.name}" loading="lazy" />
      <img class="img-hover" src="${p.imgHover}" alt="${p.name} alternate view" loading="lazy" />
      ${tagHTML}
      <div class="product-actions">
        <button class="btn btn-outline-dark" onclick="openQuickView(${p.id})">Quick View</button>
        <button class="btn btn-dark" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
    <div class="product-info">
      <h4>${p.name}</h4>
      <p class="product-price">${priceHTML}</p>
      <div class="star-rating">${stars(p.rating)}</div>
    </div>
  `;
  productsGrid.appendChild(card);
});

/* ══════════════════════ RENDER ARRIVALS ══════════════════════ */

const arrivalsTrack = document.getElementById('arrivalsTrack');
ARRIVALS.forEach(a => {
  const card = document.createElement('div');
  card.className = 'arrival-card';
  card.innerHTML = `
    <div class="arrival-img-wrap">
      <img src="${a.img}" alt="${a.name}" loading="lazy" />
    </div>
    <div class="arrival-info">
      <span class="arrival-tag">${a.tag}</span>
      <h4>${a.name}</h4>
      <p class="price">${fmt(a.price)}</p>
    </div>
  `;
  card.addEventListener('click', () => {
    const product = { ...a, rating: 4, originalPrice: null, desc: 'A new addition to our curated collection, crafted with the same uncompromising standards.' };
    openQuickViewDirect(product);
  });
  arrivalsTrack.appendChild(card);
});

/* ══════════════════════ RENDER REVIEWS ══════════════════════ */

const reviewTrack = document.getElementById('reviewTrack');
REVIEWS.forEach(r => {
  const card = document.createElement('div');
  card.className = 'review-card';
  card.innerHTML = `
    <div class="review-inner">
      <div class="review-stars">${stars(r.rating)}</div>
      <p class="review-text">${r.text}</p>
      <div class="review-author">
        <div class="author-avatar">
          <img src="${r.avatar}" alt="${r.name}" loading="lazy" />
        </div>
        <div>
          <p class="author-name">${r.name}</p>
          <p class="author-location">${r.location}</p>
        </div>
      </div>
    </div>
  `;
  reviewTrack.appendChild(card);
});

// Reviews carousel
let reviewIndex = 0;
const revPrev = document.getElementById('revPrev');
const revNext = document.getElementById('revNext');

function getReviewsPerPage() {
  if (window.innerWidth < 560) return 1;
  if (window.innerWidth < 900) return 2;
  return 3;
}

function updateReviews() {
  const pp = getReviewsPerPage();
  const max = Math.max(0, REVIEWS.length - pp);
  reviewIndex = Math.min(reviewIndex, max);
  reviewTrack.style.transform = `translateX(-${reviewIndex * (100 / pp)}%)`;
}

revPrev.addEventListener('click', () => {
  reviewIndex = Math.max(0, reviewIndex - 1);
  updateReviews();
});
revNext.addEventListener('click', () => {
  const pp = getReviewsPerPage();
  reviewIndex = Math.min(REVIEWS.length - pp, reviewIndex + 1);
  updateReviews();
});
window.addEventListener('resize', updateReviews, { passive: true });

/* ══════════════════════ CART ══════════════════════ */

let cart = [];

const cartBtn       = document.getElementById('cartBtn');
const cartDrawer    = document.getElementById('cartDrawer');
const cartOverlay   = document.getElementById('cartOverlay');
const cartClose     = document.getElementById('cartClose');
const cartItemsEl   = document.getElementById('cartItems');
const cartEmpty     = document.getElementById('cartEmpty');
const cartFooter    = document.getElementById('cartFooter');
const cartCountEl   = document.getElementById('cartCount');
const cartHeaderCount = document.getElementById('cartHeaderCount');
const cartTotalEl   = document.getElementById('cartTotal');
const cartShopLink  = document.getElementById('cartShopLink');

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
cartShopLink.addEventListener('click', closeCart);

function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id) || ARRIVALS.find(a => a.id === id);
  if (!product) return;

  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  showToast(`${product.name} added to cart`);
}

// expose to inline handlers
window.addToCart = addToCart;

function renderCart() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  cartCountEl.textContent = count;
  cartCountEl.classList.toggle('visible', count > 0);
  cartHeaderCount.textContent = `(${count})`;
  cartTotalEl.textContent = fmt(total);

  cartEmpty.style.display = cart.length ? 'none' : 'flex';
  cartFooter.style.display = cart.length ? 'block' : 'none';

  // Remove existing item elements
  cartItemsEl.querySelectorAll('.cart-item').forEach(el => el.remove());

  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.dataset.id = item.id;
    el.innerHTML = `
      <img class="cart-item-img" src="${item.img}" alt="${item.name}" loading="lazy" />
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-size">One Size</p>
        <p class="cart-item-price">${fmt(item.price)}</p>
        <div class="cart-item-controls">
          <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
          <button class="cart-item-remove" data-remove="${item.id}">Remove</button>
        </div>
      </div>
    `;
    cartItemsEl.appendChild(el);
  });

  // qty + remove handlers
  cartItemsEl.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = +btn.dataset.id;
      const item = cart.find(i => i.id === id);
      if (!item) return;
      if (btn.dataset.action === 'inc') {
        item.qty++;
      } else {
        item.qty--;
        if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
      }
      renderCart();
    });
  });
  cartItemsEl.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = +btn.dataset.remove;
      cart = cart.filter(i => i.id !== id);
      renderCart();
    });
  });
}

/* ══════════════════════ TOAST ══════════════════════ */

const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toastMsg');
let toastTimeout;

function showToast(msg) {
  toastMsg.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ══════════════════════ QUICK VIEW ══════════════════════ */

const modalOverlay = document.getElementById('modalOverlay');
const modalBody    = document.getElementById('modalBody');
const modalClose   = document.getElementById('modalClose');

function openQuickView(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  openQuickViewDirect(product);
}
window.openQuickView = openQuickView;

function openQuickViewDirect(product) {
  const priceHTML = product.originalPrice
    ? `<span class="original">${fmt(product.originalPrice)}</span> ${fmt(product.price)}`
    : fmt(product.price);

  modalBody.innerHTML = `
    <img class="modal-img" src="${product.img}" alt="${product.name}" />
    <div class="modal-info">
      <div class="star-rating">${stars(product.rating || 4)}</div>
      <h3>${product.name}</h3>
      <p class="modal-price">${priceHTML}</p>
      <p class="modal-desc">${product.desc || 'A timeless piece from our curated collection, made with premium materials and meticulous craftsmanship.'}</p>
      <div class="size-selector">
        <label>Select Size</label>
        <div class="size-options">
          ${['XS','S','M','L','XL'].map(s => `<button class="size-opt" onclick="this.closest('.size-options').querySelectorAll('.size-opt').forEach(b=>b.classList.remove('active'));this.classList.add('active')">${s}</button>`).join('')}
        </div>
      </div>
      <button class="btn btn-dark btn-full" onclick="addToCart(${product.id});closeModal()">Add to Cart</button>
    </div>
  `;
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}
window.closeModal = closeModal;

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

/* ══════════════════════ NEWSLETTER ══════════════════════ */

document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('You have joined the Fashion Circle ✦');
  e.target.reset();
});

/* ══════════════════════ INTERSECTION OBSERVER ══════════════════════ */

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

/* ══════════════════════ SMOOTH SCROLL FOR NAV LINKS ══════════════════════ */

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  });
});