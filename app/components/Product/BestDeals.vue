
<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const products = [
  {
    id: 1,
    name: 'Xbox Series S 512GB SSD Console with Wireless Controller',
    image: '/images/products/xbox-s.png',
    badge: '32% OFF',
    oldPrice: '$865.99',
    price: '$442.12',
    rating: '4.8',
    reviews: '52,677',
    status: 'HOT'
  },
  {
    id: 2,
    name: 'Bose Sport Earbuds - Wireless Earphones',
    image: '/images/products/drone.png',
    badge: 'SOLD OUT',
    oldPrice: '',
    price: '$2,300',
    rating: '',
    reviews: '',
    status: ''
  },
  {
    id: 3,
    name: 'Simple Mobile 4G LTE Prepaid Smartphone',
    image: '/images/products/hp.png',
    badge: '',
    oldPrice: '',
    price: '$220',
    rating: '',
    reviews: '',
    status: ''
  },
  {
    id: 4,
    name: '4K UHD LED Smart TV with Chromecast Built-in',
    image: '/images/products/stik.png',
    badge: '19% OFF',
    oldPrice: '$685',
    price: '$1,50',
    rating: '',
    reviews: '',
    status: ''
  },
  {
    id: 5,
    name: 'Sony DSCWX8 High Zoom Point & Shoot Camera',
    image: '/images/products/headset.png',
    badge: '',
    oldPrice: '',
    price: '$1,200',
    rating: '',
    reviews: '',
    status: ''
  },
  {
    id: 6,
    name: 'Dell Optiplex 7000x7480 All-in-One Computer Monitor',
    image: '/images/products/hp2.png',
    badge: '',
    oldPrice: '',
    price: '$295',
    rating: '',
    reviews: '',
    status: ''
  },
  {
    id: 7,
    name: 'Portable Washing Machine, 11lbs Capacity Model 18NMFAM',
    image: '/images/products/drone2.png',
    badge: '',
    oldPrice: '',
    price: '$70',
    rating: '',
    reviews: '',
    status: ''
  },
  {
    id: 8,
    name: '2-Barrel Carburetor Carb 2100 Engine Increase Horsepower',
    image: '/images/products/monitor.png',
    badge: '',
    oldPrice: '',
    price: '$160',
    rating: '',
    reviews: '',
    status: 'HOT'
  },
  {
    id: 9,
    name: 'JBL FLIP 4 - Waterproof Portable Bluetooth Speaker',
    image: '/images/products/cctv.png',
    badge: '32% OFF',
    oldPrice: '$360',
    price: '$250',
    rating: '',
    reviews: '',
    status: ''
  }
];

// =========================
// COUNTDOWN
// =========================

const countdown = ref({
  days: '00',
  hours: '00',
  minutes: '00',
  seconds: '00'
});

let countdownInterval = null;

const updateCountdown = () => {
  const targetDate = new Date('2026-12-31T23:59:00+07:00').getTime();
  const now = Date.now();
  const distance = targetDate - now;

  if (distance <= 0) {
    countdown.value = {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00'
    };

    clearInterval(countdownInterval);
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) / (1000 * 60)
  );
  const seconds = Math.floor(
    (distance % (1000 * 60)) / 1000
  );

  countdown.value = {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0')
  };
};

onMounted(() => {
  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
});

onUnmounted(() => {
  clearInterval(countdownInterval);
});

// =========================
// PRODUCT ACTIONS
// =========================

const favorites = ref([]);
const cartCount = ref(0);
const selectedProduct = ref(null);

const toggleFavorite = (product) => {
  const index = favorites.value.findIndex(
    item => item.id === product.id
  );

  if (index === -1) {
    favorites.value.push(product);
  } else {
    favorites.value.splice(index, 1);
  }
};

const isFavorite = (product) => {
  return favorites.value.some(
    item => item.id === product.id
  );
};

const addToCart = (product) => {
  cartCount.value++;
  console.log('Produk ditambahkan ke keranjang:', product.name);
};

const openQuickView = (product) => {
  selectedProduct.value = product;
};
</script>

<template>
  <section class="best-deals">

    <!-- HEADER -->
    <div class="deals-header">

      <div class="deals-title">
        <h2>Best Deals</h2>

        <div class="countdown">
          <span>Deals ends in</span>

          <div class="countdown-time">
            {{ countdown.days }}d :
            {{ countdown.hours }}h :
            {{ countdown.minutes }}m :
            {{ countdown.seconds }}s
          </div>
        </div>
      </div>

      <a href="#" class="browse-link">
        Browse All Product →
      </a>

    </div>

    <!-- PRODUCT GRID -->
    <div class="deals-grid">

      <div
        v-for="(product, index) in products"
        :key="product.id"
        class="deal-card"
        :class="{ 'featured-product': index === 0 }"
      >

        <!-- DISCOUNT BADGE -->
        <span
          v-if="product.badge && product.badge !== 'SOLD OUT'"
          class="product-badge"
        >
          {{ product.badge }}
        </span>

        <!-- SOLD OUT BADGE -->
        <span
          v-if="product.badge === 'SOLD OUT'"
          class="product-badge soldout"
        >
          SOLD OUT
        </span>

        <!-- HOT BADGE -->
        <span
          v-if="product.status === 'HOT'"
          class="product-status"
        >
          HOT
        </span>

        <!-- PRODUCT IMAGE -->
        <div class="deal-image">
          <img
            :src="product.image"
            :alt="product.name"
          />
        </div>

        <!-- PRODUCT INFORMATION -->
        <div class="deal-info">

          <div
            v-if="product.rating"
            class="product-rating"
          >
            <span>★★★★★</span>
            <small>({{ product.reviews }})</small>
          </div>

          <h3>
            {{ product.name }}
          </h3>

          <div class="product-price">

            <del v-if="product.oldPrice">
              {{ product.oldPrice }}
            </del>

            <strong>
              {{ product.price }}
            </strong>

          </div>

          <!-- XBOX DESCRIPTION -->
          <p
            v-if="index === 0"
            class="product-description"
          >
            Games built using the Xbox Series X|S development
            kit showcase unparalleled load times, visuals.
          </p>

        </div>

        
        
<!-- PRODUCT ACTIONS -->
<div
  class="deal-actions"
  :class="{ 'featured-actions': index === 0 }"
>
  <!-- WISHLIST -->
  <button
    class="action-btn wishlist-btn"
    :class="{ active: isFavorite(product) }"
    title="Add to Wishlist"
    @click.stop="toggleFavorite(product)"
  >
    <i :class="isFavorite(product) ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i>
  </button>

  <!-- ADD TO CART -->
  <button
    v-if="index === 0"
    class="action-btn add-cart-btn"
    @click.stop="addToCart(product)"
  >
    <i class="fa-solid fa-cart-shopping"></i>
    <span>ADD TO CART</span>
  </button>

  <button
    v-else
    class="action-btn cart-icon-btn"
    title="Add to Cart"
    @click.stop="addToCart(product)"
  >
    <i class="fa-solid fa-cart-shopping"></i>
  </button>

  <!-- QUICK VIEW -->
  <button
    class="action-btn view-btn"
    title="Quick View"
    @click.stop="openQuickView(product)"
  >
    <i class="fa-regular fa-eye"></i>
  </button>
</div>


      </div>

    </div>

    <!-- QUICK VIEW MODAL -->
    <div
      v-if="selectedProduct"
      class="quick-view-overlay"
      @click.self="selectedProduct = null"
    >

      <div class="quick-view-modal">

        <button
          class="quick-view-close"
          @click="selectedProduct = null"
        >
          ×
        </button>

        <img
          :src="selectedProduct.image"
          :alt="selectedProduct.name"
        />

        <h3>
          {{ selectedProduct.name }}
        </h3>

        <p>
          {{ selectedProduct.price }}
        </p>

        <button
          class="shop-button"
          @click="addToCart(selectedProduct)"
        >
          🛒 ADD TO CART
        </button>

      </div>

    </div>

  </section>
</template>

<style scoped>

/* =========================
   BEST DEALS
========================= */

.best-deals {
  margin: 35px auto 0;
  width: 100%;
  max-width: 1440px;
  padding: 0 32px;
  box-sizing: border-box;
}

/* HEADER */

.deals-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.deals-title {
  display: flex;
  align-items: center;
  gap: 18px;
}

.deals-title h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #191c1f;
}

.countdown {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: #191c1f;
}

.countdown-time {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 5px 8px;
  background: #f5e56b;
  color: #191c1f;
  font-size: 11px;
  font-weight: 600;
}

.browse-link {
  color: #2484c2;
  font-size: 11px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.25s ease;
}

.browse-link:hover {
  color: #fa8232;
}

/* =========================
   PRODUCT GRID
========================= */

.deals-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  grid-auto-rows: 210px;
  border-top: 1px solid #e5e7eb;
  border-left: 1px solid #e5e7eb;
}

/* FEATURED XBOX PRODUCT */

.deal-card:first-child {
  grid-row: span 2;
  display: flex;
  flex-direction: column;
}

.deal-card:first-child .deal-image {
  height: 205px;
  flex-shrink: 0;
}

.deal-card:first-child .deal-info {
  margin-top: 5px;
}

.deal-card:first-child .deal-info h3 {
  height: auto;
  max-height: 35px;
}

.deal-card:first-child .product-description {
  margin-top: 10px;
}

/* =========================
   PRODUCT CARD
========================= */

.deal-card {
  position: relative;
  min-width: 0;
  padding: 16px;
  border-right: 1px solid #e5e7eb;
  border-bottom: 1px solid #e5e7eb;
  background: #ffffff;
  transition:
    box-shadow 0.3s ease,
    border-color 0.3s ease;
  box-sizing: border-box;
}

.deal-card:hover {
  z-index: 5;
  border-color: #fa8232;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.10);
}

/* BADGES */

.product-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 2;
  padding: 4px 7px;
  background: #f5e34b;
  color: #191c1f;
  font-size: 9px;
  font-weight: 700;
}

.product-badge.soldout {
  background: #9aa5a9;
  color: #ffffff;
}

.product-status {
  position: absolute;
  top: 34px;
  left: 12px;
  z-index: 4;
  display: inline-block;
  width: fit-content;
  padding: 4px 8px;
  background: #ed6262;
  color: #ffffff;
  font-size: 9px;
  font-weight: 700;
}

/* =========================
   PRODUCT IMAGE
========================= */

.deal-image {
  width: 100%;
  height: 125px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 8px;
  overflow: hidden;
}

.deal-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.35s ease;
}

.deal-card:hover .deal-image img {
  transform: scale(1.07);
}

/* =========================
   PRODUCT INFORMATION
========================= */

.deal-info h3 {
  height: 32px;
  overflow: hidden;
  margin: 5px 0;
  color: #191c1f;
  font-size: 10px;
  font-weight: 500;
  line-height: 1.5;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 5px;
}

.product-rating span {
  color: #f5c518;
  font-size: 12px;
  letter-spacing: -1px;
}

.product-rating small {
  color: #899399;
  font-size: 9px;
}

.product-price {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 6px;
  font-size: 10px;
}

.product-price del {
  color: #9aa5a9;
  font-size: 9px;
}

.product-price strong {
  color: #2484c2;
  font-weight: 700;
}

.product-description {
  margin-top: 9px;
  color: #899399;
  font-size: 9px;
  line-height: 1.5;
}

/* =========================
   PRODUCT ACTIONS
========================= */

.deal-actions {
  position: absolute;
  top: 85px;
  left: 50%;
  transform: translate(-50%, 15px);
  display: flex;
  align-items: center;
  gap: 7px;
  opacity: 0;
  visibility: hidden;
  z-index: 6;
  transition:
    opacity 0.3s ease,
    transform 0.3s ease,
    visibility 0.3s ease;
}

.deal-card:hover .deal-actions:not(.featured-actions) {
  opacity: 1;
  visibility: visible;
  transform: translate(-50%, 0);
}

/* ACTION BUTTON */

.action-btn {
  width: 35px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: #ffffff;
  color: #191c1f;
  font-size: 17px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  transition:
    background 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.action-btn:hover {
  background: #fa8232;
  color: #ffffff;
  transform: translateY(-3px);
  box-shadow: 0 4px 10px rgba(250, 130, 50, 0.25);
}

/* WISHLIST */

.wishlist-btn.active {
  background: #fa8232;
  color: #ffffff;
}

/* CART BUTTON */

.add-cart-btn {
  width: auto;
  flex: 1;
  padding: 0 10px;
  border-radius: 0;
  background: #fa8232;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
}

.add-cart-btn:hover {
  background: #e96c20;
}

/* FEATURED XBOX ACTIONS */

.featured-actions {
  position: relative;
  top: auto;
  left: auto;
  transform: none;
  width: 100%;
  margin-top: auto;
  display: flex;
  gap: 5px;
  opacity: 1;
  visibility: visible;
}

.featured-actions .action-btn {
  height: 36px;
  border-radius: 0;
  box-shadow: none;
  background: #fff0e6;
  color: #475156;
}

.featured-actions .action-btn:hover,
.featured-actions .wishlist-btn.active {
  background: #fa8232;
  color: #ffffff;
}

.featured-actions .add-cart-btn {
  background: #fa8232;
  color: #ffffff;
}

.featured-actions .add-cart-btn:hover {
  background: #e96c20;
}

/* =========================
   QUICK VIEW MODAL
========================= */

.quick-view-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.55);
}

.quick-view-modal {
  position: relative;
  width: 100%;
  max-width: 450px;
  padding: 25px;
  background: #ffffff;
  border-radius: 5px;
  text-align: center;
}

.quick-view-modal img {
  width: 100%;
  height: 220px;
  object-fit: contain;
}

.quick-view-modal h3 {
  margin: 15px 0;
  font-size: 18px;
}

.quick-view-modal p {
  color: #2484c2;
  font-weight: 700;
}

.quick-view-close {
  position: absolute;
  top: 10px;
  right: 12px;
  border: none;
  background: transparent;
  font-size: 25px;
  cursor: pointer;
}

.shop-button {
  margin-top: 18px;
  padding: 11px 18px;
  border: none;
  background: #fa8232;
  color: white;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.25s ease;
}

.shop-button:hover {
  background: #e96c20;
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 900px) {
  .best-deals {
    padding: 0 20px;
  }

  .deals-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .best-deals {
    padding: 0 14px;
  }

  .deals-header {
    align-items: flex-start;
    gap: 12px;
    flex-direction: column;
  }

  .deals-title {
    flex-wrap: wrap;
    gap: 8px;
  }

  .deals-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .deal-card {
    padding: 9px;
  }

  .deal-image {
    height: 110px;
  }
}

</style>
