
<script setup>
import { ref, computed } from 'vue'

// =========================
// PROPS
// =========================

const props = defineProps({
  selectedSort: {
    type: String,
    default: 'Most Popular'
  }
})

// =========================
// EMIT
// =========================

const emit = defineEmits([
  'update:selectedSort',
  'search'
])

// =========================
// SEARCH
// =========================

const searchQuery = ref('')

const searchProducts = () => {
  emit('search', searchQuery.value.trim())
}

// =========================
// SORT
// =========================

const selectedSort = computed({
  get: () => props.selectedSort,
  set: (value) => emit('update:selectedSort', value)
})

const sortOptions = [
  'Most Popular',
  'Latest',
  'Oldest',
  'Price: Low to High',
  'Price: High to Low',
  'Top Rated'
]

// =========================
// ACTIVE FILTERS
// =========================

const activeFilters = ref([
  'Electronics Devices',
  '5 Star Rating'
])

// Hapus filter
const removeFilter = (filter) => {
  activeFilters.value = activeFilters.value.filter(
    item => item !== filter
  )
}

// Hapus semua filter
const clearFilters = () => {
  activeFilters.value = []
}
</script>


<template>
  <div class="shop-toolbar">

    <!-- =========================
         TOP TOOLBAR
    ========================== -->

    <div class="toolbar-top">

      <!-- SEARCH -->
      <form
        class="search-box"
        @submit.prevent="searchProducts"
      >

        <input
          type="text"
          v-model="searchQuery"
          placeholder="Search for anything..."
        >

        <button
          type="submit"
          aria-label="Search products"
        >
          <i class="fa-solid fa-magnifying-glass"></i>
        </button>

      </form>

      <!-- SORT BY -->
      <div class="sort-wrapper">

        <label for="sort-products">
          Sort by:
        </label>

        <div class="sort-select">

          <select
            id="sort-products"
            v-model="selectedSort"
          >

            <option
              v-for="option in sortOptions"
              :key="option"
              :value="option"
            >
              {{ option }}
            </option>

          </select>

          <i class="fa-solid fa-chevron-down"></i>

        </div>

      </div>

    </div>

    <!-- =========================
         ACTIVE FILTERS
    ========================== -->

    <div class="active-filters">

      <div class="filter-left">

        <span class="filter-label">
          Active Filters:
        </span>

        <div class="filter-list">

          <span
            v-for="filter in activeFilters"
            :key="filter"
            class="filter-tag"
          >

            {{ filter }}

            <button
              @click="removeFilter(filter)"
              :aria-label="`Remove ${filter} filter`"
            >
              <i class="fa-solid fa-xmark"></i>
            </button>

          </span>

          <span
            v-if="activeFilters.length === 0"
            class="no-filter"
          >
            No active filters
          </span>

        </div>

        <button
          v-if="activeFilters.length"
          class="clear-filter"
          @click="clearFilters"
        >
          Clear All
        </button>

      </div>

      <!-- RESULT COUNT -->
      <div class="result-count">
        <strong>65,867</strong>
        <span>Results found.</span>
      </div>

    </div>

  </div>
</template>

<style scoped>

/* =========================
   TOOLBAR
========================= */

.shop-toolbar {
  width: 100%;
  margin-bottom: 15px;
}

/* =========================
   TOP TOOLBAR
========================= */

.toolbar-top {
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 20px;
  margin-bottom: 12px;
}

/* =========================
   SEARCH BOX
========================= */

.search-box {
  width: 270px;
  height: 38px;

  display: flex;
  align-items: center;

  border: 1px solid #e5e5e5;
  border-radius: 3px;

  background: #ffffff;
  box-sizing: border-box;
}

.search-box input {
  width: 100%;
  height: 100%;

  padding: 0 12px;

  border: none;
  outline: none;

  background: transparent;

  color: #191c1f;
  font-size: 11px;
}

.search-box input::placeholder {
  color: #929fa5;
}

.search-box button {
  width: 38px;
  height: 100%;

  flex-shrink: 0;

  border: none;
  background: transparent;

  color: #475156;
  font-size: 13px;

  cursor: pointer;
}

.search-box button:hover {
  color: #fa8232;
}

/* =========================
   SORT BY
========================= */

.sort-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;

  font-size: 11px;
  color: #475156;
}

.sort-select {
  position: relative;
  width: 145px;
  height: 36px;
}

.sort-select select {
  width: 100%;
  height: 100%;

  appearance: none;

  padding: 0 28px 0 10px;

  border: 1px solid #e5e5e5;
  border-radius: 3px;

  outline: none;
  background: #ffffff;

  color: #475156;
  font-size: 11px;

  cursor: pointer;
}

.sort-select select:focus {
  border-color: #fa8232;
}

.sort-select i {
  position: absolute;
  right: 10px;
  top: 50%;

  transform: translateY(-50%);

  font-size: 9px;
  color: #929fa5;

  pointer-events: none;
}

/* =========================
   ACTIVE FILTERS
========================= */

.active-filters {
  width: 100%;
  min-height: 38px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 12px;

  padding: 6px 12px;

  box-sizing: border-box;

  background: #f2f4f5;
  border-radius: 3px;
}

.filter-left {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;

  min-width: 0;
}

.filter-label {
  color: #77878f;
  font-size: 10px;
  white-space: nowrap;
}

.filter-list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.filter-tag {
  display: flex;
  align-items: center;
  gap: 6px;

  color: #475156;
  font-size: 10px;
  white-space: nowrap;
}

.filter-tag button {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 13px;
  height: 13px;

  border: none;
  background: transparent;

  color: #77878f;
  font-size: 9px;

  cursor: pointer;
}

.filter-tag button:hover {
  color: #fa8232;
}

.no-filter {
  font-size: 10px;
  color: #929fa5;
}

.clear-filter {
  border: none;
  background: transparent;

  color: #fa8232;
  font-size: 10px;

  cursor: pointer;
  white-space: nowrap;
}

.clear-filter:hover {
  text-decoration: underline;
}

/* =========================
   RESULT COUNT
========================= */

.result-count {
  display: flex;
  align-items: center;
  gap: 4px;

  flex-shrink: 0;

  font-size: 10px;
  color: #77878f;
  white-space: nowrap;
}

.result-count strong {
  color: #191c1f;
  font-weight: 600;
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 900px) {
  .toolbar-top {
    gap: 12px;
  }

  .search-box {
    width: 230px;
  }

  .active-filters {
    align-items: flex-start;
    flex-direction: column;
  }

  .result-count {
    align-self: flex-end;
  }
}

@media (max-width: 600px) {
  .toolbar-top {
    flex-direction: column;
    align-items: stretch;
  }

  .search-box {
    width: 100%;
  }

  .sort-wrapper {
    justify-content: space-between;
  }

  .sort-select {
    flex: 1;
    max-width: 200px;
  }

  .active-filters {
    padding: 10px;
  }

  .filter-left {
    align-items: flex-start;
  }

  .filter-list {
    gap: 8px;
  }
}

</style>
