
<script setup>
import { computed, ref } from 'vue'

import ShopSidebar from './ShopSidebar.vue'
import ShopToolbar from './ShopToolbar.vue'
import ShopProductGrid from './ShopProductGrid.vue'
import ShopPagination from './ShopPagination.vue'

// =========================
// API
// =========================

const config = useRuntimeConfig()
const { getProducts, searchProducts } = useProducts()

// =========================
// SEARCH STATE
// =========================

const searchQuery = ref('')

const handleSearch = (keyword) => {
  searchQuery.value = keyword
  currentPage.value = 1
}

// =========================
// CATEGORY STATE
// =========================

const selectedCategory = ref('all')

const handleCategoryChange = (category) => {
  selectedCategory.value = category
  searchQuery.value = ''
  currentPage.value = 1
}

const currentCategoryName = computed(() => {
  if (searchQuery.value) {
    return `Search: ${searchQuery.value}`
  }

  if (selectedCategory.value === 'all') {
    return 'All Categories'
  }

  return selectedCategory.value
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
})

// =========================
// SORT STATE
// =========================

const selectedSort = ref('Most Popular')

const sortMapping = {
  'Most Popular': {
    sortBy: 'rating',
    order: 'desc'
  },

  'Latest': {
    sortBy: 'id',
    order: 'desc'
  },

  'Oldest': {
    sortBy: 'id',
    order: 'asc'
  },

  'Price: Low to High': {
    sortBy: 'price',
    order: 'asc'
  },

  'Price: High to Low': {
    sortBy: 'price',
    order: 'desc'
  },

  'Top Rated': {
    sortBy: 'rating',
    order: 'desc'
  }
}

// =========================
// PAGINATION STATE
// =========================

const limit = 12
const currentPage = ref(1)

const skip = computed(() => {
  return (currentPage.value - 1) * limit
})

// =========================
// SORT PARAMETERS
// =========================

const sortParams = computed(() => {
  return sortMapping[selectedSort.value]
})

// =========================
// FETCH PRODUCTS
// =========================

const {
  data: productData,
  pending,
  error
} = await useAsyncData(
  'shop-products',
  () => {

    // Jika sedang melakukan pencarian
    if (searchQuery.value) {
      return searchProducts(
        searchQuery.value,
        limit,
        skip.value,
        sortParams.value.sortBy,
        sortParams.value.order
      )
    }

    // Jika memilih All Categories
    if (selectedCategory.value === 'all') {
      return getProducts(
        limit,
        skip.value,
        sortParams.value.sortBy,
        sortParams.value.order
      )
    }

    // Jika memilih kategori tertentu
    return $fetch(
      `${config.public.apiBase}/products/category/${selectedCategory.value}`,
      {
        query: {
          limit,
          skip: skip.value,
          sortBy: sortParams.value.sortBy,
          order: sortParams.value.order,
          select: 'id,title,price,rating,thumbnail,discountPercentage,reviews,meta'
        }
      }
    )
  },
  {
    watch: [
      currentPage,
      selectedSort,
      selectedCategory,
      searchQuery
    ]
  }
)

// =========================
// PRODUCT DATA
// =========================

const products = computed(() => {
  return productData.value?.products || []
})

const totalProducts = computed(() => {
  return productData.value?.total || 0
})

const totalPages = computed(() => {
  return Math.ceil(totalProducts.value / limit)
})

// =========================
// CHANGE PAGE
// =========================

const changePage = (page) => {
  if (page < 1 || page > totalPages.value) return

  currentPage.value = page
}
</script>



<template>
  <div class="shop-page">

    <!-- BREADCRUMB -->
    <div class="breadcrumb-section">
      <div class="container breadcrumb-content">

        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/shop">
          Shop
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/shop">
          Shop Grid
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current-page">
          {{ currentCategoryName }}
        </span>

      </div>
    </div>

    <!-- SHOP CONTENT -->
    <section class="shop-section">
      <div class="container shop-layout">

        <!-- LEFT SIDEBAR -->
        <aside class="shop-sidebar">
          <ShopSidebar @category-change="handleCategoryChange"/>
        </aside>

        <!-- RIGHT CONTENT -->
        <div class="shop-main">

          <!-- TOOLBAR -->
  <ShopToolbar
  v-model:selected-sort="selectedSort"
  @search="handleSearch"
/>

          
          <!-- LOADING -->
<div v-if="pending" class="api-message">
  Loading products...
</div>

<!-- ERROR -->
<div v-else-if="error" class="api-message error">
  Failed to load products. Please try again.
</div>

<!-- PRODUCT GRID -->
<ShopProductGrid
  v-else
  :products="products"
/>

          <!-- PAGINATION -->
          <ShopPagination
  :current-page="currentPage"
  :total-pages="totalPages"
  @change-page="changePage"
/>

        </div>

      </div>
    </section>

  </div>
</template>

<style scoped>

/* =========================
   MAIN CONTAINER
========================= */

.shop-page {
  width: 100%;
  background: #ffffff;
  color: #191c1f;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding-left: 20px;
  padding-right: 20px;
  box-sizing: border-box;
}

/* =========================
   BREADCRUMB
========================= */

.breadcrumb-section {
  width: 100%;
  background: #f2f4f5;
}

.breadcrumb-content {
  min-height: 48px;

  display: flex;
  align-items: center;
  gap: 10px;

  font-size: 12px;
}

.breadcrumb-content a {
  display: flex;
  align-items: center;
  gap: 6px;

  color: #5f6c72;
  text-decoration: none;

  transition: color 0.2s ease;
}

.breadcrumb-content a:hover {
  color: #fa8232;
}

.separator {
  font-size: 9px;
  color: #929fa5;
}

.current-page {
  color: #2da5e7;
}

/* =========================
   SHOP LAYOUT
========================= */

.shop-section {
  width: 100%;
  padding: 25px 0 55px;
}

.shop-layout {
  display: grid;
  grid-template-columns: 230px minmax(0, 1fr);
  gap: 30px;
  align-items: start;
}

/* =========================
   SIDEBAR
========================= */

.shop-sidebar {
  width: 100%;
  min-width: 0;
}

/* =========================
   MAIN CONTENT
========================= */

.shop-main {
  width: 100%;
  min-width: 0;
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 900px) {
  .shop-layout {
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 20px;
  }
}

@media (max-width: 700px) {
  .shop-section {
    padding: 20px 0 40px;
  }

  .shop-layout {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .breadcrumb-content {
    overflow-x: auto;
    white-space: nowrap;
    min-height: 42px;
    font-size: 11px;
  }
}

.api-message {
  padding: 40px 20px;
  text-align: center;
  color: #5f6c72;
  font-size: 14px;
}

.api-message.error {
  color: #ee5858;
}

</style>
