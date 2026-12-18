

<script setup>
import { ref } from 'vue'

const showCategories = ref(false)
const selectedCategory = ref('SmartPhone')

const categories = [
  'Computer & Laptop',
  'Computer Accessories',
  'SmartPhone',
  'Headphone',
  'Mobile Accessories',
  'Gaming Console',
  'Camera & Photo',
  'TV & Homes Appliances',
  'Watches & Accessories',
  'GPS & Navigation',
  'Wearable Technology'
]

const categoryData = {
  'Computer & Laptop': {
    brands: ['All', 'Apple', 'Dell', 'HP', 'Lenovo', 'Asus', 'Acer'],
    products: [
      { name: 'Apple MacBook Pro 14 inch', price: '$1,299', image: '/images/products/macbook.png' },
      { name: 'Dell Inspiron Laptop', price: '$899', image: '/images/products/dell.png' },
      { name: 'ASUS VivoBook Laptop', price: '$699', image: '/images/products/asus.png' }
    ]
  },

  'Computer Accessories': {
    brands: ['All', 'Keyboard', 'Mouse', 'Printer', 'Monitor', 'Storage'],
    products: [
      { name: 'Wireless Mechanical Keyboard', price: '$89', image: '/images/products/keyboard.png' },
      { name: 'Wireless Gaming Mouse', price: '$49', image: '/images/products/mouse.png' },
      { name: '4K Computer Monitor', price: '$299', image: '/images/products/monitor.png' }
    ]
  },

  'SmartPhone': {
    brands: ['All', 'iPhone', 'Samsung', 'Realme', 'Xiaomi', 'Oppo', 'Vivo', 'OnePlus', 'Huawei', 'Infinix', 'Tecno'],
    products: [
      { name: 'Samsung Electronics Samsung Galaxy S21 5G', price: '$160', image: '/images/products/xbox-s.png' },
      { name: 'Simple Mobile 5G LTE Galaxy 12 Mini 512GB Gaming Phone', price: '$1,500', image: '/images/products/cctv2.png' },
      { name: 'Sony DSCHX8 High Zoom Point & Shoot Camera', price: '$2,300', oldPrice: '$3,200', image: '/images/products/oppo.png' }
    ]
  },

  'Headphone': {
    brands: ['All', 'Sony', 'JBL', 'Apple', 'Samsung', 'Anker'],
    products: [
      { name: 'Wireless Bluetooth Headphones', price: '$120', image: '/images/products/headphone.png' },
      { name: 'Premium Noise Cancelling Headphones', price: '$199', image: '/images/products/headphone-premium.png' },
      { name: 'Wireless Earbuds', price: '$79', image: '/images/products/earbuds.png' }
    ]
  },

  'Mobile Accessories': {
    brands: ['All', 'Charger', 'Cable', 'Power Bank', 'Case', 'Screen Protector'],
    products: [
      { name: 'Fast Charging Adapter', price: '$29', image: '/images/products/charger.png' },
      { name: 'Portable Power Bank', price: '$45', image: '/images/products/powerbank.png' },
      { name: 'USB Type-C Cable', price: '$15', image: '/images/products/cable.png' }
    ]
  },

  'Gaming Console': {
    brands: ['All', 'PlayStation', 'Xbox', 'Nintendo', 'Gaming'],
    products: [
      { name: 'Xbox Series S Console', price: '$299', image: '/images/products/xbox-s.png' },
      { name: 'PlayStation 5 Console', price: '$499', image: '/images/products/ps5.png' },
      { name: 'Nintendo Switch', price: '$249', image: '/images/products/nintendo-switch.png' }
    ]
  },

  'Camera & Photo': {
    brands: ['All', 'Canon', 'Sony', 'Nikon', 'Fujifilm'],
    products: [
      { name: 'Digital Camera', price: '$599', image: '/images/products/camera.png' },
      { name: 'Professional Camera Lens', price: '$349', image: '/images/products/camera-lens.png' },
      { name: 'Action Camera', price: '$199', image: '/images/products/action-camera.png' }
    ]
  },

  'TV & Homes Appliances': {
    brands: ['All', 'Samsung', 'LG', 'Sony', 'Philips'],
    products: [
      { name: 'Smart LED Television', price: '$799', image: '/images/products/tv.png' },
      { name: 'Home Audio Speaker', price: '$149', image: '/images/products/speaker.png' },
      { name: 'Smart Home Appliance', price: '$199', image: '/images/products/home-appliance.png' }
    ]
  },

  'Watches & Accessories': {
    brands: ['All', 'Apple', 'Samsung', 'Xiaomi', 'Garmin'],
    products: [
      { name: 'Smart Watch Series', price: '$199', image: '/images/products/smartwatch.png' },
      { name: 'Premium Smart Watch', price: '$249', image: '/images/products/smartwatch-premium.png' },
      { name: 'Fitness Watch', price: '$99', image: '/images/products/fitness-watch.png' }
    ]
  },

  'GPS & Navigation': {
    brands: ['All', 'Garmin', 'TomTom', 'Magellan'],
    products: [
      { name: 'Portable GPS Navigator', price: '$129', image: '/images/products/gps.png' },
      { name: 'Car Navigation System', price: '$179', image: '/images/products/car-navigation.png' },
      { name: 'GPS Tracking Device', price: '$59', image: '/images/products/gps-tracker.png' }
    ]
  },

  'Wearable Technology': {
    brands: ['All', 'Apple', 'Samsung', 'Fitbit', 'Garmin'],
    products: [
      { name: 'Smart Fitness Band', price: '$79', image: '/images/products/fitness-band.png' },
      { name: 'Smart Glasses', price: '$199', image: '/images/products/smart-glasses.png' },
      { name: 'Wearable Smart Device', price: '$149', image: '/images/products/wearable.png' }
    ]
  }
}

const activeCategory = () => {
  return categoryData[selectedCategory.value] || categoryData['SmartPhone']
}

const selectCategory = (category) => {
  selectedCategory.value = category
}

const toggleCategories = () => {
  showCategories.value = !showCategories.value
}
</script>

  


<template>
  <!-- NAVIGATION -->
  <nav class="navigation">
    <div class="container nav-content">

      <!-- CATEGORY BUTTON -->
      <button
        class="category-button"
        :class="{ active: showCategories }"
        @click="toggleCategories"
      >
        <i class="fa-solid fa-bars"></i>
        All Category
        <i
          class="fa-solid fa-chevron-down category-arrow"
          :class="{ rotated: showCategories }"
        ></i>
      </button>

      <!-- NAVIGATION LINKS -->
      <div class="nav-links">

        <NuxtLink to="/track-order">
          <i class="fa-solid fa-location-dot"></i>
          Track Order
        </NuxtLink>

        <NuxtLink to="/compare">
          <i class="fa-solid fa-rotate"></i>
          Compare
        </NuxtLink>

        <NuxtLink to="/customer-support">
          <i class="fa-solid fa-headset"></i>
          Customer Support
        </NuxtLink>

        <NuxtLink to="/help">
          <i class="fa-regular fa-circle-question"></i>
          Need Help
        </NuxtLink>

      </div>

      <!-- PHONE -->
      <a href="tel:+12025550104" class="phone">
        <i class="fa-solid fa-phone-volume"></i>
        +1-202-555-0104
      </a>

    </div>

    <!-- MEGA MENU -->
    <div
      v-if="showCategories"
      class="mega-menu"
    >

      <!-- LEFT: CATEGORY LIST -->
      <div class="mega-sidebar">

        <button
          v-for="category in categories"
          :key="category"
          class="mega-category"
          :class="{ selected: selectedCategory === category }"
          @click="selectCategory(category)"
        >
          <span>{{ category }}</span>

          <i
            v-if="selectedCategory === category"
            class="fa-solid fa-chevron-right"
          ></i>
        </button>

      </div>

      <!-- CENTER: BRANDS AND PRODUCTS -->
      <div class="mega-content">

        <!-- BRANDS -->
        <div class="brand-list">

          <button
            v-for="brand in activeCategory().brands"
            :key="brand"
            class="brand-item"
            :class="{
              selected: brand === 'iPhone' && selectedCategory === 'SmartPhone'
            }"
          >
            {{ brand }}
          </button>

        </div>

        <!-- FEATURED PRODUCTS -->
        <div class="featured-menu">

          <h3>
            FEATURED {{ selectedCategory === 'SmartPhone' ? 'PHONES' : 'PRODUCTS' }}
          </h3>

          <div class="featured-menu-products">

            <div
              v-for="product in activeCategory().products"
              :key="product.name"
              class="featured-menu-card"
            >

              <!-- PRODUCT IMAGE -->
              <div class="featured-menu-image">
                <img
                  :src="product.image"
                  :alt="product.name"
                  loading="lazy"
                />
              </div>

              <!-- PRODUCT INFO -->
              <div class="featured-menu-info">
                <p>{{ product.name }}</p>

                <div class="featured-menu-price">

                  <span
                    v-if="product.oldPrice"
                    class="old-price"
                  >
                    {{ product.oldPrice }}
                  </span>

                  <strong>{{ product.price }}</strong>

                </div>
              </div>

            </div>

          </div>

        </div>

       <!-- PROMO BANNER -->
<div class="mega-promo">

  <span class="promo-discount">21% Discount</span>

  <!-- PROMO PRODUCT IMAGE -->
  <div class="promo-product">
    <img
      src="/images/banners/xiaomi.png"
      alt="Xiaomi Earbuds"
    />
  </div>

  <h2>21% Discount</h2>

  <p>
    Escape the noise, It's time to hear
    the magic with Xiaomi Earbuds.
  </p>

  <div class="promo-starting">
    <span>Starting price:</span>
    <strong>$99 USD</strong>
  </div>

  <button class="promo-shop-button">
    SHOP NOW
    <i class="fa-solid fa-arrow-right"></i>
  </button>

</div>

      </div>
    </div>

  </nav>
</template>

<style scoped>



/* NAVIGATION */
.navigation {
  width: 100%;
  position: relative;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  z-index: 50;
}

/* CONTAINER */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  box-sizing: border-box;
}

/* NAV CONTENT */
.nav-content {
  min-height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

/* CATEGORY BUTTON */
.category-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 16px;
  background: #f2f4f5;
  color: #191c1f;
  border: none;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  transition: background 0.2s ease;
  cursor: pointer;
}

.category-button:hover,
.category-button.active {
  background: #fa8232;
  color: #ffffff;
}

.category-button i {
  font-size: 12px;
}

.category-arrow {
  transition: transform 0.2s ease;
}

.category-arrow.rotated {
  transform: rotate(180deg);
}

/* NAVIGATION LINKS */
.nav-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

.nav-links a {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #5f6c72;
  font-size: 13px;
  font-weight: 400;
  white-space: nowrap;
  transition: color 0.2s ease;
  text-decoration: none;
}

.nav-links a:hover {
  color: #1b6392;
}

.nav-links a i {
  font-size: 15px;
}

/* PHONE */
.phone {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #191c1f;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
}

.phone i {
  font-size: 17px;
  color: #191c1f;
}

.phone:hover {
  color: #1b6392;
}

/* =========================
   MEGA MENU
========================= */

.mega-menu {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  width: min(960px, calc(100vw - 40px));
  min-height: 370px;
  display: grid;
  grid-template-columns: 205px minmax(0, 1fr);
  background: #ffffff;
  border: 1px solid #e5e7eb;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.13);
  z-index: 100;
}

/* LEFT SIDEBAR */
.mega-sidebar {
  background: #ffffff;
  border-right: 1px solid #e5e7eb;
  padding: 7px 0;
}

.mega-category {
  width: 100%;
  min-height: 31px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 13px;
  border: none;
  background: #ffffff;
  color: #5f6c72;
  text-align: left;
  font-size: 12px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.mega-category:hover {
  background: #f2f4f5;
  color: #191c1f;
}

.mega-category.selected {
  background: #f2f4f5;
  color: #191c1f;
  font-weight: 600;
}

.mega-category i {
  font-size: 11px;
}

/* CENTER CONTENT */
.mega-content {
  min-width: 0;
  display: grid;
  grid-template-columns: 125px minmax(0, 1fr) 268px;
  gap: 17px;
  padding: 15px;
}

/* BRAND LIST */
.brand-list {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0;
}

.brand-item {
  min-height: 32px;
  padding: 7px 13px;
  border: none;
  background: #ffffff;
  color: #5f6c72;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}

.brand-item:hover,
.brand-item.selected {
  background: #f2f4f5;
  color: #191c1f;
  font-weight: 600;
}

/* FEATURED PRODUCTS */
.featured-menu {
  min-width: 0;
}

.featured-menu h3 {
  margin: 2px 0 15px;
  color: #191c1f;
  font-size: 14px;
  font-weight: 600;
}

.featured-menu-products {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.featured-menu-card {
  min-height: 89px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px;
  border: 1px solid #e5e7eb;
  background: #ffffff;
  transition: border-color 0.2s ease;
}

.featured-menu-card:hover {
  border-color: #fa8232;
}

/* PRODUCT IMAGE */
.featured-menu-image {
  width: 68px;
  height: 65px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  background: #ffffff;
  overflow:visible;
}

.featured-menu-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
}

.featured-menu-info {
  min-width: 0;
}

.featured-menu-info p {
  color: #191c1f;
  font-size: 11px;
  line-height: 1.5;
  margin-bottom: 6px;
}

.featured-menu-price {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}

.featured-menu-price strong {
  color: #2da5df;
  font-size: 12px;
  font-weight: 600;
}

.old-price {
  color: #92999d;
  font-size: 10px;
  text-decoration: line-through;
}

/* PROMO BANNER */
.mega-promo {
  position: relative;
  min-width: 0;
  min-height: 330px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: #fff0a8;
  text-align: center;
}

.promo-discount {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 7px 12px;
  background: #ebc80c;
  color: #191c1f;
  font-size: 11px;
  font-weight: 700;
}

/* PROMO PRODUCT IMAGE */
.promo-product {
  width: 75px;
  height: 65px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.promo-product img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.mega-promo h2 {
  margin-bottom: 8px;
  color: #191c1f;
  font-size: 22px;
  font-weight: 600;
}

.mega-promo p {
  max-width: 210px;
  color: #5f6c72;
  font-size: 12px;
  line-height: 1.6;
}

.promo-starting {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin: 18px 0;
  color: #5f6c72;
  font-size: 11px;
}

.promo-starting strong {
  padding: 7px 10px;
  background: #ffffff;
  color: #191c1f;
  font-size: 13px;
}

.promo-shop-button {
  width: 100%;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  border: none;
  background: #fa8232;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;
}

.promo-shop-button:hover {
  background: #e96e20;
}

/* =========================
   TABLET
========================= */
@media (max-width: 1000px) {
  .nav-content {
    gap: 12px;
  }

  .nav-links {
    gap: 14px;
  }

  .nav-links a {
    font-size: 12px;
    gap: 5px;
  }

  .nav-links a i {
    font-size: 13px;
  }

  .category-button {
    padding: 11px 12px;
    font-size: 12px;
  }

  .phone {
    font-size: 12px;
    gap: 6px;
  }

  .mega-menu {
    grid-template-columns: 180px minmax(0, 1fr);
  }

  .mega-content {
    grid-template-columns: 100px minmax(0, 1fr);
  }

  .mega-promo {
    display: none;
  }
}

/* =========================
   MOBILE
========================= */
@media (max-width: 768px) {
  .nav-content {
    min-height: 50px;
    justify-content: flex-start;
    gap: 12px;
  }

  .category-button {
    padding: 11px 14px;
    font-size: 13px;
  }

  .nav-links {
    display: none;
  }

  .phone {
    margin-left: auto;
    font-size: 12px;
  }

  .phone i {
    font-size: 14px;
  }

  .mega-menu {
    width: calc(100vw - 30px);
    max-height: 75vh;
    overflow-y: auto;
    grid-template-columns: 145px minmax(0, 1fr);
  }

  .mega-content {
    display: block;
    padding: 12px;
  }

  .brand-list {
    flex-direction: row;
    flex-wrap: wrap;
    margin-bottom: 12px;
  }

  .brand-item {
    min-height: 29px;
    padding: 6px 8px;
    font-size: 10px;
  }

  .featured-menu h3 {
    font-size: 12px;
  }

  .featured-menu-card {
    min-height: 75px;
  }

  .featured-menu-image {
    width: 48px;
    height: 50px;
  }

  .featured-menu-info p {
    font-size: 10px;
  }
}

/* =========================
   SMALL MOBILE
========================= */
@media (max-width: 480px) {
  .container {
    padding: 0 12px;
  }

  .nav-content {
    min-height: 46px;
    gap: 8px;
  }

  .category-button {
    padding: 10px 12px;
    font-size: 12px;
    gap: 7px;
  }

  .category-button i {
    font-size: 10px;
  }

  .phone {
    font-size: 11px;
    gap: 6px;
  }

  .phone i {
    font-size: 13px;
  }

  .mega-menu {
    width: calc(100vw - 24px);
    grid-template-columns: 120px minmax(0, 1fr);
  }

  .mega-category {
    padding: 7px 8px;
    font-size: 10px;
  }

  .mega-category i {
    font-size: 9px;
  }

  .mega-content {
    padding: 9px;
  }

  .featured-menu-card {
    gap: 7px;
    padding: 6px;
  }

  .featured-menu-image {
    width: 38px;
    height: 42px;
  }

  .featured-menu-info p {
    font-size: 9px;
  }

  .featured-menu-price strong {
    font-size: 10px;
  }
}

</style>

