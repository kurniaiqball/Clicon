
<script setup>
import { computed, watch } from 'vue'

import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'
import SiteFooter from '~/components/Footer/SiteFooter.vue'

const route = useRoute()
const router = useRouter()

const { searchProducts } = useProducts()

// ==============================
// SEARCH KEYWORD
// ==============================

const keyword = computed(() => {
  return String(route.query.q || '').trim()
})

// ==============================
// GET SEARCH RESULTS
// ==============================

const {
  data: searchData,
  pending,
  error,
  refresh
} = await useAsyncData(
  'search-products',
  () => {
    if (!keyword.value) {
      return Promise.resolve({ products: [], total: 0 })
    }

    return searchProducts(keyword.value)
  },
  {
    watch: [keyword]
  }
)

// ==============================
// PRODUCTS
// ==============================

const products = computed(() => {
  return searchData.value?.products || []
})

const totalProducts = computed(() => {
  return searchData.value?.total || 0
})

// ==============================
// FORMAT PRICE
// ==============================

const formatPrice = (price) => {
  return '$' + Number(price).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

// ==============================
// PRODUCT DETAIL
// ==============================

const openProduct = (id) => {
  router.push(`/product/${id}`)
}

// ==============================
// SEARCH AGAIN
// ==============================

const searchAgain = () => {
  refresh()
}

// ==============================
// PAGE TITLE
// ==============================

useHead(() => ({
  title: keyword.value
    ? `Search: ${keyword.value} | Clicon`
    : 'Search Products | Clicon'
}))
</script>

<template>
  <div class="search-page">

    <SiteHeader />

    <SiteNavbar />

    <main class="search-content">

      <!-- BREADCRUMB -->
      <div class="breadcrumb">
        <NuxtLink to="/">Home</NuxtLink>
        <span>/</span>
        <span>Search</span>
      </div>

      <!-- PAGE HEADER -->
      <div class="search-heading">

        <div>
          <h1>Search Results</h1>

          <p v-if="keyword">
            Search results for
            <strong>"{{ keyword }}"</strong>
          </p>

          <p v-else>
            Enter a keyword to find products.
          </p>
        </div>

        <span v-if="!pending && keyword" class="result-count">
          {{ totalProducts }} Products Found
        </span>

      </div>

      <!-- LOADING -->
      <div v-if="pending" class="search-loading">
        <div class="loader"></div>
        <p>Searching for products...</p>
      </div>

      <!-- ERROR -->
      <div v-else-if="error" class="search-message">

        <i class="fa-solid fa-circle-exclamation"></i>

        <h2>Something went wrong</h2>

        <p>Unable to load search results. Please try again.</p>

        <button @click="searchAgain">
          Try Again
        </button>

      </div>

      <!-- EMPTY KEYWORD -->
      <div v-else-if="!keyword" class="search-message">

        <i class="fa-solid fa-magnifying-glass"></i>

        <h2>Search for Products</h2>

        <p>Use the search bar above to find your favorite products.</p>

        <NuxtLink to="/" class="back-home">
          Back to Home
        </NuxtLink>

      </div>

      <!-- NO RESULTS -->
      <div
        v-else-if="products.length === 0"
        class="search-message"
      >

        <i class="fa-solid fa-box-open"></i>

        <h2>No Products Found</h2>

        <p>
          We couldn't find any products matching
          "{{ keyword }}".
        </p>

        <NuxtLink to="/" class="back-home">
          Continue Shopping
        </NuxtLink>

      </div>

      <!-- PRODUCT RESULTS -->
      <div v-else class="search-results">

        <div class="product-grid">

          <article
            v-for="product in products"
            :key="product.id"
            class="product-card"
            @click="openProduct(product.id)"
          >

            <!-- PRODUCT IMAGE -->
            <div class="product-image">

              <span
                v-if="product.discountPercentage"
                class="discount-badge"
              >
                {{
                  Math.round(product.discountPercentage)
                }}% OFF
              </span>

              <img
                :src="product.thumbnail"
                :alt="product.title"
                loading="lazy"
              />

            </div>

            <!-- PRODUCT INFO -->
            <div class="product-info">

              <h3>{{ product.title }}</h3>

              <!-- RATING -->
              <div class="product-rating">

                <span class="stars">
                  <i
                    v-for="star in 5"
                    :key="star"
                    class="fa-solid fa-star"
                    :class="{
                      'inactive-star': star > Math.round(product.rating)
                    }"
                  ></i>
                </span>

                <span class="rating-value">
                  {{ product.rating }}
                </span>

              </div>

              <!-- PRICE -->
              <div class="product-price">

                <strong>
                  {{ formatPrice(product.price) }}
                </strong>

                <del v-if="product.discountPercentage">
                  {{
                    formatPrice(
                      product.price /
                      (1 - product.discountPercentage / 100)
                    )
                  }}
                </del>

              </div>

            </div>

          </article>

        </div>

      </div>

    </main>

    <SiteFooter />

  </div>
</template>


<style scoped>

/* ==============================
   PAGE
============================== */

.search-page {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
  color: #191c1f;
  font-family: Arial, Helvetica, sans-serif;
  overflow-x: hidden;
}

/* ==============================
   MAIN CONTAINER
============================== */

.search-content {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 30px 40px 80px;
  box-sizing: border-box;
}

/* ==============================
   BREADCRUMB
============================== */

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 32px;
  color: #77878f;
  font-size: 13px;
}

.breadcrumb a {
  color: #5f6c72;
  text-decoration: none;
  transition: color 0.2s ease;
}

.breadcrumb a:hover {
  color: #fa8232;
}

/* ==============================
   HEADING
============================== */

.search-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 30px;
}

.search-heading h1 {
  margin-bottom: 10px;
  color: #191c1f;
  font-size: 26px;
  font-weight: 600;
}

.search-heading p {
  color: #77878f;
  font-size: 14px;
  line-height: 1.5;
}

.search-heading p strong {
  color: #191c1f;
  font-weight: 600;
}

.result-count {
  color: #77878f;
  font-size: 13px;
  white-space: nowrap;
}

/* ==============================
   PRODUCT GRID
============================== */

.search-results {
  width: 100%;
}

.product-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  align-items: stretch;
}

/* ==============================
   PRODUCT CARD
============================== */

.product-card {
  position: relative;
  min-width: 0;
  overflow: hidden;
  border: 1px solid #e4e7e9;
  border-radius: 3px;
  background: #ffffff;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.product-card:hover {
  border-color: #fa8232;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

/* ==============================
   PRODUCT IMAGE
============================== */

.product-image {
  position: relative;
  width: 100%;
  height: 210px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 15px;
  background: #ffffff;
  box-sizing: border-box;
}

.product-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.25s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

/* ==============================
   DISCOUNT BADGE
============================== */

.discount-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 1;
  padding: 5px 8px;
  background: #efd33d;
  color: #191c1f;
  font-size: 11px;
  font-weight: 700;
  border-radius: 2px;
}

/* ==============================
   PRODUCT INFO
============================== */

.product-info {
  padding: 15px;
}

.product-info h3 {
  min-height: 42px;
  margin-bottom: 12px;
  color: #191c1f;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
}

/* ==============================
   PRODUCT RATING
============================== */

.product-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.stars {
  display: flex;
  align-items: center;
  gap: 2px;
  color: #fa8232;
  font-size: 10px;
}

.inactive-star {
  color: #d9d9d9;
}

.rating-value {
  color: #77878f;
  font-size: 11px;
}

/* ==============================
   PRODUCT PRICE
============================== */

.product-price {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.product-price strong {
  color: #2da5e9;
  font-size: 15px;
  font-weight: 600;
}

.product-price del {
  color: #92999d;
  font-size: 12px;
}

/* ==============================
   LOADING
============================== */

.search-loading {
  min-height: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  color: #77878f;
  font-size: 14px;
}

.loader {
  width: 35px;
  height: 35px;
  border: 3px solid #e5e5e5;
  border-top-color: #fa8232;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ==============================
   EMPTY / ERROR MESSAGE
============================== */

.search-message {
  min-height: 350px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 30px 15px;
}

.search-message > i {
  margin-bottom: 20px;
  color: #fa8232;
  font-size: 45px;
}

.search-message h2 {
  margin-bottom: 10px;
  color: #191c1f;
  font-size: 21px;
  font-weight: 600;
}

.search-message p {
  margin-bottom: 20px;
  color: #77878f;
  font-size: 14px;
  line-height: 1.6;
}

/* ==============================
   BUTTON
============================== */

.back-home,
.search-message button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 0 22px;
  border: none;
  border-radius: 3px;
  background: #fa8232;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s ease;
}

.back-home:hover,
.search-message button:hover {
  background: #e96e20;
}

/* ==============================
   LARGE DESKTOP
============================== */

@media (min-width: 1400px) {
  .search-content {
    max-width: 1240px;
    padding-left: 40px;
    padding-right: 40px;
  }
}

/* ==============================
   LAPTOP / TABLET
============================== */

@media (max-width: 1100px) {
  .search-content {
    padding-left: 30px;
    padding-right: 30px;
  }

  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
  }
}

/* ==============================
   TABLET
============================== */

@media (max-width: 768px) {
  .search-content {
    padding: 25px 22px 60px;
  }

  .breadcrumb {
    margin-bottom: 25px;
  }

  .search-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 25px;
  }

  .search-heading h1 {
    font-size: 23px;
  }

  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 15px;
  }

  .product-image {
    height: 180px;
  }

  .product-info {
    padding: 13px;
  }

  .product-info h3 {
    font-size: 13px;
  }
}

/* ==============================
   SMALL MOBILE
============================== */

@media (max-width: 480px) {
  .search-content {
    padding: 22px 15px 45px;
  }

  .breadcrumb {
    font-size: 12px;
    margin-bottom: 22px;
  }

  .search-heading h1 {
    font-size: 21px;
  }

  .search-heading p {
    font-size: 13px;
  }

  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .product-image {
    height: 145px;
    padding: 10px;
  }

  .discount-badge {
    top: 8px;
    left: 8px;
    padding: 4px 6px;
    font-size: 9px;
  }

  .product-info {
    padding: 10px;
  }

  .product-info h3 {
    min-height: 38px;
    margin-bottom: 9px;
    font-size: 12px;
  }

  .product-rating {
    gap: 5px;
    margin-bottom: 9px;
  }

  .stars {
    font-size: 8px;
  }

  .rating-value {
    font-size: 10px;
  }

  .product-price {
    gap: 5px;
  }

  .product-price strong {
    font-size: 13px;
  }

  .product-price del {
    font-size: 10px;
  }
}

/* ==============================
   VERY SMALL MOBILE
============================== */

@media (max-width: 360px) {
  .search-content {
    padding-left: 12px;
    padding-right: 12px;
  }

  .product-grid {
    gap: 8px;
  }

  .product-image {
    height: 125px;
  }

  .product-info {
    padding: 8px;
  }

  .product-info h3 {
    font-size: 11px;
  }
}

</style>
