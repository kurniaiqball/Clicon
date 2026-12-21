
<script setup>
const products = [
  {
    id: 1,
    name: 'Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear',
    image: '/images/products/oppo.png',
    price: '$1,500',
    oldPrice: '$1,700',
    rating: 5
  },
  {
    id: 2,
    name: 'Simple Mobile 5G LTE Galaxy 12 Mini 512GB Gaming Phone',
    image: '/images/products/hp2.png',
    price: '$269',
    oldPrice: '$399',
    rating: 4
  },
  {
    id: 3,
    name: '4K UHD LED Smart TV with Chromecast Built-in',
    image: '/images/products/ac.png',
    price: '$865',
    oldPrice: '',
    rating: 5
  },
  {
    id: 4,
    name: 'Wired Over-Ear Gaming Headphones with Microphone',
    image: '/images/products/set.png',
    price: '$120',
    oldPrice: '$150',
    rating: 4
  }
]
</script>

<template>
  <section class="browsing-section">

    <!-- HEADER -->
    <div class="section-header">
      <h3>BROWSING HISTORY</h3>

      <NuxtLink to="/browsing-history" class="view-all">
        View All
        <i class="fa-solid fa-arrow-right"></i>
      </NuxtLink>
    </div>

    <!-- PRODUCT GRID -->
    <div class="product-grid">

      <NuxtLink
        v-for="product in products"
        :key="product.id"
        
        class="product-card"
      >

        <!-- IMAGE -->
        <div class="product-image">
          <img :src="product.image" :alt="product.name">
        </div>

        <!-- PRODUCT INFO -->
        <div class="product-info">

          <div class="rating">
            <i
              v-for="star in 5"
              :key="star"
              class="fa-solid fa-star"
              :class="{ inactive: star > product.rating }"
            ></i>
          </div>

          <h4>{{ product.name }}</h4>

          <div class="price">
            <span class="current-price">{{ product.price }}</span>

            <span
              v-if="product.oldPrice"
              class="old-price"
            >
              {{ product.oldPrice }}
            </span>
          </div>

        </div>

      </NuxtLink>

    </div>

  </section>
</template>

<style scoped>
.browsing-section {
  width: 100%;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  background: #ffffff;
}

/* HEADER */
.section-header {
  min-height: 42px;
  padding: 0 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e5e7eb;
}

.section-header h3 {
  margin: 0;
  color: #191c1f;
  font-size: 12px;
  font-weight: 600;
}

.view-all {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #fa8232;
  font-size: 11px;
  text-decoration: none;
}

.view-all:hover {
  color: #d96518;
}

/* PRODUCT GRID */
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

/* PRODUCT CARD */
.product-card {
  min-width: 0;
  padding: 15px 12px;
  display: flex;
  flex-direction: column;
  color: inherit;
  text-decoration: none;
  border-right: 1px solid #e5e7eb;
  transition: 0.2s ease;
}

.product-card:last-child {
  border-right: none;
}

.product-card:hover {
  background: #fafafa;
}

/* IMAGE */
.product-image {
  width: 100%;
  height: 130px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}

.product-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

/* PRODUCT INFO */
.product-info {
  width: 100%;
}

.rating {
  display: flex;
  gap: 2px;
  margin-bottom: 7px;
}

.rating i {
  color: #fa8232;
  font-size: 9px;
}

.rating i.inactive {
  color: #c9cfd2;
}

.product-info h4 {
  min-height: 38px;
  margin: 0 0 8px;
  color: #191c1f;
  font-size: 11px;
  font-weight: 400;
  line-height: 1.5;
}

/* PRICE */
.price {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}

.current-price {
  color: #2da5e7;
  font-size: 12px;
  font-weight: 600;
}

.old-price {
  color: #929fa5;
  font-size: 10px;
  text-decoration: line-through;
}

/* TABLET */
@media (max-width: 900px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .product-card:nth-child(2) {
    border-right: none;
  }

  .product-card:nth-child(-n+2) {
    border-bottom: 1px solid #e5e7eb;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr;
  }

  .product-card {
    border-right: none;
    border-bottom: 1px solid #e5e7eb;
  }

  .product-card:last-child {
    border-bottom: none;
  }

  .product-image {
    height: 160px;
  }
}
</style>
