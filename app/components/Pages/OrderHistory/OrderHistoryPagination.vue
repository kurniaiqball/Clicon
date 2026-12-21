
<script setup>
import { ref } from 'vue'

const currentPage = ref(1)

const pages = [1, 2, 3, 4, 5, 6]

const changePage = (page) => {
  if (page >= 1 && page <= 6) {
    currentPage.value = page
  }
}
</script>

<template>
  <div class="pagination">

    <!-- PREVIOUS -->
    <button
      class="pagination-arrow"
      :disabled="currentPage === 1"
      @click="changePage(currentPage - 1)"
    >
      <i class="fa-solid fa-arrow-left"></i>
    </button>

    <!-- PAGE NUMBERS -->
    <button
      v-for="page in pages"
      :key="page"
      class="page-number"
      :class="{ active: currentPage === page }"
      @click="changePage(page)"
    >
      {{ String(page).padStart(2, '0') }}
    </button>

    <!-- NEXT -->
    <button
      class="pagination-arrow"
      :disabled="currentPage === 6"
      @click="changePage(currentPage + 1)"
    >
      <i class="fa-solid fa-arrow-right"></i>
    </button>

  </div>
</template>

<style scoped>
.pagination {
  width: 100%;
  padding: 18px 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  box-sizing: border-box;
}

/* PAGE BUTTON */
.page-number,
.pagination-arrow {
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e5e7eb;
  border-radius: 50%;
  background: #ffffff;
  color: #191c1f;
  font-size: 11px;
  cursor: pointer;
  transition: 0.2s ease;
}

/* ARROW */
.pagination-arrow {
  width: 34px;
  height: 34px;
  margin: 0 5px;
  border-color: #fa8232;
  color: #fa8232;
  font-size: 12px;
}

.pagination-arrow:hover:not(:disabled) {
  color: #ffffff;
  background: #fa8232;
}

/* ACTIVE */
.page-number.active {
  border-color: #fa8232;
  background: #fa8232;
  color: #ffffff;
}

/* HOVER */
.page-number:hover:not(.active) {
  border-color: #fa8232;
  color: #fa8232;
}

/* DISABLED */
.pagination-arrow:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* MOBILE */
@media (max-width: 480px) {
  .pagination {
    gap: 5px;
  }

  .page-number {
    width: 27px;
    height: 27px;
    font-size: 10px;
  }

  .pagination-arrow {
    width: 30px;
    height: 30px;
    margin: 0 2px;
  }
}
</style>
