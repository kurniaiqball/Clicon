
<script setup>
import ShopSidebar from './ShopSidebar.vue'
import ShopToolbar from './ShopToolbar.vue'
import ShopProductGrid from './ShopProductGrid.vue'
import ShopPagination from './ShopPagination.vue'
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
          Electronics Devices
        </span>

      </div>
    </div>

    <!-- SHOP CONTENT -->
    <section class="shop-section">
      <div class="container shop-layout">

        <!-- LEFT SIDEBAR -->
        <aside class="shop-sidebar">
          <ShopSidebar />
        </aside>

        <!-- RIGHT CONTENT -->
        <div class="shop-main">

          <!-- TOOLBAR -->
          <ShopToolbar />

          <!-- PRODUCT GRID -->
          <ShopProductGrid />

          <!-- PAGINATION -->
          <ShopPagination />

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

</style>
