
<script setup>
import { ref, computed } from 'vue'
import ProductQuickView from './ProductQuickView.vue'

const activeCategory = ref('All Product')

const categories = [
  'All Product',
  'Computer & Accessories',
  'Headphone',
  'Keyboard',
  'Printer'
]

const products = [
  {
    id: 1,
    name: 'Amazon basics High-Speed HDMI Cable (18 Gbps,4K/64)',
    image: '/images/products/set.png',
    price: '$360',
    reviews: 994,
    category: 'Headphone',
    badge: 'BEST DEALS',
    badgeClass: 'best'
  },
  {
    id: 2,
    name: 'Portable Wireless Headphone with Bluetooth',
    image: '/images/products/headset.png',
    price: '$80',
    reviews: 798,
    category: 'Headphone'
  },
  {
    id: 3,
    name: 'TOZO T6 True Wireless Earbuds Bluetooth Headphones',
    image: '/images/categories/keyboard.png',
    price: '$70',
    reviews: 600,
    category: 'Keyboard',
    badge: 'HOT',
    badgeClass: 'hot'
  },
  {
    id: 4,
    name: 'Dell OptiPlex 7000 All-in-One Computer Monitor',
    image: '/images/products/print.png',
    price: '$250',
    reviews: 492,
    category: 'Printer'
  },
  {
    id: 5,
    name: 'Samsung Wireless Smart Camera Security',
    image: '/images/products/cctv.png',
    price: '$2,300',
    reviews: 740,
    category: 'Computer & Accessories'
  },
  {
    id: 6,
    name: '4K UHD LED Smart TV with Built-in Camera',
    image: '/images/products/webcam.png',
    price: '$220',
    reviews: 556,
    category: 'Computer & Accessories',
    badge: 'SALE',
    badgeClass: 'sale'
  },
  {
    id: 7,
    name: 'Wireless Desktop Printer with Scanner',
    image: '/images/products/print2.png',
    price: '$1,500',
    reviews: 640,
    category: 'Printer'
  },
  {
    id: 8,
    name: 'Portable Washing Machine with Smart Control',
    image: '/images/products/mesincuci.png',
    price: '$1,200',
    oldPrice: '$1600',
    reviews: 877,
    category: 'Computer & Accessories',
    badge: '25% OFF',
    badgeClass: 'discount'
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

// QUICK VIEW
const selectedProduct = ref(null)

const openQuickView = (product) => {
  selectedProduct.value = product
}

const handleQuickViewAddToCart = (product) => {
  console.log('Produk ditambahkan ke keranjang:', product.name)
  selectedProduct.value = null
}
</script>

<template>
  <section class="computer-accessories">
    <div class="computer-container">

      
      <div class="computer-main">

        
        <div class="computer-header">

          <h2>Computer Accessories</h2>

          <div class="computer-tabs">

            <button
              v-for="category in categories"
              :key="category"
              :class="{ active: activeCategory === category }"
              @click="selectCategory(category)"
            >
              {{ category }}
            </button>

            <a href="/products" class="browse-link">
              Browse All Product
              <i class="fa-solid fa-arrow-right"></i>
            </a>

          </div>

        </div>

        <!-- PRODUCT GRID -->
        <div class="computer-grid">

          <div
            v-for="product in filteredProducts"
            :key="product.id"
            class="computer-card"
          >

            <!-- IMAGE -->
            <div class="computer-image">

              <span
                v-if="product.badge"
                class="computer-badge"
                :class="product.badgeClass"
              >
                {{ product.badge }}
              </span>

              <img
                :src="product.image"
                :alt="product.name"
              />

              <!-- ACTIONS -->
              <div class="computer-actions">

                <button title="Wishlist">
                  <i class="fa-regular fa-heart"></i>
                </button>

                <button title="Add to Cart">
                  <i class="fa-solid fa-cart-shopping"></i>
                </button>

                <button
                  title="Quick View"
                  @click.stop="openQuickView(product)"
                >
                  <i class="fa-regular fa-eye"></i>
                </button>

              </div>

            </div>

            <!-- INFORMATION -->
            <div class="computer-info">

              <div class="computer-rating">
                <span class="stars">★★★★★</span>
                <span>({{ product.reviews }})</span>
              </div>

              <h3>{{ product.name }}</h3>

              <div class="computer-price">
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

      <!-- RIGHT PROMO BANNERS -->
      <aside class="computer-sidebar">

        <!-- XIAOMI EARBUDS -->
        <div class="sidebar-promo earbuds-promo">

          <img
            src="/images/banners/xiaomi-earbuds.png"
            alt="Xiaomi True Wireless Earbuds"
          />

          <h3>
            Xiaomi True<br>
            Wireless Earbuds
          </h3>

          <p>
            Escape the noise. It's time to hear the magic with Xiaomi
            Earbuds.
          </p>

          <div class="promo-price">
            Only:
            <strong>$299 USD</strong>
          </div>

          <button>
            SHOP NOW
            <i class="fa-solid fa-arrow-right"></i>
          </button>

        </div>

        <!-- SUMMER SALES -->
        <div class="sidebar-promo summer-promo">

          <span>SUMMER SALES</span>

          <h3>37% DISCOUNT</h3>

          <p>Only for <span class="highlight">SmartPhone</span> products.</p>

          <button>
            SHOP NOW
            <i class="fa-solid fa-arrow-right"></i>
          </button>

        </div>

      </aside>

    </div>

    <!-- SHARED PRODUCT QUICK VIEW -->
    <ProductQuickView
      :product="selectedProduct"
      @close="selectedProduct = null"
      @add-to-cart="handleQuickViewAddToCart"
    />

  </section>
</template>

<style scoped>

/* MAIN SECTION */
.computer-accessories {
  width: 100%;
  padding: 35px 0;
  background: #ffffff;
  box-sizing: border-box;
}

/* MAIN CONTAINER */
.computer-container {
  width: 100%;
  max-width: 1200px;
  padding: 0 20px;
  margin: 0 auto;
  box-sizing: border-box;

  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: 18px;
}

/* HEADER */
.computer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 15px;
}

.computer-header h2 {
  font-size: 18px;
  font-weight: 600;
  color: #191c1f;
  white-space: nowrap;
  margin: 0;
}

.computer-tabs {
  display: flex;
  align-items: center;
  gap: 12px;
}

.computer-tabs button {
  padding: 7px 0;
  border: none;
  background: none;
  color: #666;
  font-size: 9px;
  white-space: nowrap;
  cursor: pointer;
}

.computer-tabs button.active {
  color: #191c1f;
  border-bottom: 2px solid #fa8232;
}

.browse-link {
  color: #fa8232;
  font-size: 9px;
  text-decoration: none;
  white-space: nowrap;
}

.browse-link i {
  margin-left: 4px;
}

/* PRODUCT GRID */
.computer-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.computer-card {
  min-width: 0;
  border: 1px solid #e5e5e5;
  background: #ffffff;
  transition: 0.3s;
}

.computer-card:hover {
  border-color: #fa8232;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.07);
}

/* PRODUCT IMAGE */
.computer-image {
  height: 125px;
  padding: 10px;
  box-sizing: border-box;
  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;
}

.computer-image > img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: 0.3s;
}

.computer-card:hover .computer-image > img {
  transform: scale(1.05);
}

/* BADGES */
.computer-badge {
  position: absolute;
  top: 7px;
  left: 7px;
  z-index: 2;
  padding: 4px 6px;
  font-size: 8px;
  color: white;
}

.best {
  background: #2da5e9;
}

.hot {
  background: #ee5858;
}

.sale {
  background: #28a745;
}

.discount {
  background: #f5d94e;
  color: #191c1f;
}

/* ACTIONS */
.computer-actions {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translate(-50%, 10px);

  display: flex;
  gap: 5px;

  opacity: 0;
  transition: 0.3s;
}

.computer-card:hover .computer-actions {
  opacity: 1;
  transform: translate(-50%, 0);
}

.computer-actions button {
  width: 29px;
  height: 29px;
  border: none;
  border-radius: 50%;
  background: white;
  color: #191c1f;
  cursor: pointer;
}

.computer-actions button:hover {
  background: #fa8232;
  color: white;
}

/* PRODUCT INFORMATION */
.computer-info {
  padding: 5px 9px 11px;
}

.computer-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 9px;
  color: #999;
}

.stars {
  color: #fa8232;
  letter-spacing: -1px;
  font-size: 11px;
}

.computer-info h3 {
  height: 30px;
  overflow: hidden;

  font-size: 9px;
  line-height: 1.5;
  font-weight: 400;
  color: #191c1f;

  margin: 5px 0;
}

.computer-price {
  color: #2da5e9;
  font-size: 10px;
  font-weight: 500;
}

.old-price {
  color: #999;
  text-decoration: line-through;
  margin-right: 4px;
}

/* RIGHT SIDEBAR */
.computer-sidebar {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding-top: 35px;
}

/* SIDEBAR PROMO */
.sidebar-promo {
  width: 100%;
  box-sizing: border-box;
  text-align: center;
  overflow: hidden;
}

/* EARBUDS PROMO */
.earbuds-promo {
  min-height: 255px;
  padding: 12px 12px 15px;
  background: #f8e879;
}

.earbuds-promo img {
  width: 100%;
  height: 90px;
  object-fit: contain;
}

.earbuds-promo h3 {
  font-size: 16px;
  line-height: 1.2;
  color: #191c1f;
  margin: 5px 0;
}

.earbuds-promo p {
  font-size: 9px;
  line-height: 1.5;
  color: #777;
  margin: 5px 0;
}

.promo-price {
  font-size: 9px;
  margin: 8px 0;
}

.promo-price strong {
  display: inline-block;
  background: white;
  padding: 5px 8px;
  font-size: 9px;
}

.earbuds-promo button,
.summer-promo button {
  border: none;
  padding: 10px 15px;
  background: #fa8232;
  color: white;
  font-size: 9px;
  font-weight: 600;
  cursor: pointer;
}

.earbuds-promo button:hover {
  background: #e66c20;
}

/* SUMMER PROMO */
.summer-promo {
  min-height: 165px;
  padding: 20px 10px;
  background: #164d6b;
  color: white;
}

.summer-promo span {
  font-size: 9px;
  color: #f5d94e;
}

.summer-promo h3 {
  font-size: 20px;
  margin: 8px 0;
}

.summer-promo p {
  font-size: 10px;
  margin: 5px 0 12px;
}

.summer-promo .highlight {
  color: #f5d94e;
}

.summer-promo button {
  background: #2da5e9;
}

.summer-promo button:hover {
  background: #1685c4;
}

/* TABLET */
@media (max-width: 1000px) {
  .computer-container {
    grid-template-columns: minmax(0, 1fr) 190px;
  }

  .computer-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .computer-tabs {
    flex-wrap: wrap;
  }
}

/* MOBILE / TABLET KECIL */
@media (max-width: 768px) {
  .computer-container {
    grid-template-columns: 1fr;
  }

  .computer-sidebar {
    padding-top: 0;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .computer-container {
    padding: 0 20px;
  }

  .computer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .computer-sidebar {
    grid-template-columns: 1fr;
  }

  .computer-tabs {
    gap: 9px;
  }

  .computer-header h2 {
    font-size: 16px;
  }
}

</style>