
<script setup>
const categories = [
  {
    name: 'Track Order',
    icon: 'fa-truck'
  },
  {
    name: 'Reset Password',
    icon: 'fa-lock'
  },
  {
    name: 'Payment Option',
    icon: 'fa-credit-card'
  },
  {
    name: 'User & Account',
    icon: 'fa-user'
  },
  {
    name: 'Wishlist & Compare',
    icon: 'fa-layer-group'
  },
  {
    name: 'Shipping & Billing',
    icon: 'fa-clipboard-list'
  },
  {
    name: 'Shopping Cart & Wallet',
    icon: 'fa-credit-card'
  },
  {
    name: 'Sell on Clicon',
    icon: 'fa-store'
  }
]
</script>

<template>
  <section class="support-categories">
    <div class="container">

      <h2>
        What can we assist you with today?
      </h2>

      <div class="categories-grid">

        <div
          v-for="(category, index) in categories"
          :key="index"
          class="category-card"
        >
          <i :class="['fa-solid', category.icon]"></i>

          <span>
            {{ category.name }}
          </span>
        </div>

      </div>

    </div>
  </section>
</template>

<style scoped>
.support-categories {
  width: 100%;
  padding: 48px 0 45px;
  background: #ffffff;
  border-top: 1px solid #eeeeee;
  border-bottom: 1px solid #eeeeee;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* TITLE */
.support-categories h2 {
  text-align: center;
  font-size: 24px;
  font-weight: 600;
  color: #191c1f;
  margin: 0 0 28px;
}

/* GRID */
.categories-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

/* CARD */
.category-card {
  min-height: 58px;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 12px 16px;
  border: 1px solid #f3e3d7;
  border-radius: 3px;
  background: #ffffff;
  transition: 0.2s ease;
}

.category-card:first-child {
  border-color: #fa8232;
}

.category-card i {
  color: #fa8232;
  font-size: 18px;
  min-width: 19px;
  text-align: center;
}

.category-card span {
  font-size: 13px;
  font-weight: 500;
  color: #191c1f;
}

/* HOVER */
.category-card:hover {
  border-color: #fa8232;
}

/* TABLET */
@media (max-width: 768px) {
  .categories-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .support-categories h2 {
    font-size: 21px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .support-categories {
    padding: 35px 0;
  }

  .categories-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .support-categories h2 {
    font-size: 19px;
    margin-bottom: 22px;
  }
}
</style>
