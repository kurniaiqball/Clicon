
<script setup>
const products = [
  {
    id: 1,
    image: '/images/products/keyboard2.png',
    name: 'Gamdias ARES M2 Gaming Keyboard, Mouse and Mouse Mat Combo',
    price: '$899.00',
    soldBy: 'Clicon',
    brand: 'StarTech',
    model: 'ARES M2 and ZEUS E2',
    stock: 'IN STOCK',
    size: '6.71 inches, 110.5 cm',
    weight: '650 g (7.41 oz)',
    reviews: '(51,746,385)',
    rating: 5
  },
  {
    id: 2,
    image: '/images/products/monitor5.png',
    name: 'Apple iMac 24" 4K Retina Display M1 8 Core CPU, 8 Core GPU, 256GB SSD, Blue (MPGK3ZP/A) 2021',
    price: '$1,699.00',
    soldBy: 'Apple',
    brand: 'Apple',
    model: 'Apple iMac 24" M1 Blue 2021',
    stock: 'IN STOCK',
    size: '6.7 inches, 109.8 cm',
    weight: '240 g (8.47 oz)',
    reviews: '(673,971,743)',
    rating: 5
  },
  {
    id: 3,
    image: '/images/products/hp5.png',
    name: 'Samsung Galaxy S21 FE 5G Cell Phone, Factory Unlocked Android Smartphone, 128GB, 120Hz Display.',
    price: '$699.99',
    soldBy: 'Clicon',
    brand: 'Samsung',
    model: 'S21 FE',
    stock: 'OUT OF STOCK',
    size: '6.4 inches, 98.9 cm',
    weight: '177 g (6.24 oz)',
    reviews: '(96,459,761)',
    rating: 5
  }
]

const comparisonRows = [
  {
    label: 'Customer feedback:',
    key: 'feedback'
  },
  {
    label: 'Price:',
    key: 'price'
  },
  {
    label: 'Sold by:',
    key: 'soldBy'
  },
  {
    label: 'Brand:',
    key: 'brand'
  },
  {
    label: 'Model:',
    key: 'model'
  },
  {
    label: 'Stock status:',
    key: 'stock'
  },
  {
    label: 'Size:',
    key: 'size'
  },
  {
    label: 'Weight:',
    key: 'weight'
  }
]
</script>

<template>
  <div class="compare-page">

    <!-- BREADCRUMB -->
    <div class="breadcrumb">
      <div class="container breadcrumb-content">
        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current">Compare</span>
      </div>
    </div>

    <!-- COMPARE CONTENT -->
    <main class="main-content">
      <div class="compare-wrapper">

        <!-- PRODUCT COMPARISON -->
        <div class="compare-table">

          <!-- PRODUCT HEADER -->
          <div class="compare-row product-row">

            <!-- EMPTY FIRST COLUMN -->
            <div class="compare-label empty-label"></div>

            <!-- PRODUCT COLUMNS -->
            <div
              v-for="product in products"
              :key="product.id"
              class="product-column"
            >

              <!-- REMOVE ICON -->
              <button class="remove-button" type="button">
                <i class="fa-regular fa-circle-xmark"></i>
              </button>

              <!-- PRODUCT IMAGE -->
              <div class="product-image">
                <img :src="product.image" :alt="product.name">
              </div>

              <!-- PRODUCT NAME -->
              <p class="product-name">
                {{ product.name }}
              </p>

              <!-- PRODUCT ACTIONS -->
              <div class="product-actions">
                <button
                  class="add-cart-button"
                  :class="{ disabled: product.stock === 'OUT OF STOCK' }"
                  type="button"
                >
                  ADD TO CART
                  <i class="fa-solid fa-cart-shopping"></i>
                </button>

                <button class="wishlist-button" type="button">
                  <i class="fa-regular fa-heart"></i>
                </button>
              </div>

            </div>
          </div>

          <!-- COMPARISON INFORMATION -->
          <div
            v-for="(row, index) in comparisonRows"
            :key="row.key"
            class="compare-row information-row"
            :class="{ alternate: index % 2 === 0 }"
          >

            <!-- ROW LABEL -->
            <div class="compare-label">
              {{ row.label }}
            </div>

            <!-- PRODUCT VALUES -->
            <div
              v-for="product in products"
              :key="product.id"
              class="compare-value"
            >

              <!-- CUSTOMER FEEDBACK -->
              <template v-if="row.key === 'feedback'">
                <div class="rating">
                  <i
                    v-for="star in product.rating"
                    :key="star"
                    class="fa-solid fa-star"
                  ></i>

                  <span>{{ product.reviews }}</span>
                </div>
              </template>

              <!-- PRICE -->
              <template v-else-if="row.key === 'price'">
                <span class="price">
                  {{ product.price }}
                </span>
              </template>

              <!-- OTHER INFORMATION -->
              <template v-else-if="row.key === 'stock'">
                <span
                  class="stock-status"
                  :class="product.stock === 'IN STOCK' ? 'in-stock' : 'out-stock'"
                >
                  {{ product.stock }}
                </span>
              </template>

              <template v-else>
                {{ product[row.key] }}
              </template>

            </div>
          </div>

        </div>
      </div>
    </main>

  </div>
</template>

<style scoped>

/* GENERAL */
.compare-page {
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
  height: 48px;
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
  padding: 48px 20px 47px;
}

.compare-wrapper {
  max-width: 866px;
  width: 100%;
  margin: 0 auto;
}

/* TABLE */
.compare-table {
  width: 100%;
  border: 1px solid #e4e7e9;
  border-radius: 3px;
  overflow: hidden;
}

/* ROW */
.compare-row {
  display: grid;
  grid-template-columns: 212px repeat(3, minmax(0, 1fr));
}

/* PRODUCT ROW */
.product-row {
  min-height: 345px;
  background: #ffffff;
}

.compare-label {
  padding: 10px 14px;
  display: flex;
  align-items: center;
  font-size: 10px;
  color: #5f6c72;
}

.empty-label {
  border-right: 1px solid #e4e7e9;
}

.product-column {
  min-width: 0;
  padding: 18px 20px 20px;
  border-right: 1px solid #e4e7e9;
  display: flex;
  flex-direction: column;
}

.product-column:last-child {
  border-right: none;
}

/* REMOVE BUTTON */
.remove-button {
  align-self: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: none;
  background: transparent;
  color: #929fa5;
  font-size: 14px;
  cursor: pointer;
}

/* PRODUCT IMAGE */
.product-image {
  width: 100%;
  height: 185px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.product-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

/* PRODUCT NAME */
.product-name {
  min-height: 48px;
  margin: 0 0 8px;
  font-size: 11px;
  line-height: 1.45;
  color: #191c1f;
}

/* PRODUCT ACTIONS */
.product-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.add-cart-button {
  flex: 1;
  height: 32px;
  padding: 0 8px;
  border: none;
  background: #fa8232;
  color: #ffffff;
  font-size: 9px;
  font-weight: 600;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
  cursor: pointer;
}

.add-cart-button.disabled {
  background: #adb7bc;
}

.wishlist-button {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border: 1px solid #e4e7e9;
  background: #ffffff;
  color: #fa8232;
  font-size: 14px;
  cursor: pointer;
}

/* INFORMATION ROW */
.information-row {
  min-height: 29.5px;
}

.information-row.alternate {
  background: #f2f4f5;
}

.information-row .compare-label {
  border-right: 1px solid #e4e7e9;
}

.compare-value {
  min-width: 0;
  padding: 8px 20px;
  border-right: 1px solid #e4e7e9;
  display: flex;
  align-items: center;
  font-size: 10px;
  color: #191c1f;
}

.compare-value:last-child {
  border-right: none;
}

/* RATING */
.rating {
  display: flex;
  align-items: center;
  gap: 2px;
  white-space: nowrap;
}

.rating i {
  color: #fa8232;
  font-size: 12px;
}

.rating span {
  margin-left: 4px;
  font-size: 9px;
  color: #929fa5;
}

/* PRICE */
.price {
  color: #2da5e7;
  font-size: 13px;
  font-weight: 600;
}

/* STOCK */
.stock-status {
  font-size: 9px;
  font-weight: 600;
}

.in-stock {
  color: #2db224;
}

.out-stock {
  color: #ee5858;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .compare-wrapper {
    overflow-x: auto;
  }

  .compare-table {
    min-width: 866px;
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
