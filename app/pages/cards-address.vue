
<script setup>
import { ref } from 'vue'

import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'
import SiteFooter from '~/components/Footer/SiteFooter.vue'

import DashboardSidebar from '~/components/Pages/Dashboard/DashboardSidebar.vue'

import CardsAddressPayment from '~/components/Pages/CardsAddress/CardsAddressPayment.vue'
import CardsAddressInfo from '~/components/Pages/CardsAddress/CardsAddressInfo.vue'
import CardsAddressAddCard from '~/components/Pages/CardsAddress/CardsAddressAddCard.vue'

const showAddCard = ref(false)

const handleAddCard = (card) => {
  console.log('New Card:', card)
  showAddCard.value = false
}
</script>

<template>
  <div class="cards-address-page">

    <SiteHeader />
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

        <span class="current-page">Cards & Address</span>

      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="account-container">

      <aside class="account-sidebar">
        <DashboardSidebar />
      </aside>

      <div class="account-content">

        <CardsAddressPayment
          @open-add-card="showAddCard = true"
        />

        <CardsAddressInfo />

      </div>

    </main>

    <!-- ADD CARD MODAL -->
    <CardsAddressAddCard
      v-if="showAddCard"
      @close="showAddCard = false"
      @add="handleAddCard"
    />

    <SiteFooter />

  </div>
</template>

<style scoped>
.cards-address-page {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
}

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
  gap: 17px;
}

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
    padding: 12px 15px;
    min-height: auto;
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
