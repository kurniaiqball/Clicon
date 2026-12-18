
<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    default: null
  }
})

const emit = defineEmits([
  'close',
  'add-to-cart',
  'buy-now',
  'wishlist',
  'compare'
])

const quantity = ref(1)
const selectedColor = ref(null)
const selectedSize = ref('')
const selectedMemory = ref('')
const selectedStorage = ref('')

const gallery = computed(() => {
  if (props.product?.gallery?.length) {
    return props.product.gallery
  }

  return props.product?.image
    ? [props.product.image]
    : []
})

const selectedImage = ref('')

watch(
  () => props.product,
  (product) => {
    selectedImage.value = product?.image || ''
    quantity.value = 1
    selectedColor.value = null
    selectedSize.value = ''
    selectedMemory.value = ''
    selectedStorage.value = ''
  },
  { immediate: true }
)

function closeModal() {
  emit('close')
}

function increaseQuantity() {
  quantity.value++
}

function decreaseQuantity() {
  if (quantity.value > 1) {
    quantity.value--
  }
}

function addToCart() {
  emit('add-to-cart', {
    ...props.product,
    quantity: quantity.value
  })
}

function buyNow() {
  emit('buy-now', {
    ...props.product,
    quantity: quantity.value
  })
}
</script>

<template>
  <div
    v-if="product"
    class="quick-view-overlay"
    @click.self="closeModal"
  >
    <div class="quick-view-modal">

      <!-- CLOSE BUTTON -->
      <button class="close-button" @click="closeModal">
        <i class="fa-solid fa-xmark"></i>
      </button>

      <div class="quick-view-content">

        <!-- LEFT: PRODUCT GALLERY -->
        <div class="gallery-section">

          <div class="main-image">
            <img
              :src="selectedImage || product.image"
              :alt="product.name"
            >
          </div>

          <div class="thumbnail-wrapper">
            <button
              v-if="gallery.length > 5"
              class="gallery-arrow"
              @click="selectedImage = gallery[0]"
            >
              <i class="fa-solid fa-chevron-left"></i>
            </button>

            <div class="thumbnail-list">
              <button
                v-for="(image, index) in gallery"
                :key="index"
                class="thumbnail"
                :class="{ active: selectedImage === image }"
                @click="selectedImage = image"
              >
                <img :src="image" :alt="product.name">
              </button>
            </div>

            <button
              v-if="gallery.length > 5"
              class="gallery-arrow"
              @click="selectedImage = gallery[gallery.length - 1]"
            >
              <i class="fa-solid fa-chevron-right"></i>
            </button>
          </div>

        </div>

        <!-- RIGHT: PRODUCT DETAILS -->
        <div class="details-section">

          <!-- RATING -->
          <div v-if="product.rating" class="rating-row">
            <div class="stars">
              <i
                v-for="star in 5"
                :key="star"
                class="fa-solid fa-star"
              ></i>
            </div>

            <strong>{{ product.rating }} Star Rating</strong>

            <span v-if="product.reviews">
              ({{ product.reviews }} User feedback)
            </span>
          </div>

          <!-- PRODUCT NAME -->
          <h2 class="product-name">
            {{ product.name }}
          </h2>

          <!-- PRODUCT INFORMATION -->
          <div class="product-information">

            <div v-if="product.sku">
              Sku: <strong>{{ product.sku }}</strong>
            </div>

            <div v-if="product.availability">
              Availability:
              <strong class="stock">
                {{ product.availability }}
              </strong>
            </div>

            <div v-if="product.brand">
              Brand: <strong>{{ product.brand }}</strong>
            </div>

            <div v-if="product.category">
              Category: <strong>{{ product.category }}</strong>
            </div>

          </div>

          <!-- PRICE -->
          <div class="price-section">

            <strong class="current-price">
              {{ product.price }}
            </strong>

            <span v-if="product.oldPrice" class="old-price">
              {{ product.oldPrice }}
            </span>

            <span v-if="product.badge" class="discount-badge">
              {{ product.badge }}
            </span>

          </div>

          <div class="section-divider"></div>

          <!-- COLOR AND SIZE -->
          <div class="option-grid">

            <div v-if="product.colors?.length" class="option-group">
              <label>Color</label>

              <div class="color-options">
                <button
                  v-for="color in product.colors"
                  :key="color"
                  class="color-option"
                  :class="{ active: selectedColor === color }"
                  :style="{ backgroundColor: color }"
                  @click="selectedColor = color"
                ></button>
              </div>
            </div>

            <div v-if="product.sizes?.length" class="option-group">
              <label>Size</label>

              <select v-model="selectedSize">
                <option value="" disabled>Select Size</option>
                <option
                  v-for="size in product.sizes"
                  :key="size"
                  :value="size"
                >
                  {{ size }}
                </option>
              </select>
            </div>

            <div v-if="product.memories?.length" class="option-group">
              <label>Memory</label>

              <select v-model="selectedMemory">
                <option value="" disabled>Select Memory</option>
                <option
                  v-for="memory in product.memories"
                  :key="memory"
                  :value="memory"
                >
                  {{ memory }}
                </option>
              </select>
            </div>

            <div v-if="product.storages?.length" class="option-group">
              <label>Storage</label>

              <select v-model="selectedStorage">
                <option value="" disabled>Select Storage</option>
                <option
                  v-for="storage in product.storages"
                  :key="storage"
                  :value="storage"
                >
                  {{ storage }}
                </option>
              </select>
            </div>

          </div>

          <!-- PURCHASE BUTTONS -->
          <div class="purchase-row">

            <div class="quantity-control">
              <button @click="decreaseQuantity">
                <i class="fa-solid fa-minus"></i>
              </button>

              <span>{{ String(quantity).padStart(2, '0') }}</span>

              <button @click="increaseQuantity">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>

            <button class="add-cart-button" @click="addToCart">
              ADD TO CART
              <i class="fa-solid fa-cart-shopping"></i>
            </button>

            <button class="buy-now-button" @click="buyNow">
              BUY NOW
            </button>

          </div>

          <!-- SECONDARY ACTIONS -->
          <div class="secondary-actions">

            <button @click="emit('wishlist', product)">
              <i class="fa-regular fa-heart"></i>
              Add to Wishlist
            </button>

            <button @click="emit('compare', product)">
              <i class="fa-solid fa-arrows-rotate"></i>
              Add to Compare
            </button>

            <div class="share-actions">
              <span>Share product:</span>
              <i class="fa-regular fa-copy"></i>
              <i class="fa-brands fa-facebook"></i>
              <i class="fa-brands fa-twitter"></i>
              <i class="fa-brands fa-pinterest-p"></i>
            </div>

          </div>

          <!-- PAYMENT -->
          <div class="payment-section">
            <p>100% Guarantee Safe Checkout</p>

            <div class="payment-icons">
              <span>VISA</span>
              <span>MC</span>
              <span>PayPal</span>
              <span>DISCOVER</span>
              <span>AMEX</span>
              <span>JCB</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.quick-view-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.80);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px;
  overflow-y: auto;
}

.quick-view-modal {
  position: relative;
  width: 100%;
  max-width: 1200px;
  background: #ffffff;
  border-radius: 3px;
  padding: 34px;
  margin: auto;
}

.close-button {
  position: absolute;
  top: 0;
  right: -64px;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: #263238;
  color: white;
  font-size: 20px;
  cursor: pointer;
}

.quick-view-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
}

/* GALLERY */

.gallery-section {
  min-width: 0;
}

.main-image {
  width: 100%;
  height: 400px;
  border: 1px solid #e5e5e5;
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.main-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.thumbnail-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
}

.thumbnail-list {
  display: flex;
  gap: 7px;
  overflow: hidden;
  flex: 1;
}

.thumbnail {
  flex: 1;
  min-width: 0;
  height: 78px;
  border: 1px solid #e5e5e5;
  background: white;
  padding: 5px;
  cursor: pointer;
}

.thumbnail.active {
  border: 2px solid #fa8232;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.gallery-arrow {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border: none;
  border-radius: 50%;
  background: #fa8232;
  color: white;
  cursor: pointer;
}

/* DETAILS */

.details-section {
  min-width: 0;
}

.rating-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  font-size: 12px;
  margin-bottom: 10px;
}

.stars {
  color: #fa8232;
  display: flex;
  gap: 3px;
}

.rating-row strong {
  color: #191c1f;
}

.rating-row span {
  color: #77878f;
}

.product-name {
  font-size: 19px;
  font-weight: 500;
  line-height: 1.5;
  color: #191c1f;
  margin-bottom: 14px;
}

.product-information {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  font-size: 12px;
  color: #77878f;
}

.product-information strong {
  color: #191c1f;
}

.product-information .stock {
  color: #2db224;
}

.price-section {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 9px;
  margin: 22px 0;
}

.current-price {
  font-size: 23px;
  color: #2da5e7;
}

.old-price {
  font-size: 15px;
  color: #929fa5;
  text-decoration: line-through;
}

.discount-badge {
  padding: 5px 9px;
  background: #efd33d;
  color: #191c1f;
  font-size: 12px;
  font-weight: 600;
}

.section-divider {
  height: 1px;
  background: #e5e5e5;
  margin-bottom: 22px;
}

/* OPTIONS */

.option-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px 20px;
  margin-bottom: 28px;
}

.option-group label {
  display: block;
  font-size: 13px;
  color: #191c1f;
  margin-bottom: 8px;
}

.option-group select {
  width: 100%;
  height: 39px;
  padding: 0 12px;
  border: 1px solid #e5e5e5;
  background: white;
  color: #5f6c72;
  font-size: 12px;
  outline: none;
}

.color-options {
  display: flex;
  align-items: center;
  gap: 15px;
}

.color-option {
  width: 34px;
  height: 34px;
  border: 3px solid white;
  outline: 1px solid #d9d9d9;
  border-radius: 50%;
  cursor: pointer;
}

.color-option.active {
  outline: 2px solid #fa8232;
}

/* PURCHASE */

.purchase-row {
  display: flex;
  align-items: stretch;
  gap: 12px;
}

.quantity-control {
  display: flex;
  align-items: center;
  justify-content: space-around;
  width: 140px;
  flex-shrink: 0;
  height: 47px;
  border: 1px solid #e5e5e5;
}

.quantity-control button {
  border: none;
  background: transparent;
  cursor: pointer;
  color: #191c1f;
}

.quantity-control span {
  font-size: 13px;
}

.add-cart-button {
  flex: 1;
  height: 47px;
  border: none;
  background: #fa8232;
  color: white;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.add-cart-button:hover {
  background: #e87525;
}

.add-cart-button i {
  margin-left: 8px;
}

.buy-now-button {
  height: 47px;
  padding: 0 22px;
  border: 1px solid #fa8232;
  background: white;
  color: #fa8232;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.buy-now-button:hover {
  background: #fa8232;
  color: white;
}

/* SECONDARY ACTIONS */

.secondary-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin: 20px 0 27px;
}

.secondary-actions button {
  display: flex;
  align-items: center;
  gap: 7px;
  border: none;
  background: transparent;
  color: #5f6c72;
  font-size: 12px;
  cursor: pointer;
}

.secondary-actions button:hover {
  color: #fa8232;
}

.share-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
  color: #5f6c72;
  font-size: 12px;
}

.share-actions i {
  cursor: pointer;
}

/* PAYMENT */

.payment-section {
  border: 1px solid #e5e5e5;
  padding: 15px;
}

.payment-section p {
  font-size: 12px;
  color: #191c1f;
  margin-bottom: 12px;
}

.payment-icons {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.payment-icons span {
  padding: 4px 6px;
  background: #edf4f8;
  color: #355b78;
  font-size: 9px;
  font-weight: 700;
}

/* RESPONSIVE */

@media (max-width: 1000px) {
  .quick-view-content {
    gap: 25px;
  }

  .main-image {
    height: 320px;
  }

  .close-button {
    right: 0;
    top: -52px;
  }

  .purchase-row {
    flex-wrap: wrap;
  }

  .add-cart-button {
    min-width: 150px;
  }
}

@media (max-width: 700px) {
  .quick-view-overlay {
    padding: 55px 15px 20px;
    align-items: flex-start;
  }

  .quick-view-modal {
    padding: 20px;
  }

  .quick-view-content {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .main-image {
    height: 280px;
  }

  .thumbnail {
    height: 60px;
  }

  .product-name {
    font-size: 17px;
  }

  .purchase-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .quantity-control {
    width: 100%;
    grid-column: 1 / -1;
  }

  .add-cart-button,
  .buy-now-button {
    width: 100%;
  }

  .share-actions {
    margin-left: 0;
  }
}
</style>
