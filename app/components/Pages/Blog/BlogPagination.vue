
<script setup>
const currentPage = ref(1)

const pages = [1, 2, 3, 4, 5, 6]

const changePage = (page) => {
  if (page >= 1 && page <= pages.length) {
    currentPage.value = page
  }
}
</script>

<template>
  <div class="blog-pagination">

    <!-- PREVIOUS -->
    <button
      class="pagination-arrow"
      :disabled="currentPage === 1"
      @click="changePage(currentPage - 1)"
      aria-label="Previous page"
    >
      <i class="fa-solid fa-arrow-left"></i>
    </button>

    <!-- PAGE NUMBERS -->
    <button
      v-for="page in pages"
      :key="page"
      class="pagination-number"
      :class="{ active: currentPage === page }"
      @click="changePage(page)"
    >
      {{ String(page).padStart(2, '0') }}
    </button>

    <!-- NEXT -->
    <button
      class="pagination-arrow"
      :disabled="currentPage === pages.length"
      @click="changePage(currentPage + 1)"
      aria-label="Next page"
    >
      <i class="fa-solid fa-arrow-right"></i>
    </button>

  </div>
</template>

<style scoped>
.blog-pagination {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 9px;
  padding: 28px 0 35px;
}

/* ALL BUTTONS */
.blog-pagination button {
  width: 34px;
  height: 34px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  background: #ffffff;
  font-size: 11px;
  cursor: pointer;
  transition: 0.2s ease;
}

/* ARROW */
.pagination-arrow {
  border: 1px solid #fa8232;
  color: #fa8232;
}

.pagination-arrow:hover:not(:disabled) {
  background: #fa8232;
  color: #ffffff;
}

.pagination-arrow:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* PAGE NUMBER */
.pagination-number {
  border: 1px solid #e5e7eb;
  color: #191c1f;
}

.pagination-number:hover {
  border-color: #fa8232;
  color: #fa8232;
}

/* ACTIVE */
.pagination-number.active {
  border-color: #fa8232;
  background: #fa8232;
  color: #ffffff;
}

/* MOBILE */
@media (max-width: 480px) {
  .blog-pagination {
    gap: 6px;
  }

  .blog-pagination button {
    width: 31px;
    height: 31px;
    font-size: 10px;
  }
}
</style>
