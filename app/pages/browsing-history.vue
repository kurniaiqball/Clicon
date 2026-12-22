<script setup>
import { ref, onMounted } from 'vue'

import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'
import SiteFooter from '~/components/Footer/SiteFooter.vue'

import DashboardSidebar from '~/components/Pages/Dashboard/DashboardSidebar.vue'

import BrowsingHistoryToolbar from '~/components/Pages/BrowsingHistory/BrowsingHistoryToolbar.vue'
import BrowsingHistoryList from '~/components/Pages/BrowsingHistory/BrowsingHistoryList.vue'
import BrowsingHistoryPagination from '~/components/Pages/BrowsingHistory/BrowsingHistoryPagination.vue'

// Mengambil fungsi API
const { getProducts, searchProducts } = useProducts()

// STATE
const products = ref([])
const totalProducts = ref(0)

const currentPage = ref(1)
const limit = 12

const selectedDate = ref('')
const searchQuery = ref('')

const browsingEnabled = ref(true)

const loading = ref(false)
const error = ref(null)

// MENGAMBIL DATA PRODUK
const fetchProducts = async (loadMore = false) => {
  if (!browsingEnabled.value) return

  try {
    loading.value = true
    error.value = null

    const skip = (currentPage.value - 1) * limit

    // Filter tanggal
    let modifiedAfter = ''
    let modifiedBefore = ''

    if (selectedDate.value) {
      modifiedAfter = `${selectedDate.value}T00:00:00+07:00`
      modifiedBefore = `${selectedDate.value}T23:59:59+07:00`
    }

    let data

    // Jika kolom pencarian diisi
    if (searchQuery.value.trim()) {
      data = await searchProducts(
        searchQuery.value,
        modifiedAfter,
        modifiedBefore
      )
    } else {
      // Jika kolom pencarian kosong
      data = await getProducts(
        limit,
        skip,
        'rating',
        'desc',
        modifiedAfter,
        modifiedBefore
      )
    }

    // Memasukkan data produk
    if (loadMore) {
      products.value = [...products.value, ...data.products]
    } else {
      products.value = data.products
    }

    totalProducts.value = data.total

  } catch (err) {
    console.error('Gagal mengambil browsing history:', err)
    error.value = 'Gagal mengambil data produk.'
  } finally {
    loading.value = false
  }
}

// SEARCH
const handleSearch = (value) => {
  searchQuery.value = value
  currentPage.value = 1

  fetchProducts()
}

// FILTER TANGGAL
const handleDateChange = (value) => {
  selectedDate.value = value
  currentPage.value = 1

  fetchProducts()
}

// TOGGLE BROWSING HISTORY
const handleToggle = (value) => {
  browsingEnabled.value = value

  if (value) {
    currentPage.value = 1
    fetchProducts()
  } else {
    products.value = []
    totalProducts.value = 0
  }
}

// LOAD MORE
const handleLoadMore = () => {
  if (loading.value) return
  if (products.value.length >= totalProducts.value) return

  currentPage.value++

  fetchProducts(true)
}

// LOAD DATA PERTAMA KALI
onMounted(() => {
  fetchProducts()
})
</script>

<template>
  <div class="browsing-page">

    <!-- HEADER -->
    <SiteHeader />

    <!-- NAVBAR -->
    <SiteNavbar />

    <!-- BREADCRUMB -->
    <div class="breadcrumb-container">
      <div class="breadcrumb">

        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/dashboard">
          User Account
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/dashboard">
          Dashboard
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current-page">
          Browsing History
        </span>

      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="account-container">

      <!-- SIDEBAR -->
      <aside class="account-sidebar">
        <DashboardSidebar />
      </aside>

      <!-- CONTENT -->
      <section class="account-content">

        <BrowsingHistoryToolbar
          @search="handleSearch"
          @date-change="handleDateChange"
          @toggle="handleToggle"
        />

        <BrowsingHistoryList
          :products="products"
          :loading="loading"
          :error="error"
        />

        <BrowsingHistoryPagination
          @load-more="handleLoadMore"
        />

      </section>

    </main>

    <!-- FOOTER -->
    <SiteFooter />

  </div>
</template>

<style scoped>
.browsing-page {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
}

/* BREADCRUMB */
.breadcrumb-container {
  width: 100%;
  background: #f2f4f5;
}

.breadcrumb {
  max-width: 1200px;
  min-height: 52px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  box-sizing: border-box;
}

.breadcrumb a,
.breadcrumb span {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #5f6c72;
  font-size: 11px;
  text-decoration: none;
}

.breadcrumb a:hover {
  color: #fa8232;
}

.breadcrumb .separator {
  color: #929fa5;
  font-size: 9px;
}

.breadcrumb .current-page {
  color: #2da5e7;
}

/* MAIN LAYOUT */
.account-container {
  max-width: 1200px;
  margin: 28px auto 50px;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 191px minmax(0, 1fr);
  align-items: start;
  gap: 52px;
  box-sizing: border-box;
}

.account-sidebar {
  width: 100%;
}

.account-content {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .account-container {
    grid-template-columns: 190px minmax(0, 1fr);
    gap: 25px;
  }
}

@media (max-width: 768px) {
  .account-container {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-top: 20px;
  }
}

@media (max-width: 480px) {
  .breadcrumb {
    min-height: auto;
    padding: 12px 15px;
    gap: 8px;
  }

  .breadcrumb a,
  .breadcrumb span {
    font-size: 10px;
  }

  .account-container {
    padding: 0 12px;
  }
}
</style>
