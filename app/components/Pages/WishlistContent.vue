
<script setup>
const products = [
  {
    id: 1,
    image: '/images/products/drone.png',
    name: 'Bose Sport Earbuds-Wireless Earphones-Bluetooth In Ear Headphones for Workouts and Running, Triple Black',
    oldPrice: '$129.99',
    price: '$999',
    stock: 'IN STOCK'
  },
  {
    id: 2,
    image: '/images/products/headset.png',
    name: 'Simple Mobile 5G LTE Galaxy 12 Mini 512GB Gaming Phone',
    oldPrice: '',
    price: '$2,300.00',
    stock: 'IN STOCK'
  },
  {
    id: 3,
    image: '/images/products/ac.png',
    name: 'Portable Washing Machine, 11lbs capacity Model 18NMF1AM',
    oldPrice: '',
    price: '$70.00',
    stock: 'IN STOCK'
  },
  {
    id: 4,
    image: '/images/products/xbox-s.png',
    name: 'TOZO T6 True Wireless Earbuds Bluetooth Headphones Touch Control with Wireless Charging Case IPX8 Waterproof Stereo Earphones in-Ear',
    oldPrice: '$260.00',
    price: '$220.00',
    stock: 'OUT OF STOCK'
  },
  {
    id: 5,
    image: '/images/products/monitor.png',
    name: 'Wyze Cam Pan v2 1080p Pan/Tilt/Zoom Wi-Fi Indoor Smart Home Camera with Color Night Vision, 2-Way Audio',
    oldPrice: '',
    price: '$1,499.99',
    stock: 'IN STOCK'
  }
]
</script>

<template>
  <div class="wishlist-page">

    <!-- BREADCRUMB -->
    <div class="breadcrumb">
      <div class="container breadcrumb-content">
        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current">Wishlist</span>
      </div>
    </div>

    <!-- WISHLIST CONTENT -->
    <main class="main-content">
      <div class="wishlist-card">

        <h2 class="wishlist-title">Wishlist</h2>

        <!-- TABLE HEADER -->
        <div class="wishlist-header">
          <div class="header-product">PRODUCTS</div>
          <div class="header-price">PRICE</div>
          <div class="header-stock">STOCK STATUS</div>
          <div class="header-actions">ACTIONS</div>
        </div>

        <!-- PRODUCT LIST -->
        <div class="wishlist-list">

          <div
            v-for="product in products"
            :key="product.id"
            class="wishlist-row"
          >

            <!-- PRODUCT -->
            <div class="product-info">
              <div class="product-image">
                <img :src="product.image" :alt="product.name">
              </div>

              <p>{{ product.name }}</p>
            </div>

            <!-- PRICE -->
            <div class="product-price">
              <span
                v-if="product.oldPrice"
                class="old-price"
              >
                {{ product.oldPrice }}
              </span>

              <span class="current-price">
                {{ product.price }}
              </span>
            </div>

            <!-- STOCK -->
            <div
              class="product-stock"
              :class="product.stock === 'IN STOCK' ? 'in-stock' : 'out-stock'"
            >
              {{ product.stock }}
            </div>

            <!-- ACTIONS -->
            <div class="product-actions">

              <button
                class="add-cart-button"
                :class="{ disabled: product.stock === 'OUT OF STOCK' }"
                type="button"
              >
                ADD TO CART
                <i class="fa-solid fa-cart-shopping"></i>
              </button>

              <button
                class="remove-button"
                type="button"
              >
                <i class="fa-regular fa-circle-xmark"></i>
              </button>

            </div>

          </div>

        </div>
      </div>
    </main>

  </div>
</template>

<style scoped>

/* GENERAL */
.wishlist-page {
  width: 100%;
  background: #ffffff;
  color: #191c1f;
  font-family: Arial, sans-serif;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* BREADCRUMB */
.breadcrumb {
  width: 100%;
  height: 54px;
  background: #f2f4f5;
}

.breadcrumb-content {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  color: #5f6c72;
}

.breadcrumb-content a {
  color: #5f6c72;
  text-decoration: none;
}

.breadcrumb-content a:hover {
  color: #fa8232;
}

.separator {
  font-size: 9px;
  color: #929fa5;
}

.current {
  color: #2da5e7;
}

/* MAIN CONTENT */
.main-content {
  width: 100%;
  padding: 52px 20px;
}

/* WISHLIST CARD */
.wishlist-card {
  width: 100%;
  max-width: 968px;
  margin: 0 auto;
  border: 1px solid #e4e7e9;
  border-radius: 3px;
  overflow: hidden;
  background: #ffffff;
}

/* TITLE */
.wishlist-title {
  margin: 0;
  padding: 16px;
  font-size: 14px;
  font-weight: 600;
  color: #191c1f;
}

/* TABLE HEADER */
.wishlist-header {
  min-height: 29px;
  display: grid;
  grid-template-columns: 47% 17% 17% 19%;
  align-items: center;
  padding: 0 16px;
  background: #f2f4f5;
  border-top: 1px solid #e4e7e9;
  border-bottom: 1px solid #e4e7e9;
}

.wishlist-header div {
  font-size: 9px;
  font-weight: 500;
  color: #475156;
}

/* PRODUCT ROW */
.wishlist-row {
  min-height: 64px;
  display: grid;
  grid-template-columns: 47% 17% 17% 19%;
  align-items: center;
  padding: 10px 16px;
}

/* PRODUCT INFO */
.product-info {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.product-image {
  width: 50px;
  height: 50px;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;
}

.product-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.product-info p {
  margin: 0;
  font-size: 10px;
  line-height: 1.5;
  color: #50585c;
}

/* PRICE */
.product-price {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  font-size: 11px;
}

.old-price {
  color: #929fa5;
  text-decoration: line-through;
  font-size: 10px;
}

.current-price {
  color: #191c1f;
  font-weight: 500;
}

/* STOCK */
.product-stock {
  font-size: 10px;
  font-weight: 600;
}

.in-stock {
  color: #2db224;
}

.out-stock {
  color: #ee5858;
}

/* ACTIONS */
.product-actions {
  display: flex;
  align-items: center;
  gap: 18px;
}

.add-cart-button {
  height: 35px;
  min-width: 127px;
  padding: 0 12px;
  border: none;
  background: #fa8232;
  color: #ffffff;
  font-size: 10px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  white-space: nowrap;
  cursor: pointer;
}

.add-cart-button.disabled {
  background: #adb7bc;
}

.add-cart-button i {
  font-size: 12px;
}

.remove-button {
  width: 18px;
  height: 25px;
  padding: 0;
  border: none;
  background: transparent;
  color: #929fa5;
  font-size: 15px;
  cursor: pointer;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .wishlist-card {
    overflow-x: auto;
  }

  .wishlist-header,
  .wishlist-row {
    min-width: 900px;
  }
}

@media (max-width: 600px) {
  .main-content {
    padding: 30px 12px;
  }

  .breadcrumb-content {
    font-size: 10px;
  }
}

</style>
