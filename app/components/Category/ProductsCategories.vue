
<script setup>
import { ref } from 'vue'

const categoryList = ref(null)

const categories = [
  {
    name: 'Computer & Laptop',
    image: '/images/categories/laptop.png'
  },
  {
    name: 'SmartPhone',
    image: '/images/categories/hp3.png'
  },
  {
    name: 'Headphones',
    image: '/images/categories/headset2.png'
  },
  {
    name: 'Accessories',
    image: '/images/categories/keyboard.png'
  },
  {
    name: 'Camera & Photo',
    image: '/images/categories/kamera.png'
  },
  {
    name: 'TV & Homes',
    image: '/images/categories/tv.png'
  }
]

const scrollCategories = (direction) => {
  if (!categoryList.value) return

  categoryList.value.scrollBy({
    left: direction * 220,
    behavior: 'smooth'
  })
}
</script>

<template>
  <section class="shop-categories">
    <div class="category-container">

      <h2>Shop with Categorys</h2>

      <div class="category-wrapper">

        <!-- PREVIOUS BUTTON -->
        <button
          class="category-arrow prev"
          @click="scrollCategories(-1)"
        >
          <i class="fa-solid fa-arrow-left"></i>
        </button>

        <!-- CATEGORY LIST -->
        <div class="category-list" ref="categoryList">

          <div
            v-for="category in categories"
            :key="category.name"
            class="category-card"
          >
            <div class="category-image">
              <img :src="category.image" :alt="category.name">
            </div>

            <p>{{ category.name }}</p>
          </div>

        </div>

        <!-- NEXT BUTTON -->
        <button
          class="category-arrow next"
          @click="scrollCategories(1)"
        >
          <i class="fa-solid fa-arrow-right"></i>
        </button>

      </div>
    </div>
  </section>
</template>

<style scoped>

/* =========================
   SHOP CATEGORIES
========================= */

.shop-categories {
  width: 100%;
  padding: 35px 0;
  background: #ffffff;
  box-sizing: border-box;
}

/* =========================
   CONTAINER 1200PX
========================= */

.category-container {
  width: 100%;
  max-width: 1200px;
  padding: 0 20px;
  margin: 0 auto;
  box-sizing: border-box;
}

.category-container h2 {
  text-align: center;
  font-size: 20px;
  font-weight: 600;
  color: #191c1f;
  margin-bottom: 22px;
}

/* =========================
   CATEGORY WRAPPER
========================= */

.category-wrapper {
  position: relative;
  width: 100%;
  padding-top: 5px;
  box-sizing: border-box;
}

/* =========================
   CATEGORY LIST
========================= */

.category-list {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-behavior: smooth;
  scrollbar-width: none;
  padding-top: 8px;
  padding-bottom: 10px;
  box-sizing: border-box;
}

.category-list::-webkit-scrollbar {
  display: none;
}

/* =========================
   CATEGORY CARD
========================= */

.category-card {
  flex: 0 0 calc((100% - 50px) / 6);
  min-width: 0;
  height: 130px;
  border: 1px solid #e5e5e5;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  transition:
    transform 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.category-card:hover {
  border-color: #fa8232;
  transform: translateY(-3px);
  box-shadow: 0 3px 10px rgba(250, 130, 50, 0.12);
  position: relative;
  z-index: 2;
}

/* =========================
   CATEGORY IMAGE
========================= */

.category-image {
  width: 100%;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.category-image img {
  width: 85%;
  height: 85%;
  object-fit: contain;
}

/* =========================
   CATEGORY TEXT
========================= */

.category-card p {
  font-size: 11px;
  color: #191c1f;
  margin: 3px 0 0;
  text-align: center;
}

/* =========================
   ARROW BUTTON
========================= */

.category-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 27px;
  height: 27px;
  border: none;
  border-radius: 50%;
  background: #fa8232;
  color: #ffffff;
  cursor: pointer;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease;
}

.category-arrow:hover {
  background: #e66c20;
}

.category-arrow i {
  font-size: 11px;
}

.category-arrow.prev {
  left: -13px;
}

.category-arrow.next {
  right: -13px;
}

/* =========================
   TABLET
========================= */

@media (max-width: 992px) {
  .category-card {
    flex: 0 0 160px;
  }
}

/* =========================
   MOBILE
========================= */

@media (max-width: 768px) {
  .category-container h2 {
    font-size: 19px;
  }

  .category-card {
    flex: 0 0 145px;
    height: 130px;
  }

  .category-arrow.prev {
    left: -10px;
  }

  .category-arrow.next {
    right: -10px;
  }
}

/* =========================
   SMALL MOBILE
========================= */

@media (max-width: 480px) {
  .category-container h2 {
    font-size: 18px;
    margin-bottom: 18px;
  }

  .category-card {
    flex: 0 0 135px;
    height: 125px;
  }

  .category-image {
    height: 85px;
  }

  .category-card p {
    font-size: 11px;
  }

  .category-arrow {
    width: 25px;
    height: 25px;
  }
}


</style>
