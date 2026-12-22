
<script setup>
import { ref, computed } from 'vue'
import ProductQuickView from '../Product/ProductQuickView.vue'

// =========================
// RECEIVE API DATA
// =========================

const props = defineProps({
  products: {
    type: Array,
    default: () => []
  }
})

// =========================
// NORMALIZE API DATA
// =========================

const displayedProducts = computed(() => {
  return props.products.map(product => {
    const discount = Number(product.discountPercentage || 0)

    const oldPrice = discount > 0
      ? product.price / (1 - discount / 100)
      : null

    return {
      id: product.id,
      name: product.title,
      image: product.thumbnail,
      price: `$${Number(product.price).toFixed(2)}`,
      oldPrice: oldPrice
        ? `$${oldPrice.toFixed(2)}`
        : null,
      rating: product.rating || 0,
      reviews: product.reviews?.length || 0,
      badge: discount >= 10
        ? `${Math.round(discount)}% OFF`
        : null,
      badgeClass: discount >= 10
        ? 'discount'
        : ''
    }
  })
})

// =========================
// QUICK VIEW
// =========================

const selectedProduct = ref(null)

const openQuickView = (product) => {
  selectedProduct.value = product
}

const closeQuickView = () => {
  selectedProduct.value = null
}

const handleAddToCart = (product) => {
  console.log('Product added to cart:', product)
}

const handleBuyNow = (product) => {
  console.log('Buy now:', product)
}

// =========================
// WISHLIST
// =========================

const wishlist = ref([])

const toggleWishlist = (product) => {
  const exists = wishlist.value.some(
    item => item.id === product.id
  )

  if (exists) {
    wishlist.value = wishlist.value.filter(
      item => item.id !== product.id
    )
  } else {
    wishlist.value.push(product)
  }
}

const isWishlisted = (product) => {
  return wishlist.value.some(
    item => item.id === product.id
  )
}

// =========================
// CART
// =========================

const addProductToCart = (product) => {
  console.log('Add to cart:', product)
}

// =========================
// PAGINATION
// =========================

const currentPage = ref(1)
const totalPages = 6

</script>

<template>
  <section class="product-grid-section">

    <!-- PRODUCT GRID -->
    <div class="product-grid">

      <div
        v-for="product in displayedProducts"
        :key="product.id"
        class="product-card"
      >

        <!-- PRODUCT BADGE -->
        <span
          v-if="product.badge"
          class="product-badge"
          :class="product.badgeClass"
        >
          {{ product.badge }}
        </span>

        <!-- PRODUCT IMAGE -->
        <div class="product-image">

          <NuxtLink
            :to="`/product/${product.id}`"
            class="product-image-link"
            :aria-label="`Lihat detail ${product.name}`"
          >
            <img
              :src="product.image"
              :alt="product.name"
            >
          </NuxtLink>

          <!-- PRODUCT ACTIONS -->
          <div class="product-actions">

            <button
              class="action-button"
              :class="{ active: isWishlisted(product) }"
              title="Add to Wishlist"
              aria-label="Add to Wishlist"
              @click.stop="toggleWishlist(product)"
            >
              <i class="fa-regular fa-heart"></i>
            </button>

            <button
              class="action-button"
              title="Add to Cart"
              aria-label="Add to Cart"
              @click.stop="addProductToCart(product)"
            >
              <i class="fa-solid fa-cart-shopping"></i>
            </button>

            <button
              class="action-button quick-view-action"
              title="Quick View"
              aria-label="Quick View"
              @click.stop="openQuickView(product)"
            >
              <i class="fa-regular fa-eye"></i>
            </button>

          </div>

        </div>

        <!-- PRODUCT INFORMATION -->
        <div class="product-information">

          <!-- RATING -->
          <div class="product-rating">

            <div class="stars">
              <i
                v-for="star in 5"
                :key="star"
                :class="
                  star <= Math.round(product.rating)
                    ? 'fa-solid fa-star'
                    : 'fa-regular fa-star'
                "
              ></i>
            </div>

            <span>
              ({{ product.reviews }})
            </span>

          </div>

          <!-- PRODUCT NAME -->
          <h3 class="product-name">
            {{ product.name }}
          </h3>

          <!-- PRODUCT PRICE -->
          <div class="product-price">

            <span
              v-if="product.oldPrice"
              class="old-price"
            >
              {{ product.oldPrice }}
            </span>

            <strong>
              {{ product.price }}
            </strong>

          </div>

        </div>

      </div>

    </div>

    <!-- QUICK VIEW MODAL -->
    <ProductQuickView
      :product="selectedProduct"
      @close="closeQuickView"
      @add-to-cart="handleAddToCart"
      @buy-now="handleBuyNow"
      @wishlist="toggleWishlist"
    />

  </section>
</template>

<style scoped>

/* =========================
   PRODUCT GRID
========================= */

.product-grid-section {
  width: 100%;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

/* =========================
   PRODUCT CARD
========================= */

.product-card {
  position: relative;
  min-width: 0;

  border: 1px solid #e5e5e5;
  background: #ffffff;

  padding: 10px;
  box-sizing: border-box;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.product-card:hover {
  border-color: #fa8232;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.07);
}

/* =========================
   BADGE
========================= */

.product-badge {
  position: absolute;
  top: 7px;
  left: 7px;
  z-index: 3;

  padding: 4px 6px;

  color: #ffffff;
  font-size: 9px;
  font-weight: 600;

  border-radius: 2px;
}

.product-badge.hot {
  background: #ee5858;
}

.product-badge.sale {
  background: #2db224;
}

.product-badge.best-deals {
  background: #2da5e7;
}

.product-badge.discount {
  background: #efd33d;
  color: #191c1f;
}

/* =========================
   PRODUCT IMAGE
========================= */

.product-image {
  position: relative;

  width: 100%;
  height: 125px;

  display: flex;
  justify-content: center;
  align-items: center;

  overflow: hidden;
  margin-bottom: 8px;
}

/* IMAGE LINK */

.product-image-link {
  display: flex;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 100%;
}

.product-image img {
  width: 100%;
  height: 100%;

  object-fit: contain;

  transition: transform 0.35s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

/* =========================
   PRODUCT ACTIONS
========================= */

.product-actions {
  position: absolute;
  top: 50%;
  left: 50%;

  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;

  gap: 7px;

  transform: translate(-50%, calc(-50% + 15px));

  opacity: 0;
  visibility: hidden;

  z-index: 5;

  transition:
    opacity 0.3s ease,
    transform 0.3s ease,
    visibility 0.3s ease;
}

.product-card:hover .product-actions {
  opacity: 1;
  visibility: visible;

  transform: translate(-50%, -50%);
}

/* =========================
   ACTION BUTTON
========================= */

.action-button {
  width: 35px;
  height: 35px;

  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  border: none;
  border-radius: 50%;

  background: #ffffff;
  color: #191c1f;

  font-size: 15px;

  cursor: pointer;

  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);

  transition:
    background 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.action-button i {
  display: inline-block;
  font-style: normal;
  transform: none;
}

/* BUTTON HOVER */

.action-button:hover,
.action-button.active {
  background: #fa8232;
  color: #ffffff;

  transform: translateY(-2px);

  box-shadow: 0 4px 10px rgba(250, 130, 50, 0.25);
}

/* QUICK VIEW */

.quick-view-action {
  background: #fa8232;
  color: #ffffff;
}

.quick-view-action:hover {
  background: #e96c20;
  color: #ffffff;
}

/* =========================
   PRODUCT INFORMATION
========================= */

.product-information {
  width: 100%;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 5px;

  margin-bottom: 5px;
}

.stars {
  display: flex;
  align-items: center;
  gap: 1px;

  color: #fa8232;
  font-size: 9px;
}

.product-rating span {
  color: #77878f;
  font-size: 9px;
}

/* =========================
   PRODUCT NAME
========================= */

.product-name {
  height: 32px;

  overflow: hidden;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  font-size: 10px;
  font-weight: 400;
  line-height: 1.5;

  color: #191c1f;

  margin: 0 0 5px;
}

/* =========================
   PRODUCT PRICE
========================= */

.product-price {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
}

.product-price strong {
  color: #2da5e7;
  font-size: 11px;
  font-weight: 600;
}

.old-price {
  color: #929fa5;
  font-size: 9px;
  text-decoration: line-through;
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 1000px) {
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .product-card {
    padding: 8px;
  }

  .product-image {
    height: 120px;
  }

  .product-actions {
    gap: 6px;
  }

  .action-button {
    width: 32px;
    height: 32px;
    font-size: 14px;
  }
}

@media (max-width: 350px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
}

</style>
