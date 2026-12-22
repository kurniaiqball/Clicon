
<script setup>
import { ref, onMounted } from 'vue'



// =========================
// CATEGORY FROM API
// =========================

const config = useRuntimeConfig()

const selectedCategory = ref('all')
const categories = ref([])
const categoryLoading = ref(false)
const categoryError = ref(null)

const emit = defineEmits(['category-change'])

const getCategories = async () => {
  try {
    categoryLoading.value = true
    categoryError.value = null

    const data = await $fetch(
      `${config.public.apiBase}/products/categories`
    )

    categories.value = data

  } catch (error) {
    console.error('Gagal mengambil kategori:', error)
    categoryError.value = 'Gagal mengambil kategori.'
  } finally {
    categoryLoading.value = false
  }
}

const selectCategory = (category) => {
  selectedCategory.value = category
  emit('category-change', category)
}

onMounted(() => {
  getCategories()
})

// =========================
// PRICE RANGE
// =========================

const minPrice = ref(0)
const maxPrice = ref(10000)

const priceRanges = [
  'All Price',
  'Under $20',
  '$25 to $100',
  '$100 to $300',
  '$300 to $500',
  '$500 to $1,000',
  '$1,000 to $10,000'
]

const selectedPriceRange = ref('$300 to $500')

// =========================
// POPULAR BRANDS
// =========================

const selectedBrands = ref([
  'Apple',
  'Google',
  'Microsoft',
  'HP',
  'Panasonic',
  'LG'
])

const brands = [
  'Apple',
  'Google',
  'Microsoft',
  'Samsung',
  'Dell',
  'HP',
  'Symphony',
  'Xiaomi',
  'Sony',
  'Panasonic',
  'LG',
  'Intel',
  'One Plus'
]

const toggleBrand = (brand) => {
  if (selectedBrands.value.includes(brand)) {
    selectedBrands.value = selectedBrands.value.filter(
      item => item !== brand
    )
  } else {
    selectedBrands.value.push(brand)
  }
}

// =========================
// POPULAR TAG
// =========================

const selectedTag = ref('Graphics Card')

const tags = [
  'Game',
  'iPhone',
  'TV',
  'Asus Laptops',
  'Macbook',
  'SSD',
  'Graphics Card',
  'Power Bank',
  'Smart TV',
  'Speaker',
  'Tablet',
  'Microwave',
  'Samsung'
]

const selectTag = (tag) => {
  selectedTag.value = selectedTag.value === tag ? '' : tag
}
</script>

<template>
  <aside class="sidebar">

    <!-- =========================
         CATEGORY
    ========================== -->
    <section class="sidebar-section category-section">

  <h3 class="section-title">
    CATEGORY
  </h3>

  <div class="category-list">

    <!-- ALL CATEGORIES -->
    <label class="category-item">
      <input
        type="radio"
        name="shop-category"
        value="all"
        :checked="selectedCategory === 'all'"
        @change="selectCategory('all')"
      >

      <span class="custom-radio"></span>

      <span class="category-name">
        All Categories
      </span>
    </label>

    <!-- LOADING -->
    <p v-if="categoryLoading">
      Loading categories...
    </p>

    <!-- ERROR -->
    <p v-else-if="categoryError">
      {{ categoryError }}
    </p>

    <!-- API CATEGORIES -->
    <label
      v-for="category in categories"
      :key="category.slug"
      class="category-item"
    >

      <input
        type="radio"
        name="shop-category"
        :value="category.slug"
        :checked="selectedCategory === category.slug"
        @change="selectCategory(category.slug)"
      >

      <span class="custom-radio"></span>

      <span class="category-name">
        {{ category.name }}
      </span>

    </label>

  </div>

</section>
    

         

    <!-- =========================
         PRICE RANGE
    ========================== -->

    <section class="sidebar-section price-section">

      <h3 class="section-title">
        PRICE RANGE
      </h3>

      <div class="range-slider">

        <input
          type="range"
          min="0"
          max="10000"
          step="100"
          v-model.number="minPrice"
          class="range-input"
        >

        <input
          type="range"
          min="0"
          max="10000"
          step="100"
          v-model.number="maxPrice"
          class="range-input"
        >

      </div>

      <div class="price-inputs">

        <input
          type="number"
          v-model.number="minPrice"
          placeholder="Min price"
        >

        <input
          type="number"
          v-model.number="maxPrice"
          placeholder="Max price"
        >

      </div>

      <div class="price-list">

        <label
          v-for="range in priceRanges"
          :key="range"
          class="price-item"
        >

          <input
            type="radio"
            name="price-range"
            :value="range"
            v-model="selectedPriceRange"
          >

          <span class="custom-radio"></span>

          <span>{{ range }}</span>

        </label>

      </div>

    </section>

    <!-- =========================
         POPULAR BRANDS
    ========================== -->

    <section class="sidebar-section brand-section">

      <h3 class="section-title">
        POPULAR BRANDS
      </h3>

      <div class="brand-grid">

        <label
          v-for="brand in brands"
          :key="brand"
          class="brand-item"
        >

          <input
            type="checkbox"
            :checked="selectedBrands.includes(brand)"
            @change="toggleBrand(brand)"
          >

          <span class="custom-checkbox">
            <i class="fa-solid fa-check"></i>
          </span>

          <span>{{ brand }}</span>

        </label>

      </div>

    </section>

    <!-- =========================
         POPULAR TAG
    ========================== -->

    <section class="sidebar-section tag-section">

      <h3 class="section-title">
        POPULAR TAG
      </h3>

      <div class="tag-list">

        <button
          v-for="tag in tags"
          :key="tag"
          class="tag-button"
          :class="{ active: selectedTag === tag }"
          @click="selectTag(tag)"
        >
          {{ tag }}
        </button>

      </div>

    </section>

    <!-- =========================
         APPLE WATCH BANNER
    ========================== -->

    <section class="watch-banner">

      <div class="watch-image">
        <img
          src="/images/banners/apple-watch.png"
          alt="Apple Watch Series 7"
        >
      </div>

      <div class="watch-content">

        <div class="watch-logo">
          <i class="fa-brands fa-apple"></i>
          WATCH
        </div>

        <span class="watch-series">
          SERIES 7
        </span>

        <h3>
          Heavy on Features.
          Light on Price.
        </h3>

        <div class="watch-price">
          <span>Only for:</span>
          <strong>$299 USD</strong>
        </div>

        <button class="watch-cart-button">
          <i class="fa-solid fa-cart-shopping"></i>
          ADD TO CART
        </button>

        <button class="watch-details-button">
          VIEW DETAILS
          <i class="fa-solid fa-arrow-right"></i>
        </button>

      </div>

    </section>

  </aside>
</template>

<style scoped>

/* =========================
   SIDEBAR
========================= */

.sidebar {
  width: 100%;
  min-width: 0;
  color: #191c1f;
}

/* =========================
   SECTION
========================= */

.sidebar-section {
  padding-bottom: 18px;
  margin-bottom: 18px;
  border-bottom: 1px solid #e5e5e5;
}

.section-title {
  font-size: 13px;
  font-weight: 600;
  color: #191c1f;

  margin: 0 0 13px;
}

/* =========================
   CATEGORY
========================= */

.category-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.category-item {
  display: flex;
  align-items: center;
  gap: 8px;

  font-size: 11px;
  color: #475156;

  cursor: pointer;
}

.category-item input {
  display: none;
}

.custom-radio {
  width: 13px;
  height: 13px;
  flex-shrink: 0;

  border: 1px solid #929fa5;
  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;
}

.category-item input:checked + .custom-radio {
  border: 4px solid #fa8232;
}

.category-item:hover .category-name {
  color: #fa8232;
}

/* =========================
   PRICE RANGE
========================= */

.range-slider {
  position: relative;
  height: 20px;

  display: flex;
  align-items: center;

  margin-bottom: 8px;
}

.range-slider::before {
  content: '';
  position: absolute;

  width: 100%;
  height: 2px;

  background: #e5e5e5;
}

.range-input {
  position: absolute;
  width: 100%;

  appearance: none;
  background: transparent;

  pointer-events: none;
  margin: 0;
}

.range-input::-webkit-slider-thumb {
  appearance: none;

  width: 11px;
  height: 11px;

  border: 2px solid #fa8232;
  border-radius: 50%;

  background: #ffffff;

  pointer-events: auto;
  cursor: pointer;
}

.range-input::-moz-range-thumb {
  width: 8px;
  height: 8px;

  border: 2px solid #fa8232;
  border-radius: 50%;

  background: #ffffff;

  pointer-events: auto;
  cursor: pointer;
}

.price-inputs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;

  margin-bottom: 12px;
}

.price-inputs input {
  width: 100%;
  height: 30px;

  padding: 0 8px;
  box-sizing: border-box;

  border: 1px solid #e5e5e5;
  outline: none;

  font-size: 10px;
  color: #475156;
}

.price-inputs input:focus {
  border-color: #fa8232;
}

.price-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.price-item {
  display: flex;
  align-items: center;
  gap: 8px;

  font-size: 11px;
  color: #475156;

  cursor: pointer;
}

.price-item input {
  display: none;
}

.price-item .custom-radio {
  width: 12px;
  height: 12px;
}

.price-item input:checked + .custom-radio {
  border: 1px solid #fa8232;
  background: #ffffff;
  box-shadow: inset 0 0 0 3px #ffffff;
}

.price-item input:checked + .custom-radio {
  background: #fa8232;
}

/* =========================
   POPULAR BRANDS
========================= */

.brand-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px 8px;
}

.brand-item {
  display: flex;
  align-items: center;
  gap: 6px;

  font-size: 10px;
  color: #475156;

  cursor: pointer;
}

.brand-item input {
  display: none;
}

.custom-checkbox {
  width: 12px;
  height: 12px;
  flex-shrink: 0;

  border: 1px solid #c4c4c4;

  display: flex;
  align-items: center;
  justify-content: center;

  color: #ffffff;
  font-size: 8px;
}

.brand-item input:checked + .custom-checkbox {
  background: #fa8232;
  border-color: #fa8232;
}

/* =========================
   POPULAR TAG
========================= */

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag-button {
  padding: 5px 8px;

  border: 1px solid #e5e5e5;
  background: #ffffff;

  color: #191c1f;
  font-size: 10px;

  cursor: pointer;
  transition: 0.2s ease;
}

.tag-button:hover,
.tag-button.active {
  color: #fa8232;
  border-color: #fa8232;
  background: #fff8f3;
}

/* =========================
   WATCH BANNER
========================= */

.watch-banner {
  width: 100%;

  border: 2px solid #ffe1d2;
  padding: 12px;

  box-sizing: border-box;
  text-align: center;
}

.watch-image {
  width: 100%;
  height: 135px;

  display: flex;
  justify-content: center;
  align-items: center;

  margin-bottom: 5px;
}

.watch-image img {
  width: 100%;
  height: 100%;

  object-fit: contain;
}

.watch-logo {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;

  font-size: 19px;
  font-weight: 800;
  color: #111111;
}

.watch-logo i {
  font-size: 21px;
}

.watch-series {
  display: block;

  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;

  color: #fa8232;
  margin-top: 2px;
}

.watch-content h3 {
  font-size: 16px;
  font-weight: 500;
  line-height: 1.4;

  margin: 10px 0;
  color: #191c1f;
}

.watch-price {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;

  font-size: 10px;
  color: #77878f;

  margin-bottom: 14px;
}

.watch-price strong {
  padding: 5px 8px;

  background: #f7e56c;
  color: #191c1f;

  font-size: 11px;
  font-weight: 600;
}

.watch-cart-button,
.watch-details-button {
  width: 100%;
  height: 34px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;

  font-size: 10px;
  font-weight: 600;

  cursor: pointer;
  transition: 0.2s ease;
}

.watch-cart-button {
  border: 1px solid #fa8232;
  background: #fa8232;
  color: #ffffff;

  margin-bottom: 7px;
}

.watch-cart-button:hover {
  background: #e87525;
}

.watch-details-button {
  border: 1px solid #fa8232;
  background: #ffffff;
  color: #fa8232;
}

.watch-details-button:hover {
  background: #fa8232;
  color: #ffffff;
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 700px) {
  .sidebar {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
  }

  .sidebar-section {
    margin-bottom: 0;
  }

  .watch-banner {
    grid-column: 1 / -1;
    max-width: 300px;
  }
}

@media (max-width: 450px) {
  .sidebar {
    grid-template-columns: 1fr;
  }

  .watch-banner {
    grid-column: auto;
  }
}

</style>
