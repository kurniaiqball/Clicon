
<script setup>
import { ref } from 'vue'

const selectedColor = ref('Space Gray')
const selectedSize = ref('16GB / 512GB')

const colors = [
  {
    name: 'Space Gray',
    value: '#777777'
  },
  {
    name: 'Silver',
    value: '#d9d9d9'
  },
  {
    name: 'Black',
    value: '#252525'
  }
]

const sizes = [
  '16GB / 512GB',
  '16GB / 1TB',
  '32GB / 1TB'
]
</script>

<template>
  <section class="product-information">

    <!-- PRODUCT RATING -->
    <div class="product-rating">
      <div class="stars">
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star-half-stroke"></i>
      </div>

      <span class="rating-value">4.7 Star Rating</span>
      <span class="review-count">(21,671 User feedback)</span>
    </div>

    <!-- PRODUCT NAME -->
    <h1 class="product-name">
      MacBook Pro
    </h1>

    <!-- PRODUCT DETAILS -->
    <div class="product-details">
      
        <div class="detail-item">
        <span class="detail-label">SKU:</span>
        <span>MBP-2026-001</span>
      </div>


      <div class="detail-item">
        <span class="detail-label">Availability:</span>
        <span class="available">
          
          In Stock
        </span>
      </div>

        <div class="detail-item">
        <span class="detail-label">Brand:</span>
        <span>Apple</span>
      </div>

      <div class="detail-item">
        <span class="detail-label">Category:</span>
        <span>Electronics Devices</span>
      </div>

    </div>

    <!-- PRICE -->
    <div class="product-price">
      <span class="current-price">$1,699.00</span>
      <span class="old-price">$1,899.00</span>
      <span class="discount">10% OFF</span>
    </div>

    <!-- COLOR AND SIZE -->
    <div class="product-options">

      <!-- COLOR -->
      <div class="option-group">
        <h3>Color</h3>

        <div class="color-options">
          <button
            v-for="color in colors"
            :key="color.name"
            type="button"
            class="color-option"
            :class="{ active: selectedColor === color.name }"
            :style="{ backgroundColor: color.value }"
            :aria-label="color.name"
            @click="selectedColor = color.name"
          ></button>
        </div>

        <span class="selected-option">
          {{ selectedColor }}
        </span>
      </div>

      <!-- SIZE -->
      <div class="option-group">
        <h3>Memory & Storage</h3>

        <select v-model="selectedSize" class="size-select">
          <option
            v-for="size in sizes"
            :key="size"
            :value="size"
          >
            {{ size }}
          </option>
        </select>
      </div>

    </div>

    <!-- ACTION BUTTONS -->
    <div class="product-actions">

      <button class="add-cart-button" type="button">
        ADD TO CART
        <i class="fa-solid fa-cart-shopping"></i>
      </button>

      <button class="buy-button" type="button">
        BUY NOW
      </button>

    </div>

    <!-- EXTRA ACTIONS -->
    <div class="extra-actions">
      <button type="button">
        <i class="fa-regular fa-heart"></i>
        Add to Wishlist
      </button>

      <button type="button">
        <i class="fa-solid fa-arrow-right-arrow-left"></i>
        Add to Compare
      </button>
    </div>

    <!-- SHARE -->
    <div class="share-product">
      <span>Share product:</span>

      <div class="share-icons">
        <i class="fa-brands fa-facebook-f"></i>
        <i class="fa-brands fa-x-twitter"></i>
        <i class="fa-brands fa-pinterest-p"></i>
        <i class="fa-brands fa-linkedin-in"></i>
      </div>
    </div>

  </section>
</template>

<style scoped>

.product-information {
  width: 100%;
  min-width: 0;
  color: #191c1f;
}

/* RATING */
.product-rating {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 12px;
}

.stars {
  display: flex;
  gap: 3px;
  color: #fa8232;
}

.rating-value {
  color: #191c1f;
  font-weight: 500;
}

.review-count {
  color: #5f6c72;
}

/* PRODUCT NAME */
.product-name {
  margin: 0 0 18px;
  font-size: 22px;
  font-weight: 600;
  line-height: 1.4;
}

/* PRODUCT DETAILS */
.product-details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 20px;
  margin-bottom: 20px;
}

.detail-item {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  font-size: 12px;
}

.detail-label {
  color: #5f6c72;
}

.available {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #2db224;
}

/* PRICE */
.product-price {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 17px 0;
  border-top: 1px solid #e5e7eb;
  border-bottom: 1px solid #e5e7eb;
}

.current-price {
  color: #2da5e7;
  font-size: 23px;
  font-weight: 600;
}

.old-price {
  color: #929fa5;
  font-size: 14px;
  text-decoration: line-through;
}

.discount {
  padding: 5px 8px;
  background: #efd33d;
  color: #191c1f;
  font-size: 11px;
  font-weight: 600;
  border-radius: 2px;
}

/* OPTIONS */
.product-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin: 20px 0;
}

.option-group h3 {
  margin: 0 0 12px;
  font-size: 13px;
  font-weight: 600;
}

.color-options {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.color-option {
  width: 25px;
  height: 25px;
  border: 2px solid #ffffff;
  border-radius: 50%;
  outline: 1px solid #d5dadd;
  cursor: pointer;
}

.color-option.active {
  outline: 2px solid #fa8232;
}

.selected-option {
  color: #5f6c72;
  font-size: 11px;
}

.size-select {
  width: 100%;
  height: 38px;
  padding: 0 10px;
  border: 1px solid #e5e7eb;
  border-radius: 2px;
  background: #ffffff;
  color: #191c1f;
  font-size: 12px;
  outline: none;
}

/* ACTION BUTTONS */
.product-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 22px;
}

.product-actions button {
  height: 48px;
  border: none;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.add-cart-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: #fa8232;
  color: #ffffff;
}

.add-cart-button:hover {
  background: #e66e20;
}

.buy-button {
  background: #2da5e7;
  color: #ffffff;
}

.buy-button:hover {
  background: #168dcc;
}

/* EXTRA ACTIONS */
.extra-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 18px;
}

.extra-actions button {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0;
  border: none;
  background: transparent;
  color: #475156;
  font-size: 12px;
  cursor: pointer;
}

.extra-actions button:hover {
  color: #fa8232;
}

/* SHARE */
.share-product {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #e5e7eb;
  font-size: 12px;
}

.share-product > span {
  color: #5f6c72;
}

.share-icons {
  display: flex;
  align-items: center;
  gap: 14px;
  color: #475156;
}

.share-icons i {
  cursor: pointer;
  transition: color 0.2s ease;
}

.share-icons i:hover {
  color: #fa8232;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .product-name {
    font-size: 20px;
  }

  .product-details {
    gap: 10px;
  }

  .product-options {
    gap: 15px;
  }
}

@media (max-width: 450px) {
  .product-details {
    grid-template-columns: 1fr;
  }

  .product-options {
    grid-template-columns: 1fr;
  }

  .product-actions {
    grid-template-columns: 1fr;
  }
}

</style>
