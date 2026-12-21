
<script setup>
const route = useRoute()

const menus = [
  {
    label: 'Dashboard',
    icon: 'fa-solid fa-layer-group',
    path: '/dashboard'
  },
  {
    label: 'Order History',
    icon: 'fa-solid fa-box',
    path: '/order-history'
  },
  {
    label: 'Track Order',
    icon: 'fa-solid fa-location-dot',
    path: '/track-order'
  },
  {
    label: 'Shopping Cart',
    icon: 'fa-solid fa-cart-shopping',
    path: '/shop'
  },
  {
    label: 'Wishlist',
    icon: 'fa-regular fa-heart',
    path: '/wishlist'
  },
  {
    label: 'Compare',
    icon: 'fa-solid fa-arrows-rotate',
    path: '/compare'
  },
  {
    label: 'Cards & Address',
    icon: 'fa-regular fa-credit-card',
    path: '/cards-address'
  },
  {
    label: 'Browsing History',
    icon: 'fa-solid fa-clock-rotate-left',
    path: '/browsing-history'
  },
  {
    label: 'Setting',
    icon: 'fa-solid fa-gear',
    path: '/setting'
  },
  {
    label: 'Log-out',
    icon: 'fa-solid fa-arrow-right-from-bracket',
    path: '/logout'
  }
]

// MENENTUKAN MENU AKTIF
const isActive = (path) => {
  if (path === '/order-history') {
    return (
      route.path === '/order-history' ||
      route.path.startsWith('/order-details')
    )
  }

  return route.path === path
}
</script>

<template>
  <aside class="dashboard-sidebar">

    <nav class="sidebar-menu">

      <NuxtLink
        v-for="menu in menus"
        :key="menu.label"
        :to="menu.path"
        class="menu-item"
        :class="{ active: isActive(menu.path) }"
      >
        <i :class="menu.icon"></i>

        <span>{{ menu.label }}</span>

      </NuxtLink>

    </nav>

  </aside>
</template>

<style scoped>
.dashboard-sidebar {
  width: 100%;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 3px;
  padding: 10px 0;
  box-sizing: border-box;
}

.sidebar-menu {
  display: flex;
  flex-direction: column;
}

/* MENU ITEM */
.menu-item {
  width: 100%;
  min-height: 38px;
  padding: 0 15px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-sizing: border-box;

  color: #5f6c72;
  font-size: 13px;
  font-weight: 400;
  text-decoration: none;

  transition: 0.2s ease;
}

/* ICON */
.menu-item i {
  width: 15px;
  font-size: 13px;
  text-align: center;
}

/* HOVER */
.menu-item:hover {
  color: #fa8232;
  background: #fff4ed;
}

/* ACTIVE MENU */
.menu-item.active {
  color: #ffffff;
  background: #fa8232;
}

.menu-item.active:hover {
  color: #ffffff;
  background: #fa8232;
}

/* TABLET */
@media (max-width: 768px) {
  .menu-item {
    min-height: 42px;
    font-size: 13px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .dashboard-sidebar {
    padding: 5px 0;
  }

  .menu-item {
    min-height: 40px;
    padding: 0 12px;
  }
}
</style>
