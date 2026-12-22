
<script setup>
import { computed } from 'vue'

// =========================
// RECEIVE API DATA
// =========================

const props = defineProps({
  products: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: null
  }
})

// =========================
// FORMAT PRICE
// =========================

const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price)
}

// =========================
// FORMAT DATE
// =========================

const formatDate = (date) => {
  if (!date) return 'DATE UNAVAILABLE'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return 'DATE UNAVAILABLE'
  }

  return parsedDate
    .toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
    .toUpperCase()
}

// =========================
// GROUP PRODUCTS BY UPDATED DATE
// =========================

const historyGroups = computed(() => {
  const groups = {}

  props.products.forEach((product) => {
    const updatedAt = product.meta?.updatedAt
    const dateLabel = formatDate(updatedAt)

    if (!groups[dateLabel]) {
      groups[dateLabel] = {
        date: dateLabel,
        products: []
      }
    }

    groups[dateLabel].products.push(product)
  })

  return Object.values(groups)
})

// =========================
// GET REVIEW COUNT
// =========================

const getReviewCount = (product) => {
  return product.reviews?.length || 0
}

// =========================
// GET PRODUCT BADGE
// =========================

const getBadge = (product) => {
  if (product.discountPercentage >= 20) {
    return {
      text: `${Math.round(product.discountPercentage)}% OFF`,
      type: 'discount'
    }
  }

  if (product.rating >= 4.8) {
    return {
      text: 'HOT',
      type: 'hot'
    }
  }

  return null
}
</script>

<template>
  <section class="browsing-history-list">

    <!-- LOADING -->
    <div v-if="loading && products.length === 0" class="list-message">
      <i class="fa-solid fa-spinner fa-spin"></i>
      <span>Loading products...</span>
    </div>

    <!-- ERROR -->
    <div v-else-if="error && products.length === 0" class="list-message error">
      {{ error }}
    </div>

    <!-- EMPTY DATA -->
    <div v-else-if="historyGroups.length === 0" class="list-message">
      No products found.
    </div>

    <!-- HISTORY GROUPS -->
    <template v-else>

      <div
        v-for="(group, groupIndex) in historyGroups"
        :key="group.date"
        class="history-group"
      >

        <!-- DATE HEADER -->
        <div class="history-date">
          <span>{{ group.date }}</span>
        </div>

        <!-- PRODUCT GRID -->
        <div class="history-products">

          <div
            v-for="product in group.products"
            :key="product.id"
            class="history-product"
          >

            <!-- BADGE -->
            <div class="product-badge-wrapper">
              <span
                v-if="getBadge(product)"
                class="product-badge"
                :class="getBadge(product).type"
              >
                {{ getBadge(product).text }}
              </span>
            </div>

            <!-- IMAGE -->
            <div class="product-image">
              <img
                :src="product.thumbnail"
                :alt="product.title"
                loading="lazy"
              >
            </div>

            <!-- RATING -->
            <div class="product-rating">

              <div class="rating-stars">
                <i
                  v-for="star in 5"
                  :key="star"
                  class="fa-solid fa-star"
                  :class="{
                    inactive: star > Math.round(product.rating || 0)
                  }"
                ></i>
              </div>

              <span>({{ getReviewCount(product) }})</span>

            </div>

            <!-- PRODUCT NAME -->
            <p class="product-name">
              {{ product.title }}
            </p>

            <!-- PRICE -->
            <div class="product-price">
              <span>{{ formatPrice(product.price) }}</span>
            </div>

          </div>

        </div>

      </div>

    </template>

    <!-- LOADING MORE -->
    <div
      v-if="loading && products.length > 0"
      class="loading-more"
    >
      <i class="fa-solid fa-spinner fa-spin"></i>
      Loading more products...
    </div>

  </section>
</template>

<style scoped>
.browsing-history-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history-group {
  width: 100%;
  border: 1px solid #e4e7e9;
  background: #ffffff;
  box-sizing: border-box;
}

.history-date {
  min-height: 34px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e4e7e9;
}

.history-date span {
  color: #191c1f;
  font-size: 10px;
  font-weight: 500;
}

.history-products {
  padding: 12px 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.history-product {
  min-width: 0;
  padding: 8px 12px;
  border-right: 1px solid #e4e7e9;
  box-sizing: border-box;
}

.history-product:nth-child(4n) {
  border-right: none;
}

.product-badge-wrapper {
  height: 18px;
}

.product-badge {
  display: inline-block;
  padding: 3px 6px;
  color: #ffffff;
  font-size: 8px;
  font-weight: 600;
}

.product-badge.hot {
  background: #ee5858;
}

.product-badge.best {
  background: #2da5e7;
}

.product-badge.sold {
  background: #929fa5;
}

.product-badge.discount {
  background: #f5d94e;
  color: #191c1f;
}

.product-badge.sale {
  background: #2db224;
}

.product-image {
  width: 100%;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 5px;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 4px;
}

.rating-stars {
  display: flex;
  gap: 1px;
  color: #fa8232;
  font-size: 8px;
}

.rating-stars .inactive {
  color: #cbd2d6;
}

.product-rating span {
  color: #929fa5;
  font-size: 8px;
}

.product-name {
  height: 29px;
  margin: 0 0 5px;
  overflow: hidden;
  color: #191c1f;
  font-size: 9px;
  line-height: 1.45;
}

.product-price {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #2da5e7;
  font-size: 10px;
  font-weight: 500;
}

.old-price {
  color: #929fa5;
  font-size: 8px;
  text-decoration: line-through;
}

/* LOADING & EMPTY MESSAGE */
.list-message {
  min-height: 150px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #929fa5;
  font-size: 13px;
}

.list-message.error {
  color: #ee5858;
}

.loading-more {
  padding: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #929fa5;
  font-size: 12px;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .history-products {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .history-product:nth-child(4n) {
    border-right: 1px solid #e4e7e9;
  }

  .history-product:nth-child(3n) {
    border-right: none;
  }
}

@media (max-width: 600px) {
  .history-products {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .history-product:nth-child(3n) {
    border-right: 1px solid #e4e7e9;
  }

  .history-product:nth-child(2n) {
    border-right: none;
  }
}

@media (max-width: 380px) {
  .history-products {
    grid-template-columns: 1fr;
  }

  .history-product {
    border-right: none !important;
    border-bottom: 1px solid #e4e7e9;
  }

  .history-product:last-child {
    border-bottom: none;
  }
}
</style>
