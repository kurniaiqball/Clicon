
<script setup>
import { ref, computed } from 'vue'

const activeCategory = ref('All Product')

const categories = [
  'All Product',
  'Smart Phone',
  'Laptop',
  'Headphone',
  'TV'
]

const products = [
  {
    id: 1,
    name: 'TOZO T6 True Wireless Earbuds Bluetooth Headphones',
    image: '/images/products/oppo.png',
    price: '$70',
    rating: 4.5,
    reviews: 738,
    category: 'Headphone',
    badge: 'HOT',
    badgeClass: 'hot'
  },
  {
    id: 2,
    name: 'Samsung Electronics Samsung Galaxy S21 5G',
    image: '/images/products/hp2.png',
    price: '$2,300',
    rating: 4.5,
    reviews: 536,
    category: 'Smart Phone'
  },
  {
    id: 3,
    name: 'Amazon Basics High-Speed HDMI Cable 18Gbps',
    image: '/images/products/ac.png',
    price: '$360',
    rating: 4.5,
    reviews: 423,
    category: 'TV',
    badge: 'BEST DEALS',
    badgeClass: 'best'
  },
  {
    id: 4,
    name: 'Portable Washing Machine, 11lbs capacity Model',
    image: '/images/products/headset.png',
    price: '$80',
    rating: 4.5,
    reviews: 816,
    category: 'Headphone'
  },
  {
    id: 5,
    name: 'Wired Over-Ear Gaming Headphones with USB',
    image: '/images/products/drone2.png',
    price: '$1,500',
    rating: 4.5,
    reviews: 647,
    category: 'Headphone'
  },
  {
    id: 6,
    name: 'Polaroid 57-Inch Photo/Video Tripod with Deluxe Tripod',
    image: '/images/products/tv.png',
    price: '$1,200',
    oldPrice: '$1,600',
    rating: 4.5,
    reviews: 877,
    category: 'TV',
    badge: '25% OFF',
    badgeClass: 'discount'
  },
  {
    id: 7,
    name: 'Dell OptiPlex 7000 7480 All-in-One Computer Monitor',
    image: '/images/products/monitor.png',
    price: '$250',
    rating: 4.5,
    reviews: 426,
    category: 'Laptop'
  },
  {
    id: 8,
    name: '4K UHD LED Smart TV with Chromecast Built-in',
    image: '/images/products/hp.png',
    price: '$220',
    rating: 4.5,
    reviews: 583,
    category: 'TV',
    badge: 'SALE',
    badgeClass: 'sale'
  }
]

const filteredProducts = computed(() => {
  if (activeCategory.value === 'All Product') {
    return products
  }

  return products.filter(
    product => product.category === activeCategory.value
  )
})

const selectCategory = (category) => {
  activeCategory.value = category
}
</script>

<template>
  <section class="featured-section">
    <div class="featured-container">

      <!-- PROMO BANNER -->
      <div class="featured-promo">

        <div class="promo-content">

          <span class="promo-label">
            COMPUTER & ACCESSORIES
          </span>

          <h2>32% Discount</h2>

          <p>For all electronics products</p>

          <div class="promo-countdown">
            <span>Offer ends in:</span>
            <strong>ENDS OF CHRISTMAS</strong>
          </div>

          <button class="shop-now">
            SHOP NOW
            <i class="fa-solid fa-arrow-right"></i>
          </button>

        </div>

        <img
          src="/images/products/electronics.png"
          alt="Computer and accessories"
          class="promo-image"
        />

      </div>

      <!-- FEATURED PRODUCTS -->
      <div class="featured-content">

        <!-- HEADER -->
        <div class="featured-header">

          <h2>Featured Products</h2>

          <div class="featured-tabs">

            <button
              v-for="category in categories"
              :key="category"
              :class="{ active: activeCategory === category }"
              @click="selectCategory(category)"
            >
              {{ category }}
            </button>

            <a href="/products" class="browse-products">
              Browse All Product
              <i class="fa-solid fa-arrow-right"></i>
            </a>

          </div>

        </div>

        <!-- PRODUCT GRID -->
        <div class="featured-grid">

          <div
            v-for="product in filteredProducts"
            :key="product.id"
            class="featured-card"
          >

            <!-- PRODUCT IMAGE -->
            <div class="featured-image">

              <span
                v-if="product.badge"
                class="product-badge"
                :class="product.badgeClass"
              >
                {{ product.badge }}
              </span>

              <img
                :src="product.image"
                :alt="product.name"
              />

              <!-- PRODUCT ACTIONS -->
              <div class="featured-actions">

                <button title="Wishlist">
                  <i class="fa-regular fa-heart"></i>
                </button>

                <button title="Add to Cart">
                  <i class="fa-solid fa-cart-shopping"></i>
                </button>

                <button title="Quick View">
                  <i class="fa-regular fa-eye"></i>
                </button>

              </div>

            </div>

            <!-- PRODUCT INFORMATION -->
            <div class="featured-info">

              <div class="product-rating">
                <span class="stars">★★★★★</span>
                <span>({{ product.reviews }})</span>
              </div>

              <h3>{{ product.name }}</h3>

              <div class="product-price">

                <span
                  v-if="product.oldPrice"
                  class="old-price"
                >
                  {{ product.oldPrice }}
                </span>

                {{ product.price }}

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<style scoped>
/* MAIN SECTION */
/* MAIN SECTION */
.featured-section {
  width: 100%;
  padding: 35px 0;
  background: #ffffff;
  box-sizing: border-box;
}

/* CONTAINER 1200PX */
.featured-container {
  width: 100%;
  max-width: 1200px;
  padding: 0 20px;
  margin: 0 auto;
  box-sizing: border-box;

  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 18px;
  align-items: stretch;
}
/* =========================
   PROMO BANNER
========================= */

.featured-promo {
  position: relative;
  width: 100%;
  min-width: 0;
  min-height: 390px;

  overflow: hidden;

  background: #F3DE6D;

  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

.promo-content {
  width: 100%;
  padding: 20px 10px 0;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;

  text-align: center;

  position: relative;
  z-index: 2;
}

.promo-label {
  display: block;
  width: 100%;

  font-size: 9px;
  font-weight: 700;
  line-height: 1.4;

  color: #a45d22;

  margin-bottom: 8px;
}

.promo-content h2 {
  display: block;
  width: 100%;

  font-size: 22px;
  line-height: 1.15;
  font-weight: 700;

  color: #191c1f;

  margin: 0 0 8px;
}

.promo-content p {
  font-size: 10px;
  line-height: 1.5;

  color: #555;

  margin: 0 0 12px;
}

.promo-countdown {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;

  gap: 4px;

  font-size: 8px;
}

.promo-countdown strong {
  background: #ffffff;
  color: #191c1f;

  padding: 5px;

  font-size: 8px;
  font-weight: 600;

  white-space: nowrap;
}

.shop-now {
  display: flex;
  align-items: center;
  justify-content: center;

  gap: 8px;

  margin-top: 17px;
  padding: 11px 18px;

  background: #fa8232;
  color: #ffffff;

  border: none;

  font-size: 10px;
  font-weight: 600;

  cursor: pointer;
  transition: 0.3s;
}

.shop-now:hover {
  background: #e66c20;
}

.shop-now i {
  font-size: 11px;
}

.promo-image {
  display: block;

  width: 100%;
  height: 240px;

  margin-top: auto;
  padding: 0 5px 8px;

  box-sizing: border-box;

  object-fit: contain;
  object-position: center bottom;
   background: #F3DE6D;
  
}

/* =========================
   FEATURED HEADER
========================= */

.featured-content {
  min-width: 0;
}

.featured-header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  gap: 15px;

  margin-bottom: 15px;
}

.featured-header h2 {
  font-size: 19px;
  font-weight: 600;

  color: #191c1f;

  white-space: nowrap;
  margin: 0;
}

.featured-tabs {
  display: flex;
  align-items: center;

  gap: 13px;
}

.featured-tabs button {
  border: none;
  background: none;

  color: #666;

  font-size: 10px;

  cursor: pointer;

  padding: 8px 0;

  white-space: nowrap;
}

.featured-tabs button.active {
  color: #191c1f;
  border-bottom: 2px solid #fa8232;
}

.browse-products {
  color: #fa8232;

  font-size: 10px;

  text-decoration: none;
  white-space: nowrap;
}

.browse-products i {
  margin-left: 5px;
}

/* =========================
   PRODUCT GRID
========================= */

.featured-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));

  gap: 12px;
}

.featured-card {
  min-width: 0;

  border: 1px solid #e5e5e5;
  background: #ffffff;

  transition: 0.3s;
}

.featured-card:hover {
  border-color: #fa8232;

  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

/* PRODUCT IMAGE */

.featured-image {
  height: 135px;

  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 12px;
  box-sizing: border-box;
}

.featured-image > img {
  width: 100%;
  height: 100%;

  object-fit: contain;

  transition: 0.3s;
}

.featured-card:hover .featured-image > img {
  transform: scale(1.05);
}

/* PRODUCT BADGE */

.product-badge {
  position: absolute;

  top: 7px;
  left: 7px;

  z-index: 2;

  padding: 4px 7px;

  font-size: 8px;
  color: #ffffff;
}

.hot {
  background: #ee5858;
}

.best {
  background: #2da5e9;
}

.discount {
  background: #f5d94e;
  color: #191c1f;
}

.sale {
  background: #28a745;
}

/* PRODUCT ACTIONS */

.featured-actions {
  position: absolute;

  bottom: 12px;
  left: 50%;

  transform: translate(-50%, 10px);

  display: flex;
  gap: 5px;

  opacity: 0;

  transition: 0.3s;
}

.featured-card:hover .featured-actions {
  opacity: 1;
  transform: translate(-50%, 0);
}

.featured-actions button {
  width: 32px;
  height: 32px;

  border: none;
  border-radius: 50%;

  background: #ffffff;
  color: #191c1f;

  cursor: pointer;
}

.featured-actions button:hover {
  background: #fa8232;
  color: #ffffff;
}

.featured-actions button i {
  font-size: 14px;
}

/* =========================
   PRODUCT INFORMATION
========================= */

.featured-info {
  padding: 5px 10px 12px;
}

.product-rating {
  display: flex;
  align-items: center;

  gap: 5px;

  font-size: 9px;
  color: #999;
}

.stars {
  color: #fa8232;

  letter-spacing: -1px;
  font-size: 12px;
}

.featured-info h3 {
  font-size: 10px;
  line-height: 1.5;

  font-weight: 400;
  color: #191c1f;

  height: 30px;

  overflow: hidden;

  margin: 5px 0;
}

.product-price {
  color: #2da5e9;

  font-size: 11px;
  font-weight: 500;
}

.old-price {
  color: #999;

  text-decoration: line-through;

  margin-right: 5px;
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 1100px) {
  .featured-container {
    grid-template-columns: 170px minmax(0, 1fr);
    gap: 14px;
  }

  .featured-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .featured-tabs {
    flex-wrap: wrap;
  }
}

@media (max-width: 768px) {
  .featured-container {
    grid-template-columns: 1fr;
  }

  .featured-promo {
    min-height: 320px;
  }

  .promo-image {
    height: 160px;
  }

  .featured-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .featured-header {
    gap: 10px;
  }
}



  .featured-tabs {
    gap: 10px;
  }

  .featured-tabs button,
  .browse-products {
    font-size: 9px;
  }

  .featured-image {
    height: 125px;
  }

</style>
