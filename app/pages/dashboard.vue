
<script setup>
import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'
import SiteFooter from '~/components/Footer/SiteFooter.vue'

import DashboardSidebar from '~/components/Pages/Dashboard/DashboardSidebar.vue'
import DashboardOverview from '~/components/Pages/Dashboard/DashboardOverview.vue'
import DashboardPayment from '~/components/Pages/Dashboard/DashboardPayment.vue'
import DashboardRecentOrder from '~/components/Pages/Dashboard/DashboardRecentOrder.vue'
import DashboardBrowsingHistory from '~/components/Pages/Dashboard/DashboardBrowsingHistory.vue'
</script>

<template>
  <div class="dashboard-page">

    <!-- HEADER -->
    <SiteHeader />

    <!-- NAVBAR -->
    <SiteNavbar />

    <!-- BREADCRUMB -->
    <div class="breadcrumb-section">
      <div class="container breadcrumb">

        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current-page">
          User Account
        </span>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current-page">
          Dashboard
        </span>

      </div>
    </div>

    <!-- MAIN DASHBOARD -->
    <main class="dashboard-main">

      <div class="container dashboard-layout">

        <!-- SIDEBAR -->
        <aside class="sidebar-column">
          <DashboardSidebar />
        </aside>

        <!-- DASHBOARD CONTENT -->
        <div class="dashboard-content">

          <!-- OVERVIEW -->
          <DashboardOverview />

          <!-- PAYMENT OPTION -->
          <DashboardPayment />

          <!-- RECENT ORDER -->
          <DashboardRecentOrder />

          <!-- BROWSING HISTORY -->
          <DashboardBrowsingHistory />

        </div>

      </div>

    </main>

    <!-- FOOTER -->
    <SiteFooter />

  </div>
</template>

<style scoped>
.dashboard-page {
  width: 100%;
  background: #ffffff;
}

/* CONTAINER */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  box-sizing: border-box;
}

/* BREADCRUMB */
.breadcrumb-section {
  width: 100%;
  background: #f2f4f5;
}

.breadcrumb {
  min-height: 44px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 12px;
}

.breadcrumb a {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #5f6c72;
  text-decoration: none;
}

.breadcrumb a:hover {
  color: #2da5e7;
}

.breadcrumb .current-page {
  color: #2da5e7;
}

.separator {
  color: #929fa5;
  font-size: 9px;
}

/* MAIN */
.dashboard-main {
  width: 100%;
  padding: 35px 0 55px;
}

/* DASHBOARD LAYOUT */
.dashboard-layout {
  display: grid;
  grid-template-columns: 210px minmax(0, 1fr);
  align-items: start;
  gap: 25px;
}

/* SIDEBAR */
.sidebar-column {
  width: 100%;
  min-width: 0;
  position: sticky;
  top: 20px;
}

/* CONTENT */
.dashboard-content {
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* TABLET */
@media (max-width: 900px) {
  .dashboard-layout {
    grid-template-columns: 180px minmax(0, 1fr);
    gap: 18px;
  }
}

/* MOBILE */
@media (max-width: 650px) {
  .dashboard-main {
    padding: 25px 0 35px;
  }

  .dashboard-layout {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .sidebar-column {
    position: static;
  }

  .dashboard-content {
    gap: 18px;
  }
}

@media (max-width: 480px) {
  .breadcrumb {
    min-height: 40px;
    gap: 7px;
    font-size: 10px;
  }
}
</style>
