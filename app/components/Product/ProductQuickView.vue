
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

// =========================
// PRODUCT STATE
// =========================

const quantity = ref(1)
const selectedColor = ref(null)
const selectedSize = ref('')
const selectedMemory = ref('')
const selectedStorage = ref('')
const selectedImage = ref('')

const gallery = computed(() => {
  if (props.product?.gallery?.length) {
    return props.product.gallery
  }

  return props.product?.image
    ? [props.product.image]
    : []
})

// Reset pilihan saat produk berubah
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

// =========================
// MODAL ACTIONS
// =========================

const closeModal = () => {
  emit('close')
}

const addToCart = () => {
  emit('add-to-cart', {
    ...props.product,
    quantity: quantity.value,
    selectedColor: selectedColor.value,
    selectedSize: selectedSize.value,
    selectedMemory: selectedMemory.value,
    selectedStorage: selectedStorage.value
  })
}

const buyNow = () => {
  emit('buy-now', {
    ...props.product,
    quantity: quantity.value,
    selectedColor: selectedColor.value,
    selectedSize: selectedSize.value,
    selectedMemory: selectedMemory.value,
    selectedStorage: selectedStorage.value
  })
}

const increaseQuantity = () => {
  quantity.value++
}

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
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
      <button
        class="close-button"
        @click="closeModal"
        aria-label="Close Quick View"
        title="Close"
      >
        <i class="fa-solid fa-xmark"></i>
      </button>

      <div class="quick-view-content">

        <!-- LEFT: PRODUCT GALLERY -->
        <div class="gallery-section">

          <!-- MAIN IMAGE -->
          <div class="main-image">
            <img
              :src="selectedImage || product.image"
              :alt="product.name"
            >
          </div>

          <!-- THUMBNAILS -->
          <div class="thumbnail-wrapper">

            <button
              v-if="gallery.length > 5"
              class="gallery-arrow"
              @click="selectedImage = gallery[0]"
              aria-label="First image"
            >
              <i class="fa-solid fa-chevron-left"></i>
            </button>

            <div class="thumbnail-list">

              <button
                v-for="(image, index) in gallery"
                :key="index"
                class="thumbnail"
                :class="{
                  active: selectedImage === image
                }"
                @click="selectedImage = image"
              >
                <img
                  :src="image"
                  :alt="`${product.name} ${index + 1}`"
                >
              </button>

            </div>

            <button
              v-if="gallery.length > 5"
              class="gallery-arrow"
              @click="selectedImage = gallery[gallery.length - 1]"
              aria-label="Last image"
            >
              <i class="fa-solid fa-chevron-right"></i>
            </button>

          </div>

        </div>

        <!-- RIGHT: PRODUCT DETAILS -->
        <div class="details-section">

          <!-- RATING -->
          <div
            v-if="product.rating"
            class="rating-row"
          >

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
              Sku:
              <strong>{{ product.sku }}</strong>
            </div>

            <div v-if="product.availability">
              Availability:
              <strong class="stock">
                {{ product.availability }}
              </strong>
            </div>

            <div v-if="product.brand">
              Brand:
              <strong>{{ product.brand }}</strong>
            </div>

            <div v-if="product.category">
              Category:
              <strong>{{ product.category }}</strong>
            </div>

          </div>

          <!-- PRICE -->
          <div class="price-section">

            <strong class="current-price">
              {{ product.price }}
            </strong>

            <span
              v-if="product.oldPrice"
              class="old-price"
            >
              {{ product.oldPrice }}
            </span>

            <span
              v-if="product.badge"
              class="discount-badge"
            >
              {{ product.badge }}
            </span>

          </div>

          <div class="section-divider"></div>

          <!-- PRODUCT OPTIONS -->
          <div class="option-grid">

            <!-- COLOR -->
            <div
              v-if="product.colors?.length"
              class="option-group"
            >

              <label>Color</label>

              <div class="color-options">

                <button
                  v-for="color in product.colors"
                  :key="color"
                  class="color-option"
                  :class="{
                    active: selectedColor === color
                  }"
                  :style="{
                    backgroundColor: color
                  }"
                  :aria-label="`Select color ${color}`"
                  @click="selectedColor = color"
                ></button>

              </div>

            </div>

            <!-- SIZE -->
            <div
              v-if="product.sizes?.length"
              class="option-group"
            >

              <label>Size</label>

              <select v-model="selectedSize">
                <option value="" disabled>
                  Select Size
                </option>

                <option
                  v-for="size in product.sizes"
                  :key="size"
                  :value="size"
                >
                  {{ size }}
                </option>
              </select>

            </div>

            <!-- MEMORY -->
            <div
              v-if="product.memories?.length"
              class="option-group"
            >

              <label>Memory</label>

              <select v-model="selectedMemory">
                <option value="" disabled>
                  Select Memory
                </option>

                <option
                  v-for="memory in product.memories"
                  :key="memory"
                  :value="memory"
                >
                  {{ memory }}
                </option>

              </select>

            </div>

            <!-- STORAGE -->
            <div
              v-if="product.storages?.length"
              class="option-group"
            >

              <label>Storage</label>

              <select v-model="selectedStorage">
                <option value="" disabled>
                  Select Storage
                </option>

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

          <!-- PURCHASE ACTIONS -->
          <div class="purchase-row">

            <!-- QUANTITY -->
            <div class="quantity-control">

              <button
                @click="decreaseQuantity"
                aria-label="Decrease quantity"
              >
                <i class="fa-solid fa-minus"></i>
              </button>

              <span>
                {{ String(quantity).padStart(2, '0') }}
              </span>

              <button
                @click="increaseQuantity"
                aria-label="Increase quantity"
              >
                <i class="fa-solid fa-plus"></i>
              </button>

            </div>

            <!-- ADD TO CART -->
            <button
              class="add-cart-button"
              @click="addToCart"
            >
              ADD TO CART
              <i class="fa-solid fa-cart-shopping"></i>
            </button>

            <!-- BUY NOW -->
            <button
              class="buy-now-button"
              @click="buyNow"
            >
              BUY NOW
            </button>

          </div>

          <!-- SECONDARY ACTIONS -->
          <div class="secondary-actions">

            <button
              @click="emit('wishlist', product)"
            >
              <i class="fa-regular fa-heart"></i>
              Add to Wishlist
            </button>

            <button
              @click="emit('compare', product)"
            >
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

/* =========================
   OVERLAY
========================= */

.quick-view-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;

  background: rgba(0, 0, 0, 0.80);

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 20px;
  overflow-y: auto;
  box-sizing: border-box;
}

/* =========================
   MODAL
========================= */

.quick-view-modal {
  position: relative;

  width: 100%;
  max-width: 1000px;
  max-height: 90vh;
  overflow-y: auto;

  background: #ffffff;
  border-radius: 3px;

  padding: 26px;
  margin: auto;

  box-sizing: border-box;
}

/* CLOSE BUTTON */

.close-button {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 20;

  width: 34px;
  height: 34px;

  display: flex;
  justify-content: center;
  align-items: center;

  border: none;
  border-radius: 50%;

  background: #263238;
  color: #ffffff;

  font-size: 17px;
  cursor: pointer;

  transition: 0.25s ease;
}

.close-button:hover {
  background: #fa8232;
  transform: rotate(90deg);
}

/* =========================
   MAIN CONTENT
========================= */

.quick-view-content {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 30px;
}

/* =========================
   GALLERY
========================= */

.gallery-section {
  min-width: 0;
}

.main-image {
  width: 100%;
  height: 330px;

  border: 1px solid #e5e5e5;
  border-radius: 3px;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 15px;
  box-sizing: border-box;
}

.main-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.thumbnail-wrapper {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 15px;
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
  height: 65px;

  border: 1px solid #e5e5e5;
  background: #ffffff;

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
  width: 32px;
  height: 32px;
  flex-shrink: 0;

  border: none;
  border-radius: 50%;

  background: #fa8232;
  color: #ffffff;

  cursor: pointer;
}

/* =========================
   DETAILS
========================= */

.details-section {
  min-width: 0;
}

.rating-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;

  font-size: 11px;
  margin-bottom: 8px;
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
  font-size: 17px;
  font-weight: 500;
  line-height: 1.5;

  color: #191c1f;

  margin: 0 35px 12px 0;
}

.product-information {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;

  font-size: 11px;
  color: #77878f;
}

.product-information strong {
  color: #191c1f;
}

.product-information .stock {
  color: #2db224;
}

/* =========================
   PRICE
========================= */

.price-section {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;

  margin: 16px 0;
}

.current-price {
  font-size: 21px;
  color: #2da5e7;
}

.old-price {
  font-size: 13px;
  color: #929fa5;
  text-decoration: line-through;
}

.discount-badge {
  padding: 4px 8px;

  background: #efd33d;
  color: #191c1f;

  font-size: 11px;
  font-weight: 600;
}

.section-divider {
  height: 1px;
  background: #e5e5e5;
  margin-bottom: 17px;
}

/* =========================
   OPTIONS
========================= */

.option-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px 16px;

  margin-bottom: 20px;
}

.option-group label {
  display: block;

  font-size: 12px;
  color: #191c1f;

  margin-bottom: 7px;
}

.option-group select {
  width: 100%;
  height: 35px;

  padding: 0 10px;

  border: 1px solid #e5e5e5;
  background: #ffffff;

  color: #5f6c72;
  font-size: 11px;

  outline: none;
}

.color-options {
  display: flex;
  align-items: center;
  gap: 12px;
}

.color-option {
  width: 29px;
  height: 29px;

  border: 3px solid #ffffff;
  outline: 1px solid #d9d9d9;

  border-radius: 50%;
  cursor: pointer;
}

.color-option.active {
  outline: 2px solid #fa8232;
}

/* =========================
   PURCHASE
========================= */

.purchase-row {
  display: flex;
  align-items: stretch;
  gap: 9px;
}

.quantity-control {
  display: flex;
  align-items: center;
  justify-content: space-around;

  width: 115px;
  flex-shrink: 0;
  height: 40px;

  border: 1px solid #e5e5e5;
}

.quantity-control button {
  border: none;
  background: transparent;

  cursor: pointer;
  color: #191c1f;
  font-size: 11px;
}

.quantity-control span {
  font-size: 12px;
}

.add-cart-button {
  flex: 1;
  height: 40px;

  border: none;
  background: #fa8232;
  color: #ffffff;

  font-size: 11px;
  font-weight: 700;

  cursor: pointer;
}

.add-cart-button:hover {
  background: #e87525;
}

.add-cart-button i {
  margin-left: 6px;
}

.buy-now-button {
  height: 40px;
  padding: 0 16px;

  border: 1px solid #fa8232;
  background: #ffffff;
  color: #fa8232;

  font-size: 11px;
  font-weight: 700;

  cursor: pointer;
}

.buy-now-button:hover {
  background: #fa8232;
  color: #ffffff;
}

/* =========================
   SECONDARY ACTIONS
========================= */

.secondary-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;

  margin: 16px 0 20px;
}

.secondary-actions button {
  display: flex;
  align-items: center;
  gap: 6px;

  border: none;
  background: transparent;

  color: #5f6c72;
  font-size: 11px;

  cursor: pointer;
}

.secondary-actions button:hover {
  color: #fa8232;
}

.share-actions {
  display: flex;
  align-items: center;
  gap: 8px;

  margin-left: auto;

  color: #5f6c72;
  font-size: 11px;
}

.share-actions i {
  cursor: pointer;
  transition: color 0.2s ease;
}

.share-actions i:hover {
  color: #fa8232;
}

/* =========================
   PAYMENT
========================= */

.payment-section {
  border: 1px solid #e5e5e5;
  padding: 12px;
}

.payment-section p {
  font-size: 11px;
  color: #191c1f;

  margin: 0 0 9px;
}

.payment-icons {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.payment-icons span {
  padding: 4px 6px;

  background: #edf4f8;
  color: #355b78;

  font-size: 8px;
  font-weight: 700;
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 1000px) {
  .quick-view-content {
    gap: 22px;
  }

  .main-image {
    height: 290px;
  }

  .purchase-row {
    flex-wrap: wrap;
  }

  .add-cart-button {
    min-width: 130px;
  }
}

@media (max-width: 700px) {
  .quick-view-overlay {
    padding: 15px;
    align-items: flex-start;
  }

  .quick-view-modal {
    max-height: none;
    padding: 18px;
    margin: 25px auto;
  }

  .quick-view-content {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .main-image {
    height: 250px;
  }

  .thumbnail {
    height: 55px;
  }

  .product-name {
    font-size: 16px;
    margin-right: 30px;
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

@media (max-width: 400px) {
  .product-information {
    grid-template-columns: 1fr;
  }

  .secondary-actions {
    gap: 12px;
  }

  .share-actions {
    flex-wrap: wrap;
  }
}

</style>
