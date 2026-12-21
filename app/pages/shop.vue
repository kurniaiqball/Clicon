
<template>
  <main class="shop-page">
    <SiteHeader />
    <SiteNavbar />

    <ShopPageContent />

    <SiteFooter />
  </main>
</template>

<script setup>
import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'
import SiteFooter from '~/components/Footer/SiteFooter.vue'
import ShopPageContent from '~/components/Shop/ShopPageContent.vue'
</script>
